from odoo import models, api

class ProjectProject(models.Model):
    _inherit = "project.project"

    @api.model
    def get_chart_data(self, kwargs):
        AnalyticLine = self.env['account.analytic.line']
        project_data = AnalyticLine.read_group(
            domain=[],
            fields=['project_id', 'unit_amount:sum'],
            groupby=['project_id']
        )

        data = {
            rec['project_id'][1]: rec['unit_amount']
            for rec in project_data if rec['project_id']
        }

        labels = list(data.keys())
        values = list(data.values())

        return [labels, values]
