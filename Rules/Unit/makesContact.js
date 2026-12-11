"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const RuleIds_1 = require("../../RuleIds");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const MakesContact_1 = require("@civ-clone/civ1-diplomacy/Rules/Unit/MakesContact");
/**
 * Any unit, a ship or an aircraft too, wherever it is, makes contact with the owners of the units beside it and of any
 * city beside it, an empty one included, while `CONTACT_BY_ANY_UNIT` is on (civ-clone/web-renderer#1811). In the
 * place of civ1-diplomacy's `unit/makes-contact/on-land`, where only a land unit on land makes contact, with the owners
 * of units on land that aren't aircraft. civ1-diplomacy still says when a unit looks round, and leaves the barbarians
 * out.
 */
const getRules = (game) => [
    new MakesContact_1.default(RuleIds_1.CONTACT_BY_ANY_UNIT_RULE, new Effect_1.default((unit) => unit
        .tile()
        .getNeighbours()
        .flatMap((tile) => {
        const city = game.cities.getByTile(tile);
        return [
            ...game.units.getByTile(tile).map((other) => other.player()),
            ...(city === null ? [] : [city.player()]),
        ];
    })
        .filter((player) => player !== unit.player()))),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=makesContact.js.map