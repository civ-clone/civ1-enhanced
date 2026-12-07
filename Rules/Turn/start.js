"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNoComputerWonderRules = exports.getNoDisasterRules = exports.getRules = void 0;
const landUprising_1 = require("@civ-clone/civ1-barbarians/lib/landUprising");
const Criterion_1 = require("@civ-clone/core-rule/Criterion");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const RuleIds_1 = require("../../RuleIds");
const Start_1 = require("@civ-clone/core-turn-based-game/Rules/Start");
const spawning_1 = require("@civ-clone/civ1-barbarians/lib/spawning");
/**
 * Each turn one of 128 city slots is drawn, and any civilization's city there may rise, not only the human's
 * (civ-clone/web-renderer#27), through `civ1-barbarians`' `lib/landUprising`, so the units and `barbarians:uprising`
 * are the same. v474.05 lets only the human's rise (`civ1-barbarians`' `turn/start/land-uprising`, which this takes the
 * place of while `BARBARIAN_UPRISINGS` is on: civ-clone/web-renderer#954).
 */
const getRules = (game) => [
    new Start_1.default(RuleIds_1.LAND_UPRISING_RULE, new Criterion_1.default((turn) => (0, spawning_1.default)(game.rules, turn)), new Effect_1.default(() => (0, landUprising_1.default)(game, () => true))),
];
exports.getRules = getRules;
/**
 * In place of civ1-city-disaster's draw while `NO_CITY_DISASTERS` is on (civ-clone/web-renderer#150): no disaster, and
 *  no random number drawn for one.
 */
const getNoDisasterRules = () => [
    new Start_1.default(RuleIds_1.NO_DISASTER_RULE, new Effect_1.default(() => { })),
];
exports.getNoDisasterRules = getNoDisasterRules;
/**
 * In place of civ1-wonder's draw while `COMPUTER_PLAYERS_BUILD_WONDERS` is on (civ-clone/web-renderer#174): no Wonder
 *  given, and no random number drawn for one.
 */
const getNoComputerWonderRules = () => [
    new Start_1.default(RuleIds_1.NO_COMPUTER_WONDER_RULE, new Effect_1.default(() => { })),
];
exports.getNoComputerWonderRules = getNoComputerWonderRules;
exports.default = exports.getRules;
//# sourceMappingURL=start.js.map