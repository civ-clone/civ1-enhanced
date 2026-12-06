import { ANY_HUT_OUTCOME, RANDOM_HUTS } from '../RuleSets';
import ActionRule from '@civ-clone/core-goody-hut/Rules/Action';
import { Desert } from '@civ-clone/civ1-world/Terrains';
import { Game } from '@civ-clone/core-game/Game';
import Generator from '@civ-clone/core-world-generator/Generator';
import GoodyHut from '@civ-clone/core-goody-hut/GoodyHut';
import GoodyHutAction from '@civ-clone/core-goody-hut/Action';
import Player from '@civ-clone/core-player/Player';
import PlayerUnit from '@civ-clone/core-unit/Unit';
import Terrain from '@civ-clone/core-terrain/Terrain';
import Tile from '@civ-clone/core-world/Tile';
import World from '@civ-clone/core-world/World';
import { expect } from 'chai';
import loadGame, { scriptedRng } from './lib/loadGame';
import { patternedHut } from '@civ-clone/civ1-goody-hut/lib/patterned';
import PlayerResearch from '@civ-clone/core-science/PlayerResearch';

// civ-clone/web-renderer#1630 and #655: with each set on, huts are placed and give as the game always has; with it
//  off, civ1-goody-hut places them by position and gives one of v474.05's four slots.
const play = async (
  random: boolean,
  roll: number = 0.5
): Promise<[Game, World, number]> => {
  const game = loadGame(['civ1-world', 'civ1-goody-hut'], undefined, {
    rng: scriptedRng([], roll),
  });

  game.ruleSets.set(RANDOM_HUTS, random);

  class Fill extends Generator {
    generate(): Promise<Terrain[]> {
      return Promise.resolve(
        Array.from({ length: 16 * 16 }, (): Terrain => new Desert())
      );
    }
  }

  const world = new World(new Fill(16, 16), game.rules);

  // The seed, drawn ahead, so only what the huts draw is counted.
  world.seed((): number => 0);

  const calls = game.rng.calls();

  await world.build();

  return [game, world, game.rng.calls() - calls];
};

const huts = (game: Game): string[] =>
  game.goodyHuts
    .entries()
    .map((hut: GoodyHut): string => `${hut.tile().x()},${hut.tile().y()}`)
    .sort();

describe('huts at random (civ-clone/web-renderer#1630)', (): void => {
  it('is on to start with', (): void => {
    expect(loadGame(['civ1-goody-hut']).ruleSets.state(RANDOM_HUTS)).to.equal(
      'on'
    );
  });

  it('rolls once for each land square with no hut within 3, and puts a hut on 1 in 20, when on', async (): Promise<void> => {
    // Every roll fails: one for each of the 256 squares, and no huts.
    const [none, , missed] = await play(true, 0.05);

    expect(huts(none)).to.deep.equal([]);
    expect(missed).to.equal(256);

    // Every roll succeeds: a hut on each square rolled for, and none within 3 of another.
    const [game, , draws] = await play(true, 0.0499);

    expect(huts(game).length).to.be.above(1);
    expect(draws).to.equal(huts(game).length);

    // Each with the game's rules, which decide what it gives.
    game.goodyHuts.entries().forEach((hut: GoodyHut): void => {
      expect((hut as any)._ruleRegistry).to.equal(game.rules);
    });

    game.goodyHuts.entries().forEach((hut: GoodyHut): void => {
      expect(
        hut
          .tile()
          .getSurroundingArea(3)
          .filter(
            (tile: Tile): boolean => game.goodyHuts.getByTile(tile) !== null
          )
      ).to.deep.equal([hut.tile()]);
    });
  });

  it('puts a hut on each square the pattern picks, rolling nothing, when off', async (): Promise<void> => {
    const [game, world, draws] = await play(false);

    expect(draws).to.equal(0);
    expect(huts(game)).to.deep.equal(
      world
        .entries()
        .filter((tile: Tile): boolean =>
          patternedHut(tile.x(), tile.y(), world.height(), 0)
        )
        .map((tile: Tile): string => `${tile.x()},${tile.y()}`)
        .sort()
    );
    expect(huts(game).length).to.be.above(0);
  });
});

describe('any hut outcome (civ-clone/web-renderer#655)', (): void => {
  const offered = (any: boolean): string[] => {
    const game = loadGame(['civ1-world', 'civ1-goody-hut']),
      tile = {
        terrain: () => new Desert(),
        getSurroundingArea: () => Object.assign([], { score: (): number => 0 }),
        // civ1-world's `siteValue` reads the map's height (civ-clone/web-renderer#289).
        map: () => ({
          height: (): number => 50,
          topology: () => ({
            logicalDelta: (): number[] => [0, 0],
          }),
        }),
        x: () => 0,
        y: () => 0,
      } as unknown as Tile,
      player = new Player(game.rules),
      unit = { player: () => player } as unknown as PlayerUnit;

    // Nothing to learn: no advances are registered.
    game.playerResearch.register(
      new PlayerResearch(player, game.advances, game.rules)
    );

    game.ruleSets.set(ANY_HUT_OUTCOME, any);

    const actions = game.rules.process(
      ActionRule,
      new GoodyHut(tile, game.rules),
      unit
    ) as GoodyHutAction[];

    // Each outcome is given the game's treasuries and random source, not the defaults.
    actions.forEach((action: any): void => {
      if (action.constructor.name === 'Gold') {
        expect(action._playerTreasuryRegistry).to.equal(game.playerTreasuries);
      }

      if (action.constructor.name === 'Unit') {
        expect(action._randomNumberGenerator).to.equal(game.rng);
        expect(action._ruleRegistry).to.equal(game.rules);
      }
    });

    return actions.map((action): string => action.constructor.name);
  };

  it('is on to start with', (): void => {
    expect(
      loadGame(['civ1-goody-hut']).ruleSets.state(ANY_HUT_OUTCOME)
    ).to.equal('on');
  });

  it('offers only the outcomes whose conditions hold, when on', (): void => {
    // No advance to learn and no city site on Desert: gold, or mercenaries before the player has a city.
    expect(offered(true)).to.deep.equal(['Gold', 'Unit']);
  });

  it("offers v474.05's four slots, each falling back, when off", (): void => {
    // A poor site's tribe and the scrolls with nothing to learn are gold.
    expect(offered(false)).to.deep.equal(['Gold', 'Gold', 'Gold', 'Unit']);
  });
});
