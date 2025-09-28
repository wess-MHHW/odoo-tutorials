import { registry } from "@web/core/registry";

const commandProviderRegistry = registry.category("command_provider");

commandProviderRegistry.add("Clicker Game", {
  provide(env, options) {
    const result = [];

    result.push({
      name: "Clicker Game",
      category: "Tutorial",
      action() {
        env.services.action.doAction("clicker_game.clicker_action");
      },
    });

    return result;
  },
});
