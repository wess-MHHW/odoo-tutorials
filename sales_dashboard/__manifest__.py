{
    "name": "Sales Dashboard",
    "author": "Wassim Maaoui", 
    "version": "18.0.1.0.0",
    "category": "Tutorial",
    "license": "LGPL-3",
    "summary": "Sales dashboard demonstrating OWL components, client actions, and menu integration",
    "description": """
        Sales Dashboard Tutorial
        ====================================
        Key Learning Objectives:

        - Master OWL component architecture with parent-child communication
        - Implement custom client actions
        - Create and structure navigation menus and sub-menus
    """,
    "depends": [
        "base",
        "web",
        "sale"
    ],
    "data": [
        "views/views.xml"
    ],
    "assets": {
        "web.assets_backend": [
            "sales_dashboard/static/src/**/*"
        ],
    },
    "sequence": -1,
    "application": False,
    "installable": True,
    "auto_install": False
}
