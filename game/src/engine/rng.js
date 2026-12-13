// Deterministic Mulberry32 PRNG, seed hashing, and Daily Seed helpers.

const MatchRNG = (() => {
  function hashSeed(input) {
    if (typeof input === 'number' && Number.isFinite(input)) {
      return (input >>> 0) || 0x9e3779b9;
    }
    const text = String(input || 'MATCHSTRIKE-1934');
    let h = 2166136261 >>> 0;
    for (let i = 0; i < text.length; i += 1) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) || 0x9e3779b9;
  }

  function createRng(seedInput) {
    let state = hashSeed(seedInput);
    function next() {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function int(min, max) {
      return min + Math.floor(next() * (max - min + 1));
    }
    function pick(list) {
      if (!list || list.length === 0) return null;
      return list[Math.floor(next() * list.length)];
    }
    function shuffle(list) {
      const copy = list.slice();
      for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(next() * (i + 1));
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy;
    }
    function fork(label) {
      return createRng(`${state}:${label}`);
    }
    return { next, int, pick, shuffle, fork, seed: state };
  }

  function dailySeedCode(dateObj) {
    const d = dateObj || new Date();
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, '0');
    const day = String(d.getUTCDate()).padStart(2, '0');
    return `MS-${y}${m}${day}`;
  }

  return { hashSeed, createRng, dailySeedCode };
})();
