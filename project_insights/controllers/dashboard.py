from odoo import http
from odoo.http import request

class ProjectDashboardController(http.Controller):

    @http.route('/insights/project/data', type='json', auth='user')
    def fetch_project_data(self):
        Project = request.env['project.project']
        project_count = Project.search_count([])
        project_records = Project.search([])

        data = {
            'projects_count': project_count,
            'project_ids': project_records.mapped('id'),
            'project_names': project_records.mapped('name'),
        }
        return data
