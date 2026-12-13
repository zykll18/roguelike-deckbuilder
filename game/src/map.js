// The climb: a branching map of rooms up the spire. Six wandering paths are
// traced from the base to the boss; where paths cross, the player chooses.
// Rows are floors 1..12, then the boss alone at the top. Node kinds are
// dealt with a few promises: gentle first floors, no elite too early, a rest
// site on the last floor before the Warden, shops and treasure sprinkled in.

export const MAP_ROWS = 12;
export const MAP_COLS = 7;
export const BOSS_ROW = MAP_ROWS; // row index of the boss (floor 16)

const key = (r, c) => `${r},${c}`;

/** Generate a map: { nodes: Map<key, {r,c,kind}>, edges: Map<key, key[]> }. */
export function generateMap(rng) {
  const nodes = new Map();
  const edges = new Map();
  const addNode = (r, c) => {
    const k = key(r, c);
    if (!nodes.has(k)) nodes.set(k, { r, c, kind: 'battle' });
    if (!edges.has(k)) edges.set(k, []);
    return k;
  };

  // Trace six paths upward; each step drifts at most one column.
  const starts = new Set();
  while (starts.size < 3) starts.add(rng.int(0, MAP_COLS - 1));
  for (let p = 0; p < 6; p++) {
    let c = p < 3 ? [...starts][p] : rng.int(0, MAP_COLS - 1);
    let prev = addNode(0, c);
    for (let r = 1; r < MAP_ROWS; r++) {
      c = Math.max(0, Math.min(MAP_COLS - 1, c + rng.int(-1, 1)));
      const here = addNode(r, c);
      if (!edges.get(prev).includes(here)) edges.get(prev).push(here);
      prev = here;
    }
    const boss = addNode(BOSS_ROW, 3);
    if (!edges.get(prev).includes(boss)) edges.get(prev).push(boss);
  }

  dealKinds(rng, nodes);
  return { nodes, edges };
}

function dealKinds(rng, nodes) {
  const byRow = new Map();
  for (const node of nodes.values()) {
    if (!byRow.has(node.r)) byRow.set(node.r, []);
    byRow.get(node.r).push(node);
  }
  for (const [r, row] of byRow) {
    for (const node of row) {
      if (r === BOSS_ROW) node.kind = 'boss';
      else if (r === 0) node.kind = 'battle';
      else if (r === MAP_ROWS - 1) node.kind = 'rest'; // breathe before the Warden
      else if (r === 5 && rng.chance(0.75)) node.kind = 'treasure';
      else {
        node.kind = rng.weighted([
          { item: 'battle', weight: 52 },
          { item: 'elite', weight: r >= 4 ? 13 : 0 },
          { item: 'rest', weight: 17 },
          { item: 'shop', weight: 11 },
          { item: 'treasure', weight: 5 },
        ]);
      }
    }
    // No row of pure danger or pure comfort: keep at least one plain battle
    // on ordinary floors so every route offers a fair fight.
    if (r > 0 && r < MAP_ROWS - 1 && row.length > 1 && !row.some((n) => n.kind === 'battle')) {
      rng.pick(row).kind = 'battle';
    }
  }
}

/** Keys of the nodes the player may move to from `posKey` (null = the base). */
export function reachableFrom(map, posKey) {
  if (posKey === null) {
    return [...map.nodes.values()].filter((n) => n.r === 0).map((n) => key(n.r, n.c));
  }
  return map.edges.get(posKey) ?? [];
}

export const nodeKey = key;
