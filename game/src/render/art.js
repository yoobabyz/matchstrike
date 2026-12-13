// Procedural 1930s Matchbox-Label 4-Color Silkscreen Art Primitives, Card Illustrations & Character Rigs.

const MatchArt = (() => {
  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawRegistrationMark(ctx, x, y, r) {
    ctx.save();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.moveTo(x - r * 1.65, y);
    ctx.lineTo(x + r * 1.65, y);
    ctx.moveTo(x, y - r * 1.65);
    ctx.lineTo(x, y + r * 1.65);
    ctx.stroke();
    ctx.restore();
  }

  function drawColorProofDots(ctx, x, y) {
    const inks = [PALETTE.blue, PALETTE.green, PALETTE.ochre, PALETTE.vermilion];
    ctx.save();
    for (let i = 0; i < inks.length; i += 1) {
      ctx.fillStyle = inks[i];
      ctx.beginPath();
      ctx.arc(x + i * 11, y, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSerratedStrikerEdge(ctx, x, y, w, h, teeth, pat) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    const step = h / teeth;
    for (let i = 0; i < teeth; i += 1) {
      const ty = y + i * step;
      ctx.lineTo(x + w - 3.2, ty + step * 0.5);
      ctx.lineTo(x + w, ty + step);
    }
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fillStyle = pat ? pat.strikerGrit : PALETTE.rust;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  }

  function drawMatchFlame(ctx, x, y, scale, phase) {
    const sway = Math.sin(phase || 0) * 2.2 * scale;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Radiant luminous paper-white outer halo (brightest focal point even in grayscale!)
    ctx.save();
    const halo = ctx.createRadialGradient(0, -16, 4, 0, -16, 36);
    halo.addColorStop(0, 'rgba(255,255,248,0.92)');
    halo.addColorStop(0.55, 'rgba(255,242,190,0.45)');
    halo.addColorStop(1, 'rgba(255,242,190,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, -16, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Outer vermilion silkscreen silhouette (misregistered +2px)
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.bezierCurveTo(-15, -2, -16, -24, sway, -39);
    ctx.bezierCurveTo(16, -24, 15, -2, 0, 4);
    ctx.closePath();
    ctx.save();
    ctx.translate(2, 1.5);
    ctx.fillStyle = PALETTE.vermilion;
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.1;
    ctx.stroke();

    // Bright Sulfur-Gold middle tongue
    ctx.beginPath();
    ctx.moveTo(0, 1);
    ctx.bezierCurveTo(-10.5, -4, -10.5, -20, sway * 0.7, -30);
    ctx.bezierCurveTo(10.5, -20, 10.5, -4, 0, 1);
    ctx.closePath();
    ctx.fillStyle = '#FFE27A';
    ctx.fill();

    // Pure white-hot incandescent core (brightest luminance point on screen!)
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.bezierCurveTo(-6, -5, -5.5, -15, sway * 0.4, -21);
    ctx.bezierCurveTo(5.5, -15, 6, -5, 0, -1);
    ctx.closePath();
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Inked bright sparks dancing off tip
    const sparks = [
      [-12, -31, 2.3],
      [12, -27, 2.1],
      [3 + sway * 0.6, -45, 2.5],
    ];
    for (const [sx, sy, sr] of sparks) {
      ctx.fillStyle = '#FFF5C2';
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSunburst(ctx, cx, cy, r, rays, colorA, colorB) {
    ctx.save();
    const step = (Math.PI * 2) / rays;
    for (let i = 0; i < rays; i += 1) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, i * step, (i + 0.5) * step);
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
      ctx.fill();
    }
    ctx.restore();
  }

  function drawMatchstick(ctx, x1, y1, x2, y2, thickness, lit) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(x1, y1);
    ctx.rotate(ang);

    // Wooden stick
    ctx.fillStyle = PALETTE.stockDark;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.rect(0, -thickness * 0.5, len - thickness * 1.1, thickness);
    ctx.fill();
    ctx.stroke();

    // Top wood highlight
    ctx.fillStyle = PALETTE.ivory;
    ctx.fillRect(2, -thickness * 0.35, Math.max(2, len - thickness * 1.4), thickness * 0.25);

    // Matchhead bulb
    ctx.beginPath();
    ctx.ellipse(len - thickness * 0.55, 0, thickness * 1.1, thickness * 0.88, 0, 0, Math.PI * 2);
    ctx.fillStyle = lit ? PALETTE.vermilion : PALETTE.rust;
    ctx.fill();
    ctx.stroke();

    // Specular oval on head
    ctx.fillStyle = lit ? PALETTE.ochreLight : PALETTE.stock;
    ctx.beginPath();
    ctx.ellipse(len - thickness * 0.72, -thickness * 0.25, thickness * 0.36, thickness * 0.2, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawIntentIcon(ctx, type, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    if (type === 'attack' || type === 'multi') {
      // Crossed match-blade dagger + flame spark
      ctx.fillStyle = PALETTE.vermilion;
      ctx.beginPath();
      ctx.moveTo(-size * 0.72, size * 0.65);
      ctx.lineTo(size * 0.42, -size * 0.68);
      ctx.lineTo(size * 0.74, -size * 0.74);
      ctx.lineTo(size * 0.65, -size * 0.34);
      ctx.lineTo(-size * 0.45, size * 0.74);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Crossguard
      ctx.fillStyle = PALETTE.ochre;
      ctx.beginPath();
      ctx.moveTo(-size * 0.55, size * 0.05);
      ctx.lineTo(-size * 0.05, size * 0.55);
      ctx.lineTo(-size * 0.22, size * 0.72);
      ctx.lineTo(-size * 0.72, size * 0.22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (type === 'defend' || type === 'defend_attack') {
      // Tin shield
      ctx.fillStyle = PALETTE.blue;
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.78);
      ctx.lineTo(size * 0.68, -size * 0.48);
      ctx.lineTo(size * 0.56, size * 0.22);
      ctx.lineTo(0, size * 0.8);
      ctx.lineTo(-size * 0.56, size * 0.22);
      ctx.lineTo(-size * 0.68, -size * 0.48);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ivory;
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.44);
      ctx.lineTo(size * 0.28, -size * 0.28);
      ctx.lineTo(0, size * 0.35);
      ctx.lineTo(-size * 0.28, -size * 0.28);
      ctx.closePath();
      ctx.fill();
    } else if (type === 'buff' || type === 'charge') {
      // Rising sunburst lightning chevron
      ctx.fillStyle = PALETTE.ochre;
      ctx.beginPath();
      ctx.moveTo(size * 0.12, -size * 0.82);
      ctx.lineTo(-size * 0.55, size * 0.08);
      ctx.lineTo(0, size * 0.08);
      ctx.lineTo(-size * 0.16, size * 0.82);
      ctx.lineTo(size * 0.58, -size * 0.12);
      ctx.lineTo(size * 0.02, -size * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // Curse / soot skull-cloud
      ctx.fillStyle = PALETTE.green;
      ctx.beginPath();
      ctx.arc(-size * 0.26, 0, size * 0.38, 0, Math.PI * 2);
      ctx.arc(size * 0.26, 0, size * 0.36, 0, Math.PI * 2);
      ctx.arc(0, -size * 0.28, size * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawCardArtwork(ctx, artKey, x, y, w, h, pat) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 4);
    ctx.clip();

    const cx = x + w * 0.5;
    const cy = y + h * 0.52;

    if (artKey === 'phosphor_flare') {
      ctx.fillStyle = PALETTE.blue;
      ctx.fillRect(x, y, w, h);
      drawSunburst(ctx, cx, cy + 12, w * 0.95, 16, PALETTE.ochre, PALETTE.vermilion);
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(x, y + h * 0.62, w, h * 0.38);
      drawMatchstick(ctx, cx - 44, y + h + 4, cx + 10, cy - 8, 7.5, true);
      drawMatchstick(ctx, cx + 44, y + h + 4, cx - 10, cy - 8, 7.5, true);
      drawMatchstick(ctx, cx, y + h + 8, cx, cy - 16, 8, true);
      drawMatchFlame(ctx, cx, cy - 10, 1.08, 0.4);
    } else if (artKey === 'striker_slash') {
      ctx.fillStyle = '#F6DFC4';
      ctx.fillRect(x, y, w, h);
      // Diagonal poster split
      ctx.fillStyle = PALETTE.blue;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * 0.68, y);
      ctx.lineTo(x + w * 0.36, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(x, y, w * 0.48, h);
      // Sweeping vermilion slash crescent
      ctx.beginPath();
      ctx.moveTo(x + 12, y + h - 10);
      ctx.quadraticCurveTo(cx - 4, y + 6, x + w - 10, y + 16);
      ctx.quadraticCurveTo(cx + 12, y + 28, x + 28, y + h - 4);
      ctx.closePath();
      ctx.fillStyle = PALETTE.vermilion;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawMatchstick(ctx, x + 16, y + h - 12, x + w - 22, y + 20, 7, true);
      // Spark bursts
      for (const [sx, sy] of [[x + w - 24, y + 16], [cx + 22, cy - 12], [cx + 34, cy + 14]]) {
        ctx.fillStyle = PALETTE.ochre;
        ctx.beginPath();
        ctx.arc(sx, sy, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else if (artKey === 'tin_buckler') {
      ctx.fillStyle = PALETTE.stock;
      ctx.fillRect(x, y, w, h);
      // Horizontal poster stripes
      ctx.fillStyle = pat.halftoneBlue;
      ctx.fillRect(x, y + h * 0.5, w, h * 0.5);
      // Embossed Prussian tin shield
      ctx.save();
      ctx.translate(cx, cy + 2);
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.lineTo(30, -20);
      ctx.lineTo(25, 12);
      ctx.lineTo(0, 32);
      ctx.lineTo(-25, 12);
      ctx.lineTo(-30, -20);
      ctx.closePath();
      ctx.save();
      ctx.translate(2, 2);
      ctx.fillStyle = PALETTE.blue;
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Inner brass rim
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(22, -14);
      ctx.lineTo(18, 9);
      ctx.lineTo(0, 24);
      ctx.lineTo(-18, 9);
      ctx.lineTo(-22, -14);
      ctx.closePath();
      ctx.strokeStyle = PALETTE.ochre;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Crossed brass matches crest
      drawMatchstick(ctx, -14, 12, 14, -12, 4.6, false);
      drawMatchstick(ctx, 14, 12, -14, -12, 4.6, false);
      // Metallic highlight stripe
      ctx.fillStyle = 'rgba(255,251,242,0.34)';
      ctx.beginPath();
      ctx.moveTo(-18, -20);
      ctx.lineTo(-6, -24);
      ctx.lineTo(-18, 12);
      ctx.lineTo(-25, 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (artKey === 'bellows_draft') {
      ctx.fillStyle = PALETTE.green;
      ctx.fillRect(x, y, w, h);
      drawSunburst(ctx, x + w - 18, cy, w * 0.9, 14, PALETTE.greenSoft, PALETTE.green);
      // Swirl wind ribbons
      ctx.strokeStyle = PALETTE.ivory;
      ctx.lineWidth = 2.4;
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.moveTo(cx + 8, cy - 12 + i * 11);
        ctx.bezierCurveTo(cx + 28, cy - 22 + i * 10, cx + 42, cy + 4 + i * 7, x + w - 8, cy - 8 + i * 9);
        ctx.stroke();
      }
      // Wooden bellows body
      ctx.save();
      ctx.translate(cx - 18, cy + 2);
      ctx.fillStyle = PALETTE.rust;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-28, -20);
      ctx.lineTo(18, -8);
      ctx.lineTo(18, 8);
      ctx.lineTo(-28, 20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Accordion folds
      ctx.strokeStyle = PALETTE.ochre;
      ctx.lineWidth = 2;
      for (let k = -10; k <= 10; k += 10) {
        ctx.beginPath();
        ctx.moveTo(-22, k);
        ctx.lineTo(12, k * 0.4);
        ctx.stroke();
      }
      // Brass nozzle
      ctx.fillStyle = PALETTE.ochre;
      ctx.strokeStyle = PALETTE.ink;
      ctx.beginPath();
      ctx.rect(18, -5, 16, 10);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (artKey === 'sulfur_spark') {
      ctx.fillStyle = PALETTE.ochre;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = pat.halftoneVermilion;
      ctx.fillRect(x, y, w, h * 0.55);
      // Twin flint gear wheels grinding
      for (const [gx, gy, gr, col] of [[cx - 22, cy + 6, 20, PALETTE.blue], [cx + 22, cy + 6, 20, PALETTE.rust]]) {
        ctx.save();
        ctx.translate(gx, gy);
        ctx.fillStyle = col;
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let t = 0; t < 16; t += 1) {
          const a = (t / 16) * Math.PI * 2;
          const rr = t % 2 === 0 ? gr : gr - 4.5;
          const px = Math.cos(a) * rr;
          const py = Math.sin(a) * rr;
          if (t === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.ivory;
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      // Central blazing spark star
      drawMatchFlame(ctx, cx, cy + 4, 0.82, 1.2);
    } else if (artKey === 'snuff_bell') {
      ctx.fillStyle = PALETTE.blue;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(x, y + h * 0.55, w, h * 0.45);
      // Copper snuffer bell descending over fading spark
      ctx.fillStyle = PALETTE.ochre;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx, y + 12);
      ctx.lineTo(cx + 28, y + h - 14);
      ctx.lineTo(cx - 28, y + h - 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ivory;
      ctx.fillRect(cx - 5, y + 8, 10, 8);
      ctx.strokeRect(cx - 5, y + 8, 10, 8);
    } else if (artKey === 'match_volley') {
      ctx.fillStyle = PALETTE.stock;
      ctx.fillRect(x, y, w, h);
      drawSunburst(ctx, x + 22, y + h, w * 1.1, 14, PALETTE.ochre, '#F4DEC0');
      drawMatchstick(ctx, x + 12, y + h - 8, x + w - 18, y + 14, 6.5, true);
      drawMatchstick(ctx, x + 18, y + h - 22, x + w - 12, y + 32, 6.5, true);
      drawMatchstick(ctx, x + 8, y + h - 34, x + w - 34, y + 10, 6.5, true);
    } else if (artKey === 'anvil_guard' || artKey === 'tin_soldiers') {
      // Rich Riveted Steel Matchsafe Vault with Sunburst, Brass Hinges & Embossed Padlock!
      ctx.fillStyle = PALETTE.blue;
      ctx.fillRect(x, y, w, h);
      drawSunburst(ctx, cx, cy, w * 0.9, 14, PALETTE.blueSoft, PALETTE.blue);
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(x, y + h * 0.56, w, h * 0.44);
      // Isometric riveted iron matchcase box
      ctx.save();
      ctx.translate(cx, cy + 2);
      ctx.fillStyle = PALETTE.ivory;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, -38, -24, 76, 48, 6);
      ctx.fill();
      ctx.stroke();
      // Steel blue inner vault plate
      ctx.fillStyle = PALETTE.blueDark;
      roundRectPath(ctx, -31, -17, 62, 34, 4);
      ctx.fill();
      ctx.stroke();
      // Diagonal metallic specular gleam
      ctx.fillStyle = 'rgba(255,251,240,0.22)';
      ctx.beginPath();
      ctx.moveTo(-26, -17);
      ctx.lineTo(-8, -17);
      ctx.lineTo(-24, 17);
      ctx.lineTo(-31, 17);
      ctx.closePath();
      ctx.fill();
      // Embossed brass clasp + keyhole + corner rivets
      ctx.fillStyle = PALETTE.ochre;
      roundRectPath(ctx, -13, -10, 26, 20, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ink;
      ctx.beginPath();
      ctx.arc(0, -2, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-1.8, 0, 3.6, 6);
      for (const [rx, ry] of [[-26, -12], [26, -12], [-26, 12], [26, 12]]) {
        ctx.fillStyle = PALETTE.ochreLight;
        ctx.beginPath();
        ctx.arc(rx, ry, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else if (artKey === 'press_roller' || artKey === 'kiosk_ledger') {
      ctx.fillStyle = PALETTE.green;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(x, y + h * 0.5, w, h * 0.5);
      ctx.fillStyle = PALETTE.ivory;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.2;
      ctx.fillRect(cx - 32, cy - 22, 64, 44);
      ctx.strokeRect(cx - 32, cy - 22, 64, 44);
      ctx.fillStyle = PALETTE.vermilion;
      ctx.fillRect(cx - 24, cy - 14, 48, 10);
      ctx.fillStyle = PALETTE.blue;
      ctx.fillRect(cx - 24, cy + 2, 32, 6);
      ctx.fillRect(cx - 24, cy + 12, 42, 4);
    } else if (artKey === 'foundry_furnace' || artKey === 'boiler_vent' || artKey === 'pyre_box') {
      ctx.fillStyle = PALETTE.rustDark;
      ctx.fillRect(x, y, w, h);
      drawSunburst(ctx, cx, cy + 16, w * 0.9, 12, PALETTE.vermilion, PALETTE.ochre);
      ctx.fillStyle = PALETTE.ink;
      ctx.fillRect(cx - 28, cy - 14, 56, 40);
      ctx.fillStyle = PALETTE.ochreLight;
      for (let gx = -20; gx <= 12; gx += 11) {
        ctx.fillRect(cx + gx, cy - 8, 6, 28);
      }
      drawMatchFlame(ctx, cx, cy - 10, 0.72, 0.8);
    } else if (artKey === 'cobalt_lantern' || artKey === 'brass_moth' || artKey === 'sunburst_crest') {
      ctx.fillStyle = PALETTE.blue;
      ctx.fillRect(x, y, w, h);
      drawSunburst(ctx, cx, cy, w * 0.9, 16, PALETTE.ochre, PALETTE.blueSoft);
      ctx.fillStyle = PALETTE.ivory;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      drawMatchFlame(ctx, cx, cy + 12, 0.65, 1.5);
    } else if (artKey === 'ash_clinker') {
      ctx.fillStyle = PALETTE.soot;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = PALETTE.stockDark;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx - 28, cy + 18);
      ctx.lineTo(cx - 10, cy - 18);
      ctx.lineTo(cx + 14, cy - 10);
      ctx.lineTo(cx + 30, cy + 20);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // Rich vintage poster fallback (spark_wheel, wax_dip, paper_tiger, crow_quill)
      ctx.fillStyle = PALETTE.ochre;
      ctx.fillRect(x, y, w, h);
      drawSunburst(ctx, cx, cy, w * 0.85, 12, PALETTE.vermilion, PALETTE.ochre);
      drawMatchstick(ctx, cx - 28, cy + 20, cx + 26, cy - 18, 7, true);
      drawMatchFlame(ctx, cx + 22, cy - 16, 0.62, 0.6);
    }

    // Inner vintage keyplate rule border
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    ctx.restore();
  }

  function drawHeroRig(ctx, x, y, state, pat, time) {
    const bob = Math.sin(time * 2.4) * 2.0;
    const lunge = state && state.lunge ? state.lunge : 10;
    ctx.save();
    ctx.translate(x + lunge * 0.4, y + bob);

    // Directional ground contact shadow (upper-left light -> shadow down-right)
    ctx.save();
    ctx.translate(10, 82 - bob);
    ctx.fillStyle = 'rgba(27,25,23,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 68, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Sweeping Golden-Ochre Scarf Tail billowing back (dynamic action silhouette!)
    ctx.beginPath();
    ctx.moveTo(-12, -36);
    ctx.bezierCurveTo(-48, -44, -66, -18, -76, -6);
    ctx.lineTo(-64, 4);
    ctx.bezierCurveTo(-50, -8, -36, -22, -10, -24);
    ctx.closePath();
    ctx.save();
    ctx.translate(1.5, 1.5);
    ctx.fillStyle = PALETTE.ochre;
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Flowing Hero Vermilion Coat Tail behind legs (+2.5px silkscreen registration offset!)
    ctx.beginPath();
    ctx.moveTo(-22, 4);
    ctx.bezierCurveTo(-48, 28, -58, 56, -54, 72);
    ctx.lineTo(-10, 62);
    ctx.closePath();
    ctx.save();
    ctx.translate(2.8, 2.2);
    ctx.fillStyle = PALETTE.vermilionDark;
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Athletic Striding Legs & Riveted Work Boots
    const drawLeg = (lx, ly, tilt) => {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(tilt);
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.lineTo(10, 0);
      ctx.lineTo(8, 36);
      ctx.lineTo(-9, 36);
      ctx.closePath();
      ctx.save();
      ctx.translate(2.2, 1.8);
      ctx.fillStyle = PALETTE.blueDark;
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      // Boot with brass toe cap
      ctx.fillStyle = PALETTE.rustDark;
      ctx.beginPath();
      ctx.moveTo(-10, 32);
      ctx.lineTo(16, 32);
      ctx.lineTo(24, 46);
      ctx.lineTo(-12, 46);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ochre;
      ctx.beginPath();
      ctx.moveTo(14, 34);
      ctx.lineTo(22, 45);
      ctx.lineTo(12, 45);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };
    drawLeg(-18, 32, 0.22);
    drawLeg(18, 32, -0.18);

    // Tapered Dynamic Torso: Tailored Matchhead Vermilion Artisan Coat (clear silkscreen misregistration edge!)
    ctx.beginPath();
    ctx.moveTo(-28, -34);
    ctx.lineTo(30, -34);
    ctx.lineTo(25, 16);
    ctx.lineTo(34, 42);
    ctx.lineTo(-32, 42);
    ctx.lineTo(-24, 16);
    ctx.closePath();
    // Misregistered ochre under-plate peeking left-top + vermilion main plate shifted right-down
    ctx.save();
    ctx.translate(-3.0, -2.0);
    ctx.fillStyle = 'rgba(235,180,40,0.55)';
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(3.5, 2.6);
    ctx.fillStyle = PALETTE.vermilion;
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = pat.halftoneInk;
    ctx.fillRect(-4, -34, 42, 80);
    ctx.restore();
    ctx.restore();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.7;
    ctx.stroke();

    // Crisp Coat Lapels & Prussian-Blue Waistcoat
    ctx.beginPath();
    ctx.moveTo(-15, -32);
    ctx.lineTo(16, -32);
    ctx.lineTo(10, 38);
    ctx.lineTo(-10, 38);
    ctx.closePath();
    ctx.fillStyle = PALETTE.blue;
    ctx.fill();
    ctx.stroke();

    // Cream shirt collar V + brass buttons
    ctx.fillStyle = PALETTE.ivory;
    ctx.beginPath();
    ctx.moveTo(-8, -32);
    ctx.lineTo(9, -32);
    ctx.lineTo(1, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    for (let by = -10; by <= 20; by += 10) {
      ctx.fillStyle = PALETTE.ochre;
      ctx.beginPath();
      ctx.arc(1, by, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Phosphor Bandolier Strap & Brass Belt Buckle
    ctx.fillStyle = PALETTE.rust;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.2;
    ctx.fillRect(-28, 12, 58, 10);
    ctx.strokeRect(-28, 12, 58, 10);
    ctx.fillStyle = PALETTE.ochre;
    ctx.fillRect(-7, 10, 17, 14);
    ctx.strokeRect(-7, 10, 17, 14);

    // Sculpted Head with Jaw & Scarf Collar
    ctx.fillStyle = PALETTE.ivory;
    ctx.beginPath();
    ctx.moveTo(-14, -64);
    ctx.lineTo(16, -64);
    ctx.lineTo(20, -45);
    ctx.lineTo(8, -35);
    ctx.lineTo(-12, -37);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Brass Printmaker Goggles with cyan-ivory glint
    ctx.fillStyle = PALETTE.ochre;
    roundRectPath(ctx, -4, -60, 26, 11, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.ivory;
    ctx.beginPath();
    ctx.arc(4, -54.5, 4.2, 0, Math.PI * 2);
    ctx.arc(16, -54.5, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.blue;
    ctx.beginPath();
    ctx.arc(5, -54.5, 1.8, 0, Math.PI * 2);
    ctx.arc(17, -54.5, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // High Collar Scarf
    ctx.fillStyle = PALETTE.ochre;
    ctx.beginPath();
    ctx.moveTo(-18, -38);
    ctx.lineTo(22, -38);
    ctx.lineTo(18, -26);
    ctx.lineTo(-22, -25);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Stylish Peaked Matchmaker Cap with Vermilion Matchhead Crest
    ctx.beginPath();
    ctx.moveTo(-24, -62);
    ctx.quadraticCurveTo(-2, -90, 24, -66);
    ctx.lineTo(38, -61);
    ctx.lineTo(-26, -58);
    ctx.closePath();
    ctx.fillStyle = PALETTE.blue;
    ctx.fill();
    ctx.stroke();
    // Cap crest
    ctx.fillStyle = PALETTE.vermilion;
    ctx.beginPath();
    ctx.ellipse(4, -77, 8, 10.5, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.ochreLight;
    ctx.beginPath();
    ctx.ellipse(2, -80, 2.8, 3.8, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Forward Lunging Right Arm + Giant Carved Phosphor Match-Halberd!
    ctx.save();
    ctx.translate(16, -14);
    ctx.rotate(-0.24);
    ctx.fillStyle = PALETTE.vermilion;
    roundRectPath(ctx, -6, -8, 36, 16, 6);
    ctx.fill();
    ctx.stroke();
    // Brass gauntlet cuff
    ctx.fillStyle = PALETTE.ochre;
    roundRectPath(ctx, 22, -9, 12, 18, 3);
    ctx.fill();
    ctx.stroke();
    drawMatchstick(ctx, -28, 16, 102, -34, 11.5, true);
    drawMatchFlame(ctx, 100, -36, 1.0, time * 4 + 0.5);
    ctx.restore();

    // Left Arm raising Prussian-Blue Tin Buckler Shield (visual proof of Block!)
    ctx.save();
    ctx.translate(-34, -4);
    ctx.beginPath();
    ctx.moveTo(0, -31);
    ctx.lineTo(25, -18);
    ctx.lineTo(21, 16);
    ctx.lineTo(0, 33);
    ctx.lineTo(-21, 16);
    ctx.lineTo(-25, -18);
    ctx.closePath();
    ctx.save();
    ctx.translate(2, 2);
    ctx.fillStyle = PALETTE.blue;
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.strokeStyle = PALETTE.ochre;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.lineTo(16, -12);
    ctx.lineTo(13, 12);
    ctx.lineTo(0, 23);
    ctx.lineTo(-13, 12);
    ctx.lineTo(-16, -12);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  function drawEnemyRig(ctx, rigType, x, y, opts, pat, time) {
    const recoil = (opts && opts.recoil) || 0;
    const scale = (opts && opts.scale) || 1;
    const bob = Math.sin(time * 2.1 + (opts && opts.phase ? opts.phase : 0)) * 2.2;
    ctx.save();
    ctx.translate(x + recoil, y + bob);
    ctx.scale(scale, scale);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Ground contact shadow
    ctx.save();
    ctx.translate(10, 82 - bob / scale);
    ctx.fillStyle = 'rgba(27,25,23,0.23)';
    ctx.beginPath();
    ctx.ellipse(0, 0, rigType === 'boiler_hound' ? 78 : 58, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (rigType === 'boiler_hound') {
      // Towering Riveted Bellows-Hound Boiler (Foreground Heavy Elite)
      // Coiled brass steam-pipe tail at back right
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(54, -10);
      ctx.bezierCurveTo(78, -22, 86, -48, 70, -58);
      ctx.stroke();
      ctx.strokeStyle = PALETTE.ochre;
      ctx.lineWidth = 4;
      ctx.stroke();

      // Rear iron legs
      ctx.fillStyle = PALETTE.blueDark;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.5;
      roundRectPath(ctx, -46, 22, 18, 54, 5);
      ctx.fill();
      ctx.stroke();
      roundRectPath(ctx, 26, 22, 18, 54, 5);
      ctx.fill();
      ctx.stroke();

      // Twin Stovepipe Smokestack Ears angled fiercely backward
      for (const [sx, tilt] of [[-24, -0.14], [22, 0.12]]) {
        ctx.save();
        ctx.translate(sx, -50);
        ctx.rotate(tilt);
        ctx.fillStyle = PALETTE.rust;
        roundRectPath(ctx, -9, -34, 18, 36, 3);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.ochre;
        ctx.fillRect(-12, -36, 24, 7);
        ctx.strokeRect(-12, -36, 24, 7);
        ctx.restore();
      }

      // Massive Riveted Boiler Barrel Torso (Visible 4-plate silkscreen misregistration edge + Benday halftone!)
      ctx.beginPath();
      ctx.moveTo(-54, -48);
      ctx.quadraticCurveTo(0, -64, 56, -42);
      ctx.lineTo(58, 24);
      ctx.quadraticCurveTo(0, 38, -56, 26);
      ctx.closePath();
      // Misregistered vermilion/ochre proof rim peeking right-up
      ctx.save();
      ctx.translate(-3.5, -2.2);
      ctx.fillStyle = 'rgba(224,59,42,0.52)';
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.translate(3.8, 2.8);
      ctx.fillStyle = PALETTE.blue;
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(-10, -20, 74, 62);
      ctx.restore();
      ctx.restore();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.9;
      ctx.stroke();

      // Pine-green belly bands + brass rivets
      ctx.fillStyle = PALETTE.green;
      ctx.fillRect(-52, -18, 108, 13);
      ctx.strokeRect(-52, -18, 108, 13);
      ctx.fillRect(-52, 12, 108, 12);
      ctx.strokeRect(-52, 12, 108, 12);
      for (let rx = -42; rx <= 44; rx += 17) {
        ctx.fillStyle = PALETTE.ochre;
        ctx.beginPath();
        ctx.arc(rx, -11.5, 2.5, 0, Math.PI * 2);
        ctx.arc(rx, 18, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Glowing Firebox Grate Belly Door (left-center) + Pressure Gauge (right-center)
      roundRectPath(ctx, -40, -10, 34, 28, 4);
      ctx.fillStyle = PALETTE.vermilion;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.fillStyle = PALETTE.ochre;
      ctx.fillRect(-35, -3, 24, 16);
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2;
      for (let gx = -31; gx <= -15; gx += 8) {
        ctx.beginPath();
        ctx.moveTo(gx, -10);
        ctx.lineTo(gx, 18);
        ctx.stroke();
      }

      // Circular Ivory Steam Pressure Gauge
      ctx.fillStyle = PALETTE.ivory;
      ctx.beginPath();
      ctx.arc(24, 0, 21, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.strokeStyle = PALETTE.vermilion;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(24, 0, 14, -0.9, 0.55);
      ctx.stroke();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(24, 0);
      ctx.lineTo(35, -10);
      ctx.stroke();

      // Fierce Hinged Wood & Leather Accordion Bellows Hound Snout facing Hero!
      ctx.save();
      ctx.translate(-52, -20);
      ctx.rotate(recoil > 0 ? 0.14 : -0.04);
      ctx.fillStyle = PALETTE.rust;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(16, -26);
      ctx.lineTo(-46, -18);
      ctx.lineTo(-50, -2);
      ctx.lineTo(14, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Accordion pleat stripes on snout
      ctx.strokeStyle = PALETTE.ochre;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-18, -20);
      ctx.lineTo(-18, -1);
      ctx.moveTo(-30, -18);
      ctx.lineTo(-30, -1);
      ctx.stroke();
      // Lower jaw with teeth
      ctx.fillStyle = PALETTE.rustDark;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(12, 8);
      ctx.lineTo(-42, 12);
      ctx.lineTo(-36, 26);
      ctx.lineTo(16, 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ochre;
      ctx.beginPath();
      ctx.moveTo(-32, 0);
      ctx.lineTo(8, 2);
      ctx.lineTo(6, 12);
      ctx.lineTo(-28, 11);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = PALETTE.ivory;
      for (let tx = -38; tx <= -8; tx += 10) {
        ctx.beginPath();
        ctx.moveTo(tx, -2);
        ctx.lineTo(tx + 5, 7);
        ctx.lineTo(tx + 9, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      // Fierce brass headlight eye
      ctx.fillStyle = PALETTE.ochreLight;
      ctx.beginPath();
      ctx.arc(-8, -12, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ink;
      ctx.beginPath();
      ctx.arc(-10, -12, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Front heavy piston legs
      for (const lx of [-34, 16]) {
        ctx.fillStyle = PALETTE.stockDark;
        roundRectPath(ctx, lx, 28, 20, 44, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.ochre;
        ctx.fillRect(lx - 4, 64, 28, 13);
        ctx.strokeRect(lx - 4, 64, 28, 13);
      }
    } else if (rigType === 'press_golem' || rigType === 'match_king') {
      // Colossal 1930s Heavy Press-Golem / Emperor Match-King Boss Rig
      const bodyCol = (opts && opts.tint) || PALETTE.blue;
      const isKing = rigType === 'match_king';
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.8;

      // Heavy pillar legs
      for (const lx of [-34, 14]) {
        ctx.fillStyle = PALETTE.rustDark;
        roundRectPath(ctx, lx, 24, 22, 54, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.ochre;
        ctx.fillRect(lx - 4, 68, 30, 12);
        ctx.strokeRect(lx - 4, 68, 30, 12);
      }

      // Broad Monolithic Silkscreen Press Torso (+3.5px misregistration + Benday halftone)
      ctx.beginPath();
      roundRectPath(ctx, -52, -52, 104, 86, 12);
      ctx.save();
      ctx.translate(-3.2, -2.2);
      ctx.fillStyle = 'rgba(224,59,42,0.48)';
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.translate(3.6, 2.6);
      ctx.fillStyle = bodyCol;
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(0, -52, 56, 90);
      ctx.restore();
      ctx.restore();
      ctx.stroke();

      // Central Brass Press-Roller Drum
      ctx.fillStyle = PALETTE.ochre;
      roundRectPath(ctx, -38, -22, 76, 36, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ivory;
      ctx.fillRect(-30, -14, 60, 20);
      ctx.strokeRect(-30, -14, 60, 20);

      // Crown of 5 Blazing Matches (for Bosses) or Press Piston Head
      ctx.fillStyle = PALETTE.ivory;
      roundRectPath(ctx, -26, -88, 52, 36, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ink;
      ctx.fillRect(-18, -76, 36, 10);
      ctx.fillStyle = PALETTE.vermilion;
      ctx.fillRect(-13, -73, 9, 4);
      ctx.fillRect(4, -73, 9, 4);
      if (isKing) {
        for (let k = -2; k <= 2; k += 1) {
          drawMatchstick(ctx, k * 10, -88, k * 14, -114, 5, true);
        }
      }

      // Giant articulated press fists
      for (const side of [-1, 1]) {
        ctx.fillStyle = PALETTE.rust;
        roundRectPath(ctx, side * 52 - 14, -26, 28, 54, 6);
        ctx.fill();
        ctx.stroke();
      }
    } else if (rigType === 'moth_lantern' || rigType === 'paper_tiger') {
      // Winged Match-Moth / Leaping Poster Tiger Rig
      const bodyCol = (opts && opts.tint) || PALETTE.rust;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.6;
      if (rigType === 'moth_lantern') {
        // Ornate Silkscreen Poster Wings
        for (const side of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(0, -16);
          ctx.bezierCurveTo(side * 68, -68, side * 78, 12, side * 12, 24);
          ctx.closePath();
          ctx.save();
          ctx.translate(side * 2.5, 2);
          ctx.fillStyle = PALETTE.ochre;
          ctx.fill();
          ctx.restore();
          ctx.stroke();
          ctx.fillStyle = PALETTE.vermilion;
          ctx.beginPath();
          ctx.arc(side * 36, -16, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.fillStyle = bodyCol;
        roundRectPath(ctx, -18, -44, 36, 76, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.ivory;
        ctx.beginPath();
        ctx.arc(0, -10, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        // Leaping Matchbox Paper-Tiger Silhouette
        ctx.beginPath();
        roundRectPath(ctx, -46, -34, 92, 54, 18);
        ctx.save();
        ctx.translate(3, 2.4);
        ctx.fillStyle = PALETTE.ochre;
        ctx.fill();
        ctx.restore();
        ctx.stroke();
        // Bold Charcoal Tiger Stripes
        ctx.fillStyle = PALETTE.ink;
        for (let sx = -26; sx <= 26; sx += 16) {
          ctx.fillRect(sx, -32, 6, 26);
        }
        // Fierce head facing left
        ctx.fillStyle = bodyCol;
        ctx.beginPath();
        ctx.arc(-44, -22, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.ivory;
        ctx.beginPath();
        ctx.arc(-50, -26, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        for (const lx of [-34, 24]) {
          ctx.fillStyle = PALETTE.ochreDark;
          roundRectPath(ctx, lx, 16, 14, 52, 4);
          ctx.fill();
          ctx.stroke();
        }
      }
    } else if (rigType === 'kiosk_peddler' || rigType === 'tin_drummer') {
      // Vintage Street Kiosk Peddler / Tin Drummer Automaton
      const bodyCol = (opts && opts.tint) || PALETTE.blue;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.6;
      for (const lx of [-15, 7]) {
        ctx.fillStyle = PALETTE.rustDark;
        roundRectPath(ctx, lx, 24, 12, 50, 4);
        ctx.fill();
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(-28, -32);
      ctx.lineTo(28, -32);
      ctx.lineTo(34, 34);
      ctx.lineTo(-34, 34);
      ctx.closePath();
      ctx.save();
      ctx.translate(3.2, 2.4);
      ctx.fillStyle = bodyCol;
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(0, -32, 36, 70);
      ctx.restore();
      ctx.restore();
      ctx.stroke();
      // Hanging Kiosk Match Tray or Brass Snare Drum
      ctx.fillStyle = PALETTE.ochre;
      roundRectPath(ctx, -36, -6, 72, 26, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ivory;
      ctx.fillRect(-26, 0, 52, 14);
      ctx.strokeRect(-26, 0, 52, 14);
      // Cap & Head
      ctx.fillStyle = PALETTE.ivory;
      ctx.beginPath();
      ctx.arc(0, -54, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.vermilion;
      roundRectPath(ctx, -24, -76, 48, 16, 5);
      ctx.fill();
      ctx.stroke();
    } else {
      // Sleek Tall Art-Deco Flint-Smith Automaton (Arms spread wide, head crystal-clear!)
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.4;
      for (const [lx, tilt] of [[-14, 0.1], [14, -0.1]]) {
        ctx.save();
        ctx.translate(lx, 22);
        ctx.rotate(tilt);
        ctx.fillStyle = PALETTE.rust;
        roundRectPath(ctx, -7, 0, 14, 52, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.ochre;
        roundRectPath(ctx, -11, 44, 22, 12, 3);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Tall Tapered Pine-Green Tinsmith Coat (Visible 4-plate silkscreen misregistration edge + Benday!)
      ctx.beginPath();
      ctx.moveTo(-30, -34);
      ctx.lineTo(30, -34);
      ctx.lineTo(36, 32);
      ctx.lineTo(-36, 32);
      ctx.closePath();
      ctx.save();
      ctx.translate(-3.2, -2.0);
      ctx.fillStyle = 'rgba(224,59,42,0.46)';
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.translate(3.6, 2.6);
      ctx.fillStyle = PALETTE.green;
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(0, -34, 40, 70);
      ctx.restore();
      ctx.restore();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.7;
      ctx.stroke();

      // Shoulder Brass Riveted Caps
      for (const sx of [-28, 28]) {
        ctx.fillStyle = PALETTE.ochre;
        ctx.beginPath();
        ctx.arc(sx, -28, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Glowing Art-Deco Chest Lantern Core
      ctx.fillStyle = PALETTE.ochre;
      roundRectPath(ctx, -16, -20, 32, 34, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ivory;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(10, -2);
      ctx.lineTo(0, 10);
      ctx.lineTo(-10, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Left Arm (Outward-Left): Holding Riveted Prussian Tin-Anvil Buckler
      ctx.save();
      ctx.translate(-34, -20);
      ctx.rotate(0.45);
      ctx.fillStyle = PALETTE.greenDark;
      roundRectPath(ctx, -28, -7, 30, 14, 4);
      ctx.fill();
      ctx.stroke();
      ctx.translate(-26, 0);
      ctx.rotate(-0.45);
      ctx.fillStyle = PALETTE.blue;
      ctx.beginPath();
      ctx.moveTo(0, -22);
      ctx.lineTo(16, -12);
      ctx.lineTo(13, 14);
      ctx.lineTo(0, 24);
      ctx.lineTo(-13, 14);
      ctx.lineTo(-16, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Right Arm (Raised Outward-Right): Brandishing Brass Striker-Hammer High!
      ctx.save();
      ctx.translate(34, -22);
      ctx.rotate(0.52);
      ctx.fillStyle = PALETTE.greenDark;
      roundRectPath(ctx, -6, -42, 13, 44, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ochre;
      roundRectPath(ctx, -18, -56, 36, 16, 4);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Spinning 8-Spoked Flint-Wheel Head (100% unobstructed!)
      ctx.save();
      ctx.translate(0, -60);
      ctx.fillStyle = PALETTE.blue;
      ctx.beginPath();
      for (let t = 0; t < 16; t += 1) {
        const a = (t / 16) * Math.PI * 2 + time * 0.4;
        const rr = t % 2 === 0 ? 28 : 21;
        const px = Math.cos(a) * rr;
        const py = Math.sin(a) * rr;
        if (t === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ivory;
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Glowing slit visor eyes
      ctx.fillStyle = PALETTE.ink;
      roundRectPath(ctx, -11, -5, 22, 8, 3);
      ctx.fill();
      ctx.fillStyle = PALETTE.ochreLight;
      ctx.fillRect(-8, -2.5, 6, 3);
      ctx.fillRect(2, -2.5, 6, 3);
      ctx.restore();
    }

    ctx.restore();
  }

  function drawRelicIcon(ctx, iconKey, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    const half = size * 0.5;
    roundRectPath(ctx, -half, -half, size, size, 5);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();

    if (iconKey === 'flint_wheel') {
      ctx.fillStyle = PALETTE.ochre;
      ctx.beginPath();
      ctx.arc(0, 0, half * 0.62, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.blue;
      ctx.beginPath();
      ctx.arc(0, 0, half * 0.25, 0, Math.PI * 2);
      ctx.fill();
    } else if (iconKey === 'red_wax') {
      ctx.fillStyle = PALETTE.vermilion;
      ctx.beginPath();
      ctx.arc(0, 1, half * 0.58, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ivory;
      ctx.fillRect(-2, -6, 4, 12);
    } else if (iconKey === 'tin_snuffer') {
      ctx.fillStyle = PALETTE.blue;
      ctx.beginPath();
      ctx.moveTo(0, -half * 0.58);
      ctx.lineTo(half * 0.55, half * 0.45);
      ctx.lineTo(-half * 0.55, half * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = PALETTE.green;
      ctx.fillRect(-half * 0.52, -half * 0.42, size * 0.52, size * 0.42);
      ctx.strokeRect(-half * 0.52, -half * 0.42, size * 0.52, size * 0.42);
      ctx.fillStyle = PALETTE.ochre;
      ctx.beginPath();
      ctx.arc(0, 0, half * 0.24, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawMatchboxPile(ctx, x, y, count, label, variant, pat) {
    ctx.save();
    ctx.translate(x, y);

    // Benday halftone cast shadow (visible even at 320px!)
    ctx.fillStyle = pat.halftoneCardShadow;
    roundRectPath(ctx, -50, -24, 108, 64, 7);
    ctx.fill();

    // Inner sliding match tray peeking right
    ctx.fillStyle = variant === 'draw' ? PALETTE.stockDark : PALETTE.soot;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -36, -30, 88, 54, 5);
    ctx.fill();
    ctx.stroke();

    // Bold peeked matchheads or ash tips on right lip
    for (let i = 0; i < 4; i += 1) {
      ctx.fillStyle = variant === 'draw' ? PALETTE.vermilion : PALETTE.sootLight;
      ctx.beginPath();
      ctx.ellipse(45, -19 + i * 11, 6, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Outer decorative sleeve (bigger & bolder for 250-320px thumbnail clarity!)
    roundRectPath(ctx, -54, -33, 88, 60, 6);
    ctx.fillStyle = variant === 'draw' ? PALETTE.blue : PALETTE.rustDark;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.8;
    ctx.stroke();

    // Label cream face
    roundRectPath(ctx, -47, -26, 74, 44, 4);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Label title
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 12px ${FONTS.title}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, -10, -15);

    // Oversized tabular count readable at 250px!
    ctx.fillStyle = variant === 'draw' ? PALETTE.blue : PALETTE.rust;
    ctx.font = `bold 26px ${FONTS.display}`;
    ctx.fillText(String(count), -10, 5);

    // Bottom striker grit trim
    ctx.fillStyle = pat.strikerGrit;
    ctx.fillRect(-52, 20, 84, 6);

    ctx.restore();
  }

  return {
    roundRectPath,
    drawRegistrationMark,
    drawColorProofDots,
    drawSerratedStrikerEdge,
    drawMatchFlame,
    drawSunburst,
    drawMatchstick,
    drawIntentIcon,
    drawCardArtwork,
    drawHeroRig,
    drawEnemyRig,
    drawRelicIcon,
    drawMatchboxPile,
  };
})();
