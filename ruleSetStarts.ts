// Which of this package's rule sets started on in each version a save could have been made with before `core-rule` said
//  a parent that is all off as a whole (civ-clone/web-renderer#2432): those saves list each set switched off, so what
//  started on is needed to tell a save with every set off, which keeps the sets added since off too, from one with only
//  some off. For no other use: a set added from now on isn't listed here.
//
// 0.1.16 was played as several builds, as sets were added to it. Every set any of them started on is listed, so a save
//  made with one of the earlier ones, all off, can't be told from a later one's with only those off, and loads as it
//  says.
import {
  AGES,
  ANY_HUT_OUTCOME,
  AUDIENCES_RESTART_CLOCK,
  BARBARIAN_ACTIVITY,
  BARBARIAN_CITY_BUILDS,
  BARBARIAN_LEADER_RANSOM,
  BARBARIAN_UPRISINGS,
  BEST_DEFENDER_FIRST,
  CAPTURED_CITY_BUILD,
  CIVIL_WAR_BY_CAPTOR,
  COASTAL_WONDERS,
  COMPUTER_PLAYERS_BUILD_WONDERS,
  COMPUTER_PLAYERS_PAY_UPKEEP,
  CONTACT_BY_ANY_UNIT,
  CROWDING_KEEPS_CITY_SPACING,
  DEFECTORS_STAY_VETERAN,
  DIPLOMATS_MEET_AS_AT_BORDERS,
  EVEN_ADVANCE_STEALING,
  FIXED_RESEARCH_COSTS,
  HYDRO_PLANT_SITE,
  NO_CITY_DISASTERS,
  OBSOLETE_BUILDS,
  POLLUTION_IN_EVERY_CITY,
  RAILROADS_FOR_EVERYONE,
  RAILROADS_IN_CITIES,
  RANDOM_HUTS,
  RANDOM_SPECIAL_RESOURCES,
  RANDOM_STARTING_ADVANCES,
  RESEARCH_COST_BY_AGE,
  SDI_DEFENSE_SPARES_CITIES,
  SETTLERS_WAIT_FOR_SIZE_TWO,
  STARTING_ADVANCES_COUNT,
  TALKS_BEFORE_AN_EMPTY_CITY,
  TALKS_BY_ANY_UNIT,
  UNITED_NATIONS_STOPS_COMPUTER_WARS,
  UNITS_DONT_REPEAT,
} from './RuleSets';
import { RuleSetStarts } from '@civ-clone/core-rule/RuleSetRegistry';

/** The versions that first started each set on, oldest first. */
const added: [version: string, ids: string[]][] = [
  ['0.1.0', [BARBARIAN_LEADER_RANSOM, OBSOLETE_BUILDS]],
  [
    '0.1.2',
    [
      BARBARIAN_CITY_BUILDS,
      BARBARIAN_UPRISINGS,
      CAPTURED_CITY_BUILD,
      POLLUTION_IN_EVERY_CITY,
    ],
  ],
  [
    '0.1.4',
    [
      EVEN_ADVANCE_STEALING,
      SETTLERS_WAIT_FOR_SIZE_TWO,
      UNITED_NATIONS_STOPS_COMPUTER_WARS,
    ],
  ],
  ['0.1.11', [STARTING_ADVANCES_COUNT]],
  ['0.1.13', [RAILROADS_IN_CITIES]],
  [
    '0.1.16',
    [
      AGES,
      ANY_HUT_OUTCOME,
      COASTAL_WONDERS,
      FIXED_RESEARCH_COSTS,
      NO_CITY_DISASTERS,
      RAILROADS_FOR_EVERYONE,
      RANDOM_HUTS,
      RANDOM_SPECIAL_RESOURCES,
      RESEARCH_COST_BY_AGE,
    ],
  ],
  ['0.1.17', [COMPUTER_PLAYERS_BUILD_WONDERS, CROWDING_KEEPS_CITY_SPACING]],
  ['0.1.18', [CIVIL_WAR_BY_CAPTOR]],
  ['0.1.19', [COMPUTER_PLAYERS_PAY_UPKEEP]],
  ['0.1.20', [RANDOM_STARTING_ADVANCES]],
  ['0.1.22', [DIPLOMATS_MEET_AS_AT_BORDERS]],
  ['0.1.23', [TALKS_BEFORE_AN_EMPTY_CITY]],
  [
    '0.1.24',
    [
      BARBARIAN_ACTIVITY,
      DEFECTORS_STAY_VETERAN,
      HYDRO_PLANT_SITE,
      SDI_DEFENSE_SPARES_CITIES,
      UNITS_DONT_REPEAT,
    ],
  ],
  ['0.1.25', [AUDIENCES_RESTART_CLOCK]],
  ['0.1.26', [BEST_DEFENDER_FIRST]],
  ['0.1.27', [CONTACT_BY_ANY_UNIT]],
  ['0.1.28', [TALKS_BY_ANY_UNIT]],
];

/** Every version there was, oldest first. */
const versions: string[] = [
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
export const ruleSetStarts: RuleSetStarts = Object.fromEntries(
  versions.map((version, index): [string, string[]] => [
    version,
    added
      .filter(([since]) => versions.indexOf(since) <= index)
      .flatMap(([, ids]) => ids),
  ])
);

export default ruleSetStarts;
