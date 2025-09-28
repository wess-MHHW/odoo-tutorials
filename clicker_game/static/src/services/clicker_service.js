import { registry } from "@web/core/registry";
import { ClickerModel } from "../models/clicker_model";

const ClickerService = {
  start(env) {
    const model = new ClickerModel();

    return {
      state: model,
      increment: model.increment.bind(model),
      purchase: model.purchase.bind(model),
      destroy: model.destroy.bind(model),
    };
  },
};

registry.category("services").add("clicker_service", ClickerService);
