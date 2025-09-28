import { registry } from "@web/core/registry";
import { Component, useState, useRef, onWillStart, onMounted } from "@odoo/owl";
import { rpc } from "@web/core/network/rpc";
import { useService } from "@web/core/utils/hooks";
import { loadJS } from "@web/core/assets";
import { generateColors } from "../utils/generate_colors";

export class Dashboard extends Component {
  static template = "project_insights.project_insights_dashboard";

  setup() {
    this.action = useService("action");

    this.doughnut = useRef("doughnut");
    this.pie = useRef("pie");

    this.state = useState({
      count: 0,
      projects: [],
    });

    onWillStart(async () => {
      await loadJS(
        "https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.0/chart.umd.min.js"
      );
      await this.fetchProjectData();
    });

    onMounted(() => this.render_charts());
  }

  async fetchProjectData() {
    let result = await rpc("/insights/project/data", {});

    this.state.projects_count = result.projects_count;
    this.state.project_ids = result.project_ids;
  }

  prepareChartConfig(result) {
    const labels = result[0];
    const data = result[1];
    const colors = generateColors(labels.length);
    return {
      labels: labels,
      datasets: [
        {
          label: "Count",
          data: data,
          backgroundColor: colors,
          borderColor: colors.map((color) => color.replace("50%", "40%")),
          borderWidth: 3,
        },
      ],
    };
  }

  createChart(element, type, data) {
    console.log(element, type, data);
    new Chart(element, {
      type: type,
      data: data,
    });
  }

  async render_charts() {
    const result = await rpc("/web/dataset/call_kw", {
      model: "project.project",
      method: "get_chart_data",
      args: [{}],
      kwargs: {},
    });
    const data = this.prepareChartConfig(result);
    this.createChart(this.doughnut.el, "doughnut", data);
    this.createChart(this.pie.el, "pie", data);
  }

  onClick() {
    var project_ids = this.state.project_ids;
    // Action

    this.action.doAction(
      {
        name: "Projects",
        type: "ir.actions.act_window",
        res_model: "project.project",
        view_mode: "form",
        views: [[false, "list"]],
        domain: [["id", "in", project_ids]],
        context: {
          create: false,
        },
        target: "current",
      },
      {
        additional_context: {},
        clearBreadcrumbs: false,
      }
    );

    // Action XML
    // this.action.doAction("project.open_view_project_all_config",{
    //     {
    //      additional_context: {},
    //      clearBreadcrumbs: false,
    //  }
    // });
  }
}

registry.category("actions").add("project_insights_dashboard", Dashboard);
