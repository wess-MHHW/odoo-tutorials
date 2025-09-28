import { EventBus } from "@odoo/owl";
import { Reactive } from "@web/core/utils/reactive";
import {
  STORAGE_KEY,
  AUTO_CLICK_INTERVAL_MS,
  MILESTONES,
  PURCHASE_ITEMS,
  CLICK_BOT_POWER,
  BIG_BOT_POWER,
  REWARDS,
} from "../constants/constants";

export class ClickerModel extends Reactive {
  constructor() {
    super();
    const saved = localStorage.getItem(STORAGE_KEY);
    const initial = saved
      ? JSON.parse(saved)
      : {
          clicks: 0,
          level: 0,
          clickBots: 0,
          bigBots: 0,
          multiplier: 1,
        };

    this.clicks = initial.clicks;
    this.level = initial.level;
    this.clickBots = initial.clickBots;
    this.bigBots = initial.bigBots;
    this.multiplier = initial.multiplier;

    this._bus = new EventBus();
    this._milestoneListener = (event) => this._alert(event);
    this._bus.addEventListener("MILESTONE", this._milestoneListener);

    this._interval = setInterval(
      () => this._autoClick(),
      AUTO_CLICK_INTERVAL_MS
    );
  }

  _checkMilestones(total) {
    for (const milestone of MILESTONES) {
      if (this.level < milestone.level && total >= milestone.clicks) {
        this.level = milestone.level;
        this._bus.trigger("MILESTONE", {
          level: this.level,
        });
        break;
      }
    }
  }

  _save() {
    const state = {
      clicks: this.clicks,
      level: this.level,
      clickBots: this.clickBots,
      bigBots: this.bigBots,
      multiplier: this.multiplier,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  increment(inc = 1) {
    let total = this.clicks + inc * this.multiplier;
    this._checkMilestones(total);
    this.clicks = total;
    this._save();
  }

  purchase(item) {
    const purchase = PURCHASE_ITEMS[item];
    if (!purchase) {
      return;
    }
    if (this.clicks >= purchase.cost) {
      purchase.effect(this);
      this.clicks -= purchase.cost;
      this._save();
    }
  }

  _autoClick() {
    const totalClicks =
      this.clickBots * CLICK_BOT_POWER + this.bigBots * BIG_BOT_POWER;

    if (totalClicks > 0) {
      this.increment(totalClicks);
    }
  }

  _alert(event) {
    const level = event.detail.level;

    const eligibleRewards = REWARDS.filter(
      (r) => level >= r.min && level < r.max
    );

    if (eligibleRewards.length > 0) {
      const reward =
        eligibleRewards[Math.floor(Math.random() * eligibleRewards.length)];

      reward.effect(this);

      if (reward.description === "No reward") {
        alert(`🎉 NEW MILESTONE! Level: ${level}\n😕 No reward this time.`);
      } else {
        alert(
          `🎉 NEW MILESTONE! Level: ${level}\n🎁 You won: ${reward.description}`
        );
      }
    }
  }

  destroy() {
    clearInterval(this._interval);
    this._bus.removeEventListener("MILESTONE", this._milestoneListener);
  }
}
