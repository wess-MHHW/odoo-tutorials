import { registry } from "@web/core/registry";
import { Component, useState } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";
import { ClickerValue } from "./clicker_value";

export class SystrayItem extends Component {
  static template = "clicker_game.systray_item";
  static components = { ClickerValue };
  counter = 0;

  setup() {
    this.action = useService("action");
    this.servizio = useService("clicker_service");
    this.state = useState(this.servizio.state);
  }

  async onClick() {
    this.action.doAction({
      type: "ir.actions.client",
      tag: "clicker_game.clicker_action",
      target: "new",
    });
  }
}

registry.category("systray").add("clicker_game.systray_item", {
  Component: SystrayItem,
});
