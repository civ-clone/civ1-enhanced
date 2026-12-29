import { BuildFortress, BuildIrrigation } from '@civ-clone/civ1-unit/Actions';
import { ENHANCED, SETTLERS_WORK_TOGETHER } from '../RuleSets';
import { SHARED_JOBS_RULE, SHARED_WORK_RULE } from '../RuleIds';
import loadGame, { buildWorld } from './lib/loadGame';
import { COMPLETE as IRRIGATED } from '@civ-clone/base-unit-action-build-irrigation/BuildIrrigation';
import DelayedAction from '@civ-clone/core-unit/DelayedAction';
import Player from '@civ-clone/core-player/Player';
import { Settlers } from '@civ-clone/civ1-unit/Units';
import SharedJob from '@civ-clone/core-unit/Rules/SharedJob';
import SharedWork from '@civ-clone/core-unit/Rules/SharedWork';
import Unit from '@civ-clone/core-unit/Unit';
import { expect } from 'chai';
import { terrainJobs } from '../Rules/Unit/sharedWork';

// The turns, after the orders', until each of `count` Settlers at the same job is done with it, with the set `on`.
const turnsEach = async (
  on: boolean,
  count: number,
  Action: typeof DelayedAction = BuildIrrigation
): Promise<number[]> => {
  const game = loadGame(['civ1-unit']),
    world = await buildWorld(game),
    player = new Player(game.rules);

  game.ruleSets.set(SETTLERS_WORK_TOGETHER, on);

  const settlers = new Array(count)
    .fill(0)
    .map(() => new Settlers(null, player, world.get(1, 1), game.rules));

  settlers.forEach((unit: Unit): void => {
    if (!game.units.includes(unit)) {
      game.units.register(unit);
    }

    new (Action as any)(
      unit.tile(),
      unit.tile(),
      unit,
      game.rules,
      game.turn,
      game.pendingEffects
    ).perform();
  });

  return settlers.map(
    (unit: Unit): number =>
      Number(game.pendingEffects.getByTarget(unit)[0].data().endTurn) -
      game.turn.value()
  );
};

describe('Settlers working together (civ-clone/web-renderer#1059)', (): void => {
  it('should be a set of its own, on to start with', (): void => {
    const game = loadGame(['civ1-unit']),
      set = game.ruleSets.get(SETTLERS_WORK_TOGETHER)!;

    expect(SETTLERS_WORK_TOGETHER).to.equal(
      'civ1-enhanced:settlers-work-together'
    );
    expect(game.ruleSets.get(ENHANCED)!.has(set)).true;
    expect(set.memberIds()).to.eql([SHARED_JOBS_RULE, SHARED_WORK_RULE]);
    expect(set.supersedes()).to.eql([]);
    expect(game.ruleSets.state(SETTLERS_WORK_TOGETHER)).to.equal('on');
    expect(game.rules.get(SharedJob).length).to.equal(1);
    expect(game.rules.get(SharedWork).length).to.equal(1);

    game.ruleSets.set(SETTLERS_WORK_TOGETHER, false);
    expect(game.rules.get(SharedJob).length).to.equal(0);
    expect(game.rules.get(SharedWork).length).to.equal(0);
  });

  it('should have two finish a job in half the time, and three in a third, only while it is on', async (): Promise<void> => {
    const [alone] = await turnsEach(true, 1),
      job = alone + 1;

    expect(await turnsEach(false, 1)).to.eql([alone]);
    expect(await turnsEach(false, 2)).to.eql([alone, alone]);

    for (const count of [2, 3]) {
      expect(await turnsEach(true, count)).to.eql(
        new Array(count).fill(Math.ceil(job / count) - 1)
      );
    }
  });

  it('should never take longer for having been helped, however soon the help leaves', async (): Promise<void> => {
    const [alone] = await turnsEach(true, 1);

    for (const leaver of [0, 1]) {
      for (const helpedFor of [1, 2, 3]) {
        const game = loadGame(['civ1-unit']),
          world = await buildWorld(game),
          player = new Player(game.rules),
          settlers = [0, 1].map(
            () => new Settlers(null, player, world.get(1, 1), game.rules)
          ),
          began = game.turn.value();
        let finished: number | null = null;

        // What finishing it does is the default game's to say.
        game.pendingEffects.handler(IRRIGATED, (): void => {
          finished = game.turn.value() - began;
        });
        settlers.forEach((unit: Unit): void => {
          if (!game.units.includes(unit)) {
            game.units.register(unit);
          }

          new BuildIrrigation(
            unit.tile(),
            unit.tile(),
            unit,
            game.rules,
            game.turn,
            game.pendingEffects
          ).perform();
        });

        for (let turns = 1; finished === null && turns < 30; turns++) {
          if (turns === helpedFor) {
            settlers[leaver].setBusy();
            settlers[leaver].setTile(world.get(2, 2));
          }

          game.turn.increment();
          settlers.forEach((unit: Unit): void => {
            const busy = unit.busy();

            if (busy?.validate()) {
              busy.process();
            }
          });
        }

        expect(finished, `${leaver} ${helpedFor}`).to.equal(
          Math.max(helpedFor - 1, alone - helpedFor)
        );
        expect(finished).to.be.at.most(alone);
      }
    }
  });

  it('should be so of every job of terrain work', async (): Promise<void> => {
    const [alone] = await turnsEach(false, 1, BuildFortress);

    expect(alone).to.be.greaterThan(1);
    expect((await turnsEach(true, 2, BuildFortress))[1]).to.equal(
      Math.ceil((alone + 1) / 2) - 1
    );
    expect(terrainJobs.length).to.equal(10);
  });
});
