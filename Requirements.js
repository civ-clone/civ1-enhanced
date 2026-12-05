"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.describedRequirements = exports.coastalWonderSites = exports.hydroPlantSite = exports.mountainsOrRiverOnOrNearby = void 0;
const Requirement_1 = require("@civ-clone/core-requirement/Requirement");
const RuleIds_1 = require("./RuleIds");
const Requirements_1 = require("@civ-clone/civ1-unit/Requirements");
const coastalWonders_1 = require("./lib/coastalWonders");
const CityImprovements_1 = require("@civ-clone/civ1-city-improvement/CityImprovements");
// What this package's rules need, as entries in the game's `requirements`, for the civilopedia and for saying why a
//  city can't build something (civ-clone/web-renderer#37). `registerRules` adds them. An entry shares its rule's id,
//  so it is in force exactly while that rule is switched on (civ-clone/web-renderer#954, #958).
/** Mountains or a River on or next to the city's square, which `Rules/City/build`'s own rule decides. */
exports.mountainsOrRiverOnOrNearby = new Requirement_1.Condition('civ1-enhanced:mountains-or-river-on-or-nearby');
/**
 * A Hydro Plant is only built with Mountains or a River on or next to the city's square. The rule is written by hand;
 * this entry names it for the civilopedia. It takes the place of `civ1-city-improvement`'s `hydroPlantSite` entry
 * while `HYDRO_PLANT_SITE` is on, as the rules do: each entry is in force while its own rule is switched on.
 */
exports.hydroPlantSite = new Requirement_1.Requirement({
    id: RuleIds_1.HYDRO_PLANT_SITE_RULE,
    subject: CityImprovements_1.HydroPlant,
    relation: 'requires',
    targets: [exports.mountainsOrRiverOnOrNearby],
    range: 'city',
});
/**
 * The Wonders of the sea are only built in a coastal city (civ-clone/web-renderer#847). The rules are written by
 * hand; these entries name them for the civilopedia, one for each rule, in force while `COASTAL_WONDERS` is on.
 */
exports.coastalWonderSites = coastalWonders_1.coastalWonders.map(([Wonder, id]) => new Requirement_1.Requirement({
    id,
    subject: Wonder,
    relation: 'requires',
    targets: [Requirements_1.coastalCity],
    range: 'city',
}));
/** The entries that only describe: no rule is made from them. */
exports.describedRequirements = [
    exports.hydroPlantSite,
    ...exports.coastalWonderSites,
];
exports.default = exports.describedRequirements;
//# sourceMappingURL=Requirements.js.map