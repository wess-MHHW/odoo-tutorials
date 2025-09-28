import { Component } from "@odoo/owl";
import { humanNumber } from "../utils/human_number";

export class ClickerValue extends Component {
  static template = "clicker_game.clicker_value";
  static props = {
    clicks: { type: Number },
  };

  get humanReadableClicks() {
    return humanNumber(this.props.clicks, { decimals: 1, minDigits: 1 });
  }
}
