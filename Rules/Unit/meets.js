"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const Effect_1 = require("@civ-clone/core-rule/Effect");
const Meets_1 = require("@civ-clone/library-diplomacy/Rules/Unit/Meets");
const Declarations_1 = require("@civ-clone/library-diplomacy/Declarations");
const RuleIds_1 = require("../../RuleIds");
const isHuman_1 = require("@civ-clone/civ1-difficulty/isHuman");
/**
 * Any unit beside another player's city with no units in it meets the city's owner, so the two may talk before the city
 * can be taken (civ-clone/web-renderer#733): a ship, an aircraft or a land unit carried at sea too
 * (civ-clone/web-renderer#1917), even though, under civ1-diplomacy's rules, it would meet no unit standing there. Only
 * when a person plays one of the two, and not while they are at peace: nothing is taken from a treaty partner without
 * the treaty being broken first. v474.05 meets only the owners of units next door, so an empty city falls without a word: this is
 * ours, on while `TALKS_BEFORE_AN_EMPTY_CITY` is. How often the two may talk is still civ1-diplomacy's to say.
 */
const getRules = (game) => {
    const ownersOfEmptyCitiesBeside = (unit) => unit
        .tile()
        .getNeighbours()
        .flatMap((tile) => {
        const city = game.cities.getByTile(tile);
        return city !== null && game.units.getByTile(tile).length === 0
            ? [city.player()]
            : [];
    })
        .filter((owner) => owner !== unit.player() &&
        ((0, isHuman_1.default)(owner, game.clients) ||
            (0, isHuman_1.default)(unit.player(), game.clients)) &&
        !game.interactions
            .getByPlayers(owner, unit.player())
            .some((interaction) => interaction instanceof Declarations_1.Peace && interaction.active()));
    return [
        new Meets_1.default(RuleIds_1.TALKS_BEFORE_AN_EMPTY_CITY_RULE, new Effect_1.default(ownersOfEmptyCitiesBeside)),
    ];
};
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=meets.js.map