"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNoRepeatRules = exports.getNoFirstBuildRules = exports.getBestDefenderFirstRules = exports.bestDefenders = void 0;
const RuleIds_1 = require("../../RuleIds");
const Units_1 = require("@civ-clone/civ1-unit/Units");
const BulidingComplete_1 = require("@civ-clone/core-city-build/Rules/BulidingComplete");
const Created_1 = require("@civ-clone/core-city/Rules/Created");
const Criterion_1 = require("@civ-clone/core-rule/Criterion");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const Priorities_1 = require("@civ-clone/core-rule/Priorities");
const isHuman_1 = require("@civ-clone/civ1-difficulty/isHuman");
/** What a person's new city builds first while `BEST_DEFENDER_FIRST` is on, best first (civ-clone/web-renderer#1908). */
exports.bestDefenders = [
    Units_1.MechanizedInfantry,
    Units_1.Rifleman,
    Units_1.Musketman,
    Units_1.Spearman,
    Units_1.Warrior,
];
/**
 * In place of civ1-unit's first build while `BEST_DEFENDER_FIRST` is on (civ-clone/web-renderer#1908): a person's new
 *  city starts on the best defender it can build (`bestDefenders`), as play was (#691), rather than v474.05's three.
 *  As civ1-unit's: Low, so after the ruleset's given the city its build, and the build looked for in the effect, as
 *  every `Created` rule's criteria are checked before any effect runs. A computer player's city has its own choice.
 */
const getBestDefenderFirstRules = (cityBuildRegistry, clientRegistry) => [
    new Created_1.default(RuleIds_1.BEST_DEFENDER_FIRST_RULE, new Priorities_1.Low(), new Criterion_1.default((city) => (0, isHuman_1.default)(city.player(), clientRegistry)), new Effect_1.default((city) => {
        const [cityBuild] = cityBuildRegistry.filter((cityBuild) => cityBuild.city() === city);
        if (!cityBuild || cityBuild.building() !== null) {
            return;
        }
        const available = cityBuild
            .available()
            .map((buildItem) => buildItem.item()), defender = exports.bestDefenders.find((UnitType) => available.includes(UnitType));
        if (defender) {
            cityBuild.build(defender);
        }
    })),
];
exports.getBestDefenderFirstRules = getBestDefenderFirstRules;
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