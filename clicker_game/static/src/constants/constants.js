export const STORAGE_KEY = "clicker_state";

export const AUTO_CLICK_INTERVAL_MS = 10000;

export const CLICK_BOT_POWER = 10;

export const BIG_BOT_POWER = 100;

export const MILESTONES = [
  { level: 1, clicks: 1000 },
  { level: 2, clicks: 5000 },
  { level: 3, clicks: 100000 },
];

export const PURCHASE_ITEMS = {
  1: { cost: 1000, effect: (model) => (model.clickBots += 1) },
  2: { cost: 5000, effect: (model) => (model.bigBots += 1) },
  3: { cost: 50000, effect: (model) => (model.multiplier += 1) },
};

export const REWARDS = [
  {
    min: 1,
    max: 4,
    description: "No reward",
    effect: (_) => null,
  },
  {
    min: 1,
    max: 4,
    description: "+1 ClickBot",
    effect: (model) => (model.clickBots += 1),
  },
  {
    min: 2,
    max: 4,
    description: "+2 ClickBot",
    effect: (model) => (model.clickBots += 2),
  },
  {
    min: 2,
    max: 4,
    description: "No reward",
    effect: (_) => null,
  },
  {
    min: 2,
    max: 4,
    description: "+1 BigBot",
    effect: (model) => (model.bigBots += 1),
  },
  {
    min: 3,
    max: 4,
    description: "No reward",
    effect: (model) => null,
  },
  {
    min: 3,
    max: 4,
    description: "+1 Multiplier",
    effect: (model) => (model.multiplier += 1),
  },
  {
    min: 3,
    max: 4,
    description: "+2 Multiplier",
    effect: (model) => (model.multiplier += 2),
  },
];
