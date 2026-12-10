import {
  FIRST_BUILD_DEFENDER_RULE as CIV1_FIRST_BUILD_DEFENDER,
  REPEAT_UNIT_RULE as CIV1_REPEAT_UNIT,
} from '@civ-clone/civ1-unit/RuleIds';
import {
  BEST_DEFENDER_FIRST,
  NEW_CITIES_BUILD_NOTHING,
  UNITS_DONT_REPEAT,
} from '../RuleSets';
import {
  BEST_DEFENDER_FIRST_RULE,
  NO_FIRST_BUILD_RULE,
  NO_REPEAT_RULE,
} from '../RuleIds';
import { Musketman, Spearman, Warrior } from '@civ-clone/civ1-unit/Units';
import AIClient from '@civ-clone/core-ai-client/AIClient';
import Advance from '@civ-clone/core-science/Advance';
import Created from '@civ-clone/core-city/Rules/Created';
import Gunpowder from '@civ-clone/base-science-advance-gunpowder/Gunpowder';
import loadGame, { buildWorld } from './lib/loadGame';
import { Build, IBuildCriterion } from '@civ-clone/core-city-build/Rules/Build';
import Buildable from '@civ-clone/core-city-build/Buildable';
import City from '@civ-clone/core-city/City';
import Client from '@civ-clone/core-client/Client';
import Criterion from '@civ-clone/core-rule/Criterion';
import Effect from '@civ-clone/core-rule/Effect';
import AdvanceRegistry from '@civ-clone/core-science/AdvanceRegistry';
import BronzeWorking from '@civ-clone/base-science-advance-bronzeworking/BronzeWorking';
import Player from '@civ-clone/core-player/Player';
import PlayerResearch from '@civ-clone/core-science/PlayerResearch';
import PlayerWorld from '@civ-clone/core-player-world/PlayerWorld';
import Game from '@civ-clone/core-game/Game';
import { expect } from 'chai';

const enabled = (game: Game, id: string): boolean =>
  game.rules.getById(id)!.enabled();

// Which of each runs: civ1-unit's v474.05 rule, or ours in its place (for a first build, the best defender, then
//  nothing). What civ1-unit's rules do is tested there.
const running = (game: Game) => ({
  firstBuild: [
    enabled(game, CIV1_FIRST_BUILD_DEFENDER),
    enabled(game, BEST_DEFENDER_FIRST_RULE),
    enabled(game, NO_FIRST_BUILD_RULE),
  ],
  repeat: [enabled(game, CIV1_REPEAT_UNIT), enabled(game, NO_REPEAT_RULE)],
});

describe('the build options as rules (civ-clone/web-renderer#1813)', (): void => {
  it('should hold one rule each, superseding civ1-unit’s', (): void => {
    const game = loadGame(['civ1-unit']);

    expect(game.ruleSets.get(NEW_CITIES_BUILD_NOTHING)!.memberIds()).to.eql([
      NO_FIRST_BUILD_RULE,
    ]);
    expect(game.ruleSets.get(NEW_CITIES_BUILD_NOTHING)!.supersedes()).to.eql([
      CIV1_FIRST_BUILD_DEFENDER,
      BEST_DEFENDER_FIRST_RULE,
    ]);
    expect(game.ruleSets.get(BEST_DEFENDER_FIRST)!.memberIds()).to.eql([
      BEST_DEFENDER_FIRST_RULE,
    ]);
    expect(game.ruleSets.get(BEST_DEFENDER_FIRST)!.supersedes()).to.eql([
      CIV1_FIRST_BUILD_DEFENDER,
    ]);
    expect(game.ruleSets.get(UNITS_DONT_REPEAT)!.memberIds()).to.eql([
      NO_REPEAT_RULE,
    ]);
    expect(game.ruleSets.get(UNITS_DONT_REPEAT)!.supersedes()).to.eql([
      CIV1_REPEAT_UNIT,
    ]);
  });

  it('should start with a new city building the best defender and a city asking after each unit, as play was', (): void => {
    const game = loadGame(['civ1-unit']);

    expect(game.ruleSets.state(NEW_CITIES_BUILD_NOTHING)).to.equal('off');
    expect(game.ruleSets.state(BEST_DEFENDER_FIRST)).to.equal('on');
    expect(game.ruleSets.state(UNITS_DONT_REPEAT)).to.equal('on');
    expect(running(game)).to.eql({
      firstBuild: [false, true, false],
      repeat: [false, true],
    });
    expect(game.ruleSets.choices()).to.eql([]);
  });

  it('should switch each way, and keep the choice through a save', (): void => {
    const game = loadGame(['civ1-unit']);

    game.ruleSets.set(NEW_CITIES_BUILD_NOTHING, true);
    game.ruleSets.set(UNITS_DONT_REPEAT, false);

    expect(running(game)).to.eql({
      firstBuild: [false, false, true],
      repeat: [true, false],
    });

    const choices = game.ruleSets.choices(),
      restored = loadGame(['civ1-unit']);

    expect(choices).to.eql([
      { id: NEW_CITIES_BUILD_NOTHING, value: true },
      { id: UNITS_DONT_REPEAT, value: false },
    ]);
    expect(restored.ruleSets.restore(choices)).to.eql([]);
    expect(running(restored)).to.eql(running(game));
  });

  it('should leave both of civ1-unit’s rules running with the parent switched off', (): void => {
    const game = loadGame(['civ1-unit']);

    game.ruleSets.set('civ1-enhanced', false);

    expect(running(game)).to.eql({
      firstBuild: [true, false, false],
      repeat: [true, false],
    });
  });

  it('should run v474.05’s first build with only the best defender switched off', (): void => {
    const game = loadGame(['civ1-unit']);

    game.ruleSets.set(BEST_DEFENDER_FIRST, false);

    expect(running(game)).to.eql({
      firstBuild: [true, false, false],
      repeat: [false, true],
    });
  });
});

describe('a new city’s first build (civ-clone/web-renderer#1908)', (): void => {
  // What a new city starts on, with `set` switched as given, for a person (or the computer) who knows `known` and can
  //  build Warriors, Spearmen and Musketmen, where its city is building `already` as it's founded, if anything.
  const firstBuild = async ({
    set = [],
    known = [BronzeWorking],
    human = true,
    already = null,
  }: {
    set?: [string, boolean][];
    known?: (typeof Advance)[];
    human?: boolean;
    already?: typeof Buildable | null;
  } = {}) => {
    const game = loadGame(['civ1-city', 'civ1-unit']),
      world = await buildWorld(game),
      player = new Player(game.rules);

    set.forEach((each) => game.ruleSets.set(...each));
    game.players.register(player);
    game.playerWorlds.register(new PlayerWorld(player, world, game.rules));
    game.playerResearch.register(
      new PlayerResearch(player, new AdvanceRegistry(), game.rules)
    );
    known.forEach((Known) =>
      game.playerResearch.getByPlayer(player).addAdvance(Known)
    );
    game.clients.register(human ? new Client(player) : new AIClient(player));
    game.availableCityBuildItems.register(
      ...([Warrior, Spearman, Musketman] as unknown as (typeof Buildable)[])
    );
    game.rules.register(
      new Build(new Effect((): IBuildCriterion => new Criterion(() => true)))
    );

    if (already !== null) {
      // Ahead of the first build rules, as another rule founding the city with a build would be.
      game.rules.register(
        new Created(
          new Effect((city: City): void =>
            game.cityBuilds.getByCity(city)?.build(already)
          )
        )
      );
    }

    const city = new City(player, world.get(2, 2), 'Test', game.rules);

    return game.cityBuilds.getByCity(city).building()?.item() ?? null;
  };

  it('should start on the best defender it can build, Spearmen over Warriors', async (): Promise<void> => {
    expect(await firstBuild()).to.equal(Spearman);
  });

  it('should start on Musketmen with Gunpowder, Spearmen and Warriors being obsolete', async (): Promise<void> => {
    expect(await firstBuild({ known: [BronzeWorking, Gunpowder] })).to.equal(
      Musketman
    );
  });

  it('should start on Warriors, as v474.05, with the best defender switched off', async (): Promise<void> => {
    expect(await firstBuild({ set: [[BEST_DEFENDER_FIRST, false]] })).to.equal(
      Warrior
    );
  });

  it('should leave the computer’s new city alone, for its own build rules', async (): Promise<void> => {
    expect(await firstBuild({ human: false })).to.equal(null);
  });

  it('should leave a new city that’s already building something alone', async (): Promise<void> => {
    expect(
      await firstBuild({ already: Warrior as unknown as typeof Buildable })
    ).to.equal(Warrior);
  });

  it('should start on nothing with new cities building nothing, whichever first build is on', async (): Promise<void> => {
    expect(
      await firstBuild({ set: [[NEW_CITIES_BUILD_NOTHING, true]] })
    ).to.equal(null);
    expect(
      await firstBuild({
        set: [
          [NEW_CITIES_BUILD_NOTHING, true],
          [BEST_DEFENDER_FIRST, false],
        ],
      })
    ).to.equal(null);
  });
});
