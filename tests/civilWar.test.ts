import { CIVIL_WAR_OUTRANKS_CAPTOR_RULE } from '../RuleIds';
import Barbarian from '@civ-clone/base-civilization-barbarian/Barbarian';
import City from '@civ-clone/core-city/City';
import CityGrowth from '@civ-clone/core-city-growth/CityGrowth';
import Client from '@civ-clone/core-client/Client';
import Effect from '@civ-clone/core-rule/Effect';
import { Game } from '@civ-clone/core-game';
import Player from '@civ-clone/core-player/Player';
import Rank from '@civ-clone/core-power/Rules/Rank';
import { breaksOut } from '@civ-clone/base-civil-war/lib/civilWar';
import { buildWorld } from './lib/loadGame';
import { expect } from 'chai';
import getRules from '../Rules/CivilWar/outranksCaptor';

// civ-clone/web-renderer#125: whose empire splits, with `CIVIL_WAR_BY_CAPTOR` on. Only this package's rule is
//  registered, so it alone decides: the Palace, the conquest and the city count are civ1-game-end's, tested there.
describe('civil war by the captor', (): void => {
  const setUp = async () => {
    const game = new Game(),
      world = await buildWorld(game),
      ratings = new Map<Player, number>(),
      player = (rating: number, person = false): Player => {
        const player = new Player(game.rules);

        game.players.register(player);
        ratings.set(player, rating);

        if (person) {
          game.clients.register(new Client(player));
        }

        return player;
      },
      city = (owner: Player, x: number, size: number): City => {
        const city = new City(owner, world.get(x, 0), `${x}`, game.rules),
          growth = new CityGrowth(city, game.rules);

        game.cities.register(city);
        game.cityGrowth.register(growth);

        for (let i = 1; i < size; i++) {
          growth.grow();
        }

        return city;
      };

    game.rules.register(
      new Rank(new Effect((player: Player): number => ratings.get(player)!)),
      ...getRules(game)
    );

    return { city, game, player };
  };

  it('is one rule, with the id the set holds', async (): Promise<void> => {
    const { game } = await setUp();

    expect(getRules(game).map((rule) => rule.id())).to.eql([
      CIVIL_WAR_OUTRANKS_CAPTOR_RULE,
    ]);
  });

  it("splits a person's empire that outranks the computer player taking its capital", async (): Promise<void> => {
    const { city, game, player } = await setUp(),
      person = player(50, true),
      captor = player(40),
      capital = city(captor, 0, 1);

    expect(breaksOut(capital, captor, person, game.rules)).to.equal(true);
  });

  it('splits a computer player that outranks its captor, however the person ranks', async (): Promise<void> => {
    const { city, game, player } = await setUp(),
      loser = player(50),
      captor = player(40),
      capital = city(captor, 0, 1);

    // Far ahead of both: v474.05's rule would spare the loser.
    player(500, true);

    expect(breaksOut(capital, captor, loser, game.rules)).to.equal(true);
  });

  it('splits an empire whose capital the barbarians take, who have no rating, and never the barbarians', async (): Promise<void> => {
    const { city, game, player } = await setUp(),
      loser = player(1),
      barbarians = player(500),
      capital = city(barbarians, 0, 1);

    Object.assign(barbarians, {
      civilization: () => Object.create(Barbarian.prototype),
    });

    expect(breaksOut(capital, barbarians, loser, game.rules)).to.equal(true);
    expect(breaksOut(capital, loser, barbarians, game.rules)).to.equal(false);
  });

  it('spares an empire its captor outranks, rating the capital as the loser’s still', async (): Promise<void> => {
    const { city, game, player } = await setUp(),
      loser = player(30),
      captor = player(50),
      capital = city(captor, 0, 1);

    // A capital of 1 is 8: put back, the loser has 38 and the captor 42.
    expect(breaksOut(capital, captor, loser, game.rules)).to.equal(false);

    // A capital of 2 is 16: put back, the loser has 46 and the captor 34.
    const bigger = city(captor, 2, 2);

    expect(breaksOut(bigger, captor, loser, game.rules)).to.equal(true);
  });
});
