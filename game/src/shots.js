// Screenshot scenes. ?shot=combat|map|reward|deck (with &seed=N) builds a
// rich, deterministic mid-run state so the entry's screenshots show the game
// at its most complete: a fanned hand and telegraphed intents, the branching
// map, a draft choice, and the built deck. The scenes are assembled through
// the same state the real game uses — nothing is faked for the camera.

import { rollRewardCard } from './cards.js';
import { startCombat } from './combat.js';
import { nodeKey } from './map.js';
import { gainRelic } from './state.js';

/** A plausible mid-run deck: starters plus drafted cards, some forged. */
function grownDeck() {
  return [
    { id: 'strike', up: true }, { id: 'strike', up: false }, { id: 'strike', up: false },
    { id: 'defend', up: true }, { id: 'defend', up: false }, { id: 'defend', up: false },
    { id: 'emberSlash', up: true },
    { id: 'heavyBlow', up: false }, { id: 'twinFang', up: true }, { id: 'pommel', up: false },
    { id: 'whirlwind', up: false }, { id: 'flameWard', up: false }, { id: 'shrugOff', up: true },
    { id: 'inflame', up: false }, { id: 'battleTrance', up: false }, { id: 'uppercut', up: false },
    { id: 'immolate', up: false }, { id: 'surge', up: false },
  ];
}

/** Walk a believable path up the map so visited/reachable states look real. */
function walkTo(run, targetRow) {
  let pos = null;
  for (let guard = 0; guard < 40; guard++) {
    const options = pos === null
      ? [...run.map.nodes.values()].filter((n) => n.r === 0).map((n) => nodeKey(n.r, n.c))
      : run.map.edges.get(pos) ?? [];
    if (!options.length) break;
    // Prefer battles and the occasional rest, like a sensible climber.
    const scored = options
      .map((k) => ({ k, node: run.map.nodes.get(k) }))
      .sort((a, b) => score(a.node.kind) - score(b.node.kind));
    const next = scored[0];
    run.visited.add(next.k);
    pos = next.k;
    run.floor = next.node.r + 1;
    if (next.node.r >= targetRow) break;
  }
  run.pos = pos;
  function score(kind) {
    return { battle: 0, rest: 1, treasure: 2, shop: 3, elite: 4, boss: 5 }[kind] ?? 9;
  }
}

function midRun(run) {
  run.deck = grownDeck();
  run.hp = 58;
  run.maxHp = 90;
  run.gold = 187;
  gainRelic(run, 'emberHeart'); // maxHp 90 -> 100, hp 58 -> 68
  run.hp = 64;
  gainRelic(run, 'warBanner');
  gainRelic(run, 'swiftBoots');
  run.stats = { kills: 17, cardsPlayed: 96, turns: 41, goldEarned: 312, elitesSlain: 1 };
}

export function applyShot(run, shot) {
  if (shot === 'combat') {
    midRun(run);
    walkTo(run, 7);
    run.floor = 8;
    startCombat(run, 'elite');
    // Stage the fight a few turns in: wounds, Block, a full hand, intents up.
    const combat = run.combat;
    combat.turn = 4;
    combat.enemies[0].hp = 57; // Spire Knight, already bloodied
    combat.enemies[0].block = 12;
    combat.enemies[0].vulnerable = 2;
    combat.enemies[0].burn = 3;
    combat.enemies[0].intent = { kind: 'attack', dmg: 14, weight: 5 };
    combat.playerBlock = 11;
    combat.playerStrength = 3;
    combat.energy = 3;
    combat.hand = [
      { id: 'immolate', up: false }, { id: 'strike', up: true }, { id: 'flameWard', up: false },
      { id: 'twinFang', up: true }, { id: 'defend', up: true }, { id: 'battleTrance', up: false },
      { id: 'emberSlash', up: true },
    ];
    combat.drawPile = run.deck.slice(0, 8).map((c) => ({ ...c }));
    combat.discardPile = run.deck.slice(8, 13).map((c) => ({ ...c }));
    combat.exhaustPile = [{ id: 'surge', up: false }];
    const foe = combat.enemies[0].name;
    run.log = [
      `${foe} winds up a crushing blow.`,
      `Burn sears ${foe} for 3.`,
      'You play Inflame.',
      `${foe} braces behind its guard.`,
    ];
    run.screen = 'combat';
  } else if (shot === 'map') {
    midRun(run);
    walkTo(run, 7);
    run.screen = 'map';
  } else if (shot === 'reward') {
    midRun(run);
    walkTo(run, 7);
    run.floor = 8;
    gainRelic(run, 'stoneIdol');
    run.reward = {
      gold: 36,
      relic: 'stoneIdol',
      cards: ['emberAvatar', rollRewardCard(run.rng, true), 'executioner'],
    };
    run.screen = 'reward';
  } else if (shot === 'deck') {
    midRun(run);
    walkTo(run, 7);
    run.screen = 'map';
    run.overlay = 'deck';
  } else if (shot === 'title') {
    run.screen = 'title';
  }
  return run;
}
