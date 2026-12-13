// The combat engine. Pure state transitions: every function takes the run and
// mutates run.combat, appending human-readable lines to run.log and floating
// numbers to run.fx for the renderer. The renderer owns timing (the enemy
// turn is stepped with delays); the rules live here.
//
// Turn structure, in the genre's classic shape:
//   player turn — Block from last turn falls away, Burn ticks, draw, play
//   cards for Energy; end turn discards the hand.
//   enemy turn — each enemy's Burn ticks, then its telegraphed intent lands.
// Statuses: Weak (deal 25% less attack damage), Vulnerable (take 50% more),
// Burn (damage at the start of the victim's turn, then fades by 1),
// Strength (flat bonus to every attack hit). Block absorbs damage first.

import { cardDef, needsTarget } from './cards.js';
import { rollEncounter, rollIntent, spawnEnemy } from './enemies.js';
import { gainGold, hasRelic, heal } from './state.js';

let fxSeq = 0;
function fx(run, slot, text, kind) {
  run.fx.push({ id: ++fxSeq, slot, text, kind });
}
function log(run, line) {
  run.log.unshift(line);
  if (run.log.length > 7) run.log.length = 7;
}

/** Begin a fight of `kind` ('battle' | 'elite' | 'boss') on the current floor. */
export function startCombat(run, kind) {
  const ids = rollEncounter(run.rng, kind, run.floor);
  const combat = {
    kind,
    enemies: ids.map((id) => spawnEnemy(run.rng, id)),
    drawPile: run.rng.shuffle(run.deck.map((c) => ({ ...c }))),
    hand: [],
    discardPile: [],
    exhaustPile: [],
    energy: 0,
    maxEnergy: 3,
    turn: 0,
    playerBlock: hasRelic(run, 'stoneIdol') ? 6 : 0,
    playerStrength: hasRelic(run, 'warBanner') ? 1 : 0,
    playerWeak: 0,
    playerVulnerable: 0,
    playerBurn: 0,
    powers: { stoneSkin: 0, battleFocus: 0, thornmail: 0, emberAvatar: 0 },
    selected: null,
    over: false,
    won: false,
  };
  run.combat = combat;
  run.log = [];
  for (const enemy of combat.enemies) rollIntent(run.rng, enemy);
  log(run, kind === 'boss' ? 'The Ashen Warden rises from the throne of cinders.'
    : kind === 'elite' ? 'An elite guardian bars the way!'
    : 'Enemies approach through the ash.');
  beginPlayerTurn(run, true);
  return combat;
}

function drawCards(run, count) {
  const combat = run.combat;
  for (let i = 0; i < count; i++) {
    if (combat.hand.length >= 10) return;
    if (combat.drawPile.length === 0) {
      if (combat.discardPile.length === 0) return;
      combat.drawPile = run.rng.shuffle(combat.discardPile);
      combat.discardPile = [];
      log(run, 'The discard pile is shuffled back into the deck.');
    }
    combat.hand.push(combat.drawPile.pop());
  }
}

export function beginPlayerTurn(run, first = false) {
  const combat = run.combat;
  combat.turn++;
  run.stats.turns++;
  // Block falls away — unless the Anchor holds it through the first turn.
  if (!(first && hasRelic(run, 'anchor'))) {
    if (!first) combat.playerBlock = 0;
  }
  if (combat.playerBurn > 0) {
    hurtPlayer(run, combat.playerBurn, true);
    log(run, `Burn sears you for ${combat.playerBurn}.`);
    combat.playerBurn = Math.max(0, combat.playerBurn - 1);
    if (checkDefeat(run)) return;
  }
  if (combat.powers.emberAvatar > 0) {
    combat.playerStrength += combat.powers.emberAvatar;
    fx(run, 'player', `+${combat.powers.emberAvatar} Strength`, 'buff');
  }
  combat.energy = combat.maxEnergy;
  combat.selected = null;
  let draw = 5 + combat.powers.battleFocus;
  if (first && hasRelic(run, 'swiftBoots')) draw += 2;
  drawCards(run, draw);
}

/** Damage to an enemy, through its Block. Returns HP actually lost. */
function hurtEnemy(run, enemy, amount, slot) {
  const blocked = Math.min(enemy.block, amount);
  enemy.block -= blocked;
  const through = amount - blocked;
  enemy.hp = Math.max(0, enemy.hp - through);
  if (through > 0) fx(run, slot, `-${through}`, 'dmg');
  else if (blocked > 0) fx(run, slot, 'Blocked', 'blocked');
  if (enemy.hp === 0 && !enemy.counted) {
    enemy.counted = true;
    run.stats.kills++;
    if (enemy.elite) run.stats.elitesSlain++;
    log(run, `${enemy.name} crumbles to ash.`);
  }
  return through;
}

/** Damage to the player. `piercing` ignores Block (Burn, Blood Pact, Offering). */
function hurtPlayer(run, amount, piercing = false) {
  const combat = run.combat;
  let through = amount;
  if (!piercing && combat.playerBlock > 0) {
    const blocked = Math.min(combat.playerBlock, amount);
    combat.playerBlock -= blocked;
    through = amount - blocked;
    if (through === 0 && blocked > 0) fx(run, 'player', 'Blocked', 'blocked');
  }
  if (through > 0) {
    run.hp = Math.max(0, run.hp - through);
    fx(run, 'player', `-${through}`, 'dmg');
  }
  return through;
}

/** One attack hit from the player, with Strength / Weak / Vulnerable applied. */
function playerHit(run, enemy, slot, base) {
  const combat = run.combat;
  let dmg = Math.max(0, base + combat.playerStrength);
  if (combat.playerWeak > 0) dmg = Math.floor(dmg * 0.75);
  if (enemy.vulnerable > 0) dmg = Math.floor(dmg * 1.5);
  return hurtEnemy(run, enemy, dmg, slot);
}

export function canPlay(run, handIndex) {
  const combat = run.combat;
  if (!combat || combat.over || run.busy) return false;
  const inst = combat.hand[handIndex];
  return Boolean(inst) && cardDef(inst).cost <= combat.energy;
}

/**
 * Play the card at handIndex. For targeted cards pass targetIndex (an enemy
 * slot); returns false when the play is not legal right now.
 */
export function playCard(run, handIndex, targetIndex = null) {
  const combat = run.combat;
  if (!canPlay(run, handIndex)) return false;
  const inst = combat.hand[handIndex];
  const def = cardDef(inst);
  const living = combat.enemies.map((e, i) => (e.hp > 0 ? i : -1)).filter((i) => i >= 0);
  if (needsTarget(def)) {
    if (targetIndex === null) {
      if (living.length === 1) targetIndex = living[0];
      else return false; // the UI selects the card and waits for a target
    }
    if (!living.includes(targetIndex)) return false;
  }

  combat.hand.splice(handIndex, 1);
  combat.energy -= def.cost;
  combat.selected = null;
  run.stats.cardsPlayed++;
  const fxBag = def.fx;
  const targets = fxBag.aoe ? living : targetIndex !== null ? [targetIndex] : [];

  if (fxBag.loseHp) hurtPlayer(run, fxBag.loseHp, true);
  if (fxBag.heal) {
    heal(run, fxBag.heal);
    fx(run, 'player', `+${fxBag.heal} HP`, 'heal');
  }
  if (fxBag.block) {
    combat.playerBlock += fxBag.block;
    fx(run, 'player', `+${fxBag.block} Block`, 'blocked');
  }
  if (fxBag.energy) combat.energy += fxBag.energy;
  if (fxBag.strength) {
    combat.playerStrength += fxBag.strength;
    fx(run, 'player', `+${fxBag.strength} Strength`, 'buff');
  }
  if (fxBag.doubleStrength) {
    combat.playerStrength *= 2;
    fx(run, 'player', `Strength ${combat.playerStrength}`, 'buff');
  }
  if (fxBag.power) {
    combat.powers[fxBag.power] += fxBag.powerAmt;
    fx(run, 'player', def.name, 'buff');
  }
  for (const slot of targets) {
    const enemy = combat.enemies[slot];
    if (fxBag.dmg) {
      let base = fxBag.dmg;
      if (fxBag.execute && enemy.hp < enemy.maxHp * fxBag.execute.threshold) base = fxBag.execute.dmg;
      for (let h = 0; h < (fxBag.hits ?? 1) && enemy.hp > 0; h++) playerHit(run, enemy, slot, base);
    }
    if (enemy.hp > 0) {
      if (fxBag.vulnerable) enemy.vulnerable += fxBag.vulnerable;
      if (fxBag.weak) enemy.weak += fxBag.weak;
      if (fxBag.burn) {
        enemy.burn += fxBag.burn;
        fx(run, slot, `Burn ${enemy.burn}`, 'buff');
      }
    }
  }
  if (fxBag.draw) drawCards(run, fxBag.draw);

  if (def.type === 'power' || fxBag.exhaust) combat.exhaustPile.push(inst);
  else combat.discardPile.push(inst);
  log(run, `You play ${def.name}${def.up ? '+' : ''}.`);

  if (checkVictory(run)) return true;
  checkDefeat(run);
  return true;
}

function checkVictory(run) {
  const combat = run.combat;
  if (combat.enemies.every((e) => e.hp <= 0)) {
    combat.over = true;
    combat.won = true;
    if (hasRelic(run, 'bloodVial')) heal(run, 3);
    log(run, 'Victory. The ash settles.');
    return true;
  }
  return false;
}

function checkDefeat(run) {
  if (run.hp <= 0 && run.combat && !run.combat.over) {
    run.combat.over = true;
    run.combat.won = false;
    log(run, 'The spire claims another climber.');
    return true;
  }
  return false;
}

/**
 * End the player's turn and resolve the enemies one at a time. `step` is
 * awaited between enemy actions so the renderer can animate each blow.
 */
export async function endTurn(run, step) {
  const combat = run.combat;
  if (!combat || combat.over || run.busy) return;
  run.busy = true;
  combat.selected = null;
  if (combat.powers.stoneSkin > 0) {
    combat.playerBlock += combat.powers.stoneSkin;
    fx(run, 'player', `+${combat.powers.stoneSkin} Block`, 'blocked');
  }
  combat.discardPile.push(...combat.hand);
  combat.hand = [];
  await step();

  for (let slot = 0; slot < combat.enemies.length; slot++) {
    const enemy = combat.enemies[slot];
    if (enemy.hp <= 0) continue;
    enemy.block = 0; // its Block falls away as its turn begins
    if (enemy.burn > 0) {
      hurtEnemy(run, enemy, enemy.burn, slot);
      log(run, `Burn sears ${enemy.name} for ${enemy.burn}.`);
      enemy.burn = Math.max(0, enemy.burn - 1);
      await step();
      if (checkVictory(run)) { run.busy = false; return; }
      if (enemy.hp <= 0) continue;
    }
    enemy.acting = true;
    await step();
    resolveIntent(run, enemy, slot);
    enemy.acting = false;
    await step();
    if (checkVictory(run) || checkDefeat(run)) { run.busy = false; return; }
  }

  // Statuses fade at the end of the round.
  combat.playerWeak = Math.max(0, combat.playerWeak - 1);
  combat.playerVulnerable = Math.max(0, combat.playerVulnerable - 1);
  for (const enemy of combat.enemies) {
    enemy.weak = Math.max(0, enemy.weak - 1);
    enemy.vulnerable = Math.max(0, enemy.vulnerable - 1);
    if (enemy.hp > 0) rollIntent(run.rng, enemy);
  }
  run.busy = false;
  beginPlayerTurn(run);
}

/** One enemy's telegraphed move lands. */
function resolveIntent(run, enemy, slot) {
  const combat = run.combat;
  const move = enemy.intent;
  if (!move) return;
  if (move.kind === 'attack') {
    for (let h = 0; h < (move.hits ?? 1); h++) {
      let dmg = Math.max(0, move.dmg + enemy.strength);
      if (enemy.weak > 0) dmg = Math.floor(dmg * 0.75);
      if (combat.playerVulnerable > 0) dmg = Math.floor(dmg * 1.5);
      hurtPlayer(run, dmg);
      if (combat.powers.thornmail > 0 && enemy.hp > 0) {
        hurtEnemy(run, enemy, combat.powers.thornmail, slot);
      }
      if (run.hp <= 0) break;
    }
    log(run, `${enemy.name} attacks.`);
  } else if (move.kind === 'block') {
    enemy.block += move.amt;
    fx(run, slot, `+${move.amt} Block`, 'blocked');
    log(run, `${enemy.name} braces behind its guard.`);
  } else if (move.kind === 'buff') {
    enemy.strength += move.strength;
    fx(run, slot, `+${move.strength} Strength`, 'buff');
    log(run, `${enemy.name} grows stronger.`);
  } else if (move.kind === 'ward') {
    enemy.block += move.amt;
    enemy.strength += move.strength;
    fx(run, slot, 'Warded', 'buff');
    log(run, `${enemy.name} wards itself and gathers strength.`);
  } else if (move.kind === 'debuff') {
    if (move.weak) combat.playerWeak += move.weak;
    if (move.vulnerable) combat.playerVulnerable += move.vulnerable;
    if (move.burn) combat.playerBurn += move.burn;
    fx(run, 'player', 'Cursed', 'buff');
    log(run, `${enemy.name} lays a curse on you.`);
  }
}

/** Gold for winning this fight, before the Golden Idol's cut. */
export function combatGold(run) {
  const kind = run.combat.kind;
  let gold = kind === 'boss' ? 0 : kind === 'elite' ? run.rng.int(28, 40) : run.rng.int(12, 24);
  if (hasRelic(run, 'goldenIdol')) gold = Math.round(gold * 1.3);
  gainGold(run, gold);
  return gold;
}
