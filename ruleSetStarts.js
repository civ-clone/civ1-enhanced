"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ruleSetStarts = void 0;
// Which of this package's rule sets started on in each version a save could have been made with before `core-rule` said
//  a parent that is all off as a whole (civ-clone/web-renderer#2432): those saves list each set switched off, so what
//  started on is needed to tell a save with every set off, which keeps the sets added since off too, from one with only
//  some off. For no other use: a set added from now on isn't listed here.
//
// 0.1.16 was played as several builds, as sets were added to it. Every set any of them started on is listed, so a save
//  made with one of the earlier ones, all off, can't be told from a later one's with only those off, and loads as it
//  says.
const RuleSets_1 = require("./RuleSets");
/** The versions that first started each set on, oldest first. */
const added = [
    ['0.1.0', [RuleSets_1.BARBARIAN_LEADER_RANSOM, RuleSets_1.OBSOLETE_BUILDS]],
    [
        '0.1.2',
        [
            RuleSets_1.BARBARIAN_CITY_BUILDS,
            RuleSets_1.BARBARIAN_UPRISINGS,
            RuleSets_1.CAPTURED_CITY_BUILD,
            RuleSets_1.POLLUTION_IN_EVERY_CITY,
        ],
    ],
    [
        '0.1.4',
        [
            RuleSets_1.EVEN_ADVANCE_STEALING,
            RuleSets_1.SETTLERS_WAIT_FOR_SIZE_TWO,
            RuleSets_1.UNITED_NATIONS_STOPS_COMPUTER_WARS,
        ],
    ],
    ['0.1.11', [RuleSets_1.STARTING_ADVANCES_COUNT]],
    ['0.1.13', [RuleSets_1.RAILROADS_IN_CITIES]],
    [
        '0.1.16',
        [
            RuleSets_1.AGES,
            RuleSets_1.ANY_HUT_OUTCOME,
            RuleSets_1.COASTAL_WONDERS,
            RuleSets_1.FIXED_RESEARCH_COSTS,
            RuleSets_1.NO_CITY_DISASTERS,
            RuleSets_1.RAILROADS_FOR_EVERYONE,
            RuleSets_1.RANDOM_HUTS,
            RuleSets_1.RANDOM_SPECIAL_RESOURCES,
            RuleSets_1.RESEARCH_COST_BY_AGE,
        ],
    ],
    ['0.1.17', [RuleSets_1.COMPUTER_PLAYERS_BUILD_WONDERS, RuleSets_1.CROWDING_KEEPS_CITY_SPACING]],
    ['0.1.18', [RuleSets_1.CIVIL_WAR_BY_CAPTOR]],
    ['0.1.19', [RuleSets_1.COMPUTER_PLAYERS_PAY_UPKEEP]],
    ['0.1.20', [RuleSets_1.RANDOM_STARTING_ADVANCES]],
    ['0.1.22', [RuleSets_1.DIPLOMATS_MEET_AS_AT_BORDERS]],
    ['0.1.23', [RuleSets_1.TALKS_BEFORE_AN_EMPTY_CITY]],
    [
        '0.1.24',
        [
            RuleSets_1.BARBARIAN_ACTIVITY,
            RuleSets_1.DEFECTORS_STAY_VETERAN,
            RuleSets_1.HYDRO_PLANT_SITE,
            RuleSets_1.SDI_DEFENSE_SPARES_CITIES,
            RuleSets_1.UNITS_DONT_REPEAT,
        ],
    ],
    ['0.1.25', [RuleSets_1.AUDIENCES_RESTART_CLOCK]],
    ['0.1.26', [RuleSets_1.BEST_DEFENDER_FIRST]],
    ['0.1.27', [RuleSets_1.CONTACT_BY_ANY_UNIT]],
    ['0.1.28', [RuleSets_1.TALKS_BY_ANY_UNIT]],
];
/** Every version there was, oldest first. */
const versions = [
    '0.1.0',
    '0.1.1',
    '0.1.2',
    '0.1.3',
    '0.1.4',
    '0.1.5',
    '0.1.6',
    '0.1.7',
    '0.1.8',
    '0.1.9',
    '0.1.10',
    '0.1.11',
    '0.1.12',
    '0.1.13',
    '0.1.14',
    '0.1.15',
    '0.1.16',
    '0.1.17',
    '0.1.18',
    '0.1.19',
    '0.1.20',
    '0.1.21',
    '0.1.22',
    '0.1.23',
    '0.1.24',
    '0.1.25',
    '0.1.26',
    '0.1.27',
    '0.1.28',
    '0.1.29',
    '0.1.30',
    '0.1.31',
];
/** The sets of `ENHANCED` that started on, by version: see `RuleSetRegistry.recordStarts`. */
exports.ruleSetStarts = Object.fromEntries(versions.map((version, index) => [
    version,
    added
        .filter(([since]) => versions.indexOf(since) <= index)
        .flatMap(([, ids]) => ids),
]));
exports.default = exports.ruleSetStarts;
//# sourceMappingURL=ruleSetStarts.js.map