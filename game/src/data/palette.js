// 1934 Gaslit Matchbox Collector's Palette — Rich Atmospheric Foundry Depth + Luminous Ivory Phillumeny Cards.

const PALETTE = {
  // Deep Atmospheric Foundry & Mahogany Workbench Grounds
  foundryDeep: '#121926',
  foundryMid: '#1C283C',
  foundryWarm: '#2D211B',
  mahogany: '#2A1812',
  mahoganyLight: '#46281D',
  velvetNavy: '#162336',
  velvetTeal: '#15312A',
  brass: '#D8A23C',
  brassBright: '#F7D36C',
  brassDark: '#8F6218',

  // Vintage Matchbox Label Paper & 4-Spot Silkscreen Inks
  stock: '#F4E7CD',
  stockDark: '#D7C19A',
  ivory: '#FCF7EC',
  ivoryDark: '#E6D6B8',
  ink: '#181412',
  inkDeep: '#0B0908',
  blue: '#1E4C7A',
  blueDark: '#122E4D',
  blueSoft: '#3D76AD',
  green: '#2A7256',
  greenDark: '#194936',
  greenSoft: '#499878',
  rust: '#84452B',
  rustDark: '#542917',
  rustLight: '#B4643E',
  ochre: '#EBB428',
  ochreDark: '#B88210',
  ochreLight: '#FFE278',
  vermilion: '#E63D2A',
  vermilionDark: '#A12013',
  vermilionBright: '#FF6238',
  amberGlow: '#FF9B35',
  soot: '#4B453F',
  sootLight: '#7D756C',
  creamLine: '#FFFBF2',
};

const FONTS = {
  display: '"Impact", "Arial Narrow", "Liberation Sans Narrow", "Trebuchet MS", sans-serif',
  title: '"Trebuchet MS", "Arial Narrow", "Liberation Sans", sans-serif',
  body: '"Trebuchet MS", "Liberation Sans", system-ui, sans-serif',
  mono: '"Courier New", "Liberation Mono", monospace',
};

const ARCHETYPE_COLORS = {
  strike: { primary: PALETTE.vermilion, dark: PALETTE.vermilionDark, tint: '#FCE4DE', foil: '#FF9068', label: 'STRIKE CHAIN' },
  flare: { primary: PALETTE.ochreDark, dark: PALETTE.rustDark, tint: '#FBF0D2', foil: '#FFE278', label: 'PHOSPHOR FLARE' },
  flint: { primary: PALETTE.blue, dark: PALETTE.blueDark, tint: '#DFEBF6', foil: '#7EB3E6', label: 'TIN & FLINT' },
  curse: { primary: PALETTE.soot, dark: PALETTE.ink, tint: '#E2DCD4', foil: '#948B82', label: 'ASH CLINKER' },
};

class PrintTextureCache {
  constructor() {
    this.cached = null;
  }

  makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  buildPaperTile() {
    const c = this.makeCanvas(180, 180);
    const ctx = c.getContext('2d');
    const rng = createRng('NEWSPRINT-PULP-1934');
    ctx.fillStyle = PALETTE.stock;
    ctx.fillRect(0, 0, 180, 180);
    for (let y = 0; y < 180; y += 4) {
      ctx.fillStyle = y % 8 === 0 ? 'rgba(125,68,43,0.045)' : 'rgba(255,251,240,0.08)';
      ctx.fillRect(0, y, 180, 1.5);
    }
    for (let i = 0; i < 480; i += 1) {
      const x = rng.next() * 180;
      const y = rng.next() * 180;
      const w = 1.2 + rng.next() * 3.4;
      const h = 0.7 + rng.next() * 1.2;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(125,68,43,0.10)' : i % 3 === 1 ? 'rgba(27,25,23,0.07)' : 'rgba(255,252,244,0.24)';
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rng.next() * Math.PI);
      ctx.fillRect(-w * 0.5, -h * 0.5, w, h);
      ctx.restore();
    }
    return c;
  }

  buildWoodTile() {
    const c = this.makeCanvas(220, 140);
    const ctx = c.getContext('2d');
    const rng = createRng('MAHOGANY-BENCH-1934');
    ctx.fillStyle = PALETTE.mahogany;
    ctx.fillRect(0, 0, 220, 140);
    for (let y = 0; y < 140; y += 6) {
      ctx.fillStyle = y % 12 === 0 ? 'rgba(70,40,29,0.55)' : 'rgba(12,6,4,0.34)';
      ctx.fillRect(0, y, 220, 3);
    }
    for (let i = 0; i < 160; i += 1) {
      const x = rng.next() * 220;
      const y = rng.next() * 140;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(216,162,60,0.05)' : 'rgba(8,4,2,0.18)';
      ctx.fillRect(x, y, 14 + rng.next() * 28, 1.5);
    }
    return c;
  }

  buildHalftoneTile(color, spacing, radius) {
    const c = this.makeCanvas(spacing * 2, spacing * 2);
    const ctx = c.getContext('2d');
    ctx.fillStyle = color;
    const pts = [
      [spacing * 0.5, spacing * 0.5],
      [spacing * 1.5, spacing * 1.5],
    ];
    for (const [px, py] of pts) {
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    return c;
  }

  buildStrikerGritTile() {
    const c = this.makeCanvas(96, 48);
    const ctx = c.getContext('2d');
    const rng = createRng('PHOSPHOR-GRIT-34');
    ctx.fillStyle = PALETTE.rust;
    ctx.fillRect(0, 0, 96, 48);
    ctx.strokeStyle = 'rgba(27,25,23,0.28)';
    ctx.lineWidth = 1.2;
    for (let i = -48; i < 144; i += 10) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 48, 48);
      ctx.moveTo(i + 48, 0);
      ctx.lineTo(i, 48);
      ctx.stroke();
    }
    for (let i = 0; i < 360; i += 1) {
      const x = rng.next() * 96;
      const y = rng.next() * 48;
      const r = 0.8 + rng.next() * 1.5;
      const pick = i % 5;
      ctx.fillStyle =
        pick === 0 ? 'rgba(255,214,102,0.34)' : pick === 1 ? 'rgba(230,61,42,0.32)' : 'rgba(18,14,12,0.34)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    return c;
  }

  buildToothOverlay() {
    const c = this.makeCanvas(140, 140);
    const ctx = c.getContext('2d');
    const rng = createRng('SILKSCREEN-TOOTH-34');
    for (let i = 0; i < 280; i += 1) {
      const x = rng.next() * 140;
      const y = rng.next() * 140;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.038)' : 'rgba(255,246,225,0.036)';
      ctx.fillRect(x, y, 1.6, 1.4);
    }
    return c;
  }

  get(ctx) {
    if (this.cached) return this.cached;
    this.cached = {
      paper: ctx.createPattern(this.buildPaperTile(), 'repeat'),
      wood: ctx.createPattern(this.buildWoodTile(), 'repeat'),
      halftoneGold: ctx.createPattern(this.buildHalftoneTile('rgba(247,211,108,0.16)', 7.5, 1.9), 'repeat'),
      halftoneAmber: ctx.createPattern(this.buildHalftoneTile('rgba(255,155,53,0.18)', 7, 1.8), 'repeat'),
      halftoneInk: ctx.createPattern(this.buildHalftoneTile('rgba(11,9,8,0.28)', 6, 1.7), 'repeat'),
      halftoneBlue: ctx.createPattern(this.buildHalftoneTile('rgba(30,76,122,0.32)', 6, 1.8), 'repeat'),
      halftoneOchre: ctx.createPattern(this.buildHalftoneTile('rgba(184,130,16,0.30)', 6, 1.75), 'repeat'),
      halftoneVermilion: ctx.createPattern(this.buildHalftoneTile('rgba(230,61,42,0.28)', 6, 1.7), 'repeat'),
      halftoneCardShadow: ctx.createPattern(this.buildHalftoneTile('rgba(10,7,5,0.48)', 5.5, 1.75), 'repeat'),
      strikerGrit: ctx.createPattern(this.buildStrikerGritTile(), 'repeat'),
      tooth: ctx.createPattern(this.buildToothOverlay(), 'repeat'),
    };
    return this.cached;
  }
}

const PrintTextures = new PrintTextureCache();
