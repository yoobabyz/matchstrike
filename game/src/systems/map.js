// Deterministic 3-Act Branching DAG Room Map Generator (15 Floors per Act, 6 Typed Nodes).

const MAP_NODE_META = {
  battle: { label: 'BATTLE', short: 'FOE', color: '#E63D2A', hint: 'Standard foe + Card Draft & Gold' },
  elite: { label: 'ELITE', short: 'ELITE', color: '#84452B', hint: 'Tough foe — guaranteed Relic!' },
  shop: { label: 'KIOSK SHOP', short: 'SHOP', color: '#EBB428', hint: 'Buy cards, relics, or trim deck' },
  rest: { label: 'PRESS REST', short: 'REST', color: '#2A7256', hint: 'Heal 35% HP or Upgrade a card' },
  event: { label: 'EVENT', short: 'EVENT', color: '#1E4C7A', hint: 'Branching workshop risk-reward' },
  boss: { label: 'ACT BOSS', short: 'BOSS', color: '#A12013', hint: 'Act Boss — win to advance Acts!' },
};

class ActMapGenerator {
  constructor() {
    this.NODE_META = MAP_NODE_META;
  }

  generateActMap(actIndex, rngInput) {
    const rng = rngInput.fork(`map_act_${actIndex}`);
    const floors = 15;
    const lanes = 4;
    const nodes = [];
    const byFloor = [];

    const f1 = [];
    for (let lane = 0; lane < 3; lane += 1) {
      const node = {
        id: `a${actIndex}_f1_l${lane}`,
        act: actIndex,
        floor: 1,
        lane: lane + 0.5,
        type: 'battle',
        next: [],
        visited: false,
      };
      nodes.push(node);
      f1.push(node);
    }
    byFloor.push(f1);

    for (let floor = 2; floor <= floors - 1; floor += 1) {
      const count = floor === 14 ? 3 : rng.int(3, lanes);
      const laneSlots = count === 3 ? [0.4, 1.5, 2.6] : [0.15, 1.05, 1.95, 2.85];
      const floorNodes = [];
      for (let i = 0; i < count; i += 1) {
        let type = 'battle';
        if (floor === 8) {
          type = i === 1 ? 'rest' : i === 2 ? 'shop' : 'event';
        } else if (floor === 14) {
          type = 'rest';
        } else {
          const r = rng.next();
          if (floor >= 5 && r < 0.19) type = 'elite';
          else if (r < 0.36) type = 'event';
          else if (r < 0.49 && floor >= 4) type = 'shop';
          else if (r < 0.62 && floor >= 6) type = 'rest';
          else type = 'battle';
        }
        const node = {
          id: `a${actIndex}_f${floor}_l${i}`,
          act: actIndex,
          floor,
          lane: laneSlots[i],
          type,
          next: [],
          visited: false,
        };
        nodes.push(node);
        floorNodes.push(node);
      }
      byFloor.push(floorNodes);
    }

    const bossCandidates = BOSS_CATALOG.filter((b) => b.act === actIndex);
    const bossDef = rng.pick(bossCandidates) || BOSS_CATALOG[0];
    const bossNode = {
      id: `a${actIndex}_f15_boss`,
      act: actIndex,
      floor: 15,
      lane: 1.5,
      type: 'boss',
      bossId: bossDef.id,
      next: [],
      visited: false,
    };
    nodes.push(bossNode);
    byFloor.push([bossNode]);

    for (let f = 0; f < byFloor.length - 1; f += 1) {
      const curRow = byFloor[f];
      const nextRow = byFloor[f + 1];
      for (const cur of curRow) {
        const sorted = nextRow.slice().sort((a, b) => Math.abs(a.lane - cur.lane) - Math.abs(b.lane - cur.lane));
        cur.next.push(sorted[0].id);
        if (sorted.length > 1 && rng.next() < 0.55) cur.next.push(sorted[1].id);
      }
      for (const target of nextRow) {
        if (!curRow.some((c) => c.next.includes(target.id))) {
          const nearest = curRow.slice().sort((a, b) => Math.abs(a.lane - target.lane) - Math.abs(b.lane - target.lane))[0];
          nearest.next.push(target.id);
        }
      }
    }

    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    return { act: actIndex, bossId: bossDef.id, bossName: bossDef.name, nodes, byFloor, byId, currentNodeId: null, visitedIds: [] };
  }

  reachableNodeIds(map) {
    if (!map) return [];
    if (!map.currentNodeId) return map.byFloor[0].map((n) => n.id);
    const cur = map.byId[map.currentNodeId];
    return cur ? cur.next.slice() : [];
  }
}

const MapSystem = new ActMapGenerator();
