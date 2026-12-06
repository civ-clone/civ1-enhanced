import { RAILROADS_FOR_EVERYONE, RAILROADS_IN_CITIES } from '../RuleSets';
import { Railroad, Road } from '@civ-clone/civ1-world/TileImprovements';
import loadGame, { buildWorld } from './lib/loadGame';
import Client from '@civ-clone/core-client/Client';
import { Move } from '@civ-clone/civ1-unit/Actions';
import Player from '@civ-clone/core-player/Player';
import { Warrior } from '@civ-clone/civ1-unit/Units';
import StrategyNote from '@civ-clone/core-strategy/StrategyNote';
import Unit from '@civ-clone/core-unit/Unit';
import { generateKey as buildRouteKey } from '@civ-clone/base-unit-action-build-route/BuildRoute';
import { expect } from 'chai';
import { generateKey as goToKey } from '@civ-clone/base-unit-action-goto/GoTo';

// What a move along a railroad costs a unit of the human's, moved by hand, or of a player no person plays, with each
//  of the two railroad sets on or off. A railroad runs on into the next square in either set's way: onto a Railroad
//  with `RAILROADS_IN_CITIES` on, onto a Road with it off.
const cost = async (
  inCities: boolean,
  forEveryone: boolean,
  human: boolean,
  // A GoTo or a road order whose path goes on through the square moved to, or none: moved by hand.
  orderKey: ((unit: Unit) => string) | null = null
): Promise<number> => {
  const game = loadGame(['civ1-unit']),
    world = await buildWorld(game),
    player = new Player(game.rules);

  game.ruleSets.set(RAILROADS_IN_CITIES, inCities);
  game.ruleSets.set(RAILROADS_FOR_EVERYONE, forEveryone);

  if (human) {
    game.clients.register(new Client(player));
  }

  game.tileImprovements.register(
    new Road(world.get(1, 1), game.rules),
    new Railroad(world.get(1, 1), game.rules),
    new Road(world.get(2, 1), game.rules),
    new Railroad(world.get(2, 1), game.rules)
  );

  const unit = new Warrior(null, player, world.get(1, 1), game.rules);

  if (orderKey !== null) {
    const path = [world.get(2, 1), world.get(3, 1)];

    game.strategyNotes.register(
      new StrategyNote(orderKey(unit), orderKey === goToKey ? path : { path })
    );
  }

  return new Move(
    unit.tile(),
    world.get(2, 1),
    unit,
    game.rules
  ).movementCost();
};

describe('railroads for everyone (civ-clone/web-renderer#1134)', (): void => {
  it('should be on to start with, so everyone moves for nothing along a railroad, as the game always has', async (): Promise<void> => {
    const game = loadGame(['civ1-unit']);

    expect(game.ruleSets.state(RAILROADS_FOR_EVERYONE)).to.equal('on');
    expect(await cost(true, true, false)).to.equal(0);
    expect(await cost(false, true, false)).to.equal(0);
  });

  it("should charge a road move to anyone but the human's units moved by hand when it's off, as v474.05 does, with either railroad", async (): Promise<void> => {
    for (const inCities of [true, false]) {
      expect(await cost(inCities, false, false)).to.approximately(
        1 / 3,
        0.0001
      );
      expect(await cost(inCities, false, true)).to.equal(0);
    }
  });

  it("should charge the human's units on a GoTo or a road order when it's off, and nothing when it's on, with either railroad", async (): Promise<void> => {
    for (const inCities of [true, false]) {
      for (const orderKey of [goToKey, buildRouteKey]) {
        expect(await cost(inCities, false, true, orderKey)).to.approximately(
          1 / 3,
          0.0001
        );
        expect(await cost(inCities, true, true, orderKey)).to.equal(0);
      }
    }
  });
});
