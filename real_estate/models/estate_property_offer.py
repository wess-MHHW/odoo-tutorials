from odoo import models, fields, api, _
from odoo.tools.convert import relativedelta
from datetime import date
from odoo.exceptions import UserError

class EstatePropertyOffer(models.Model):
    _name="estate.property.offer"
    _description="Real Estate Property Offer"
    _order = "price desc"
    _sql_constraints = [
        ('check_price', 'CHECK(price > 0)',
         'An offer price must be strictly positive.')
    ]

    price = fields.Float()
    status = fields.Selection(copy=False, selection=[('accepted', 'Accepted'), ('refused', 'Refused'),])
    partner_id = fields.Many2one('res.partner', required=True, string="partner")
    property_id = fields.Many2one('estate.property', required=True)
    validity = fields.Integer(default=7)
    date_deadline = fields.Date(compute="_compute_deadline", inverse="_inverse_deadline")


    @api.depends("validity","date_deadline")
    def _compute_deadline(self):
        for record in self:
            record.date_deadline = date.today() + relativedelta(days=record.validity)


    def _inverse_deadline(self):
        for record in self:
                record.validity = (record.date_deadline - date.today()).days


    def accept(self):
        self.ensure_one()
        if "accepted" in self.property_id.offer_ids.mapped('status'):
            raise UserError(_("Only one offer can be accepted."))
        self.status = "accepted"
        self.property_id.state = "offer-accepted"
        self.property_id.selling_price = self.price
        self.property_id.buyer = self.partner_id

    def refuse(self):
        self.ensure_one()
        if self.status == "accepted":
            self.property_id.selling_price = 0
            self.property_id.state = "offer-received"
            self.property_id.buyer = None
        self.status = "refused"
