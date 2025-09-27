import { registry } from "@web/core/registry";
import { Component } from "@odoo/owl";
import { KpiBuilder } from "./kpi_builder";
import { ChartBuilder } from "./chart_builder";

export class SalesDashboard extends Component {
  static template = "sales_dashboard.dashboard";
  static components = { ChartBuilder, KpiBuilder };
}

registry.category("actions").add("dashboard", SalesDashboard);
