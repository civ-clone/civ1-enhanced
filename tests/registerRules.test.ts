import {
  BARBARIAN_ACTIVITY,
  BARBARIAN_CITY_BUILDS,
  BARBARIAN_LEADER_RANSOM,
  BARBARIAN_UPRISINGS,
  CAPTURED_CITY_BUILD,
  DEFECTORS_STAY_VETERAN,
  ENHANCED,
  EVEN_ADVANCE_STEALING,
  HYDRO_PLANT_SITE,
  OBSOLETE_BUILDS,
  POLLUTION_IN_EVERY_CITY,
  SDI_DEFENSE_SPARES_CITIES,
  FIXED_RESEARCH_COSTS,
  SETTLERS_WAIT_FOR_SIZE_TWO,
  UNITED_NATIONS_STOPS_COMPUTER_WARS,
  AGES,
  RESEARCH_COST_BY_AGE,
  STARTING_ADVANCES_COUNT,
  RAILROADS_IN_CITIES,
  RAILROADS_FOR_EVERYONE,
  COASTAL_WONDERS,
  RANDOM_SPECIAL_RESOURCES,
  RANDOM_HUTS,
  ANY_HUT_OUTCOME,
  NO_CITY_DISASTERS,
  COMPUTER_PLAYERS_BUILD_WONDERS,
  CROWDING_KEEPS_CITY_SPACING,
  CIVIL_WAR_BY_CAPTOR,
  COMPUTER_PLAYERS_PAY_UPKEEP,
  RANDOM_STARTING_ADVANCES,
  DIPLOMATS_MEET_AS_AT_BORDERS,
  TALKS_BEFORE_AN_EMPTY_CITY,
  AUDIENCES_RESTART_CLOCK,
} from '../RuleSets';
import { CIVIL_WAR_WHOSE_RULES } from '@civ-clone/civ1-game-end/RuleIds';
import { CIVIL_WAR_OUTRANKS_CAPTOR_RULE } from '../RuleIds';
import { DISASTER_RULES } from '@civ-clone/civ1-city-disaster/RuleIds';
// The Civ1 rules this package's sets change, and the rules they change them with (civ-clone/web-renderer#954).
import { Game } from '@civ-clone/core-game/Game';
import { expect } from 'chai';
import loadGame, { Package, everyPackage, pluginOrder } from './lib/loadGame';
import register from '../registerRules';
import { CONTACT_BY_ANY_UNIT } from '../RuleSets';
import { CONTACT_BY_ANY_UNIT_RULE } from '../RuleIds';
import {
  CONTACT_ON_LAND_RULE,
  MEETS_NEIGHBOURS_RULE,
  MEETS_ON_LAND_RULE,
} from '@civ-clone/civ1-diplomacy/RuleIds';
import { SETTLERS_WORK_TOGETHER, TALKS_BY_ANY_UNIT } from '../RuleSets';
import { TALKS_BY_ANY_UNIT_RULE } from '../RuleIds';

import {
  CLEAR_CAPTURED_BUILD_RULE,
  HALVE_CITIES_RULE,
  HYDRO_PLANT_SITE_RULE,
  KEEP_VETERAN_RULE,
  LAND_UPRISING_RULE,
  OBSOLETE_BUILDS_RULES,
  POLLUTION_RULE,
  RAIDERS_ONLY_RULE,
  RANSOM_RULE,
  REVALIDATE_BUILDS_RULE,
  SETTLERS_WAIT_RULE,
  STEAL_RULE,
  TIERED_COST_RULE,
  UNITED_NATIONS_PACIFIED_RULE,
  AGE_BY_TIER_RULE,
  AGE_REACHED_RULE,
  AGES_JOINED_RULE,
  AGES_SETTLED_RULE,
  CATCH_UP_FROM_RENAISSANCE_RULE,
  RATE_MULTIPLIER_BY_AGE_RULE,
  REACH_AGE_RULE,
  EVERY_ADVANCE_COUNT_RULE,
  RAILROAD_IN_CITIES_RULE,
  RAILROAD_ON_BOTH_SQUARES_RULE,
  RAILROAD_FOR_EVERYONE_RULE,
  NO_DISASTER_RULE,
  NO_COMPUTER_WONDER_RULE,
} from '../RuleIds';
import {
  CHIEFTAIN_SETTLERS_RULE as CIV1_CHIEFTAIN_SETTLERS,
  HALVE_CITIES_RULE as CIV1_HALVE_CITIES,
  NO_RAILROAD_IN_CITIES_RULE as CIV1_NO_RAILROAD_IN_CITIES,
  RAILROAD_BY_HAND_RULE as CIV1_RAILROAD_BY_HAND,
  RAILROAD_MOVEMENT_RULE as CIV1_RAILROAD_MOVEMENT,
  START_AFRESH_RULE as CIV1_START_AFRESH,
  STEAL_RULE as CIV1_STEAL,
} from '@civ-clone/civ1-unit/RuleIds';
import {
  COMPUTER_BUILDS_NO_WONDER_RULE,
  COMPUTER_WONDER_RULE,
  UNITED_NATIONS_PACIFIED_RULE as CIV1_UNITED_NATIONS_PACIFIED,
} from '@civ-clone/civ1-wonder/RuleIds';
import {
  HYDRO_PLANT_SITE_RULE as CIV1_HYDRO_PLANT_SITE,
  POLLUTION_RULE as CIV1_POLLUTION,
} from '@civ-clone/civ1-city-improvement/RuleIds';
import {
  LAND_UPRISING_RULE as CIV1_LAND_UPRISING,
  RAIDERS_ONLY_RULE as CIV1_RAIDERS_ONLY,
  RANSOM_RULE as CIV1_RANSOM,
} from '@civ-clone/civ1-barbarians/RuleIds';
import { KEEP_BUILD_RULE as CIV1_KEEP_BUILD } from '@civ-clone/civ1-city/RuleIds';
import {
  FOREST_TO_PLAINS,
  PATTERNED_TERRAIN_CHANGED as CIV1_PATTERNED_TERRAIN_CHANGED,
  TO_FOREST,
  TO_GRASSLAND,
  WARMED,
} from '@civ-clone/civ1-world/Rules/Tile/terrain-changed';
import { FEATURE_RULES } from '@civ-clone/civ1-world/Rules/Terrain/feature';
import { PATTERNED_FEATURES as CIV1_PATTERNED_FEATURES } from '@civ-clone/civ1-world/Rules/World/built';
import {
  ANY_OUTCOME_RULES,
  DISTRIBUTION_RULES,
  PATTERNED_HUTS_RULE as CIV1_PATTERNED_HUTS,
  RANDOM_HUTS_RULE,
  SLOT_RULES as CIV1_SLOTS,
} from '@civ-clone/civ1-goody-hut/RuleIds';
import {
  ADVANCE_COUNT_RULE as CIV1_ADVANCE_COUNT,
  CATCH_UP_RULE as CIV1_CATCH_UP,
  COST_RULE as CIV1_COST,
  RATE_MULTIPLIER_RULE as CIV1_RATE_MULTIPLIER,
} from '@civ-clone/civ1-science/RuleIds';
import { START_HANDICAP_RULE as CIV1_START_HANDICAP } from '@civ-clone/civ1-player/RuleIds';
import { STARTING_ADVANCES_RULE } from '@civ-clone/civ1-science/RuleIds';
import {
  DIPLOMAT_AUDIENCE_RULE,
  RESTARTS_CLOCK_RULE,
} from '@civ-clone/civ1-diplomacy/RuleIds';
import {
  AUDIENCE_RESTARTS_CLOCK_RULE,
  DIPLOMAT_MEETING_RULE,
} from '../RuleIds';

// Each set that takes the place of a Civ1 rule, the rule it takes the place of, and its own: all on to start with.
const replacements: [string, string, string][] = [
  [BARBARIAN_LEADER_RANSOM, CIV1_RANSOM, RANSOM_RULE],
  [CAPTURED_CITY_BUILD, CIV1_KEEP_BUILD, CLEAR_CAPTURED_BUILD_RULE],
  [POLLUTION_IN_EVERY_CITY, CIV1_POLLUTION, POLLUTION_RULE],
  [BARBARIAN_CITY_BUILDS, CIV1_RAIDERS_ONLY, RAIDERS_ONLY_RULE],
  [BARBARIAN_UPRISINGS, CIV1_LAND_UPRISING, LAND_UPRISING_RULE],
  [
    UNITED_NATIONS_STOPS_COMPUTER_WARS,
    CIV1_UNITED_NATIONS_PACIFIED,
    UNITED_NATIONS_PACIFIED_RULE,
  ],
  [EVEN_ADVANCE_STEALING, CIV1_STEAL, STEAL_RULE],
  [SETTLERS_WAIT_FOR_SIZE_TWO, CIV1_CHIEFTAIN_SETTLERS, SETTLERS_WAIT_RULE],
  // civ-clone/web-renderer#973
  [STARTING_ADVANCES_COUNT, CIV1_ADVANCE_COUNT, EVERY_ADVANCE_COUNT_RULE],
  // civ-clone/web-renderer#1029
  [RAILROADS_IN_CITIES, CIV1_NO_RAILROAD_IN_CITIES, RAILROAD_IN_CITIES_RULE],
  [RAILROADS_IN_CITIES, CIV1_RAILROAD_MOVEMENT, RAILROAD_ON_BOTH_SQUARES_RULE],
  // civ-clone/web-renderer#1134
  [RAILROADS_FOR_EVERYONE, CIV1_RAILROAD_BY_HAND, RAILROAD_FOR_EVERYONE_RULE],
  // civ-clone/web-renderer#1307: civ1-world's random rolls and carry-over rules, which it no longer registers, in place
  //  of its patterned rules.
  [
    RANDOM_SPECIAL_RESOURCES,
    CIV1_PATTERNED_FEATURES,
    'civ1-world:terrain/feature/shield-on-grassland',
  ],
  [RANDOM_SPECIAL_RESOURCES, CIV1_PATTERNED_TERRAIN_CHANGED, TO_GRASSLAND],
  // civ-clone/web-renderer#1630: civ1-goody-hut's random placement, which it no longer registers, in place of its
  //  patterned huts.
  [RANDOM_HUTS, CIV1_PATTERNED_HUTS, RANDOM_HUTS_RULE],
  // civ-clone/web-renderer#655: civ1-goody-hut's outcomes, picked evenly, which it no longer registers, in place of its
  //  four slots.
  [ANY_HUT_OUTCOME, CIV1_SLOTS.TRIBE, ANY_OUTCOME_RULES.ADVANCE],
  [ANY_HUT_OUTCOME, CIV1_SLOTS.SCROLLS, ANY_OUTCOME_RULES.CITY],
  [ANY_HUT_OUTCOME, CIV1_SLOTS.GOLD, ANY_OUTCOME_RULES.GOLD],
  [ANY_HUT_OUTCOME, CIV1_SLOTS.BARBARIANS, ANY_OUTCOME_RULES.BARBARIANS],
  // civ-clone/web-renderer#1646: civ1-science's random starting advances, which it no longer registers, in place of
  //  civ1-player's start handicap.
  [RANDOM_STARTING_ADVANCES, CIV1_START_HANDICAP, STARTING_ADVANCES_RULE],
  // civ-clone/web-renderer#1746
  [DIPLOMATS_MEET_AS_AT_BORDERS, DIPLOMAT_AUDIENCE_RULE, DIPLOMAT_MEETING_RULE],
  // civ-clone/web-renderer#1811
  [CONTACT_BY_ANY_UNIT, CONTACT_ON_LAND_RULE, CONTACT_BY_ANY_UNIT_RULE],
  [TALKS_BY_ANY_UNIT, MEETS_ON_LAND_RULE, TALKS_BY_ANY_UNIT_RULE],
  [TALKS_BY_ANY_UNIT, MEETS_NEIGHBOURS_RULE, TALKS_BY_ANY_UNIT_RULE],
  // civ-clone/web-renderer#1797
  [AUDIENCES_RESTART_CLOCK, RESTARTS_CLOCK_RULE, AUDIENCE_RESTARTS_CLOCK_RULE],
];

// The random huts' members: the rule that places them, and where it may.
const randomHuts = [RANDOM_HUTS_RULE, ...Object.values(DISTRIBUTION_RULES)];

// The random special resources' members, civ1-world's random rolls and the rules that carry a square's special onto
//  its new terrain: more than the one own rule `replacements` gives each of the two patterned rules it supersedes.
const randomSpecials = [
  ...Object.keys(FEATURE_RULES),
  FOREST_TO_PLAINS,
  TO_FOREST,
  TO_GRASSLAND,
  WARMED,
];

// Each new variant that takes the place of a Civ1 rule, the rule it takes the place of, and its own
//  (civ-clone/web-renderer#960): all on to start with (civ-clone/web-renderer#1814).
const variants: [string, string, string][] = [
  [SDI_DEFENSE_SPARES_CITIES, CIV1_HALVE_CITIES, HALVE_CITIES_RULE],
  [DEFECTORS_STAY_VETERAN, CIV1_START_AFRESH, KEEP_VETERAN_RULE],
  // civ-clone/web-renderer#1072
  [FIXED_RESEARCH_COSTS, CIV1_COST, TIERED_COST_RULE],
];

// The ages' rules, added to Civ1's, so replacing nothing: on to start with (civ-clone/web-renderer#1076).
const ageRules = [
  AGE_BY_TIER_RULE,
  AGES_JOINED_RULE,
  AGES_SETTLED_RULE,
  REACH_AGE_RULE,
  AGE_REACHED_RULE,
];

// The research cost by age's two rules, each in place of one of civ1-science's: on to start with
//  (civ-clone/web-renderer#1077).
const byAge: [string, string][] = [
  [CIV1_RATE_MULTIPLIER, RATE_MULTIPLIER_BY_AGE_RULE],
  [CIV1_CATCH_UP, CATCH_UP_FROM_RENAISSANCE_RULE],
];

const enabled = (game: Game, id: string): boolean =>
  game.rules.getById(id)!.enabled();

// Whether every one of `OBSOLETE_BUILDS`' rules is switched on (`true`), every one off (`false`), or some of each.
const obsoleteBuilds = (game: Game): boolean | 'mixed' => {
  const states = OBSOLETE_BUILDS_RULES.map((id: string): boolean =>
    enabled(game, id)
  );

  return states.every((state) => state)
    ? true
    : states.every((state) => !state)
    ? false
    : 'mixed';
};

import {
  CROWDS_PERSON_RULE,
  CROWDS_PERSON_SPACED_RULE,
} from '@civ-clone/simple-ai-client/RuleIds';

const COMPUTER_WONDER_RULES = [
  COMPUTER_WONDER_RULE,
  COMPUTER_BUILDS_NO_WONDER_RULE,
];

import {
  FIRST_BUILD_DEFENDER_RULE as CIV1_FIRST_BUILD_DEFENDER,
  REPEAT_UNIT_RULE as CIV1_REPEAT_UNIT,
} from '@civ-clone/civ1-unit/RuleIds';
import {
  BEST_DEFENDER_FIRST,
  NEW_CITIES_BUILD_NOTHING,
  UNITS_DONT_REPEAT,
} from '../RuleSets';
import { BEST_DEFENDER_FIRST_RULE } from '../RuleIds';

describe('registerRules', (): void => {
  it('should register against a game', (): void => {
    const game = new Game();

    expect((): void => register(game)).not.to.throw();
  });

  it('should hold its sets under one parent, with the ids exported', (): void => {
    const game = loadGame(everyPackage);

    expect(ENHANCED).to.equal('civ1-enhanced');
    expect(HYDRO_PLANT_SITE).to.equal('civ1-enhanced:hydro-plant-site');
    expect(BARBARIAN_LEADER_RANSOM).to.equal(
      'civ1-enhanced:barbarian-leader-ransom'
    );
    expect(OBSOLETE_BUILDS).to.equal('civ1-enhanced:obsolete-builds');
    expect(CAPTURED_CITY_BUILD).to.equal('civ1-enhanced:captured-city-build');
    expect(POLLUTION_IN_EVERY_CITY).to.equal(
      'civ1-enhanced:pollution-in-every-city'
    );
    expect(BARBARIAN_CITY_BUILDS).to.equal(
      'civ1-enhanced:barbarian-city-builds'
    );
    expect(BARBARIAN_UPRISINGS).to.equal('civ1-enhanced:barbarian-uprisings');
    expect(UNITED_NATIONS_STOPS_COMPUTER_WARS).to.equal(
      'civ1-enhanced:united-nations-stops-computer-wars'
    );
    expect(EVEN_ADVANCE_STEALING).to.equal(
      'civ1-enhanced:even-advance-stealing'
    );
    expect(SDI_DEFENSE_SPARES_CITIES).to.equal(
      'civ1-enhanced:sdi-defense-spares-cities'
    );
    expect(DEFECTORS_STAY_VETERAN).to.equal(
      'civ1-enhanced:defectors-stay-veteran'
    );
    expect(SETTLERS_WAIT_FOR_SIZE_TWO).to.equal(
      'civ1-enhanced:settlers-wait-for-size-two'
    );
    expect(FIXED_RESEARCH_COSTS).to.equal('civ1-enhanced:fixed-research-costs');
    expect(AGES).to.equal('civ1-enhanced:ages');
    expect(RESEARCH_COST_BY_AGE).to.equal('civ1-enhanced:research-cost-by-age');
    expect(STARTING_ADVANCES_COUNT).to.equal(
      'civ1-enhanced:starting-advances-count'
    );
    expect(BARBARIAN_ACTIVITY).to.equal('civ1-enhanced:barbarian-activity');
    expect(RAILROADS_IN_CITIES).to.equal('civ1-enhanced:railroads-in-cities');
    expect(RAILROADS_FOR_EVERYONE).to.equal(
      'civ1-enhanced:railroads-for-everyone'
    );
    expect(COASTAL_WONDERS).to.equal('civ1-enhanced:coastal-wonders');
    expect(RANDOM_SPECIAL_RESOURCES).to.equal(
      'civ1-enhanced:random-special-resources'
    );
    expect(RANDOM_HUTS).to.equal('civ1-enhanced:random-huts');
    expect(ANY_HUT_OUTCOME).to.equal('civ1-enhanced:any-hut-outcome');
    expect(NO_CITY_DISASTERS).to.equal('civ1-enhanced:no-city-disasters');
    expect(COMPUTER_PLAYERS_BUILD_WONDERS).to.equal(
      'civ1-enhanced:computer-players-build-wonders'
    );
    expect(game.ruleSets.get(ENHANCED)!.memberIds()).to.eql([
      HYDRO_PLANT_SITE,
      BARBARIAN_LEADER_RANSOM,
      OBSOLETE_BUILDS,
      CAPTURED_CITY_BUILD,
      POLLUTION_IN_EVERY_CITY,
      BARBARIAN_CITY_BUILDS,
      BARBARIAN_UPRISINGS,
      UNITED_NATIONS_STOPS_COMPUTER_WARS,
      EVEN_ADVANCE_STEALING,
      SDI_DEFENSE_SPARES_CITIES,
      DEFECTORS_STAY_VETERAN,
      SETTLERS_WAIT_FOR_SIZE_TWO,
      FIXED_RESEARCH_COSTS,
      AGES,
      RESEARCH_COST_BY_AGE,
      STARTING_ADVANCES_COUNT,
      BARBARIAN_ACTIVITY,
      RAILROADS_IN_CITIES,
      RAILROADS_FOR_EVERYONE,
      SETTLERS_WORK_TOGETHER,
      COASTAL_WONDERS,
      RANDOM_SPECIAL_RESOURCES,
      RANDOM_HUTS,
      ANY_HUT_OUTCOME,
      NO_CITY_DISASTERS,
      COMPUTER_PLAYERS_BUILD_WONDERS,
      CROWDING_KEEPS_CITY_SPACING,
      CIVIL_WAR_BY_CAPTOR,
      COMPUTER_PLAYERS_PAY_UPKEEP,
      RANDOM_STARTING_ADVANCES,
      DIPLOMATS_MEET_AS_AT_BORDERS,
      TALKS_BEFORE_AN_EMPTY_CITY,
      CONTACT_BY_ANY_UNIT,
      TALKS_BY_ANY_UNIT,
      AUDIENCES_RESTART_CLOCK,
      NEW_CITIES_BUILD_NOTHING,
      BEST_DEFENDER_FIRST,
      UNITS_DONT_REPEAT,
    ]);
    expect(game.ruleSets.get(RESEARCH_COST_BY_AGE)!.supersedes()).to.eql(
      byAge.map(([civ1Rule]) => civ1Rule)
    );
    expect(game.ruleSets.get(RESEARCH_COST_BY_AGE)!.memberIds()).to.eql(
      byAge.map(([, rule]) => rule)
    );
    expect(game.ruleSets.get(AGES)!.supersedes()).to.eql([]);
    expect(game.ruleSets.get(AGES)!.memberIds()).to.eql(ageRules);
    expect(game.ruleSets.get(HYDRO_PLANT_SITE)!.supersedes()).to.eql([
      CIV1_HYDRO_PLANT_SITE,
    ]);
    expect(game.ruleSets.get(OBSOLETE_BUILDS)!.supersedes()).to.eql([]);
    // The discovery's rule, by the id saves and hosts know it by, then those that act as other things happen
    //  (civ-clone/web-renderer#965).
    expect(game.ruleSets.get(OBSOLETE_BUILDS)!.memberIds()).to.eql([
      REVALIDATE_BUILDS_RULE,
      'civ1-enhanced:city-improvement/sold/drop-builds-that-needed-it',
      'civ1-enhanced:unit/city-sabotaged/note-improvements',
      'civ1-enhanced:unit/city-sabotaged/drop-builds-that-needed-them',
      'civ1-enhanced:city/process-yield/note-improvements',
      'civ1-enhanced:city/process-yield/drop-builds-that-needed-them',
      'civ1-enhanced:city/building-complete/drop-excluded-builds',
      'civ1-enhanced:city/captured/drop-excluded-builds',
    ]);
    OBSOLETE_BUILDS_RULES.forEach((id: string): void => {
      expect(game.rules.getById(id), id).not.to.be.null;
    });
    // A set may take the place of more than one rule (`RAILROADS_IN_CITIES`), one of its own for each, or one for all
    //  (`TALKS_BY_ANY_UNIT`).
    [...replacements, ...variants].forEach(([set]): void => {
      const own = [...replacements, ...variants].filter(
        ([other]): boolean => other === set
      );

      expect(game.ruleSets.get(set)!.supersedes(), set).to.eql(
        own.map(([, civ1Rule]) => civ1Rule)
      );
      expect(game.ruleSets.get(set)!.memberIds(), set).to.eql(
        set === RANDOM_SPECIAL_RESOURCES
          ? randomSpecials
          : set === RANDOM_HUTS
          ? randomHuts
          : set === TALKS_BY_ANY_UNIT
          ? // One rule, in the place of both of civ1-diplomacy's.
            [TALKS_BY_ANY_UNIT_RULE]
          : own.map(([, , rule]) => rule)
      );
    });
  });

  it('should start with every enhanced rule on (civ-clone/web-renderer#1814), but new cities building nothing (#1813)', (): void => {
    const game = loadGame(everyPackage);

    expect(game.ruleSets.state(ENHANCED)).to.equal('mixed');
    expect(game.ruleSets.state(NEW_CITIES_BUILD_NOTHING)).to.equal('off');
    expect(game.ruleSets.state(HYDRO_PLANT_SITE)).to.equal('on');
    expect(game.ruleSets.state(OBSOLETE_BUILDS)).to.equal('on');

    expect(enabled(game, CIV1_HYDRO_PLANT_SITE)).false;
    expect(enabled(game, HYDRO_PLANT_SITE_RULE)).true;
    expect(obsoleteBuilds(game)).true;
    replacements.forEach(([set, civ1Rule, rule]): void => {
      expect(game.ruleSets.state(set), set).to.equal('on');
      expect(enabled(game, civ1Rule), civ1Rule).false;
      expect(enabled(game, rule), rule).true;
    });
    variants.forEach(([set, civ1Rule, rule]): void => {
      expect(game.ruleSets.state(set), set).to.equal('on');
      expect(enabled(game, civ1Rule), civ1Rule).false;
      expect(enabled(game, rule), rule).true;
    });
    expect(game.ruleSets.state(AGES)).to.equal('on');
    ageRules.forEach((id: string): void => {
      expect(enabled(game, id), id).true;
    });
    expect(game.ruleSets.state(RESEARCH_COST_BY_AGE)).to.equal('on');
    byAge.forEach(([civ1Rule, rule]): void => {
      expect(enabled(game, civ1Rule), civ1Rule).false;
      expect(enabled(game, rule), rule).true;
    });

    // Nothing differs from the defaults, so a save keeps nothing.
    expect(game.ruleSets.choices()).to.eql([]);
  });

  it('should leave exactly the v474.05 rules running for every one it supersedes when the parent is switched off', (): void => {
    const game = loadGame(everyPackage);

    game.ruleSets.set(ENHANCED, false);

    expect(game.ruleSets.state(ENHANCED)).to.equal('off');
    expect(enabled(game, CIV1_HYDRO_PLANT_SITE)).true;
    expect(enabled(game, HYDRO_PLANT_SITE_RULE)).false;
    expect(obsoleteBuilds(game)).false;
    [...replacements, ...variants].forEach(([set, civ1Rule, rule]): void => {
      expect(game.ruleSets.state(set), set).to.equal('off');
      expect(enabled(game, civ1Rule), civ1Rule).true;
      expect(enabled(game, rule), rule).false;
    });
    ageRules.forEach((id: string): void => {
      expect(enabled(game, id), id).false;
    });
    byAge.forEach(([civ1Rule, rule]): void => {
      expect(enabled(game, civ1Rule), civ1Rule).true;
      expect(enabled(game, rule), rule).false;
    });
    expect(game.ruleSets.validate()).to.eql([]);
  });

  it('should switch on every enhanced rule when the parent is switched on again, and supersede every Civ1 rule they replace', (): void => {
    const game = loadGame(everyPackage);

    game.ruleSets.set(ENHANCED, false);
    game.ruleSets.set(ENHANCED, true);

    expect(game.ruleSets.state(ENHANCED)).to.equal('on');
    expect(enabled(game, CIV1_HYDRO_PLANT_SITE)).false;
    expect(enabled(game, HYDRO_PLANT_SITE_RULE)).true;
    expect(obsoleteBuilds(game)).true;
    [...replacements, ...variants].forEach(([, civ1Rule, rule]): void => {
      expect(enabled(game, civ1Rule), civ1Rule).false;
      expect(enabled(game, rule), rule).true;
    });
    ageRules.forEach((id: string): void => {
      expect(enabled(game, id), id).true;
    });
    byAge.forEach(([civ1Rule, rule]): void => {
      expect(enabled(game, civ1Rule), civ1Rule).false;
      expect(enabled(game, rule), rule).true;
    });
    expect(game.ruleSets.validate()).to.eql([]);
  });

  // A superseded id that names no rule is only shown (`unknown-superseded`), not blocking, and the rule it meant goes
  //  on running beside its replacement: a renamed Civ1 ransom rule paid a lone leader 200 gold.
  it('should supersede only rules that are registered, with every package loaded, so no Civ1 rule runs beside its replacement', (): void => {
    const game = loadGame(everyPackage),
      superseded = game.ruleSets.entries().flatMap((set) => set.supersedes());

    expect(superseded).to.eql([
      CIV1_HYDRO_PLANT_SITE,
      CIV1_RANSOM,
      CIV1_KEEP_BUILD,
      CIV1_POLLUTION,
      CIV1_RAIDERS_ONLY,
      CIV1_LAND_UPRISING,
      CIV1_UNITED_NATIONS_PACIFIED,
      CIV1_STEAL,
      CIV1_HALVE_CITIES,
      CIV1_START_AFRESH,
      CIV1_CHIEFTAIN_SETTLERS,
      CIV1_COST,
      CIV1_RATE_MULTIPLIER,
      CIV1_CATCH_UP,
      CIV1_ADVANCE_COUNT,
      CIV1_NO_RAILROAD_IN_CITIES,
      CIV1_RAILROAD_MOVEMENT,
      CIV1_RAILROAD_BY_HAND,
      CIV1_PATTERNED_FEATURES,
      CIV1_PATTERNED_TERRAIN_CHANGED,
      CIV1_PATTERNED_HUTS,
      ...Object.values(CIV1_SLOTS),
      ...DISASTER_RULES,
      ...COMPUTER_WONDER_RULES,
      CROWDS_PERSON_RULE,
      ...CIVIL_WAR_WHOSE_RULES,
      CIV1_START_HANDICAP,
      DIPLOMAT_AUDIENCE_RULE,
      CONTACT_ON_LAND_RULE,
      MEETS_ON_LAND_RULE,
      MEETS_NEIGHBOURS_RULE,
      RESTARTS_CLOCK_RULE,
      // New cities building nothing stands in place of both first builds, and the best defender of v474.05's.
      CIV1_FIRST_BUILD_DEFENDER,
      BEST_DEFENDER_FIRST_RULE,
      CIV1_FIRST_BUILD_DEFENDER,
      CIV1_REPEAT_UNIT,
    ]);
    superseded.forEach((id: string): void => {
      expect(game.rules.getById(id), id).not.to.be.null;
    });
    expect(
      game.ruleSets
        .validate()
        .filter(({ kind }) => kind === 'unknown-superseded')
    ).to.eql([]);
  });

  it('should find no problems with every package loaded, in either state', (): void => {
    const game = loadGame(everyPackage);

    expect(game.ruleSets.validate()).to.eql([]);
    expect((): void => game.ruleSets.check()).not.to.throw();
  });

  it('should find only orphans that do not block, with the superseded Civ1 packages not loaded', (): void => {
    const game = loadGame(['civ1-unit']),
      problems = game.ruleSets.validate();

    expect(
      problems.map(({ kind, ids, blocking }) => ({ kind, ids, blocking }))
    ).to.eql([
      {
        kind: 'unknown-superseded',
        ids: [HYDRO_PLANT_SITE, CIV1_HYDRO_PLANT_SITE],
        blocking: false,
      },
      {
        kind: 'unknown-superseded',
        ids: [BARBARIAN_LEADER_RANSOM, CIV1_RANSOM],
        blocking: false,
      },
      {
        kind: 'unknown-superseded',
        ids: [CAPTURED_CITY_BUILD, CIV1_KEEP_BUILD],
        blocking: false,
      },
      {
        kind: 'unknown-superseded',
        ids: [POLLUTION_IN_EVERY_CITY, CIV1_POLLUTION],
        blocking: false,
      },
      {
        kind: 'unknown-superseded',
        ids: [BARBARIAN_CITY_BUILDS, CIV1_RAIDERS_ONLY],
        blocking: false,
      },
      {
        kind: 'unknown-superseded',
        ids: [BARBARIAN_UPRISINGS, CIV1_LAND_UPRISING],
        blocking: false,
      },
      {
        kind: 'unknown-superseded',
        ids: [UNITED_NATIONS_STOPS_COMPUTER_WARS, CIV1_UNITED_NATIONS_PACIFIED],
        blocking: false,
      },
      {
        kind: 'unknown-superseded',
        ids: [FIXED_RESEARCH_COSTS, CIV1_COST],
        blocking: false,
      },
      ...byAge.map(([civ1Rule]) => ({
        kind: 'unknown-superseded',
        ids: [RESEARCH_COST_BY_AGE, civ1Rule],
        blocking: false,
      })),
      {
        kind: 'unknown-superseded',
        ids: [STARTING_ADVANCES_COUNT, CIV1_ADVANCE_COUNT],
        blocking: false,
      },
      {
        kind: 'unknown-superseded',
        ids: [RANDOM_SPECIAL_RESOURCES, CIV1_PATTERNED_FEATURES],
        blocking: false,
      },
      {
        kind: 'unknown-superseded',
        ids: [RANDOM_SPECIAL_RESOURCES, CIV1_PATTERNED_TERRAIN_CHANGED],
        blocking: false,
      },
      {
        kind: 'unknown-superseded',
        ids: [RANDOM_HUTS, CIV1_PATTERNED_HUTS],
        blocking: false,
      },
      ...Object.values(CIV1_SLOTS).map((slot: string) => ({
        kind: 'unknown-superseded',
        ids: [ANY_HUT_OUTCOME, slot],
        blocking: false,
      })),
      // civ-clone/web-renderer#150
      ...DISASTER_RULES.map((id: string) => ({
        kind: 'unknown-superseded',
        ids: [NO_CITY_DISASTERS, id],
        blocking: false,
      })),
      // civ-clone/web-renderer#174
      ...COMPUTER_WONDER_RULES.map((id: string) => ({
        kind: 'unknown-superseded',
        ids: [COMPUTER_PLAYERS_BUILD_WONDERS, id],
        blocking: false,
      })),
      {
        kind: 'unknown-superseded',
        ids: [CROWDING_KEEPS_CITY_SPACING, CROWDS_PERSON_RULE],
        blocking: false,
      },
      // civ-clone/web-renderer#125
      ...CIVIL_WAR_WHOSE_RULES.map((id: string) => ({
        kind: 'unknown-superseded',
        ids: [CIVIL_WAR_BY_CAPTOR, id],
        blocking: false,
      })),
      // civ-clone/web-renderer#1646
      {
        kind: 'unknown-superseded',
        ids: [RANDOM_STARTING_ADVANCES, CIV1_START_HANDICAP],
        blocking: false,
      },
      // civ-clone/web-renderer#1746
      {
        kind: 'unknown-superseded',
        ids: [DIPLOMATS_MEET_AS_AT_BORDERS, DIPLOMAT_AUDIENCE_RULE],
        blocking: false,
      },
      // civ-clone/web-renderer#1811
      {
        kind: 'unknown-superseded',
        ids: [CONTACT_BY_ANY_UNIT, CONTACT_ON_LAND_RULE],
        blocking: false,
      },
      {
        kind: 'unknown-superseded',
        ids: [TALKS_BY_ANY_UNIT, MEETS_ON_LAND_RULE],
        blocking: false,
      },
      {
        kind: 'unknown-superseded',
        ids: [TALKS_BY_ANY_UNIT, MEETS_NEIGHBOURS_RULE],
        blocking: false,
      },
      // civ-clone/web-renderer#1797
      {
        kind: 'unknown-superseded',
        ids: [AUDIENCES_RESTART_CLOCK, RESTARTS_CLOCK_RULE],
        blocking: false,
      },
    ]);
    expect((): void => game.ruleSets.check()).not.to.throw();
  });

  it('should find only orphans that do not block with no Civ1 package loaded at all', (): void => {
    const game = loadGame([]);

    expect(game.ruleSets.validate().every(({ blocking }) => !blocking)).true;
    expect(
      game.ruleSets
        .validate()
        .every(({ kind }) => kind === 'unknown-superseded')
    ).true;
  });

  it('should keep what was chosen through a save and a new game', (): void => {
    const game = loadGame(everyPackage);

    game.ruleSets.set(HYDRO_PLANT_SITE, false);
    game.ruleSets.set(BARBARIAN_LEADER_RANSOM, false);
    game.ruleSets.set(OBSOLETE_BUILDS, false);
    game.ruleSets.set(CAPTURED_CITY_BUILD, false);
    game.ruleSets.set(BARBARIAN_CITY_BUILDS, false);
    game.ruleSets.set(EVEN_ADVANCE_STEALING, false);
    game.ruleSets.set(SETTLERS_WAIT_FOR_SIZE_TWO, false);
    game.ruleSets.set(SDI_DEFENSE_SPARES_CITIES, false);

    const choices = game.ruleSets.choices();

    expect(choices).to.eql([
      { id: HYDRO_PLANT_SITE, value: false },
      { id: BARBARIAN_LEADER_RANSOM, value: false },
      { id: OBSOLETE_BUILDS, value: false },
      { id: CAPTURED_CITY_BUILD, value: false },
      { id: BARBARIAN_CITY_BUILDS, value: false },
      { id: EVEN_ADVANCE_STEALING, value: false },
      { id: SDI_DEFENSE_SPARES_CITIES, value: false },
      { id: SETTLERS_WAIT_FOR_SIZE_TWO, value: false },
    ]);

    const restored = loadGame(everyPackage);

    expect(restored.ruleSets.restore(choices)).to.eql([]);
    expect(restored.ruleSets.choices()).to.eql(choices);
    expect(enabled(restored, CIV1_HYDRO_PLANT_SITE)).true;
    expect(enabled(restored, HYDRO_PLANT_SITE_RULE)).false;
    expect(enabled(restored, CIV1_RANSOM)).true;
    expect(enabled(restored, RANSOM_RULE)).false;
    expect(obsoleteBuilds(restored)).false;
    expect(enabled(restored, CIV1_KEEP_BUILD)).true;
    expect(enabled(restored, CLEAR_CAPTURED_BUILD_RULE)).false;
    expect(enabled(restored, CIV1_POLLUTION)).false;
    expect(enabled(restored, POLLUTION_RULE)).true;
    expect(enabled(restored, CIV1_RAIDERS_ONLY)).true;
    expect(enabled(restored, RAIDERS_ONLY_RULE)).false;
    expect(enabled(restored, CIV1_LAND_UPRISING)).false;
    expect(enabled(restored, LAND_UPRISING_RULE)).true;
    expect(enabled(restored, CIV1_UNITED_NATIONS_PACIFIED)).false;
    expect(enabled(restored, UNITED_NATIONS_PACIFIED_RULE)).true;
    expect(enabled(restored, CIV1_STEAL)).true;
    expect(enabled(restored, STEAL_RULE)).false;
    expect(enabled(restored, CIV1_HALVE_CITIES)).true;
    expect(enabled(restored, HALVE_CITIES_RULE)).false;
    expect(enabled(restored, CIV1_START_AFRESH)).false;
    expect(enabled(restored, KEEP_VETERAN_RULE)).true;
    expect(enabled(restored, CIV1_CHIEFTAIN_SETTLERS)).true;
    expect(enabled(restored, SETTLERS_WAIT_RULE)).false;
    expect(restored.ruleSets.validate()).to.eql([]);
  });

  it('should keep the parent switched off through a save, as the sets that start on switched off', (): void => {
    const game = loadGame(everyPackage);

    game.ruleSets.set(ENHANCED, false);

    const choices = game.ruleSets.choices(),
      restored = loadGame(everyPackage);

    // Every set but one starts on (civ-clone/web-renderer#1814, #1813), so the parent switched off differs from the
    //  defaults in each of those.
    expect(choices).to.eql(
      game.ruleSets
        .get(ENHANCED)!
        .memberIds()
        .filter((id: string): boolean => id !== NEW_CITIES_BUILD_NOTHING)
        .map((id: string) => ({ id, value: false }))
    );
    expect(restored.ruleSets.restore(choices)).to.eql([]);
    expect(restored.ruleSets.state(ENHANCED)).to.equal('off');
    expect(obsoleteBuilds(restored)).false;
    [...replacements, ...variants].forEach(([, civ1Rule, rule]): void => {
      expect(enabled(restored, civ1Rule), civ1Rule).true;
      expect(enabled(restored, rule), rule).false;
    });
  });

  describe('the order packages load in', (): void => {
    // Every rule with an id, and whether it is switched on.
    const running = (game: Game): [string, boolean][] =>
      game.rules
        .entries()
        .filter((rule) => rule.id() !== null)
        .map((rule): [string, boolean] => [rule.id()!, rule.enabled()])
        .sort(([a], [b]) => a.localeCompare(b));

    const orders: [string, Package[]][] = [
      [
        'civ1-enhanced first',
        [
          'civ1-enhanced',
          ...pluginOrder.filter((name) => name !== 'civ1-enhanced'),
        ],
      ],
      [
        'civ1-enhanced last',
        [
          ...pluginOrder.filter((name) => name !== 'civ1-enhanced'),
          'civ1-enhanced',
        ],
      ],
    ];

    it("should be by name, the plugin loader's, in these tests", (): void => {
      expect(pluginOrder).to.eql([
        'civ1-barbarians',
        'civ1-city',
        'civ1-city-disaster',
        'civ1-city-improvement',
        'civ1-diplomacy',
        'civ1-enhanced',
        'civ1-game-end',
        'civ1-goody-hut',
        'civ1-player',
        'civ1-science',
        'civ1-unit',
        'civ1-wonder',
        'civ1-world',
        'simple-ai-client',
      ]);
    });

    orders.forEach(([name, order]): void => {
      it(`should leave the same rules running with ${name}, by default and with every set switched`, (): void => {
        const byName = loadGame(everyPackage),
          other = loadGame(everyPackage, order);

        expect(running(other)).to.eql(running(byName));

        [true, false].forEach((on: boolean): void => {
          byName.ruleSets.set(ENHANCED, on);
          other.ruleSets.set(ENHANCED, on);

          expect(running(other)).to.eql(running(byName));
        });

        expect(other.ruleSets.validate()).to.eql([]);
      });
    });
  });

  // civ-clone/web-renderer#150: no city disasters, as the game had none before, on to start with; unticked, or with the
  //  Enhanced rules unticked as a whole, v474.05's disasters strike, as in a game with Civ1's own rules.
  it("spares cities civ1-city-disaster's disasters, until it or the Enhanced rules are unticked", (): void => {
    const game = loadGame(everyPackage);

    expect(game.ruleSets.get(NO_CITY_DISASTERS)!.supersedes()).to.eql(
      DISASTER_RULES
    );
    expect(game.ruleSets.get(NO_CITY_DISASTERS)!.memberIds()).to.eql([
      NO_DISASTER_RULE,
    ]);
    expect(enabled(game, NO_DISASTER_RULE)).to.equal(true);
    DISASTER_RULES.forEach((id: string): void => {
      expect(enabled(game, id), id).to.equal(false);
    });

    game.ruleSets.set(NO_CITY_DISASTERS, false);

    expect(enabled(game, NO_DISASTER_RULE)).to.equal(false);
    DISASTER_RULES.forEach((id: string): void => {
      expect(enabled(game, id), id).to.equal(true);
    });

    game.ruleSets.set(NO_CITY_DISASTERS, true);
    game.ruleSets.set(ENHANCED, false);

    DISASTER_RULES.forEach((id: string): void => {
      expect(enabled(game, id), id).to.equal(true);
    });
  });

  // civ-clone/web-renderer#174: the computer players build their own Wonders, as they always have, on to start with;
  //  unticked, or with the Enhanced rules unticked as a whole, they're given them and build none, as in v474.05.
  it('has the computer players build their own Wonders, until it or the Enhanced rules are unticked', (): void => {
    const game = loadGame(everyPackage);

    expect(
      game.ruleSets.get(COMPUTER_PLAYERS_BUILD_WONDERS)!.supersedes()
    ).to.eql(COMPUTER_WONDER_RULES);
    expect(
      game.ruleSets.get(COMPUTER_PLAYERS_BUILD_WONDERS)!.memberIds()
    ).to.eql([NO_COMPUTER_WONDER_RULE]);
    expect(enabled(game, NO_COMPUTER_WONDER_RULE)).to.equal(true);
    COMPUTER_WONDER_RULES.forEach((id: string): void => {
      expect(game.rules.getById(id), id).not.to.be.null;
      expect(enabled(game, id), id).to.equal(false);
    });

    game.ruleSets.set(COMPUTER_PLAYERS_BUILD_WONDERS, false);

    expect(enabled(game, NO_COMPUTER_WONDER_RULE)).to.equal(false);
    COMPUTER_WONDER_RULES.forEach((id: string): void => {
      expect(enabled(game, id), id).to.equal(true);
    });

    game.ruleSets.set(COMPUTER_PLAYERS_BUILD_WONDERS, true);
    game.ruleSets.set(ENHANCED, false);

    COMPUTER_WONDER_RULES.forEach((id: string): void => {
      expect(enabled(game, id), id).to.equal(true);
    });
  });

  // civ-clone/web-renderer#174: a computer player settling up against a person's city keeps 4 squares off, on to start
  //  with; unticked, or with the Enhanced rules unticked as a whole, it settles as near as v474.05's.
  it('has crowding keep 4 squares off, until it or the Enhanced rules are unticked', (): void => {
    const game = loadGame(everyPackage);

    expect(game.ruleSets.get(CROWDING_KEEPS_CITY_SPACING)!.supersedes()).to.eql(
      [CROWDS_PERSON_RULE]
    );
    expect(game.ruleSets.get(CROWDING_KEEPS_CITY_SPACING)!.memberIds()).to.eql([
      CROWDS_PERSON_SPACED_RULE,
    ]);
    expect(
      [CROWDS_PERSON_SPACED_RULE, CROWDS_PERSON_RULE].map((id: string) =>
        enabled(game, id)
      )
    ).to.eql([true, false]);

    game.ruleSets.set(CROWDING_KEEPS_CITY_SPACING, false);

    expect(
      [CROWDS_PERSON_SPACED_RULE, CROWDS_PERSON_RULE].map((id: string) =>
        enabled(game, id)
      )
    ).to.eql([false, true]);

    game.ruleSets.set(CROWDING_KEEPS_CITY_SPACING, true);
    game.ruleSets.set(ENHANCED, false);

    expect(
      [CROWDS_PERSON_SPACED_RULE, CROWDS_PERSON_RULE].map((id: string) =>
        enabled(game, id)
      )
    ).to.eql([false, true]);
  });

  // civ-clone/web-renderer#125: an empire splits when it outranks whoever took its capital, on to start with; unticked,
  //  or with the Enhanced rules unticked as a whole, only a computer player's does, when it outranks the person.
  it("has an empire split by its captor's rank, until it or the Enhanced rules are unticked", (): void => {
    const game = loadGame(everyPackage),
      states = (): boolean[] =>
        [CIVIL_WAR_OUTRANKS_CAPTOR_RULE, ...CIVIL_WAR_WHOSE_RULES].map(
          (id: string) => enabled(game, id)
        );

    expect(game.ruleSets.get(CIVIL_WAR_BY_CAPTOR)!.supersedes()).to.eql(
      CIVIL_WAR_WHOSE_RULES
    );
    expect(game.ruleSets.get(CIVIL_WAR_BY_CAPTOR)!.memberIds()).to.eql([
      CIVIL_WAR_OUTRANKS_CAPTOR_RULE,
    ]);
    expect(states()).to.eql([true, false, false]);

    game.ruleSets.set(CIVIL_WAR_BY_CAPTOR, false);

    expect(states()).to.eql([false, true, true]);

    game.ruleSets.set(CIVIL_WAR_BY_CAPTOR, true);
    game.ruleSets.set(ENHANCED, false);

    expect(states()).to.eql([false, true, true]);
  });
});
