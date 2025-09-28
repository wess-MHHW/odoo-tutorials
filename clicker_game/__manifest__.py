{
    "name": "Clicker Game",
    "category": "Tutorial",
    "version": "18.0.1.0.0",
    "author": "Wassim Maaoui",
    "license": "LGPL-3",
    "summary": "Clicker Game demonstrating menu integration, client actions, and interactive OWL components.",
    "description": """
        Clicker Game Tutorial
        ====================================
        This module provides a hands-on example of building interactive frontend features.

        Key Learning Objectives:
        - Create custom menus and menu items
        - Define client actions
        - Implement OWL components
        - Manage state and user interactions
    """,
    "depends": [
        'web',
        'base'
    ],
    "data": [
        'views/views.xml'
    ],
    "assets": {
        'web.assets_backend': [
            "clicker_game/static/src/**/*",
        ],
    },
    "sequence": -1,
    "application": False,
    "installable": True,
    "auto_install": False
}


