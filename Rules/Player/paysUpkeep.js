"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const RuleIds_1 = require("../../RuleIds");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const PaysUpkeep_1 = require("@civ-clone/civ1-city-improvement/Rules/PaysUpkeep");
/**
 * Computer players pay their city improvements' upkeep, as they did by default up to 0.1.33
 * (civ-clone/web-renderer#1670), where v474.05 charges only the person playing (`civ1-city-improvement`'s `PERSON_PAYS_UPKEEP_RULE`). Anyone a `PaysUpkeep`
 * rule says pays, pays, so this adds to that rule rather than taking its place: with `COMPUTER_PLAYERS_PAY_UPKEEP` off
 * only the person is charged.
 */
const getRules = () => [
    new PaysUpkeep_1.default(RuleIds_1.EVERYONE_PAYS_UPKEEP_RULE, new Effect_1.default(() => true)),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=paysUpkeep.js.map