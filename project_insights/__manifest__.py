{
    "name": "Project Insights",
    "category": "Tutorial",
    "version": "18.0.1.0.0",
    "author": "Wassim Maaoui",
    "license": "LGPL-3",
    "summary": "Custom project dashboard demonstrating OWL components, client actions, menu integration, model inheritance, and controllers.",
    "description": """
        Project Insights Tutorial
        ====================================
        This module demonstrates how to extend and enhance Odoo's Project app with custom dashboards.

        Key Learning Objectives:
        - Define controllers
        - Inherit and extend existing models
        - Build OWL components
        - Implement client actions
        - Create and structure navigation menus
    """,
    "depends": [
        "sale_management",
        "sale_timesheet",
        "project"
    ],
    "data": [
        "views/views.xml"
    ],
    "assets": {
        "web.assets_backend": [
            "project_insights/static/src/**/*"
        ]
    },
    "sequence": -1,
    "application": False,
    "installable": True,
    "auto_install": False
}
