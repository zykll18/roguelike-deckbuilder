// The spire's denizens. Each enemy is data: a hit-point range, the art key the
// renderer draws, and a move list. Moves are chosen by weighted roll (never
// the same debuff twice running), and the chosen move is shown to the player
// as an intent before it lands — reading intents is the heart of the game.
//
// Move kinds: attack {dmg, hits} · block {amt} · buff {strength} ·
//             debuff {weak, vulnerable, burn} · ward {amt, strength}

export const ENEMIES = {
  ashImp: {
    name: 'Ash Imp', hp: [27, 33], art: 'imp',
    moves: [
      { kind: 'attack', dmg: 6, weight: 5 },
      { kind: 'attack', dmg: 9, weight: 3 },
      { kind: 'buff', strength: 2, weight: 2 },
    ],
  },
  cinderHound: {
    name: 'Cinder Hound', hp: [31, 37], art: 'hound',
    moves: [
      { kind: 'attack', dmg: 4, hits: 2, weight: 4 },
      { kind: 'attack', dmg: 11, weight: 4 },
      { kind: 'debuff', weak: 1, weight: 2 },
    ],
  },
  cultAcolyte: {
    name: 'Cult Acolyte', hp: [37, 43], art: 'acolyte',
    moves: [
      { kind: 'attack', dmg: 9, weight: 5 },
      { kind: 'debuff', weak: 2, weight: 3 },
      { kind: 'attack', dmg: 12, weight: 3 },
    ],
  },
  graveWraith: {
    name: 'Grave Wraith', hp: [33, 39], art: 'wraith',
    moves: [
      { kind: 'debuff', vulnerable: 2, weight: 3 },
      { kind: 'attack', dmg: 12, weight: 5 },
      { kind: 'attack', dmg: 7, hits: 2, weight: 3 },
    ],
  },
  stoneGolem: {
    name: 'Stone Golem', hp: [54, 62], art: 'golem',
    moves: [
      { kind: 'attack', dmg: 12, weight: 5 },
      { kind: 'block', amt: 11, weight: 3 },
      { kind: 'attack', dmg: 15, weight: 3 },
    ],
  },
  pyreSister: {
    name: 'Pyre Sister', hp: [39, 46], art: 'witch',
    moves: [
      { kind: 'debuff', burn: 3, weight: 3 },
      { kind: 'attack', dmg: 11, weight: 5 },
      { kind: 'ward', amt: 8, strength: 1, weight: 2 },
    ],
  },
  spireKnight: {
    name: 'Spire Knight', hp: [86, 86], art: 'knight', elite: true,
    moves: [
      { kind: 'attack', dmg: 14, weight: 5 },
      { kind: 'ward', amt: 12, strength: 2, weight: 3 },
      { kind: 'attack', dmg: 6, hits: 3, weight: 4 },
    ],
  },
  pyreMatriarch: {
    name: 'Pyre Matriarch', hp: [74, 74], art: 'matriarch', elite: true,
    moves: [
      { kind: 'debuff', burn: 4, weak: 1, weight: 3 },
      { kind: 'attack', dmg: 16, weight: 5 },
      { kind: 'attack', dmg: 9, hits: 2, weight: 4 },
    ],
  },
  ashenWarden: {
    name: 'The Ashen Warden', hp: [175, 175], art: 'warden', boss: true,
    moves: [
      { kind: 'attack', dmg: 17, weight: 5 },
      { kind: 'attack', dmg: 7, hits: 3, weight: 4 },
      { kind: 'ward', amt: 16, strength: 2, weight: 3 },
      { kind: 'debuff', weak: 2, vulnerable: 1, weight: 2 },
      { kind: 'attack', dmg: 26, weight: 2 },
    ],
  },
};

/** Encounter tables by depth: early floors are gentler than the heights. */
const ENCOUNTERS = {
  early: [['ashImp'], ['ashImp', 'ashImp'], ['cinderHound'], ['cultAcolyte']],
  mid: [
    ['cinderHound'], ['graveWraith'], ['cultAcolyte', 'ashImp'],
    ['stoneGolem'], ['pyreSister'], ['ashImp', 'ashImp'],
  ],
  late: [
    ['stoneGolem', 'ashImp'], ['graveWraith', 'ashImp'], ['cultAcolyte', 'graveWraith'],
    ['pyreSister', 'cinderHound'], ['stoneGolem'],
  ],
  elite: [['spireKnight'], ['pyreMatriarch']],
  boss: [['ashenWarden']],
};

/** Pick the enemy ids for a node of `kind` on `floor` (1-based). */
export function rollEncounter(rng, kind, floor) {
  if (kind === 'elite') return [...rng.pick(ENCOUNTERS.elite)];
  if (kind === 'boss') return [...ENCOUNTERS.boss[0]];
  const band = floor <= 4 ? 'early' : floor <= 10 ? 'mid' : 'late';
  return [...rng.pick(ENCOUNTERS[band])];
}

/** A fresh combat instance of an enemy definition. */
export function spawnEnemy(rng, id) {
  const def = ENEMIES[id];
  const hp = rng.int(def.hp[0], def.hp[1]);
  return {
    id, name: def.name, art: def.art, elite: Boolean(def.elite), boss: Boolean(def.boss),
    hp, maxHp: hp, block: 0, strength: 0, weak: 0, vulnerable: 0, burn: 0,
    intent: null, lastMoveKind: null,
  };
}

/** Choose (and telegraph) an enemy's next move. */
export function rollIntent(rng, enemy) {
  const def = ENEMIES[enemy.id];
  const options = def.moves
    .filter((m) => !(m.kind === 'debuff' && enemy.lastMoveKind === 'debuff'))
    .map((m) => ({ item: m, weight: m.weight }));
  enemy.intent = { ...rng.weighted(options) };
  enemy.lastMoveKind = enemy.intent.kind;
  return enemy.intent;
}

/** Short label for an intent bubble, e.g. "14" or "6×3" or "Buff". */
export function intentLabel(enemy) {
  const m = enemy.intent;
  if (!m) return { icon: 'unknown', big: '?', word: '' };
  if (m.kind === 'attack') {
    const per = Math.max(0, m.dmg + enemy.strength);
    const shown = enemy.weak > 0 ? Math.floor(per * 0.75) : per;
    return {
      icon: 'sword',
      big: m.hits && m.hits > 1 ? `${shown}×${m.hits}` : `${shown}`,
      word: 'attacking',
    };
  }
  if (m.kind === 'block') return { icon: 'shield', big: `${m.amt}`, word: 'defending' };
  if (m.kind === 'buff') return { icon: 'muscle', big: `+${m.strength}`, word: 'strengthening' };
  if (m.kind === 'ward') return { icon: 'ward', big: `${m.amt}`, word: 'warding' };
  return { icon: 'curse', big: '', word: 'cursing you' };
}
