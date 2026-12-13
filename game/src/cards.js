// The card pool. A card definition is pure data: cost, type, rarity, the text
// the player reads, and an `fx` bag the combat engine interprets. Every card
// also carries its upgraded form (`up`), which a rest site's smith can forge.
//
// fx fields (all optional):
//   dmg, hits     damage per hit and how many hits (default 1)
//   aoe           hit every enemy instead of one target
//   execute       { threshold, dmg } — heavier blow vs a wounded enemy
//   block, draw, energy, heal, loseHp, strength
//   vulnerable, weak, burn   statuses applied to the target (or all, with aoe)
//   power         a lasting effect id: stoneSkin | battleFocus | thornmail | emberAvatar
//   doubleStrength, exhaust

export const CARDS = {
  // ---- starter deck ----
  strike: {
    name: 'Strike', type: 'attack', cost: 1, rarity: 'starter', art: 'sword',
    text: 'Deal <b>6</b> damage.', fx: { dmg: 6 },
    up: { text: 'Deal <b>9</b> damage.', fx: { dmg: 9 } },
  },
  defend: {
    name: 'Defend', type: 'skill', cost: 1, rarity: 'starter', art: 'shield',
    text: 'Gain <b>5</b> Block.', fx: { block: 5 },
    up: { text: 'Gain <b>8</b> Block.', fx: { block: 8 } },
  },
  emberSlash: {
    name: 'Ember Slash', type: 'attack', cost: 1, rarity: 'starter', art: 'flameSword',
    text: 'Deal <b>7</b> damage. Apply <b>2</b> Burn.', fx: { dmg: 7, burn: 2 },
    up: { text: 'Deal <b>9</b> damage. Apply <b>3</b> Burn.', fx: { dmg: 9, burn: 3 } },
  },

  // ---- common ----
  heavyBlow: {
    name: 'Heavy Blow', type: 'attack', cost: 2, rarity: 'common', art: 'axe',
    text: 'Deal <b>14</b> damage.', fx: { dmg: 14 },
    up: { text: 'Deal <b>19</b> damage.', fx: { dmg: 19 } },
  },
  twinFang: {
    name: 'Twin Fang', type: 'attack', cost: 1, rarity: 'common', art: 'daggers',
    text: 'Deal <b>4</b> damage twice.', fx: { dmg: 4, hits: 2 },
    up: { text: 'Deal <b>6</b> damage twice.', fx: { dmg: 6, hits: 2 } },
  },
  cinderDart: {
    name: 'Cinder Dart', type: 'attack', cost: 0, rarity: 'common', art: 'dart',
    text: 'Deal <b>3</b> damage. Draw <b>1</b> card.', fx: { dmg: 3, draw: 1 },
    up: { text: 'Deal <b>5</b> damage. Draw <b>1</b> card.', fx: { dmg: 5, draw: 1 } },
  },
  pommel: {
    name: 'Pommel Strike', type: 'attack', cost: 1, rarity: 'common', art: 'mace',
    text: 'Deal <b>8</b> damage. Draw <b>1</b> card.', fx: { dmg: 8, draw: 1 },
    up: { text: 'Deal <b>10</b> damage. Draw <b>2</b> cards.', fx: { dmg: 10, draw: 2 } },
  },
  ironWall: {
    name: 'Iron Wall', type: 'skill', cost: 2, rarity: 'common', art: 'wall',
    text: 'Gain <b>12</b> Block.', fx: { block: 12 },
    up: { text: 'Gain <b>17</b> Block.', fx: { block: 17 } },
  },
  shrugOff: {
    name: 'Shrug It Off', type: 'skill', cost: 1, rarity: 'common', art: 'cloak',
    text: 'Gain <b>8</b> Block. Draw <b>1</b> card.', fx: { block: 8, draw: 1 },
    up: { text: 'Gain <b>11</b> Block. Draw <b>1</b> card.', fx: { block: 11, draw: 1 } },
  },
  kindle: {
    name: 'Kindle', type: 'skill', cost: 1, rarity: 'common', art: 'torch',
    text: 'Apply <b>5</b> Burn.', fx: { burn: 5 },
    up: { text: 'Apply <b>8</b> Burn.', fx: { burn: 8 } },
  },
  flameWard: {
    name: 'Flame Ward', type: 'skill', cost: 1, rarity: 'common', art: 'ward',
    text: 'Gain <b>6</b> Block. Apply <b>3</b> Burn.', fx: { block: 6, burn: 3 },
    up: { text: 'Gain <b>9</b> Block. Apply <b>5</b> Burn.', fx: { block: 9, burn: 5 } },
  },

  // ---- uncommon ----
  whirlwind: {
    name: 'Whirlwind', type: 'attack', cost: 2, rarity: 'uncommon', art: 'whirl',
    text: 'Deal <b>8</b> damage to ALL enemies.', fx: { dmg: 8, aoe: true },
    up: { text: 'Deal <b>12</b> damage to ALL enemies.', fx: { dmg: 12, aoe: true } },
  },
  executioner: {
    name: 'Executioner', type: 'attack', cost: 2, rarity: 'uncommon', art: 'curse',
    text: 'Deal <b>12</b> damage. If the enemy is below half HP, deal <b>22</b> instead.',
    fx: { dmg: 12, execute: { threshold: 0.5, dmg: 22 } },
    up: {
      text: 'Deal <b>16</b> damage. If the enemy is below half HP, deal <b>30</b> instead.',
      fx: { dmg: 16, execute: { threshold: 0.5, dmg: 30 } },
    },
  },
  uppercut: {
    name: 'Uppercut', type: 'attack', cost: 2, rarity: 'uncommon', art: 'fist',
    text: 'Deal <b>10</b> damage. Apply <b>2</b> Weak and <b>2</b> Vulnerable.',
    fx: { dmg: 10, weak: 2, vulnerable: 2 },
    up: {
      text: 'Deal <b>13</b> damage. Apply <b>3</b> Weak and <b>3</b> Vulnerable.',
      fx: { dmg: 13, weak: 3, vulnerable: 3 },
    },
  },
  flurry: {
    name: 'Flurry of Blows', type: 'attack', cost: 1, rarity: 'uncommon', art: 'flurry',
    text: 'Deal <b>3</b> damage <b>3</b> times.', fx: { dmg: 3, hits: 3 },
    up: { text: 'Deal <b>4</b> damage <b>3</b> times.', fx: { dmg: 4, hits: 3 } },
  },
  battleTrance: {
    name: 'Battle Trance', type: 'skill', cost: 0, rarity: 'uncommon', art: 'eye',
    text: 'Draw <b>3</b> cards. Exhaust.', fx: { draw: 3, exhaust: true },
    up: { text: 'Draw <b>4</b> cards. Exhaust.', fx: { draw: 4, exhaust: true } },
  },
  dreadShout: {
    name: 'Dread Shout', type: 'skill', cost: 1, rarity: 'uncommon', art: 'horn',
    text: 'Apply <b>2</b> Vulnerable to ALL enemies.', fx: { vulnerable: 2, aoe: true },
    up: { text: 'Apply <b>3</b> Vulnerable to ALL enemies.', fx: { vulnerable: 3, aoe: true } },
  },
  secondWind: {
    name: 'Second Wind', type: 'skill', cost: 1, rarity: 'uncommon', art: 'heart',
    text: 'Heal <b>7</b> HP. Exhaust.', fx: { heal: 7, exhaust: true },
    up: { text: 'Heal <b>11</b> HP. Exhaust.', fx: { heal: 11, exhaust: true } },
  },
  surge: {
    name: 'Surge', type: 'skill', cost: 0, rarity: 'uncommon', art: 'bolt',
    text: 'Gain <b>1</b> Energy. Draw <b>1</b> card. Exhaust.', fx: { energy: 1, draw: 1, exhaust: true },
    up: { text: 'Gain <b>2</b> Energy. Draw <b>1</b> card. Exhaust.', fx: { energy: 2, draw: 1, exhaust: true } },
  },
  bloodPact: {
    name: 'Blood Pact', type: 'skill', cost: 0, rarity: 'uncommon', art: 'pact',
    text: 'Lose <b>3</b> HP. Draw <b>3</b> cards.', fx: { loseHp: 3, draw: 3 },
    up: { text: 'Lose <b>3</b> HP. Draw <b>4</b> cards.', fx: { loseHp: 3, draw: 4 } },
  },
  inflame: {
    name: 'Inflame', type: 'power', cost: 1, rarity: 'uncommon', art: 'muscle',
    text: 'Gain <b>2</b> Strength.', fx: { strength: 2 },
    up: { text: 'Gain <b>3</b> Strength.', fx: { strength: 3 } },
  },
  stoneSkin: {
    name: 'Stone Skin', type: 'power', cost: 1, rarity: 'uncommon', art: 'stone',
    text: 'At the end of your turn, gain <b>3</b> Block.', fx: { power: 'stoneSkin', powerAmt: 3 },
    up: { text: 'At the end of your turn, gain <b>5</b> Block.', fx: { power: 'stoneSkin', powerAmt: 5 } },
  },
  thornmail: {
    name: 'Thornmail', type: 'power', cost: 1, rarity: 'uncommon', art: 'thorns',
    text: 'Whenever you are attacked, deal <b>3</b> damage back.', fx: { power: 'thornmail', powerAmt: 3 },
    up: { text: 'Whenever you are attacked, deal <b>5</b> damage back.', fx: { power: 'thornmail', powerAmt: 5 } },
  },

  // ---- rare ----
  immolate: {
    name: 'Immolate', type: 'attack', cost: 2, rarity: 'rare', art: 'inferno',
    text: 'Deal <b>16</b> damage to ALL enemies. Apply <b>4</b> Burn to ALL.',
    fx: { dmg: 16, burn: 4, aoe: true },
    up: {
      text: 'Deal <b>22</b> damage to ALL enemies. Apply <b>6</b> Burn to ALL.',
      fx: { dmg: 22, burn: 6, aoe: true },
    },
  },
  offering: {
    name: 'Offering', type: 'skill', cost: 0, rarity: 'rare', art: 'chalice',
    text: 'Lose <b>6</b> HP. Gain <b>2</b> Energy. Draw <b>3</b> cards. Exhaust.',
    fx: { loseHp: 6, energy: 2, draw: 3, exhaust: true },
    up: {
      text: 'Lose <b>6</b> HP. Gain <b>2</b> Energy. Draw <b>5</b> cards. Exhaust.',
      fx: { loseHp: 6, energy: 2, draw: 5, exhaust: true },
    },
  },
  limitBreak: {
    name: 'Limit Break', type: 'skill', cost: 1, rarity: 'rare', art: 'break',
    text: 'Double your Strength. Exhaust.', fx: { doubleStrength: true, exhaust: true },
    up: { text: 'Double your Strength.', fx: { doubleStrength: true } },
  },
  battleFocus: {
    name: 'Battle Focus', type: 'power', cost: 1, rarity: 'rare', art: 'focus',
    text: 'At the start of your turn, draw <b>1</b> extra card.', fx: { power: 'battleFocus', powerAmt: 1 },
    up: { cost: 0, text: 'At the start of your turn, draw <b>1</b> extra card.', fx: { power: 'battleFocus', powerAmt: 1 } },
  },
  emberAvatar: {
    name: 'Ember Avatar', type: 'power', cost: 3, rarity: 'rare', art: 'avatar',
    text: 'At the start of your turn, gain <b>2</b> Strength.', fx: { power: 'emberAvatar', powerAmt: 2 },
    up: { text: 'At the start of your turn, gain <b>3</b> Strength.', fx: { power: 'emberAvatar', powerAmt: 3 } },
  },
};

/** The ten cards every climb starts with. */
export function starterDeck() {
  const deck = [];
  for (let i = 0; i < 5; i++) deck.push({ id: 'strike', up: false });
  for (let i = 0; i < 4; i++) deck.push({ id: 'defend', up: false });
  deck.push({ id: 'emberSlash', up: false });
  return deck;
}

/** Resolve a deck instance {id, up} to its effective definition. */
export function cardDef(inst) {
  const base = CARDS[inst.id];
  if (!inst.up) return { ...base, id: inst.id, up: false };
  return {
    ...base,
    id: inst.id,
    up: true,
    cost: base.up.cost ?? base.cost,
    text: base.up.text,
    fx: base.up.fx,
  };
}

/** Does this card need the player to pick one enemy? */
export function needsTarget(def) {
  const fx = def.fx;
  if (fx.aoe) return false;
  return Boolean(fx.dmg || fx.burn || fx.weak || fx.vulnerable);
}

/** Roll one reward card id, weighted by rarity (elites and bosses roll richer). */
export function rollRewardCard(rng, rich) {
  const rarity = rng.weighted([
    { item: 'common', weight: rich ? 45 : 62 },
    { item: 'uncommon', weight: rich ? 38 : 30 },
    { item: 'rare', weight: rich ? 17 : 8 },
  ]);
  const pool = Object.keys(CARDS).filter((id) => CARDS[id].rarity === rarity);
  return rng.pick(pool);
}

/** Shop price for a card, by rarity, with a little haggle-room jitter. */
export function cardPrice(rng, id) {
  const base = { common: 55, uncommon: 85, rare: 150 }[CARDS[id].rarity] ?? 60;
  return Math.round(base * rng.next() * 0.24 + base * 0.88);
}
