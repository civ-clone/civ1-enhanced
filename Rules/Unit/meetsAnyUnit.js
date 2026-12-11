"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const Effect_1 = require("@civ-clone/core-rule/Effect");
const Meets_1 = require("@civ-clone/library-diplomacy/Rules/Unit/Meets");
const RuleIds_1 = require("../../RuleIds");
const playersMet_1 = require("@civ-clone/library-diplomacy/lib/playersMet");
/**
 * Any unit, a ship or an aircraft too, wherever it is, meets the owners of the units beside it, wherever they stand,
 * while `TALKS_BY_ANY_UNIT` is on (civ-clone/web-renderer#1811). In the place of civ1-diplomacy's
 * `unit/meets/neighbours`, which asks the same of land units only, and of its `unit/meets-beside/on-land`, which has
 * only a land unit on land meet a unit on land that isn't an aircraft: with that superseded, every unit beside is met.
 */
const getRules = (game) => [
    new Meets_1.default(RuleIds_1.TALKS_BY_ANY_UNIT_RULE, new Effect_1.default((unit) => (0, playersMet_1.neighboursMet)(unit, game.units, game.rules))),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=meetsAnyUnit.js.map