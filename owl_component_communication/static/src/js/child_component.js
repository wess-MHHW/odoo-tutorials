import { Component, useRef } from "@odoo/owl";

export class ChildComponent extends Component {
  static template = "owl_component_communication.child_component";
  static props = {
    list: { type: Array },
    title: { type: String },
    counter: { type: Number },
    slots: { type: Object },
  };

  setup() {
    this.input = useRef("input");
    /* onWillStart(() => console.log("CHILD COMPONENT ON WILL START")); */
    /* onWillDestroy(() => console.log("CHILD COMPONENT ON WILL DESTROY")); */
  }

  focus() {
    this.input.el.focus();
  }
}
