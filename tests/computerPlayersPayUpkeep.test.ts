import AIClient from '@civ-clone/core-ai-client/AIClient';
import { COMPUTER_PLAYERS_PAY_UPKEEP } from '../RuleSets';
import Client from '@civ-clone/core-client/Client';
import { EVERYONE_PAYS_UPKEEP_RULE } from '../RuleIds';
import Player from '@civ-clone/core-player/Player';
import { expect } from 'chai';
import getRules from '../Rules/Player/paysUpkeep';
import {
  Temple,
  University,
} from '@civ-clone/civ1-city-improvement/CityImprovements';
import City from '@civ-clone/core-city/City';
import { CityImprovementMaintenanceGold } from '@civ-clone/civ1-city-improvement/Yields';
import loadGame, { buildWorld } from './lib/loadGame';
import { paysUpkeep } from '@civ-clone/civ1-city-improvement/lib/paysUpkeep';

class ComputerClient extends AIClient {
  async takeTurn(): Promise<void> {}
}

// Who is charged their city improvements' upkeep, with `COMPUTER_PLAYERS_PAY_UPKEEP` on or off: what the charge comes
//  to for each improvement is civ1-city-improvement's, tested there.
const charged = (on?: boolean): { computer: boolean; person: boolean } => {
  const game = loadGame(['civ1-city-improvement']),
    person = new Player(game.rules),
    computer = new Player(game.rules);

  game.clients.register(new Client(person), new ComputerClient(computer));

  if (on !== undefined) {
    game.ruleSets.set(COMPUTER_PLAYERS_PAY_UPKEEP, on);
  }

  return {
    computer: paysUpkeep(computer, game.rules),
    person: paysUpkeep(person, game.rules),
  };
};

describe('computer players pay upkeep (civ-clone/web-renderer#1670)', (): void => {
  it('is one rule, with the id the set holds', (): void => {
    expect(getRules().map((rule) => rule.id())).to.eql([
      EVERYONE_PAYS_UPKEEP_RULE,
    ]);
    expect(
      loadGame(['civ1-city-improvement'])
        .ruleSets.get(COMPUTER_PLAYERS_PAY_UPKEEP)!
        .memberIds()
    ).to.eql([EVERYONE_PAYS_UPKEEP_RULE]);
  });

  it('should be off to start with, so only the person playing pays, as in v474.05', (): void => {
    expect(
      loadGame(['civ1-city-improvement']).ruleSets.state(
        COMPUTER_PLAYERS_PAY_UPKEEP
      )
    ).to.equal('off');
    expect(charged()).to.eql({ computer: false, person: true });
  });

  it('should charge everyone while it is on', (): void => {
    expect(charged(true)).to.eql({ computer: true, person: true });
  });

  it("should charge only the person playing when it's off, as v474.05 does", (): void => {
    expect(charged(false)).to.eql({ computer: false, person: true });
  });

  // Through the packages' own registration, so it is the game's rules a city's yields are asked of.
  const paid = async (on: boolean, seat: 'person' | 'computer' | 'nobody') => {
    const game = loadGame(['civ1-city-improvement']),
      world = await buildWorld(game),
      player = new Player(game.rules);

    game.players.register(player);

    if (seat !== 'nobody') {
      game.clients.register(
        seat === 'person' ? new Client(player) : new ComputerClient(player)
      );
    }

    game.ruleSets.set(COMPUTER_PLAYERS_PAY_UPKEEP, on);

    const city = new City(player, world.get(2, 2), 'City', game.rules);

    game.cities.register(city);
    game.cityImprovements.register(
      new Temple(city, game.rules),
      new University(city, game.rules)
    );

    return (
      city
        .yields()
        .filter(
          (cityYield) => cityYield instanceof CityImprovementMaintenanceGold
        )
        .map((cityYield) => -cityYield.value())
        // A first city's Palace, which costs nothing to keep.
        .filter((cost) => cost !== 0)
        .sort()
    );
  };

  it("should take a Temple's and a University's upkeep from everyone's city yields while it's on", async (): Promise<void> => {
    for (const seat of ['person', 'computer', 'nobody'] as const) {
      expect(await paid(true, seat), seat).to.eql([1, 3]);
    }
  });

  it("should take it only from the person's city yields when it's off", async (): Promise<void> => {
    expect(await paid(false, 'person')).to.eql([1, 3]);
    expect(await paid(false, 'computer')).to.eql([]);
    expect(await paid(false, 'nobody')).to.eql([]);
  });
});
