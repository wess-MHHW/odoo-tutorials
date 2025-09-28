import { registry } from "@web/core/registry";
import { Component, useState } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";
import { ClickerValue } from "./clicker_value";
import {
  MILESTONES,
  PURCHASE_ITEMS,
  CLICK_BOT_POWER,
  BIG_BOT_POWER,
  AUTO_CLICK_INTERVAL_MS,
} from "../constants/constants";

export class ClickerAction extends Component {
  static template = "clicker_game.clicker_action";
  static components = { ClickerValue };

  setup() {
    this.servizio = useService("clicker_service");
    this.state = useState(this.servizio.state);

    this.MILESTONES = MILESTONES;
    this.PURCHASE_ITEMS = PURCHASE_ITEMS;
    this.CLICK_BOT_POWER = CLICK_BOT_POWER;
    this.BIG_BOT_POWER = BIG_BOT_POWER;
    this.AUTO_CLICK_INTERVAL_MS = AUTO_CLICK_INTERVAL_MS / 1000;
  }

  onClick() {
    this.servizio.increment(1);
  }
}

registry.category("actions").add("clicker_game.clicker_action", ClickerAction);
