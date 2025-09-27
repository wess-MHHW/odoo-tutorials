{
    "name": "OWL Component Communication",
    "author": "Wassim Maaoui", 
    "version": "18.0.1.0.0",
    "category": "Tutorial",
    "license": "LGPL-3",
    "summary": "Demonstrates OWL component communication patterns and service usage",
    "description": """
        OWL Component Communication Tutorial
        ====================================
        This module demonstrates key Odoo frontend development concepts:
        
        - Creating parent and child OWL components
        - Passing data from parent to child via props
        - Injecting a custom component into an existing view (Sales Order form)
        - Creating and using a standalone service
    """,
    "depends": [
        "web",
        "sale"
    ],
    "data": [
        "views/views.xml"
    ],
    "assets": {
        "web.assets_backend": [
            "owl_component_communication/static/src/**/*"
        ],
    },
    "sequence": -1,
    "application": False,
    "installable": True,
    "auto_install": False
}