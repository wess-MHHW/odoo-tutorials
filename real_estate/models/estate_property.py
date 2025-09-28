from odoo import models, fields, api, _
from datetime import datetime
from dateutil.relativedelta import relativedelta
from odoo.exceptions import UserError
from odoo.exceptions import ValidationError
from odoo.tools.float_utils import float_compare, float_is_zero


class EstateProperty(models.Model):
    _name="estate.property"
    _description="Real Estate Property"
    _order = "id desc"
    _sql_constraints = [
        ('check_expected_price', 'CHECK(expected_price > 0)',
         'A property expected price must be strictly positive.')
    ]

    name = fields.Char(required=True, default='Unknown')
    description = fields.Text()
    postcode = fields.Char()
    date_availability = fields.Date(string="Available From", copy=False, default=lambda self: (datetime.today() + relativedelta(months=3)).date() )
    expected_price = fields.Float(required=True)
    selling_price = fields.Float(readonly=True, copy=False)
    bedrooms = fields.Integer(default=2)
    living_area = fields.Integer(string="Living Area (sqm)")
    facades = fields.Integer()
    garage = fields.Boolean()
    garden = fields.Boolean()
    garden_area = fields.Integer()
    garden_orientation = fields.Selection(selection=[('north', 'North'), ('south', 'South'), ('east', 'East'), ('west', 'West')]) 
    active = fields.Boolean(default=False)
    state = fields.Selection(required=True, copy=False, selection=[('new', 'New'),('offer-received', 'Offer Received'),('offer-accepted', 'Offer Accepted'),('sold', 'Sold'),('cancelled', 'Cancelled')], default='new') 
    salesman = fields.Many2one('res.users', default=lambda self: self.env.uid,)
    buyer = fields.Many2one('res.partner', copy=False)
    tag_ids = fields.Many2many("estate.property.tag", string="Tags")
    offer_ids = fields.One2many("estate.property.offer", "property_id")
    total_area = fields.Float(compute="_compute_total")
    best_price = fields.Float(compute="_compute_best")
    type_id = fields.Many2one("estate.property.type")

    @api.depends("living_area", "garden_area")
    def _compute_total(self):
        for record in self:
            living = record.living_area or 0
            garden = record.garden_area or 0
            record.total_area = living + garden if record.garden else living

    @api.depends('offer_ids.price')
    def _compute_best(self):
        for record in self:
            prices = record.offer_ids.mapped('price')
            record.best_price = max(prices) if prices else 0.0

    @api.onchange("garden")
    def _onchange_garden(self):
        if self.garden == True:
            self.garden_area = 10
            self.garden_orientation = 'north'
        else:
            self.garden_area = None
            self.garden_orientation = None


    def sold(self):
        for record in self:
            if record.state == 'cancelled':
                raise UserError(_('Cancelled properties cannot be sold.'))
            accepted_offers = record.offer_ids.filtered(lambda offer: offer.status == 'accepted')
            if accepted_offers:
                record.state = "sold"
            else:
                raise UserError(_('No accepted offers for this property.'))
        return True
    
    def cancel(self):
        for record in self:
            record.state = "cancelled"
            record.selling_price = 0
            record.buyer = None
            record.offer_ids.write({'status': 'refused'})
        return True
    
    @api.constrains('selling_price')
    def _check_selling_price(self):
        for record in self:
            if not float_is_zero(record.selling_price, precision_digits=2) and float_compare(
                record.selling_price, record.expected_price * 0.9, precision_digits=2
            ) < 0:
                raise ValidationError(
                    _("Selling price cannot be less than 90% of the expected price.")
                )