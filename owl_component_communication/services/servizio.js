import { registry } from "@web/core/registry";

registry.category("services").add("servizio", {
  dependencies: ["notification"],
  start(env, { notification }) {
    /* setInterval(() => notification.add("SERVICE"), 5000); */
    return "HELLO";
  },
});
