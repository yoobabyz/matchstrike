// Official 4-Spot-Color Silkscreen Matchbox-Label Palette, Typography & Procedural Print Patterns.

const PALETTE = {
  stock: '#F4E8CF',
  stockDark: '#DAC6A0',
  ivory: '#FCF7EB',
  ivoryDark: '#E8DABE',
  ink: '#1B1917',
  inkDeep: '#0E0D0C',
  blue: '#1E456E',
  blueDark: '#122B47',
  blueSoft: '#3D6996',
  green: '#2B6E53',
  greenDark: '#1B4936',
  greenSoft: '#498F73',
  rust: '#7D442B',
  rustDark: '#522A19',
  rustLight: '#A86240',
  ochre: '#EBB428',
  ochreDark: '#B88410',
  ochreLight: '#F9D976',
  vermilion: '#E03B2A',
  vermilionDark: '#A12013',
  vermilionBright: '#F4583D',
  soot: '#4B4640',
  sootLight: '#7A736A',
  creamLine: '#FFFBF2',
};

const FONTS = {
  display: '"Impact", "Arial Narrow", "Liberation Sans Narrow", "Trebuchet MS", sans-serif',
  title: '"Trebuchet MS", "Arial Narrow", "Liberation Sans", sans-serif',
  body: '"Trebuchet MS", "Liberation Sans", system-ui, sans-serif',
  mono: '"Courier New", "Liberation Mono", monospace',
};

// Strictly 3 Playable Archetypes (+ Ash Status/Curse) for 100% Codex consistency
const ARCHETYPE_COLORS = {
  strike: { primary: PALETTE.vermilion, dark: PALETTE.vermilionDark, tint: '#FCE4DE', label: 'STRIKE CHAIN' },
  flare: { primary: PALETTE.ochreDark, dark: PALETTE.rustDark, tint: '#FBF0D2', label: 'PHOSPHOR FLARE' },
  flint: { primary: PALETTE.blue, dark: PALETTE.blueDark, tint: '#DFEAF5', label: 'TIN & FLINT' },
  curse: { primary: PALETTE.soot, dark: PALETTE.ink, tint: '#E3DDD5', label: 'ASH CLINKER' },
};

const PrintTextures = (() => {
  let cachedPatterns = null;

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function buildPaperTile() {
    const c = makeCanvas(180, 180);
    const ctx = c.getContext('2d');
    const rng = MatchRNG.createRng('NEWSPRINT-PULP-1934');
    ctx.fillStyle = PALETTE.stock;
    ctx.fillRect(0, 0, 180, 180);

    // Subtle vintage horizontal laid-paper press grain lines
    for (let y = 0; y < 180; y += 4) {
      ctx.fillStyle = y % 8 === 0 ? 'rgba(125,68,43,0.045)' : 'rgba(255,251,240,0.08)';
      ctx.fillRect(0, y, 180, 1.5);
    }

    // Noticeable warm newsprint rag fibers & wood-pulp flecks
    for (let i = 0; i < 620; i += 1) {
      const x = rng.next() * 180;
      const y = rng.next() * 180;
      const w = 1.2 + rng.next() * 3.8;
      const h = 0.7 + rng.next() * 1.4;
      const pick = i % 4;
      ctx.fillStyle =
        pick === 0
          ? 'rgba(125,68,43,0.11)'
          : pick === 1
            ? 'rgba(27,25,23,0.08)'
            : pick === 2
              ? 'rgba(184,132,16,0.08)'
              : 'rgba(255,252,244,0.28)';
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rng.next() * Math.PI);
      ctx.fillRect(-w * 0.5, -h * 0.5, w, h);
      ctx.restore();
    }

    // Fine newsprint ink speckles
    for (let i = 0; i < 120; i += 1) {
      const x = rng.next() * 180;
      const y = rng.next() * 180;
      const r = 0.6 + rng.next() * 1.1;
      ctx.fillStyle = 'rgba(27,25,23,0.10)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    return c;
  }

  function buildHalftoneTile(color, spacing, radius) {
    const c = makeCanvas(spacing * 2, spacing * 2);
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

  function buildStrikerGritTile() {
    const c = makeCanvas(96, 48);
    const ctx = c.getContext('2d');
    const rng = MatchRNG.createRng('PHOSPHOR-GRIT-34');
    ctx.fillStyle = PALETTE.rust;
    ctx.fillRect(0, 0, 96, 48);
    // Diagonal honeycomb friction weave typical of real matchboxes
    ctx.strokeStyle = 'rgba(27,25,23,0.22)';
    ctx.lineWidth = 1.2;
    for (let i = -48; i < 144; i += 10) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 48, 48);
      ctx.moveTo(i + 48, 0);
      ctx.lineTo(i, 48);
      ctx.stroke();
    }
    for (let i = 0; i < 380; i += 1) {
      const x = rng.next() * 96;
      const y = rng.next() * 48;
      const r = 0.8 + rng.next() * 1.5;
      const pick = i % 5;
      ctx.fillStyle =
        pick === 0
          ? 'rgba(235,180,40,0.32)'
          : pick === 1
            ? 'rgba(224,59,42,0.30)'
            : 'rgba(27,25,23,0.30)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    return c;
  }

  function buildToothOverlay() {
    const c = makeCanvas(140, 140);
    const ctx = c.getContext('2d');
    const rng = MatchRNG.createRng('SILKSCREEN-TOOTH-34');
    for (let i = 0; i < 340; i += 1) {
      const x = rng.next() * 140;
      const y = rng.next() * 140;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(27,25,23,0.055)' : 'rgba(255,251,242,0.075)';
      ctx.fillRect(x, y, 1.8, 1.4);
    }
    return c;
  }

  function get(ctx) {
    if (cachedPatterns) return cachedPatterns;
    cachedPatterns = {
      paper: ctx.createPattern(buildPaperTile(), 'repeat'),
      // Bold, unmistakable vintage Benday halftone dot patterns!
      halftoneSky: ctx.createPattern(buildHalftoneTile('rgba(30,69,110,0.22)', 8, 2.25), 'repeat'),
      halftoneOchreSky: ctx.createPattern(buildHalftoneTile('rgba(184,132,16,0.24)', 8, 2.15), 'repeat'),
      halftoneInk: ctx.createPattern(buildHalftoneTile('rgba(27,25,23,0.28)', 6.5, 1.85), 'repeat'),
      halftoneBlue: ctx.createPattern(buildHalftoneTile('rgba(30,69,110,0.32)', 6.5, 1.9), 'repeat'),
      halftoneOchre: ctx.createPattern(buildHalftoneTile('rgba(184,132,16,0.32)', 6.5, 1.85), 'repeat'),
      halftoneVermilion: ctx.createPattern(buildHalftoneTile('rgba(224,59,42,0.30)', 6, 1.8), 'repeat'),
      halftoneCardShadow: ctx.createPattern(buildHalftoneTile('rgba(27,25,23,0.38)', 5.5, 1.8), 'repeat'),
      strikerGrit: ctx.createPattern(buildStrikerGritTile(), 'repeat'),
      tooth: ctx.createPattern(buildToothOverlay(), 'repeat'),
    };
    return cachedPatterns;
  }

  return { get };
})();
