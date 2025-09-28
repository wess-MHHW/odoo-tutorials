{
    "name": "Real Estate",
    "category": "Tutorial",
    "version": "18.0.1.0.0",
    "author": "Wassim Maaoui",
    "license": "LGPL-3",
    "summary": "Real Estate showcasing model design, access control, and menu configuration.",
    "description": """
        Real Estate Tutorial
        ====================================
        This module demonstrates key Odoo development concept.

        Key Learning Objectives:
        - Create and extend models with relational fields
        - Implement record rules and access control
        - Configure menus, actions, and navigation
        - Define views and custom forms
        - Apply business logic in Python methods
    """,
    "depends": [
        'base'
    ],
    "data": [
        'security/ir.model.access.csv',
        'views/views.xml'
    ],
    "assets": {},
    "sequence": -1,
    "application": False,
    "installable": True,
    "auto_install": False
}


