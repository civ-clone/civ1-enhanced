"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const Effect_1 = require("@civ-clone/core-rule/Effect");
const FreeRailroadMove_1 = require("@civ-clone/civ1-unit/Rules/FreeRailroadMove");
const RuleIds_1 = require("../../RuleIds");
/**
 * Railroads for everyone, as the game always had them (civ-clone/web-renderer#1134): every unit moves for nothing along a
 * railroad, where v474.05 gives that only to the human's units moved by hand (`civ1-unit`'s `RAILROAD_BY_HAND_RULE`,
 * which this takes the place of while `RAILROADS_FOR_EVERYONE` is on).
 */
const getRules = () => [
    // What allows everyone is superseding `civ1-unit`'s refusal: a `FreeRailroadMove` rule that answers `true` can't undo
    //  another's `false`. This gives the set a rule of its own, as a set with nothing to switch can't be switched.
    new FreeRailroadMove_1.default(RuleIds_1.RAILROAD_FOR_EVERYONE_RULE, new Effect_1.default(() => true)),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=railroadsForEveryone.js.map