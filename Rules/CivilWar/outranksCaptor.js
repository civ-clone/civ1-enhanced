"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const RuleIds_1 = require("../../RuleIds");
const CivilWar_1 = require("@civ-clone/base-civil-war/Rules/CivilWar");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const isBarbarian_1 = require("@civ-clone/base-civilization-barbarian/isBarbarian");
const civilWar_1 = require("@civ-clone/civ1-game-end/lib/civilWar");
/**
 * An empire splits when it outranks whoever took its capital, a person's empire too, as the manual has it
 * (civ-clone/web-renderer#125). v474.05 splits only a computer player's, and only when it outranks the person playing,
 * whoever took the capital (`civ1-game-end`'s two rules, which this takes the place of while `CIVIL_WAR_BY_CAPTOR` is
 * on). The barbarians have no rating, so an empire always outranks them when they take its capital. The rest of the
 * conditions are `civ1-game-end`'s still: the Palace city, taken by conquest, of more than 4.
 */
const getRules = (game) => [
    new CivilWar_1.default(RuleIds_1.CIVIL_WAR_OUTRANKS_CAPTOR_RULE, new Effect_1.default((city, captor, loser) => !(0, isBarbarian_1.default)(loser) &&
        // The barbarians aren't rated, so any empire outranks them.
        ((0, isBarbarian_1.default)(captor) || (0, civilWar_1.outranks)(game, city, captor, loser, captor)))),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=outranksCaptor.js.map