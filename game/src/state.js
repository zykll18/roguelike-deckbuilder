// Run state: everything that persists between rooms — health, gold, the deck
// being built, relics, position on the map — plus the relic catalogue and the
// small bookkeeping helpers the screens share.

import { starterDeck } from './cards.js';
import { generateMap } from './map.js';
import { makeRng } from './rng.js';

export const RELICS = {
  emberHeart: { name: 'Ember Heart', text: 'Raise max HP by 10 and heal 10.' },
  swiftBoots: { name: 'Swift Boots', text: 'Draw 2 extra cards on the first turn of each combat.' },
  warBanner: { name: 'War Banner', text: 'Start each combat with 1 Strength.' },
  stoneIdol: { name: 'Stone Idol', text: 'Start each combat with 6 Block.' },
  bloodVial: { name: 'Blood Vial', text: 'Heal 3 HP after each combat.' },
  goldenIdol: { name: 'Golden Idol', text: 'Enemies drop 30% more gold.' },
  anchor: { name: 'Anchor', text: 'Your Block is not removed at the start of your first turn.' },
  whetstone: { name: 'Whetstone', text: 'Upgrade a random card in your deck.' },
};

/** A fresh climb from a seed. */
export function newRun(seed) {
  const rng = makeRng(seed);
  return {
    seed,
    rng,
    screen: 'title', // title | map | combat | reward | rest | shop | treasure | over | victory
    hp: 80,
    maxHp: 80,
    gold: 99,
    deck: starterDeck(),
    relics: [],
    map: generateMap(rng),
    pos: null, // node key the player stands on; null = below floor 1
    visited: new Set(),
    floor: 0,
    combat: null,
    reward: null,
    shop: null,
    overlay: null, // null | 'deck' | 'upgrade' | 'remove'
    busy: false, // an enemy turn is animating; input waits
    log: [],
    fx: [], // floating combat numbers
    stats: { kills: 0, cardsPlayed: 0, turns: 0, goldEarned: 0, elitesSlain: 0 },
  };
}

export function hasRelic(run, id) {
  return run.relics.includes(id);
}

/** Grant a relic, applying its immediate effect if it has one. */
export function gainRelic(run, id) {
  if (hasRelic(run, id)) return false;
  run.relics.push(id);
  if (id === 'emberHeart') {
    run.maxHp += 10;
    heal(run, 10);
  }
  if (id === 'whetstone') {
    const plain = run.deck.filter((c) => !c.up);
    if (plain.length) run.rng.pick(plain).up = true;
  }
  return true;
}

/** A random relic the player does not own yet (null when the pool is dry). */
export function rollRelic(run) {
  const pool = Object.keys(RELICS).filter((id) => !hasRelic(run, id));
  return pool.length ? run.rng.pick(pool) : null;
}

export function heal(run, amount) {
  run.hp = Math.min(run.maxHp, run.hp + amount);
}

export function gainGold(run, amount) {
  run.gold += amount;
  run.stats.goldEarned += amount;
}

