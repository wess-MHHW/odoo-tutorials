from odoo import models, fields

class EstatePropertyType(models.Model):
    _name="estate.property.type"
    _description="Real Estate Property Type"
    _order = "name asc"
    _sql_constraints = [
        ('check_name', 'UNIQUE(name)',
         'A property type name must be unique.')
    ]

    name = fields.Char(required=True, default='Unknown')
    property_ids = fields.One2many('estate.property', 'type_id')
    sequence = fields.Integer(default=1)