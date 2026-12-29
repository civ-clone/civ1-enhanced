import {
  BARBARIAN_CITY_BUILDS,
  BARBARIAN_LEADER_RANSOM,
  BARBARIAN_UPRISINGS,
  CAPTURED_CITY_BUILD,
  ENHANCED,
  HYDRO_PLANT_SITE,
  OBSOLETE_BUILDS,
  POLLUTION_IN_EVERY_CITY,
} from './RuleSets';
import {
  CLEAR_CAPTURED_BUILD_RULE,
  HYDRO_PLANT_SITE_RULE,
  LAND_UPRISING_RULE,
  OBSOLETE_BUILDS_RULES,
  POLLUTION_RULE,
  RAIDERS_ONLY_RULE,
  RANSOM_RULE,
} from './RuleIds';
import {
  HYDRO_PLANT_SITE_RULE as CIV1_HYDRO_PLANT_SITE_RULE,
  POLLUTION_RULE as CIV1_POLLUTION_RULE,
} from '@civ-clone/civ1-city-improvement/RuleIds';
import {
  LAND_UPRISING_RULE as CIV1_LAND_UPRISING_RULE,
  RAIDERS_ONLY_RULE as CIV1_RAIDERS_ONLY_RULE,
  RANSOM_RULE as CIV1_RANSOM_RULE,
} from '@civ-clone/civ1-barbarians/RuleIds';
import { Game, defaultGame } from '@civ-clone/core-game';
import { KEEP_BUILD_RULE as CIV1_KEEP_BUILD_RULE } from '@civ-clone/civ1-city/RuleIds';
import RuleSet from '@civ-clone/core-rule/RuleSet';
import cityBuild from './Rules/City/build';
import cityCaptured from './Rules/City/captured';
import cityGainedImprovements from './Rules/City/gainedImprovements';
import cityLostImprovements from './Rules/City/lostImprovements';
import cityProcessYield from './Rules/City/processYield';
import { describedRequirements } from './Requirements';
import playerResearchComplete from './Rules/Player/researchComplete';
import turnStart, {
  getNoComputerWonderRules,
  getNoDisasterRules,
} from './Rules/Turn/start';
import unitDestroyed from './Rules/Unit/destroyed';
// civ-clone/web-renderer#960
import {
  DEFECTORS_STAY_VETERAN,
  EVEN_ADVANCE_STEALING,
  SDI_DEFENSE_SPARES_CITIES,
  UNITED_NATIONS_STOPS_COMPUTER_WARS,
} from './RuleSets';
import {
  HALVE_CITIES_RULE,
  KEEP_VETERAN_RULE,
  STEAL_RULE,
  UNITED_NATIONS_PACIFIED_RULE,
} from './RuleIds';
import {
  CHIEFTAIN_SETTLERS_RULE as CIV1_CHIEFTAIN_SETTLERS_RULE,
  HALVE_CITIES_RULE as CIV1_HALVE_CITIES_RULE,
  START_AFRESH_RULE as CIV1_START_AFRESH_RULE,
  STEAL_RULE as CIV1_STEAL_RULE,
} from '@civ-clone/civ1-unit/RuleIds';
import {
  COMPUTER_BUILDS_NO_WONDER_RULE,
  COMPUTER_WONDER_RULE,
  UNITED_NATIONS_PACIFIED_RULE as CIV1_UNITED_NATIONS_PACIFIED_RULE,
} from '@civ-clone/civ1-wonder/RuleIds';
import playerPacified from './Rules/Player/pacified';
import unitDetonated from './Rules/Unit/detonated';
import unitTechnologyStolen from './Rules/Unit/technologyStolen';
import unitTransferred from './Rules/Unit/transferred';
// civ-clone/web-renderer#959
import { SETTLERS_WAIT_FOR_SIZE_TWO } from './RuleSets';
import { SETTLERS_WAIT_RULE } from './RuleIds';
import cityHold from './Rules/City/hold';
// civ-clone/web-renderer#1072
import { COST_RULE as CIV1_COST_RULE } from '@civ-clone/civ1-science/RuleIds';
import { FIXED_RESEARCH_COSTS } from './RuleSets';
import { TIERED_COST_RULE } from './RuleIds';
import researchCost from './Rules/Research/cost';
// civ-clone/web-renderer#1076
import {
  AGE_BY_TIER_RULE,
  AGE_REACHED_RULE,
  AGES_JOINED_RULE,
  AGES_SETTLED_RULE,
  REACH_AGE_RULE,
} from './RuleIds';
import { AGES } from './RuleSets';
import researchAge from './Rules/Research/age';
// civ-clone/web-renderer#1077
import {
  CATCH_UP_FROM_RENAISSANCE_RULE,
  RATE_MULTIPLIER_BY_AGE_RULE,
} from './RuleIds';
import {
  CATCH_UP_RULE as CIV1_CATCH_UP_RULE,
  RATE_MULTIPLIER_RULE as CIV1_RATE_MULTIPLIER_RULE,
} from '@civ-clone/civ1-science/RuleIds';
import { RESEARCH_COST_BY_AGE } from './RuleSets';
import rateByAge from './Rules/Research/rateByAge';
// civ-clone/web-renderer#973
import { ADVANCE_COUNT_RULE as CIV1_ADVANCE_COUNT_RULE } from '@civ-clone/civ1-science/RuleIds';
import { EVERY_ADVANCE_COUNT_RULE } from './RuleIds';
import { STARTING_ADVANCES_COUNT } from './RuleSets';
import advanceCount from './Rules/Research/advanceCount';
// civ-clone/web-renderer#1008
import { BARBARIAN_ACTIVITY, BARBARIAN_ACTIVITY_LEVEL } from './RuleSets';
import { DEFAULT_MEMBER, MEMBERS } from './BarbarianActivities';
import { BARBARIAN_ACTIVITY_RULE } from './RuleIds';
import barbarianActivity from './Rules/Barbarians/activity';
// civ-clone/web-renderer#1029
import {
  NO_RAILROAD_IN_CITIES_RULE as CIV1_NO_RAILROAD_IN_CITIES_RULE,
  RAILROAD_BY_HAND_RULE as CIV1_RAILROAD_BY_HAND_RULE,
  RAILROAD_MOVEMENT_RULE as CIV1_RAILROAD_MOVEMENT_RULE,
} from '@civ-clone/civ1-unit/RuleIds';
import {
  COASTAL_WONDER_RULES,
  RAILROAD_FOR_EVERYONE_RULE,
  RAILROAD_IN_CITIES_RULE,
  RAILROAD_ON_BOTH_SQUARES_RULE,
} from './RuleIds';
import {
  COASTAL_WONDERS,
  RAILROADS_FOR_EVERYONE,
  RAILROADS_IN_CITIES,
} from './RuleSets';
import everyonePaysUpkeep from './Rules/Player/paysUpkeep';
import railroadsForEveryone from './Rules/Unit/railroadsForEveryone';
import railroadsInCities from './Rules/Unit/railroadsInCities';
// civ-clone/web-renderer#1307
import {
  FOREST_TO_PLAINS,
  PATTERNED_TERRAIN_CHANGED,
  TO_FOREST,
  TO_GRASSLAND,
  WARMED,
  getRandomFeatureRules,
} from '@civ-clone/civ1-world/Rules/Tile/terrain-changed';
import randomFeatures, {
  FEATURE_RULES,
} from '@civ-clone/civ1-world/Rules/Terrain/feature';
import { PATTERNED_FEATURES } from '@civ-clone/civ1-world/Rules/World/built';
import { RANDOM_SPECIAL_RESOURCES } from './RuleSets';
// civ-clone/web-renderer#1630, #655
import {
  ANY_OUTCOME_RULES,
  DISTRIBUTION_RULES,
  PATTERNED_HUTS_RULE,
  RANDOM_HUTS_RULE,
  SLOT_RULES,
} from '@civ-clone/civ1-goody-hut/RuleIds';
import {
  ANY_HUT_OUTCOME,
  CIVIL_WAR_BY_CAPTOR,
  COMPUTER_PLAYERS_BUILD_WONDERS,
  COMPUTER_PLAYERS_PAY_UPKEEP,
  CROWDING_KEEPS_CITY_SPACING,
  NO_CITY_DISASTERS,
  RANDOM_HUTS,
} from './RuleSets';
import {
  CIVIL_WAR_OUTRANKS_CAPTOR_RULE,
  EVERYONE_PAYS_UPKEEP_RULE,
  NO_COMPUTER_WONDER_RULE,
  NO_DISASTER_RULE,
} from './RuleIds';
import {
  CROWDS_PERSON_RULE,
  CROWDS_PERSON_SPACED_RULE,
} from '@civ-clone/simple-ai-client/RuleIds';
import { getSpacedRules as crowdingKeepsSpacing } from '@civ-clone/simple-ai-client/Rules/Player/settles-here';
import { DISASTER_RULES } from '@civ-clone/civ1-city-disaster/RuleIds';
import { CIVIL_WAR_WHOSE_RULES } from '@civ-clone/civ1-game-end/RuleIds';
import civilWarOutranksCaptor from './Rules/CivilWar/outranksCaptor';
import { getAnyOutcomeRules as anyHutOutcomes } from '@civ-clone/civ1-goody-hut/Rules/GoodyHut/action';
import hutDistribution from '@civ-clone/civ1-goody-hut/Rules/GoodyHut/distribution';
import { getRandomRules as randomHuts } from '@civ-clone/civ1-goody-hut/Rules/World/built';
// civ-clone/web-renderer#1646
import {
  STARTING_ADVANCES_RULE,
  getStartingAdvancesRules as randomStartingAdvances,
} from '@civ-clone/civ1-science/Rules/Player/added';
import { RANDOM_STARTING_ADVANCES } from './RuleSets';
// civ-clone/web-renderer#1746
import { DIPLOMATS_MEET_AS_AT_BORDERS } from './RuleSets';
import { DIPLOMAT_AUDIENCE_RULE } from '@civ-clone/civ1-diplomacy/RuleIds';
import { DIPLOMAT_MEETING_RULE } from './RuleIds';
import diplomatMeeting from './Rules/Unit/leaderMet';
import { START_HANDICAP_RULE } from '@civ-clone/civ1-player/RuleIds';
// civ-clone/web-renderer#733
import { TALKS_BEFORE_AN_EMPTY_CITY } from './RuleSets';
// civ-clone/web-renderer#1797
import { AUDIENCES_RESTART_CLOCK } from './RuleSets';
import { RESTARTS_CLOCK_RULE as CIV1_RESTARTS_CLOCK_RULE } from '@civ-clone/civ1-diplomacy/RuleIds';
import { AUDIENCE_RESTARTS_CLOCK_RULE } from './RuleIds';
import negotiationRestartsClock from './Rules/Negotiation/restartsClock';
import { TALKS_BEFORE_AN_EMPTY_CITY_RULE } from './RuleIds';
import emptyCityMeeting from './Rules/Unit/meets';
import anyUnitMakesContact from './Rules/Unit/makesContact';
import { CONTACT_BY_ANY_UNIT } from './RuleSets';
import { CONTACT_BY_ANY_UNIT_RULE } from './RuleIds';
import { CONTACT_ON_LAND_RULE } from '@civ-clone/civ1-diplomacy/RuleIds';
import {
  MEETS_NEIGHBOURS_RULE,
  MEETS_ON_LAND_RULE,
} from '@civ-clone/civ1-diplomacy/RuleIds';
import { TALKS_BY_ANY_UNIT } from './RuleSets';
import { TALKS_BY_ANY_UNIT_RULE } from './RuleIds';
import anyUnitMeets from './Rules/Unit/meetsAnyUnit';
import {
  FIRST_BUILD_DEFENDER_RULE as CIV1_FIRST_BUILD_DEFENDER_RULE,
  REPEAT_UNIT_RULE as CIV1_REPEAT_UNIT_RULE,
} from '@civ-clone/civ1-unit/RuleIds';
import {
  BEST_DEFENDER_FIRST,
  NEW_CITIES_BUILD_NOTHING,
  UNITS_DONT_REPEAT,
} from './RuleSets';
import {
  BEST_DEFENDER_FIRST_RULE,
  NO_FIRST_BUILD_RULE,
  NO_REPEAT_RULE,
} from './RuleIds';
import {
  getBestDefenderFirstRules,
  getNoFirstBuildRules,
  getNoRepeatRules,
} from './Rules/City/buildRules';
// civ-clone/web-renderer#1059
import { SETTLERS_WORK_TOGETHER } from './RuleSets';
import { SHARED_JOBS_RULE, SHARED_WORK_RULE } from './RuleIds';
import sharedWork from './Rules/Unit/sharedWork';
import { ruleSetStarts } from './ruleSetStarts';

export const register = (game: Game): void => {
  // The ids superseded are imported from their packages, so renaming one breaks this build rather than leaving both
  //  rules running. The sets before their rules, so each rule is switched as it arrives. Every set is on as it comes
  //  (civ-clone/web-renderer#1814), but new cities building nothing (Dom, 2026-12-09). A set of its own for each game,
  //  as a game may add to its sets.
  game.ruleSets.register(
    new RuleSet(
      ENHANCED,
      new RuleSet(
        HYDRO_PLANT_SITE,
        { supersedes: [CIV1_HYDRO_PLANT_SITE_RULE] },
        HYDRO_PLANT_SITE_RULE
      ),
      new RuleSet(
        BARBARIAN_LEADER_RANSOM,
        { supersedes: [CIV1_RANSOM_RULE] },
        RANSOM_RULE
      ),
      // Rules added to Civ1's, so nothing to supersede: switched off, v474.05's play is what is left.
      new RuleSet(OBSOLETE_BUILDS, ...OBSOLETE_BUILDS_RULES),
      // Only the human's capture: v474.05 already has a computer player choose again, as `civ1-city`'s rule does.
      new RuleSet(
        CAPTURED_CITY_BUILD,
        { supersedes: [CIV1_KEEP_BUILD_RULE] },
        CLEAR_CAPTURED_BUILD_RULE
      ),
      new RuleSet(
        POLLUTION_IN_EVERY_CITY,
        { supersedes: [CIV1_POLLUTION_RULE] },
        POLLUTION_RULE
      ),
      new RuleSet(
        BARBARIAN_CITY_BUILDS,
        { supersedes: [CIV1_RAIDERS_ONLY_RULE] },
        RAIDERS_ONLY_RULE
      ),
      new RuleSet(
        BARBARIAN_UPRISINGS,
        { supersedes: [CIV1_LAND_UPRISING_RULE] },
        LAND_UPRISING_RULE
      ),
      // civ-clone/web-renderer#960: two as play was, and two new.
      new RuleSet(
        UNITED_NATIONS_STOPS_COMPUTER_WARS,
        { supersedes: [CIV1_UNITED_NATIONS_PACIFIED_RULE] },
        UNITED_NATIONS_PACIFIED_RULE
      ),
      new RuleSet(
        EVEN_ADVANCE_STEALING,
        { supersedes: [CIV1_STEAL_RULE] },
        STEAL_RULE
      ),
      new RuleSet(
        SDI_DEFENSE_SPARES_CITIES,
        { supersedes: [CIV1_HALVE_CITIES_RULE] },
        HALVE_CITIES_RULE
      ),
      new RuleSet(
        DEFECTORS_STAY_VETERAN,
        { supersedes: [CIV1_START_AFRESH_RULE] },
        KEEP_VETERAN_RULE
      ),
      // civ-clone/web-renderer#959. On Chieftain, v474.05's rule holds the same build in a smaller set of cities:
      //  superseded, so a held build gives one reason, this one. With it on, `civ1-unit`'s rule that removes a size-1
      //  city for its Settlers is never reached, so it needn't be superseded too.
      new RuleSet(
        SETTLERS_WAIT_FOR_SIZE_TWO,
        { supersedes: [CIV1_CHIEFTAIN_SETTLERS_RULE] },
        SETTLERS_WAIT_RULE
      ),
      // civ-clone/web-renderer#1072
      new RuleSet(
        FIXED_RESEARCH_COSTS,
        { supersedes: [CIV1_COST_RULE] },
        TIERED_COST_RULE
      ),
      // civ-clone/web-renderer#1076: rules added to Civ1's, so nothing to supersede.
      new RuleSet(
        AGES,
        AGE_BY_TIER_RULE,
        AGES_JOINED_RULE,
        AGES_SETTLED_RULE,
        REACH_AGE_RULE,
        AGE_REACHED_RULE
      ),
      // civ-clone/web-renderer#1077
      new RuleSet(
        RESEARCH_COST_BY_AGE,
        {
          supersedes: [CIV1_RATE_MULTIPLIER_RULE, CIV1_CATCH_UP_RULE],
        },
        RATE_MULTIPLIER_BY_AGE_RULE,
        CATCH_UP_FROM_RENAISSANCE_RULE
      ),
      // civ-clone/web-renderer#973: today's count, so on to start with.
      new RuleSet(
        STARTING_ADVANCES_COUNT,
        { supersedes: [CIV1_ADVANCE_COUNT_RULE] },
        EVERY_ADVANCE_COUNT_RULE
      ),
      // civ-clone/web-renderer#1008: a choice can't start off, and a set switched off doesn't reach into one, so the set
      //  holds the one rule that answers with the level, and the choice beneath it only says which.
      new RuleSet(
        BARBARIAN_ACTIVITY,
        BARBARIAN_ACTIVITY_RULE,
        new RuleSet(
          BARBARIAN_ACTIVITY_LEVEL,
          { exclusive: true, default: DEFAULT_MEMBER },
          ...MEMBERS
        )
      ),
      // civ-clone/web-renderer#1029: today's railroads, so on to start with.
      new RuleSet(
        RAILROADS_IN_CITIES,
        {
          supersedes: [
            CIV1_NO_RAILROAD_IN_CITIES_RULE,
            CIV1_RAILROAD_MOVEMENT_RULE,
          ],
        },
        RAILROAD_IN_CITIES_RULE,
        RAILROAD_ON_BOTH_SQUARES_RULE
      ),
      // civ-clone/web-renderer#1134: today's railroads, for everyone, so on to start with (Dom, 2026-12-06).
      new RuleSet(
        RAILROADS_FOR_EVERYONE,
        { supersedes: [CIV1_RAILROAD_BY_HAND_RULE] },
        RAILROAD_FOR_EVERYONE_RULE
      ),
      // civ-clone/web-renderer#1059: rules added to Civ1's, so nothing to supersede. On to start with (Dom, 2026-12-28).
      new RuleSet(SETTLERS_WORK_TOGETHER, SHARED_JOBS_RULE, SHARED_WORK_RULE),
      // civ-clone/web-renderer#847: rules added to Civ1's, so nothing to supersede. Not a Civ1 rule, but on to start
      //  with (Dom, 2026-12-05).
      new RuleSet(COASTAL_WONDERS, ...Object.values(COASTAL_WONDER_RULES)),
      // civ-clone/web-renderer#1307: today's special resources, rolled at random, so on to start with (Dom,
      //  2026-12-06). civ1-world's own rules, which it no longer registers, in place of its patterned ones.
      new RuleSet(
        RANDOM_SPECIAL_RESOURCES,
        { supersedes: [PATTERNED_FEATURES, PATTERNED_TERRAIN_CHANGED] },
        ...Object.keys(FEATURE_RULES),
        FOREST_TO_PLAINS,
        TO_FOREST,
        TO_GRASSLAND,
        WARMED
      ),
      // civ-clone/web-renderer#1630: today's huts, placed at random, so on to start with (Dom, 2026-12-06).
      //  civ1-goody-hut's own rules, which it no longer registers, in place of its patterned one.
      new RuleSet(
        RANDOM_HUTS,
        { supersedes: [PATTERNED_HUTS_RULE] },
        RANDOM_HUTS_RULE,
        ...Object.values(DISTRIBUTION_RULES)
      ),
      // civ-clone/web-renderer#655: today's odds, any outcome a hut can give, each as likely, so on to start with (Dom,
      //  2026-12-06). civ1-goody-hut's own rules, which it no longer registers, in place of its four slots.
      new RuleSet(
        ANY_HUT_OUTCOME,
        { supersedes: Object.values(SLOT_RULES) },
        ...Object.values(ANY_OUTCOME_RULES)
      ),
      // civ-clone/web-renderer#150: no city disasters, as the game had none before, on to start with, in place of
      //  v474.05's (civ1-city-disaster's).
      new RuleSet(
        NO_CITY_DISASTERS,
        { supersedes: DISASTER_RULES },
        NO_DISASTER_RULE
      ),
      // civ-clone/web-renderer#174: the computer players build their own Wonders, as they always have, on to start
      //  with (Dom, 2026-12-07), in place of v474.05's, who are given theirs and build none (civ1-wonder's).
      new RuleSet(
        COMPUTER_PLAYERS_BUILD_WONDERS,
        { supersedes: [COMPUTER_WONDER_RULE, COMPUTER_BUILDS_NO_WONDER_RULE] },
        NO_COMPUTER_WONDER_RULE
      ),
      // civ-clone/web-renderer#174: a computer player settling up against a person's city keeps 4 squares off, on to
      //  start with (Dom, 2026-12-07), in place of v474.05's, which settles as near as 2 (simple-ai-client's). The
      //  rule is simple-ai-client's own, which it leaves for a rule set to register.
      new RuleSet(
        CROWDING_KEEPS_CITY_SPACING,
        { supersedes: [CROWDS_PERSON_RULE] },
        CROWDS_PERSON_SPACED_RULE
      ),
      // civ-clone/web-renderer#125: an empire splits when it outranks whoever took its capital, a person's too, on to
      //  start with (Dom, 2026-12-07), in place of v474.05's, where only a computer player's does, when it outranks
      //  the person playing (civ1-game-end's).
      new RuleSet(
        CIVIL_WAR_BY_CAPTOR,
        { supersedes: CIVIL_WAR_WHOSE_RULES },
        CIVIL_WAR_OUTRANKS_CAPTOR_RULE
      ),
      // civ-clone/web-renderer#1670: upkeep charged to everyone. Off to start with (Dom, 2026-12-29; it was on from
      //  2026-12-08), so that the computer players have the gold to be a challenge. A rule added to
      //  civ1-city-improvement's, which charges only the person playing as v474.05 does, so nothing to supersede.
      new RuleSet(
        COMPUTER_PLAYERS_PAY_UPKEEP,
        { enabled: false },
        EVERYONE_PAYS_UPKEEP_RULE
      ),
      // civ-clone/web-renderer#1646: today's random starting advances, so on to start with (Dom, 2026-12-08), in place
      //  of v474.05's help for the poorer starts (civ1-player's). The rule is civ1-science's own, which it no longer
      //  registers.
      new RuleSet(
        RANDOM_STARTING_ADVANCES,
        { supersedes: [START_HANDICAP_RULE] },
        STARTING_ADVANCES_RULE
      ),
      // civ-clone/web-renderer#1746: today's meeting with a leader, so on to start with (Dom, 2026-12-08). It only
      //  stands in the place of civ1-diplomacy's rule: without the Diplomat's request noted, the meeting is held as
      //  any other.
      new RuleSet(
        DIPLOMATS_MEET_AS_AT_BORDERS,
        { supersedes: [DIPLOMAT_AUDIENCE_RULE] },
        DIPLOMAT_MEETING_RULE
      ),
      // civ-clone/web-renderer#733: ours, and on to start with (Dom, 2026-12-08). A rule added to the meetings
      //  there are, so nothing to supersede.
      new RuleSet(TALKS_BEFORE_AN_EMPTY_CITY, TALKS_BEFORE_AN_EMPTY_CITY_RULE),
      // civ-clone/web-renderer#1811: contact by any unit, as play was, so on to start with (Dom, 2026-12-11). Stands in
      //  the place of civ1-diplomacy's v474.05 rule, where only a land unit on land makes contact.
      new RuleSet(
        CONTACT_BY_ANY_UNIT,
        { supersedes: [CONTACT_ON_LAND_RULE] },
        CONTACT_BY_ANY_UNIT_RULE
      ),
      // civ-clone/web-renderer#1811: talks by any unit, on to start with (Dom, 2026-12-11). Stands in the place of both
      //  of civ1-diplomacy's v474.05 rules, where only a land unit on land meets a unit on land that isn't an aircraft.
      new RuleSet(
        TALKS_BY_ANY_UNIT,
        { supersedes: [MEETS_ON_LAND_RULE, MEETS_NEIGHBOURS_RULE] },
        TALKS_BY_ANY_UNIT_RULE
      ),
      // civ-clone/web-renderer#1797: ours, and on to start with (Dom, 2026-12-09). Stands in the place of
      //  civ1-diplomacy's rule that an audience leaves the meeting clock as it was.
      new RuleSet(
        AUDIENCES_RESTART_CLOCK,
        { supersedes: [CIV1_RESTARTS_CLOCK_RULE] },
        AUDIENCE_RESTARTS_CLOCK_RULE
      ),
      // civ-clone/web-renderer#1813: the build options that were a browser's, as rules saved with the game. A new city
      //  starts on a defender, as v474.05's does, unless this is switched on (Dom, 2026-12-09).
      new RuleSet(
        NEW_CITIES_BUILD_NOTHING,
        {
          enabled: false,
          supersedes: [
            CIV1_FIRST_BUILD_DEFENDER_RULE,
            BEST_DEFENDER_FIRST_RULE,
          ],
        },
        NO_FIRST_BUILD_RULE
      ),
      // civ-clone/web-renderer#1908: the best defender first, Spearmen with Bronze Working, as play was, so on to start
      //  with (Dom, 2026-12-10). Stands in the place of civ1-unit's v474.05 three; `NEW_CITIES_BUILD_NOTHING` stands in
      //  the place of both.
      new RuleSet(
        BEST_DEFENDER_FIRST,
        { supersedes: [CIV1_FIRST_BUILD_DEFENDER_RULE] },
        BEST_DEFENDER_FIRST_RULE
      ),
      // And a city asks after each unit, as play was, unless this is switched off, when it builds the same unit again,
      //  as v474.05's does.
      new RuleSet(
        UNITS_DONT_REPEAT,
        { supersedes: [CIV1_REPEAT_UNIT_RULE] },
        NO_REPEAT_RULE
      )
    )
  );

  // For saves made before a game with all of these off said so (civ-clone/web-renderer#2432).
  game.ruleSets.recordStarts(
    ENHANCED,
    '@civ-clone/civ1-enhanced',
    ruleSetStarts
  );

  game.rules.register(
    // civ-clone/web-renderer#1813
    ...getNoFirstBuildRules(),
    // civ-clone/web-renderer#1908
    ...getBestDefenderFirstRules(game.cityBuilds, game.clients),
    ...getNoRepeatRules(),
    // civ-clone/web-renderer#1746
    ...diplomatMeeting(),
    ...negotiationRestartsClock(),
    // civ-clone/web-renderer#733
    ...emptyCityMeeting(game),
    // civ-clone/web-renderer#1811
    ...anyUnitMakesContact(game),
    ...anyUnitMeets(game),
    // civ-clone/web-renderer#1059
    ...sharedWork(game.units),
    ...cityBuild(game),
    ...cityCaptured(game),
    ...cityProcessYield(game),
    ...playerResearchComplete(game),
    ...turnStart(game),
    ...getNoComputerWonderRules(),
    ...crowdingKeepsSpacing(
      game.difficulty,
      game.clients,
      game.playerResearch,
      game.rules,
      game.cities,
      game.terrainFeatures
    ),
    ...getNoDisasterRules(),
    // civ-clone/web-renderer#125
    ...civilWarOutranksCaptor(game),
    // civ-clone/web-renderer#1670
    ...everyonePaysUpkeep(),
    ...unitDestroyed(game),
    // civ-clone/web-renderer#960
    ...playerPacified(game),
    ...unitTechnologyStolen(game),
    ...unitDetonated(game),
    ...unitTransferred(game),
    // civ-clone/web-renderer#959
    ...cityHold(game),
    // What a city can no longer build for other reasons than a discovery: as it happens (civ-clone/web-renderer#965).
    ...cityLostImprovements(game),
    ...cityGainedImprovements(game),
    // civ-clone/web-renderer#1072
    ...researchCost(game),
    // civ-clone/web-renderer#1076
    ...researchAge(game),
    // civ-clone/web-renderer#1077
    ...rateByAge(game),
    // civ-clone/web-renderer#973
    ...advanceCount(),
    // civ-clone/web-renderer#1008
    ...barbarianActivity(game),
    // civ-clone/web-renderer#1029
    ...railroadsInCities(game),
    // civ-clone/web-renderer#1134
    ...railroadsForEveryone(),
    // civ-clone/web-renderer#1307: on the game’s own feature registry, drawing from the random source they always have.
    ...randomFeatures(game.terrainFeatures),
    ...getRandomFeatureRules(game.terrainFeatures),
    // civ-clone/web-renderer#1630: on the game's own registries and random source, as civ1-goody-hut registered them.
    ...randomHuts(game.goodyHuts, game.rules),
    ...hutDistribution(game.goodyHuts, game.rng),
    // civ-clone/web-renderer#655
    ...anyHutOutcomes(
      game.playerResearch,
      game.cities,
      game.rules,
      game.playerTreasuries,
      game.rng
    ),
    // civ-clone/web-renderer#1646: on the game's own research and random source, as civ1-science registered it. This
    //  package loads before civ1-science, and the rule's low priority runs it once a player has its research.
    ...randomStartingAdvances(game.playerResearch, game.rng)
  );

  // The entries for the Hydro Plant's site rule and the coastal Wonders' rules, which are written by hand: each in force
  //  while its rule is on, as the civilopedia and the reasons a city can't build something follow the rule with the
  //  entry's id.
  game.requirements.add(null, ...describedRequirements);
};

// The plugin loader imports each package for this side effect, as it does `registerRules` elsewhere.
register(defaultGame);

export default register;
