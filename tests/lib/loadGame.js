"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scriptedRng = exports.buildWorld = exports.loadGame = exports.everyPackage = exports.civ1Packages = exports.pluginOrder = void 0;
const Game_1 = require("@civ-clone/core-game/Game");
const FillGenerator_1 = require("@civ-clone/simple-world-generator/tests/lib/FillGenerator");
const Terrains_1 = require("@civ-clone/civ1-world/Terrains");
const World_1 = require("@civ-clone/core-world/World");
const registerRules_1 = require("@civ-clone/civ1-barbarians/registerRules");
const registerRules_2 = require("@civ-clone/civ1-city/registerRules");
const registerRules_3 = require("@civ-clone/civ1-city-improvement/registerRules");
const Advances = require("@civ-clone/civ1-science/Advances");
const registerRules_4 = require("../../registerRules");
const registerRules_5 = require("@civ-clone/civ1-unit/registerRules");
const registerRules_6 = require("@civ-clone/civ1-wonder/registerRules");
const RuleIds_1 = require("@civ-clone/civ1-goody-hut/RuleIds");
const RuleIds_2 = require("@civ-clone/civ1-science/RuleIds");
const registers = {
    'civ1-barbarians': registerRules_1.default,
    'civ1-city': registerRules_2.default,
    // Required only when asked for, as `civ1-world` is: importing `registerRules` registers its rules into the default
    //  game, which other tests use.
    'civ1-city-disaster': (game) => require('@civ-clone/civ1-city-disaster/registerRules').register(game),
    'civ1-city-improvement': registerRules_3.default,
    // Only its rules that `DIPLOMATS_MEET_AS_AT_BORDERS`, `AUDIENCES_RESTART_CLOCK`, `CONTACT_BY_ANY_UNIT` and
    //  `TALKS_BY_ANY_UNIT` take the place of: the one that notes a Diplomat's request (civ-clone/web-renderer#1746), the
    //  one that keeps an audience off the meeting clock (#1797), the one where only a land unit on land makes contact,
    //  and the two where only a land unit on land meets anyone (#1811). The rest hold the talks themselves.
    'civ1-diplomacy': (game) => {
        const dependencies = {
            clientRegistry: game.clients,
            interactionRegistry: game.interactions,
            ruleRegistry: game.rules,
            turn: game.turn,
            unitRegistry: game.units,
        };
        game.rules.register(...require('@civ-clone/civ1-diplomacy/Rules/Unit/leader-met').getRules(dependencies), ...require('@civ-clone/civ1-diplomacy/Rules/Negotiation/restarts-clock').getRules(dependencies), ...require('@civ-clone/civ1-diplomacy/Rules/Unit/makes-contact').getRules(dependencies), ...require('@civ-clone/civ1-diplomacy/Rules/Unit/meets').getRules(dependencies));
    },
    'civ1-enhanced': registerRules_4.default,
    // The civil war's rules, two of which `CIVIL_WAR_BY_CAPTOR` takes the place of (civ-clone/web-renderer#125).
    //  Required only when asked for, as `civ1-world` is.
    'civ1-game-end': (game) => require('@civ-clone/civ1-game-end/registerRules').register(game),
    // Required only when asked for, as `civ1-world` is: importing `registerRules` registers its rules into the default
    //  game, which other tests use.
    'civ1-goody-hut': (game) => require('@civ-clone/civ1-goody-hut/registerRules').register(game),
    // Only its start handicap, which `RANDOM_STARTING_ADVANCES` takes the place of (civ-clone/web-renderer#1646): the
    //  rest of its rules seat players as a world is built, which the worlds built here don't want.
    'civ1-player': (game) => {
        game.rules.register(...require('@civ-clone/civ1-player/Rules/Players/seated').getRules(game.playerResearch, game.rules, game.units, game.rng));
    },
    // Its advances too, which the package registers into the default game's registry when imported. Required only
    //  when asked for: importing `registerRules` registers its rules into the default game, which other tests use.
    'civ1-science': (game) => {
        game.advances.register(...Object.values(Advances));
        require('@civ-clone/civ1-science/registerRules').register(game);
    },
    'civ1-unit': registerRules_5.default,
    'civ1-wonder': registerRules_6.default,
    // Required only when asked for, as `civ1-science` is: importing `registerRules` registers its rules into the default
    //  game, which other tests use.
    'civ1-world': (game) => require('@civ-clone/civ1-world/registerRules').register(game),
    // The computer players' own rules, one of which `CROWDING_KEEPS_CITY_SPACING` takes the place of
    //  (civ-clone/web-renderer#174). Required only when asked for, as `civ1-world` is.
    'simple-ai-client': (game) => require('@civ-clone/simple-ai-client/registerRules').register(game),
};
/** The order the plugin loader registers packages in: by name. */
exports.pluginOrder = Object.keys(registers).sort();
/** Every Civ1 package whose rules this one's sets change. */
exports.civ1Packages = [
    'civ1-barbarians',
    'civ1-city',
    'civ1-city-improvement',
    'civ1-unit',
    'civ1-wonder',
    'civ1-world',
];
/**
 * Those and `civ1-science`, whose cost rule `FIXED_RESEARCH_COSTS` takes the place of: for the tests of every set
 * together. Not loaded by the others, as its rule giving each player added research would clash with theirs.
 */
exports.everyPackage = [
    ...exports.civ1Packages,
    // civ-clone/web-renderer#150
    'civ1-city-disaster',
    // civ-clone/web-renderer#1746
    'civ1-diplomacy',
    // civ-clone/web-renderer#125
    'civ1-game-end',
    // civ-clone/web-renderer#1630, #655: only here, as a world it builds draws for its huts.
    'civ1-goody-hut',
    // civ-clone/web-renderer#1646
    'civ1-player',
    'civ1-science',
    // civ-clone/web-renderer#174
    'simple-ai-client',
];
/**
 * A game with the Civ1 packages named (all of them unless told otherwise) and this one registered against it, in the
 * order given: the plugin loader's, by name, unless told otherwise. `slots` are the game's own, such as its `rng`.
 */
const loadGame = (packages = exports.civ1Packages, order = exports.pluginOrder, slots = {}) => {
    var _a;
    const game = new Game_1.Game(slots);
    order
        .filter((name) => name === 'civ1-enhanced' || packages.includes(name))
        .forEach((name) => registers[name](game));
    // Without civ1-goody-hut there are no huts, which no game is without: civ1-goody-hut's random placement, which this
    //  package registers, is switched off for good, so a world built here draws nothing for huts
    //  (civ-clone/web-renderer#1630). Switched off, not taken out: the set it belongs to would otherwise hold nothing.
    if (!packages.includes('civ1-goody-hut')) {
        [RuleIds_1.RANDOM_HUTS_RULE, ...Object.values(RuleIds_1.DISTRIBUTION_RULES)].forEach((id) => {
            var _a;
            (_a = game.rules.getById(id)) === null || _a === void 0 ? void 0 : _a.disable();
        });
    }
    // Without civ1-science no player has research, which no game is without: civ1-science's random starting advances,
    //  which this package registers, are switched off for good, as the huts are (civ-clone/web-renderer#1646).
    if (!packages.includes('civ1-science')) {
        (_a = game.rules.getById(RuleIds_2.STARTING_ADVANCES_RULE)) === null || _a === void 0 ? void 0 : _a.disable();
    }
    return game;
};
exports.loadGame = loadGame;
/** A Grassland world, 5 × 5 unless told otherwise, built with the game's rules. */
const buildWorld = async (game, size = 5) => {
    const world = new World_1.default(new FillGenerator_1.default(size, size, Terrains_1.Grassland), game.rules);
    await world.build();
    return world;
};
exports.buildWorld = buildWorld;
exports.default = exports.loadGame;
/**
 * A random number generator for a game's `rng` that returns `rolls` in turn, then `then`. `rolls` is the array itself,
 * so a test can add to it, and see what is left.
 */
const scriptedRng = (rolls, then = 0) => {
    let calls = 0;
    return Object.assign(() => {
        calls++;
        return rolls.length > 0 ? rolls.shift() : then;
    }, {
        calls: () => calls,
        restore: () => { },
        seed: () => 0,
    });
};
exports.scriptedRng = scriptedRng;
//# sourceMappingURL=loadGame.js.map