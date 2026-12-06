import * as TerrainFeatures from '@civ-clone/civ1-world/TerrainFeatures';
import { Forest, Grassland, Jungle } from '@civ-clone/civ1-world/Terrains';
import ClearJungle from '@civ-clone/base-unit-action-clear-jungle/ClearJungle';
import Generator from '@civ-clone/core-world-generator/Generator';
import { Game } from '@civ-clone/core-game/Game';
import { RANDOM_SPECIAL_RESOURCES } from '../RuleSets';
import Terrain from '@civ-clone/core-terrain/Terrain';
import TerrainFeature from '@civ-clone/core-terrain-feature/TerrainFeature';
import World from '@civ-clone/core-world/World';
import { expect } from 'chai';
import loadGame from './lib/loadGame';
import { patternedFeatures } from '@civ-clone/civ1-world/lib/patterned';
import { instance as rng } from '@civ-clone/core-random';

// civ-clone/web-renderer#1307: with the set on, each terrain rolls for its special resource and a Grassland for its
//  Shield, as the game always has; with it off, civ1-world places them by position, as v474.05 does.
const play = async (
  random: boolean,
  Base: typeof Terrain = Forest
): Promise<[Game, World, number]> => {
  const game = loadGame(['civ1-world']);

  // What a terrain can roll for, as civ1-world makes it available to the default game when imported.
  game.availableTerrainFeatures.register(
    ...(Object.values(TerrainFeatures) as (typeof TerrainFeature)[])
  );

  game.ruleSets.set(RANDOM_SPECIAL_RESOURCES, random);

  // Each terrain made on the game's rules, as a game's generator makes them, so it rolls on them as it is made.
  class Fill extends Generator {
    generate(): Promise<Terrain[]> {
      return Promise.resolve(
        Array.from({ length: 12 * 12 }, (): Terrain => new Base(game.rules))
      );
    }
  }

  const calls = rng.calls(),
    world = new World(new Fill(12, 12), game.rules);

  await world.build();

  return [game, world, rng.calls() - calls];
};

// Each feature, by kind and square.
const features = (game: Game, world: World): string[] =>
  game.terrainFeatures
    .entries()
    .map((feature: TerrainFeature): string => {
      const tile = world
        .entries()
        .find((tile) => tile.terrain() === feature.terrain())!;

      return `${feature.constructor.name} ${tile.x()},${tile.y()}`;
    })
    .sort();

describe('special resources at random (civ-clone/web-renderer#1307)', (): void => {
  it('is on to start with', (): void => {
    expect(
      loadGame(['civ1-world']).ruleSets.state(RANDOM_SPECIAL_RESOURCES)
    ).to.equal('on');
  });

  it('rolls each terrain for its special as it is made, and asks for no seed, when on', async (): Promise<void> => {
    const [game, world, draws] = await play(true);

    // One roll for each Forest, for its Game.
    expect(draws).to.equal(144);
    expect(
      (world as unknown as { _seed: number | null })._seed,
      'no seed drawn'
    ).null;
    expect(features(game, world).length).to.be.within(1, 143);
  });

  it("places each square's features by position, rolling nothing, when off", async (): Promise<void> => {
    const [game, world, draws] = await play(false);

    expect(draws).to.equal(0);
    expect(features(game, world)).to.deep.equal(
      world
        .entries()
        .flatMap((tile): string[] =>
          patternedFeatures(
            new Forest(),
            tile.x(),
            tile.y(),
            world.height(),
            world.seed()
          ).map(
            (feature: TerrainFeature): string =>
              `${feature.constructor.name} ${tile.x()},${tile.y()}`
          )
        )
        .sort()
    );
    expect(features(game, world).length).to.be.above(0);
  });

  it("gives a cleared Jungle the square's own Shield when off, rolling nothing", async (): Promise<void> => {
    const [game, world] = await play(false, Jungle),
      tile = world
        .entries()
        .find(
          (tile): boolean =>
            ((tile.x() * 7 + tile.y() * 11) & 2) === 0 &&
            game.terrainFeatures.getByTerrain(tile.terrain()).length === 0
        )!,
      calls = rng.calls();

    ClearJungle.complete(
      new ClearJungle(
        tile,
        tile,
        null as never,
        game.rules,
        game.terrainFeatures
      ) as never
    );

    expect(rng.calls()).to.equal(calls);
    expect(tile.terrain()).instanceof(Grassland);
    expect(
      game.terrainFeatures
        .getByTerrain(tile.terrain())
        .map((feature: TerrainFeature): string => feature.constructor.name)
    ).to.deep.equal(['Shield']);
  });
});
