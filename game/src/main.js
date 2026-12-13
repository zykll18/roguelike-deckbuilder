// Boot and wiring. Owns the run, translates clicks and keys (data-action
// attributes from render.js) into state transitions, and re-renders after
// every change. Room logic that is not combat — travel, rewards, rest sites,
// the merchant, treasure — lives here; combat rules live in combat.js.

import { cardPrice, cardDef, needsTarget, rollRewardCard } from './cards.js';
import { combatGold, endTurn, playCard, startCombat } from './combat.js';
import { renderRun } from './render.js';
import { applyShot } from './shots.js';
import { gainGold, gainRelic, heal, newRun, rollRelic } from './state.js';
import { randomSeed } from './rng.js';

const app = document.getElementById('app');
const status = document.getElementById('status');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed')) || randomSeed();

let run = newRun(seed);
if (params.get('shot')) applyShot(run, params.get('shot'));

function render() {
  app.innerHTML = renderRun(run);
  const titles = {
    title: 'Ashen Spire. Press Begin the Climb.',
    map: `Map. Floor ${run.floor}. Choose a reachable room.`,
    combat: run.combat
      ? `Combat, turn ${run.combat.turn}. ${run.combat.energy} energy. Hand: ${run.combat.hand.map((c) => cardDef(c).name).join(', ')}.`
      : 'Combat.',
    reward: 'Victory. Choose a card.',
    rest: 'Rest site. Rest to heal, or smith to upgrade a card.',
    shop: 'The Ash Merchant. Buy cards or remove one.',
    treasure: 'Treasure.',
    victory: 'Victory. The spire falls silent.',
    over: 'Defeat. The ash claims you.',
  };
  status.textContent = titles[run.screen] ?? '';
}

/** Floating numbers fade on their own; clear them so re-renders stay clean. */
let fxTimer = null;
function scheduleFxClear() {
  clearTimeout(fxTimer);
  fxTimer = setTimeout(() => { run.fx = []; render(); }, 1050);
}

function toMap() {
  run.combat = null;
  run.reward = null;
  run.shop = null;
  run.overlay = null;
  run.screen = 'map';
  render();
}

/* ---------------- room transitions ---------------- */

function travel(nodeKeyTo) {
  const node = run.map.nodes.get(nodeKeyTo);
  if (!node) return;
  run.pos = nodeKeyTo;
  run.visited.add(nodeKeyTo);
  run.floor = node.r + 1;
  if (node.kind === 'battle' || node.kind === 'elite' || node.kind === 'boss') {
    startCombat(run, node.kind);
    run.screen = 'combat';
  } else if (node.kind === 'rest') {
    run.screen = 'rest';
  } else if (node.kind === 'shop') {
    run.shop = {
      cards: [0, 1, 2, 3].map(() => {
        const id = rollRewardCard(run.rng, false);
        return { id, price: cardPrice(run.rng, id), sold: false };
      }),
      removePrice: 75,
      removed: false,
    };
    run.screen = 'shop';
  } else if (node.kind === 'treasure') {
    const gold = run.rng.int(25, 45);
    gainGold(run, gold);
    const relic = rollRelic(run);
    if (relic) gainRelic(run, relic);
    run.reward = { gold, relic, cards: [] };
    run.screen = 'treasure';
  }
  render();
}

/** After a won fight: gold, a relic for elites, and a three-card draft. */
function combatWon() {
  const kind = run.combat.kind;
  if (kind === 'boss') {
    run.screen = 'victory';
    run.combat = null;
    render();
    return;
  }
  const gold = combatGold(run);
  let relic = null;
  if (kind === 'elite') {
    relic = rollRelic(run);
    if (relic) gainRelic(run, relic);
  }
  const cards = [];
  while (cards.length < 3) {
    const id = rollRewardCard(run.rng, kind === 'elite');
    if (!cards.includes(id)) cards.push(id);
  }
  run.reward = { gold, relic, cards };
  run.combat = null;
  run.screen = 'reward';
  render();
}

function afterCombatAction() {
  scheduleFxClear();
  if (run.combat?.over) {
    if (run.combat.won) setTimeout(combatWon, 900);
    else setTimeout(() => { run.screen = 'over'; run.combat = null; render(); }, 1100);
  }
  render();
}

/* ---------------- actions ---------------- */

const actions = {
  begin() {
    run = newRun(randomSeed());
    run.screen = 'map';
    render();
  },
  travel(el) {
    travel(el.dataset.node);
  },
  play(el) {
    const index = Number(el.dataset.index);
    const combat = run.combat;
    if (!combat || run.busy) return;
    const def = cardDef(combat.hand[index]);
    const living = combat.enemies.filter((e) => e.hp > 0).length;
    if (needsTarget(def) && living > 1 && combat.selected !== index) {
      combat.selected = index; // wait for a target click
      render();
      return;
    }
    if (playCard(run, index)) afterCombatAction();
  },
  target(el) {
    const combat = run.combat;
    if (!combat || combat.selected === null) return;
    if (playCard(run, combat.selected, Number(el.dataset.slot))) afterCombatAction();
  },
  async 'end-turn'() {
    const step = () => new Promise((resolve) => {
      render();
      scheduleFxClear();
      setTimeout(resolve, 520);
    });
    await endTurn(run, step);
    afterCombatAction();
  },
  'take-card'(el) {
    const id = run.reward.cards[Number(el.dataset.index)];
    if (id) run.deck.push({ id, up: false });
    toMap();
  },
  'skip-card'() {
    toMap();
  },
  'take-treasure'() {
    toMap();
  },
  'rest-heal'() {
    heal(run, Math.floor(run.maxHp * 0.3));
    toMap();
  },
  'rest-smith'() {
    run.overlay = 'upgrade';
    render();
  },
  'buy-card'(el) {
    const item = run.shop.cards[Number(el.dataset.index)];
    if (!item || item.sold || run.gold < item.price) return;
    run.gold -= item.price;
    item.sold = true;
    run.deck.push({ id: item.id, up: false });
    render();
  },
  'buy-remove'() {
    if (run.shop.removed || run.gold < run.shop.removePrice) return;
    run.overlay = 'remove';
    render();
  },
  'leave-shop'() {
    toMap();
  },
  'open-deck'() {
    run.overlay = 'deck';
    render();
  },
  'close-overlay'() {
    run.overlay = null;
    render();
  },
  'pick-deck-card'(el) {
    const index = Number(el.dataset.index);
    if (run.overlay === 'upgrade') {
      if (!run.deck[index].up) run.deck[index].up = true;
      run.overlay = null;
      toMap();
    } else if (run.overlay === 'remove') {
      run.deck.splice(index, 1);
      run.gold -= run.shop.removePrice;
      run.shop.removed = true;
      run.overlay = null;
      render();
    }
  },
};

app.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el || el.disabled) return;
  const action = actions[el.dataset.action];
  if (action) action(el);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (run.overlay) actions['close-overlay']();
    else if (run.combat) { run.combat.selected = null; render(); }
    return;
  }
  if (run.overlay) return;
  if (event.key.toLowerCase() === 'd' && run.screen !== 'title') {
    actions['open-deck']();
    return;
  }
  if (run.screen !== 'combat' || run.busy) return;
  if (event.key.toLowerCase() === 'e' || event.key === 'Enter') {
    actions['end-turn']();
    return;
  }
  const index = Number(event.key) - 1;
  if (index >= 0 && index < (run.combat?.hand.length ?? 0)) {
    actions.play({ dataset: { index: String(index) } });
  }
});

render();
