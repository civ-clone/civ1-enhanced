# civ1-enhanced

Rules that change Civilization I's, each in a rule set a new game can switch (civ-clone/web-renderer#954). For the
rules below, the `civ1-*` packages play as v474.05 does and this one holds the departures from it, so that a game
without it loaded, or with its sets switched off, plays them as v474.05. Other departures from v474.05 are still inside
the `civ1-*` packages (see the survey on civ-clone/web-renderer#954), and move here one at a time.

Every set is beneath `civ1-enhanced` (`RuleSets.ENHANCED`), which a setup window can draw as one three-state checkbox.
A set that `supersedes` a Civ1 rule takes its place while the set is on, and gives it back when switched off, without
the Civ1 package knowing (`@civ-clone/core-rule`'s `RuleSet`). One whose Civ1 package is not loaded is only an orphan,
which `validate()` shows and does not block on.

The ids it supersedes are imported from each Civ1 package's `RuleIds`, so a rule renamed there breaks this package's
build rather than leaving both rules running. Its own rule ids are exported the same way, from `RuleIds.ts`.

## Additional civilizations

This package no longer loads any civilizations. The twelve the original does not have (Sioux, Inca, Brazilian, Malian,
Kongo, Ethiopian, Viking, Khmer, Indonesian, Japanese, Australian and Chukchi) are the Civilizations add-on's, in
`civ-clone/plugin-civilizations` (civ-clone/web-renderer#2298), which a game of these rules has ticked unless the player
clears it. The original's fourteen are `@civ-clone/civ1-civilization`'s.

## Rule sets

Where a rule below says "the human", that is every player whose seat is not played by the computer (`civ1-difficulty`'s
`isHuman`: a player with a client, none of them an `AIClient`), each counting as v474.05's one human. In a game with
no such seat (all computer players, or a game only watched), the v474.05 pollution and uprising rules never fire, so
switching those sets off there means no pollution and no uprisings at all, and the United Nations stops no war.

- `civ1-enhanced:hydro-plant-site` (`HYDRO_PLANT_SITE`): `civ1-enhanced:city/build/hydro-plant-site`
  lets a city build a Hydro Plant with Mountains or a River on its own square as well as next to it, as the manual's
  "on or near" has it. Supersedes `civ1-city-improvement:city/build/hydro-plant-site`, which, as v474.05, looks only
  at the eight squares around the city. Its `requirements` entry (`Requirements.hydroPlantSite`, condition
  `civ1-enhanced:mountains-or-river-on-or-nearby`) likewise takes the place of `civ1-city-improvement`'s while it is on.
- `civ1-enhanced:barbarian-leader-ransom` (`BARBARIAN_LEADER_RANSOM`), on to start with:
  `civ1-enhanced:unit/destroyed/ransom` pays a civilization 100 gold for a barbarian leader it kills however he dies,
  in a stack that another unit defended too (civ-clone/web-renderer#171), through `civ1-barbarians`' `lib/ransom`, so
  `barbarians:ransom` is emitted as before. Supersedes `civ1-barbarians:unit/defeated/ransom`, which, as v474.05, pays
  only for a leader who defends and loses.
- `civ1-enhanced:obsolete-builds` (`OBSOLETE_BUILDS`), on to start with: a city stops building what it can no longer
  build, as that happens, and its player chooses again (civ-clone/web-renderer#693, #965). Rules added to Civ1's, so
  it supersedes nothing: switched off, a city finishes the build, as v474.05's does. Each drops a build only for its
  own reason, read from the game's `requirements` (a build whose refusals include the id of an entry naming what
  happened), so a plugin's entries count and a build refused for any other reason, such as one a city kept when the
  human captured it, is left:
  - `civ1-enhanced:player/research-complete/revalidate-builds`: a discovery that makes the build obsolete (an
    `obsoletedBy` entry naming the advance), as Gunpowder does Spearman.
  - `civ1-enhanced:city-improvement/sold/drop-builds-that-needed-it`, `…:unit/city-sabotaged/…` and
    `…:city/process-yield/…`: the city loses an improvement the build needs (a `requires` entry naming it), sold,
    sabotaged or not paid for. The `…/note-improvements` rules note what a city has at `High`, and the
    `…/drop-builds-that-needed-them` rules compare at `Low`. A city destroyed, however it happens, drops nothing, and a
    Wonder is never counted as lost: one lost with its city was still built, as v474.05 has it.
  - `civ1-enhanced:city/building-complete/drop-excluded-builds` and `…:city/captured/drop-excluded-builds`: the player
    completes, or takes a city with, something that excludes the build (an `excludedBy` entry naming it, such as
    `civ1-wonder`'s Hoover Dam entries for the plants). The captured city's own build is `CAPTURED_CITY_BUILD`'s.
- `civ1-enhanced:captured-city-build` (`CAPTURED_CITY_BUILD`), on to start with:
  `civ1-enhanced:city/captured/clear-build` clears what a city the human captures was building, so the human chooses
  at their own price (civ-clone/web-renderer#670, #500), through `civ1-city`'s `lib/capturedBuild`. Supersedes
  `civ1-city:city/captured/keep-build`, which, as v474.05, leaves the human building the item, from no shields, at
  their own price. A computer player that takes a city chooses again either way, as v474.05's does
  (`civ1-city:city/captured/clear-build`).
- `civ1-enhanced:pollution-in-every-city` (`POLLUTION_IN_EVERY_CITY`), on to start with:
  `civ1-enhanced:city/process-yield/pollution` rolls for pollution in every city (civ-clone/web-renderer#32), through
  `civ1-city-improvement`'s `lib/pollute`. Supersedes `civ1-city-improvement:city/process-yield/pollution`, which, as
  v474.05, rolls only in the human's cities.
- `civ1-enhanced:barbarian-city-builds` (`BARBARIAN_CITY_BUILDS`), on to start with:
  `civ1-enhanced:city/build/raiders-only` lets a barbarian city build any land unit that attacks, other than Settlers,
  Diplomats and Caravans, that at least two civilizations can build (civ-clone/web-renderer#27). Supersedes
  `civ1-barbarians:city/build/raiders-only`, which, as v474.05, builds a Warrior while the barbarians have no unit,
  then Swordmen, and Knights once anyone has Explosives.
- `civ1-enhanced:barbarian-uprisings` (`BARBARIAN_UPRISINGS`), on to start with:
  `civ1-enhanced:turn/start/land-uprising` lets an uprising break out near any civilization's city
  (civ-clone/web-renderer#27), through `civ1-barbarians`' `lib/landUprising`, so `barbarians:uprising` is emitted as
  before. Supersedes `civ1-barbarians:turn/start/land-uprising`, which, as v474.05, lets only the human's cities rise.
- `civ1-enhanced:united-nations-stops-computer-wars` (`UNITED_NATIONS_STOPS_COMPUTER_WARS`), on to start with:
  `civ1-enhanced:player/pacified/united-nations` pacifies every other leader towards the owner of the United Nations,
  a computer player's too, so two computer players that meet don't go to war with its owner (civ-clone/web-renderer#30).
  Supersedes `civ1-wonder:player/pacified/united-nations`, which, as v474.05, pacifies a computer player's leader only
  towards a human owner. The Great Wall's rule is v474.05's in either case, and stops computer players going to war
  with its owner (civ-clone/web-renderer#960).
- `civ1-enhanced:even-advance-stealing` (`EVEN_ADVANCE_STEALING`), on to start with:
  `civ1-enhanced:unit/technology-stolen/steal` has a Diplomat take any advance it can, each as likely as the next
  (civ-clone/web-renderer#58), through `civ1-unit`'s `lib/stealAdvance`. Supersedes
  `civ1-unit:unit/technology-stolen/steal`, which, as v474.05, walks its list of advances from a random one and takes
  the first it can, so an advance after a run the thief knows is likelier.
- `civ1-enhanced:sdi-defense-spares-cities` (`SDI_DEFENSE_SPARES_CITIES`):
  `civ1-enhanced:unit/detonated/halve-cities` spares a city with SDI Defense its size as well as its units under a
  nuclear attack, as players commonly believe and Civ2 has it (civ-clone/web-renderer#129). Supersedes
  `civ1-unit:unit/detonated/halve-cities`, which, as v474.05, halves it all the same. Fallout still lands around it.
- `civ1-enhanced:defectors-stay-veteran` (`DEFECTORS_STAY_VETERAN`):
  `civ1-enhanced:unit/transferred/keep-veteran` lets a unit that changes sides, bribed or with a city, keep its veteran
  status, through `civ1-unit`'s `lib/startAfresh`; it is still unfortified, with no moves and its fuel full. Supersedes
  `civ1-unit:unit/transferred/start-afresh`, which, as v474.05, starts it afresh as a new unit, no veteran.
- `civ1-enhanced:settlers-wait-for-size-two` (`SETTLERS_WAIT_FOR_SIZE_TWO`), on to start with:
  `civ1-enhanced:city/hold/settlers-until-size-two` holds Settlers in a city of size 1 until it is size 2, at every
  level and however many cities its player has (civ-clone/web-renderer#959): the build stays chosen, its shields go on
  adding up, and it is completed the first turn the city is size 2, which the Settlers take it back to. A city that
  can never grow goes on adding shields to a build it can't finish. A `Hold` rule (`@civ-clone/core-city-build`), so
  `CityBuild#held()` gives its id from the moment a size-1 city chooses Settlers, before they are paid for, until it
  is size 2. Supersedes `civ1-unit:city/hold/chieftain-settlers`, v474.05's, which holds them only on Chieftain; on
  the other levels v474.05 builds them, the player's only city keeping its citizen and any other removed, the
  Settlers staying on its square (`civ1-unit`'s `city/building-complete/settlers-shrink-city`, which never sees a
  size-1 city while this set is on). Before this set, a size-1 city was destroyed by its Settlers, which went with it,
  at every level.
- `civ1-enhanced:fixed-research-costs` (`FIXED_RESEARCH_COSTS`), on to start with: `civ1-enhanced:research/cost/by-tier`
  costs each advance a fixed weight by its tier times the rate, however many advances its player knows
  (civ-clone/web-renderer#1072), so a beeline to The Republic that skips the dead ends costs what learning steadily
  does, while learning all 67 advances costs the same 2,278 steps times the rate as before. The tiers
  (`ResearchTiers.ts`) band the advances by how many advances each needs in its whole tree, read from the game's
  `requires` entries when the first cost is asked for, with weights 4, 12, 23, 33, 40, 47, 55 and 62
  (`@civ-clone/base-science-research-tiered-cost`, whose `check` the tests run). The rate is `civ1-science`'s
  (difficulty, catch-up, doubled from AD) without the human's floor of 11 - advances a step. Future Technology has no
  tier and costs what it does by `civ1-science`'s rule. Supersedes `civ1-science:research/cost/by-advances-known`,
  v474.05's, where an advance costs the advances known, plus one, times the rate.
- `civ1-enhanced:ages` (`AGES`), on to start with: each civilization moves through eight ages as it learns, one for
  each research tier (civ-clone/web-renderer#1076): Ancient, Classical, Medieval, Renaissance, Industrial, Electric,
  Modern and Space (`Ages.ts`). Its age is that of the latest tier it knows an advance of, and the first knowing none
  (`civ1-enhanced:research/age/by-tier`, an `AgeOf` rule from `@civ-clone/base-science-age`), so nothing is saved
  for it. The first advance it gains of a later tier, however it is gained, starts that age
  (`civ1-enhanced:research/complete/reach-age`, after `civ1-science`'s rule tells of the advance), and
  `civ1-enhanced:player/age-reached/emit` tells the engine's listeners (`player:age-reached`, with the player's
  research, the age and the one before). An advance that jumps a civilization over an age starts only the later one.
  A civilization added, as the game is set up or when one comes back part-way through a turn with the advances it
  inherits, starts no age with what it is given until the next turn starts (`civ1-enhanced:player/added/hold-ages`,
  `civ1-enhanced:turn/start/settle-ages`, `lib/joining`). Rules added to Civ1's, so it
  supersedes nothing, and can be on with the fixed research costs or without them.
- `civ1-enhanced:research-cost-by-age` (`RESEARCH_COST_BY_AGE`), on to start with: the rate of research cost follows
  the player's age (civ-clone/web-renderer#1077) in place of `civ1-science`'s doubling from AD
  (`civ1-science:research/rate-multiplier/doubled-from-ad`): 0.5, 0.65, 0.83, 1.08, 1.39, 1.80, 2.32 and 3 from the
  first age to the eighth (`AgeResearchRates.ts`), so a rush into a later age makes every advance after it dearer, the
  ones left behind too (`civ1-enhanced:research/rate-multiplier/by-age`). Its catch-up applies to a player from its own
  Renaissance, in place of to everyone from AD (`civ1-enhanced:research/catch-up/from-renaissance`, superseding
  `civ1-science:research/catch-up/from-ad`). The age is the latest research tier the player knows an advance of,
  worked out from the tiers, so it holds with the ages switched off too, and with either research cost. An advance's
  cost follows the player's age as it is worked out each turn, so the advance that starts an age is priced at the one
  before. With only one of its two rules switched on, the other is v474.05's. Learning every advance in order costs 4,203 steps times
  the rate by `civ1-science`'s cost, and 4,191 with the fixed research costs, before catch-up: about what a game
  reaching AD at its 25th advance pays today (4,256). The human's floor of 11 - advances a step stays with
  `civ1-science`'s cost, before the multiplier, as it was before the doubling. Costs are rounded to whole bulbs.
- `civ1-enhanced:starting-advances-count` (`STARTING_ADVANCES_COUNT`), on to start with: the advances a civilization
  started with, or inherited when it came back, count towards its research costs, its power ranking and its chance of
  pollution, as every advance it knows does (`civ1-enhanced:research/advance-count/every-advance-known`,
  civ-clone/web-renderer#973), as the game has always counted them. It takes the place of
  `civ1-science:research/advance-count/gained-in-play`, v474.05's `tech_count`, which counts only those gained in play:
  with this set off, the 0 to 3 random advances each civilization starts with neither make its research dearer nor
  raise its ranking.
- `civ1-enhanced:barbarian-activity` (`BARBARIAN_ACTIVITY`): how active the barbarians are,
  chosen from `civ1-enhanced:barbarian-activity/level` (`BARBARIAN_ACTIVITY_LEVEL`), a choice of Dormant, Sporadic,
  Active (the default) and Fierce, or one drawn by the difficulty level (civ-clone/web-renderer#1008). Its rule,
  `civ1-enhanced:barbarians/activity` (`BARBARIAN_ACTIVITY_RULE`), answers `civ1-barbarians`' activity level
  (`Activity`, `lib/activity`) with the level's numbers (`BarbarianActivities.ts`); the choice's members
  (`…/level/dormant` to `…/level/fierce`, and `…/level/random`) only say which. A choice can't start switched off,
  and switching a set off doesn't reach into a choice, so with this set off (or the parent) nothing answers and the
  barbarians are v474.05's whatever level is chosen. Rules added to Civ1's, so it supersedes nothing.

  |                                      | Dormant | Sporadic       | Active    | Fierce                |
  | ------------------------------------ | ------- | -------------- | --------- | --------------------- |
  | First barbarians, turn (5 − level) × | never   | 33             | 30        | 27                    |
  | Sea landings, every                  | never   | 16th turn      | 8th turn  | 8th turn              |
  | Raiders at sea, one more every       |         | 200 turns      | 150 turns | 100 turns, and 1 more |
  | Uprisings                            | never   | half as likely |           | 1 unit more           |

  Active is v474.05's numbers exactly (`CLASSIC_ACTIVITY`). Each step is about as far as Civilization II moves its own
  from one level to the next: its onset moves by 3 a level, its raids come every 16th turn at its second level and every
  8th above it, its raiders grow by one every 250 − 50 × level turns, and its highest level adds one more. The raiders
  at sea are never more than the 3 a Frigate holds with their leader, and the ship is a Frigate whenever there are 3.
  At Dormant a goody hut still releases a horde, as at Civilization II's lowest level. The score doesn't count
  barbarians, at any level.

  The level drawn (`lib/barbarianActivity`'s `drawnLevel`) is drawn the first time it's asked for, from the game's
  random numbers, by the difficulty level as Civilization II draws its own, Civ1's five levels taken by their place:
  Dormant or Sporadic on Chieftain, Sporadic or Active on Lord, and Sporadic, Active or Fierce from Prince to Emperor,
  each as likely as the others. It's kept in a `PendingEffect` (`civ1-enhanced:barbarian-activity`, no target) in the
  game's pending effects, so a save keeps it, and a game that never chooses it draws and keeps nothing.

- `civ1-enhanced:railroads-in-cities` (`RAILROADS_IN_CITIES`), on to start with: Settlers may build a Railroad on a
  city's square (`civ1-enhanced:tile-improvement/build-on-city-square/railroad`), and a land unit moves for nothing only
  between two squares that both have a Railroad (`civ1-enhanced:unit/movement-cost/railroad-on-both-squares`), as the
  game always has (civ-clone/web-renderer#1029). It takes the place of `civ1-unit`'s
  `civ1-unit:tile-improvement/build-on-city-square/no-railroad` and `civ1-unit:unit/movement-cost/railroad`: with this
  set off, as in v474.05, a city takes no Railroad, and a train runs for nothing from a Railroad to any square with a
  Road, so into a city and off the end of the line, and out of a city for a road move. Switching it off keeps the
  Railroads cities already have, with their yield and free movement: v474.05 never has one to lose.
- `civ1-enhanced:coastal-wonders` (`COASTAL_WONDERS`), on to start with: only a coastal city can build the Colossus,
  the Lighthouse, Magellan's Expedition or Darwin's Voyage, one `Build` rule each (`COASTAL_WONDER_RULES`), each with a
  described requirement of civ1-unit's coastal city (civ-clone/web-renderer#847). They add to Civ1's rules, so the set
  supersedes nothing: with it off, as in v474.05, any city can build them. A city already building one inland when the
  set comes on finishes it.
- `civ1-enhanced:railroads-for-everyone` (`RAILROADS_FOR_EVERYONE`), on to start with: every unit moves for nothing
  along a railroad, a computer player's and one on a GoTo or a road order too
  (`civ1-enhanced:unit/free-railroad-move/everyone`), as the game always has (civ-clone/web-renderer#1134). It takes the
  place of `civ1-unit`'s `civ1-unit:unit/free-railroad-move/human-by-hand`: with this set off, as in v474.05, only the
  human's units moved by hand go for nothing, and every other unit pays a road move for each step.
- `civ1-enhanced:settlers-work-together` (`SETTLERS_WORK_TOGETHER`), on to start with: Settlers on a tile doing the same
  job put their work together, so two finish it in half the time (civ-clone/web-renderer#1059), as Civilization II's do.
  `civ1-enhanced:unit/shared-job/terrain-work` says which jobs (roads, irrigation, mines, clearing and the rest, not
  sleeping, fortifying or pillaging), and `civ1-enhanced:unit/shared-work` has the work shared (`@civ-clone/core-unit`'s
  `SharedJob` and `SharedWork`). Computer players, and a person's automated Settlers, help with a long job where that's
  worth more than one of their own. What's done stays with whoever is still at the job, so help that leaves never slows
  it, where Civilization II's workers take what they hold with them. Rules added to Civ1's, so it supersedes nothing: switched off, as in v474.05, each
  does the whole job itself, and the rest stop once one has done it.
- `civ1-enhanced:random-special-resources` (`RANDOM_SPECIAL_RESOURCES`), on to start with: each terrain rolls for its
  special resource as it is made, a Grassland or River for its Shield, and a square's special follows it when Settlers
  change its terrain, as the game always has (civ-clone/web-renderer#1307). Its members are `civ1-world`'s own rules,
  which `civ1-world` no longer registers: the rolls (`civ1-world:terrain/feature/…`, `FEATURE_RULES`) and the rules
  that carry a special onto the new terrain (`FOREST_TO_PLAINS`, `TO_FOREST`, `TO_GRASSLAND`). It takes the place of
  `civ1-world`'s `civ1-world:world/built/patterned-features` and `civ1-world:terrain-changed/patterned-features`: with
  this set off, as in v474.05, a square's special and a Grassland's Shield are worked out from where the square is, the
  specials by a seed drawn for the game and saved with the world, and nothing is rolled. Switching it off part-way
  through a game leaves the features already rolled, until a square's terrain changes.
- `civ1-enhanced:computer-players-build-wonders` (`COMPUTER_PLAYERS_BUILD_WONDERS`), on to start with: the computer
  players build their own Wonders, as the game always has (civ-clone/web-renderer#174). It takes the place of
  `civ1-wonder`'s `civ1-wonder:turn/start/computer-wonder` and `civ1-wonder:city/build/computer-builds-none`: with this
  set off, as in v474.05, a computer player's city can't build a Wonder while a person is playing, and each turn one
  of their cities may be given one instead, the more often the higher the level. `civ1-enhanced:turn/start/no-computer-wonder`, a rule that
  does nothing, holds the set in force.
- `civ1-enhanced:crowding-keeps-city-spacing` (`CROWDING_KEEPS_CITY_SPACING`), on to start with: a computer player
  that settles up against the city of a person who knows more advances keeps 4 squares off, a square less than its
  cities otherwise keep (civ-clone/web-renderer#174). Its member is `simple-ai-client`'s own
  `simple-ai-client:player/settles-here/person-ahead-spaced`, which `simple-ai-client` leaves for a rule set to
  register. It takes the place of `simple-ai-client:player/settles-here/person-ahead`: with this set off, as in
  v474.05, they settle as near as 2 squares, on a site the better the nearer it is.
- `civ1-enhanced:civil-war-by-captor` (`CIVIL_WAR_BY_CAPTOR`), on to start with: an empire splits in civil war when it
  outranks whoever took its capital, a person's empire too, as the manual has it (civ-clone/web-renderer#125):
  `civ1-enhanced:civil-war/outranks-captor`, a `base-civil-war` `CivilWar` rule. It takes the place of
  `civ1-game-end:civil-war/computer-player` and `civ1-game-end:civil-war/outranks-the-person`
  (`civ1-game-end`'s `CIVIL_WAR_WHOSE_RULES`): with this set off, as in v474.05, only a computer player's empire splits,
  and only when it outranks the person playing, whoever took the capital. The barbarians have no rating, so an empire
  always outranks them. The other conditions are `civ1-game-end`'s either way: the Palace city, taken by conquest, of
  an empire of more than 4 cities.
- `civ1-enhanced:computer-players-pay-upkeep` (`COMPUTER_PLAYERS_PAY_UPKEEP`), off to start with: computer players pay
  their city improvements' upkeep each turn, as a person does, and as they did by default up to 0.1.33
  (civ-clone/web-renderer#1670): `civ1-enhanced:player/pays-upkeep/everyone`, a `civ1-city-improvement` `PaysUpkeep`
  rule. It supersedes nothing: it adds to `civ1-city-improvement:player/pays-upkeep/person`, and anyone a `PaysUpkeep`
  rule says pays, pays. With this set off, as in v474.05, only the person playing is charged: a computer player's
  improvements cost it nothing, so it is never made to sell one, and its build priorities stop weighing upkeep.
- `civ1-enhanced:random-starting-advances` (`RANDOM_STARTING_ADVANCES`), on to start with: each civilization starts
  with up to three advances picked at random, as the game always has (civ-clone/web-renderer#1646):
  `civ1-science:player/added/starting-advances`, civ1-science's own rule, which it no longer registers. It supersedes
  `civ1-player:players/seated/start-handicap`: with this set off, as in v474.05, nobody starts with a random advance,
  and each civilization on a poorer start than the best is given a second Settlers when more than 3 points behind, then
  an advance for each point still behind. The Barbarians, a civilization coming back and a civil war's rebels get
  neither, as before.
- `civ1-enhanced:new-cities-build-nothing` (`NEW_CITIES_BUILD_NOTHING`), off to start with: a new city starts on
  nothing, and its player chooses (civ-clone/web-renderer#1813): `civ1-enhanced:city/created/no-first-build`. It
  supersedes `civ1-unit:city/created/first-build-defender`: with this set off, as in v474.05, a person's new city starts
  on a defender, Warriors (Militia), Musketmen with Gunpowder or Riflemen with Conscription.
- `civ1-enhanced:units-dont-repeat` (`UNITS_DONT_REPEAT`), on to start with: a city that finishes a unit asks its
  player what to build next, as play was (civ-clone/web-renderer#1813): `civ1-enhanced:city/building-complete/no-repeat`.
  It supersedes `civ1-unit:city/building-complete/repeat-unit`: with this set off, as in v474.05, a person's city
  builds the same unit again, whatever it is, while it can.
