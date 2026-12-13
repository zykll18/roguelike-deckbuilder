// Seeded randomness. A whole run — map, encounters, rewards, shuffles — draws
// from one generator, so a seed fully determines a climb and the screenshot
// scenes (?shot=...&seed=N) render the same game every time.

/** mulberry32: a small, fast 32-bit generator with good-enough distribution. */
export function makeRng(seed) {
  let state = (seed >>> 0) || 1;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    /** Integer in [min, max], both ends included. */
    int(min, max) {
      return min + Math.floor(next() * (max - min + 1));
    },
    /** True with probability p. */
    chance(p) {
      return next() < p;
    },
    pick(list) {
      return list[Math.floor(next() * list.length)];
    },
    /** In-place Fisher–Yates shuffle; returns the same array. */
    shuffle(list) {
      for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
      return list;
    },
    /** Weighted pick from [{ item, weight }, ...]. */
    weighted(entries) {
      const total = entries.reduce((sum, e) => sum + e.weight, 0);
      let roll = next() * total;
      for (const e of entries) {
        roll -= e.weight;
        if (roll <= 0) return e.item;
      }
      return entries[entries.length - 1].item;
    },
  };
}

/** The seed for a fresh run when the URL does not pin one. */
export function randomSeed() {
  return Math.floor(Math.random() * 0xffffffff);
}
