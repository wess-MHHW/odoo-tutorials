import { Component, useState, useSubEnv } from "@odoo/owl";
import { registry } from "@web/core/registry";
import { ChildComponent } from "./child_component";

export class ParentComponent extends Component {
  static template = "owl_component_communication.parent_component";
  static components = { ChildComponent };

  setup() {
    /* this.servizio = useService("servizio"); */
    useSubEnv({ data: "Environmental tests" });
    this.state = useState({ counter: 0 });
    this.message = "BUTTON CLICKED!";
  }

  increment() {
    this.state.counter++;
  }

  onClick() {
    alert(this.message);
  }
}

registry
  .category("view_widgets")
  .add("parent_component", { component: ParentComponent });
