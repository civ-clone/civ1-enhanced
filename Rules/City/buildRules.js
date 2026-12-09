"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNoRepeatRules = exports.getNoFirstBuildRules = void 0;
const RuleIds_1 = require("../../RuleIds");
const BulidingComplete_1 = require("@civ-clone/core-city-build/Rules/BulidingComplete");
const Created_1 = require("@civ-clone/core-city/Rules/Created");
const Effect_1 = require("@civ-clone/core-rule/Effect");
/**
 * In place of civ1-unit's first build while `NEW_CITIES_BUILD_NOTHING` is on (civ-clone/web-renderer#1813): a new city
 *  starts on nothing, and its player chooses.
 */
const getNoFirstBuildRules = () => [
    new Created_1.default(RuleIds_1.NO_FIRST_BUILD_RULE, new Effect_1.default(() => { })),
];
exports.getNoFirstBuildRules = getNoFirstBuildRules;
/**
 * In place of civ1-unit's repeat while `UNITS_DONT_REPEAT` is on (civ-clone/web-renderer#1813): a city that finishes a
 *  unit builds nothing more, and its player chooses.
 */
const getNoRepeatRules = () => [
    new BulidingComplete_1.default(RuleIds_1.NO_REPEAT_RULE, new Effect_1.default(() => { })),
];
exports.getNoRepeatRules = getNoRepeatRules;
//# sourceMappingURL=buildRules.js.map