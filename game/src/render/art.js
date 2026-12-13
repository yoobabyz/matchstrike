// Studio-Grade 1934 Gaslit Phillumeny Art Library — Rim-Lit Characters, Painted Matchbox Cards, Relics & Potions.

class MatchArtLibrary {
  roundRectPath(ctx, x, y, w, h, r) {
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

  drawRegistrationMark(ctx, x, y, r, color) {
    ctx.save();
    ctx.strokeStyle = color || PALETTE.brass;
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

  drawColorProofDots(ctx, x, y) {
    const inks = [PALETTE.blueSoft, PALETTE.greenSoft, PALETTE.brassBright, PALETTE.vermilion];
    ctx.save();
    for (let i = 0; i < inks.length; i += 1) {
      ctx.fillStyle = inks[i];
      ctx.beginPath();
      ctx.arc(x + i * 11, y, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
    ctx.restore();
  }

  drawSerratedStrikerEdge(ctx, x, y, w, h, teeth, pat) {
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

  drawMatchFlame(ctx, x, y, scale, phase) {
    const sway = Math.sin(phase || 0) * 2.4 * scale;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Volumetric warm amber/gold outer bloom (dramatic gaslit glow!)
    const bloom = ctx.createRadialGradient(0, -18, 2, 0, -18, 56);
    bloom.addColorStop(0, 'rgba(255,252,230,0.95)');
    bloom.addColorStop(0.28, 'rgba(255,196,76,0.68)');
    bloom.addColorStop(0.62, 'rgba(230,61,42,0.28)');
    bloom.addColorStop(1, 'rgba(230,61,42,0)');
    ctx.fillStyle = bloom;
    ctx.beginPath();
    ctx.arc(0, -18, 56, 0, Math.PI * 2);
    ctx.fill();

    // Outer vermilion silkscreen flame silhouette (misregistered +1.8px)
    const outerGrad = ctx.createLinearGradient(0, 6, 0, -42);
    outerGrad.addColorStop(0, '#D92B1C');
    outerGrad.addColorStop(0.55, '#FF5C26');
    outerGrad.addColorStop(1, '#FFB838');
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.bezierCurveTo(-16, -2, -17, -25, sway, -43);
    ctx.bezierCurveTo(17, -25, 16, -2, 0, 5);
    ctx.closePath();
    ctx.save();
    ctx.translate(1.8, 1.3);
    ctx.fillStyle = outerGrad;
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2.0;
    ctx.stroke();

    // Luminous sulfur-gold middle flame tongue
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.bezierCurveTo(-11, -4, -11, -21, sway * 0.72, -33);
    ctx.bezierCurveTo(11, -21, 11, -4, 0, 2);
    ctx.closePath();
    ctx.fillStyle = '#FFE87C';
    ctx.fill();

    // Pure incandescent white-hot core (brightest luminance focal point even in grayscale!)
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-6.5, -5, -6, -16, sway * 0.4, -23);
    ctx.bezierCurveTo(6, -16, 6.5, -5, 0, 0);
    ctx.closePath();
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();

    // Dancing luminous sparks
    const sparks = [
      [-14, -33, 2.4],
      [13, -29, 2.1],
      [3 + sway * 0.6, -49, 2.6],
      [-7, -43, 1.7],
    ];
    for (const [sx, sy, sr] of sparks) {
      ctx.fillStyle = '#FFFCE0';
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(230,61,42,0.8)';
      ctx.lineWidth = 1.0;
      ctx.stroke();
    }
    ctx.restore();
  }

  drawSunburst(ctx, cx, cy, r, rays, colorA, colorB) {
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

  drawMatchstick(ctx, x1, y1, x2, y2, thickness, lit) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(x1, y1);
    ctx.rotate(ang);

    // Sculpted cedarwood stick with beveled warm highlight & dark shadow underside
    const stickGrad = ctx.createLinearGradient(0, -thickness * 0.5, 0, thickness * 0.5);
    stickGrad.addColorStop(0, '#F7E5C4');
    stickGrad.addColorStop(0.35, '#D4B07C');
    stickGrad.addColorStop(1, '#825530');
    ctx.fillStyle = stickGrad;
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.rect(0, -thickness * 0.5, len - thickness * 1.05, thickness);
    ctx.fill();
    ctx.stroke();

    // Brass ferrule collar near matchhead
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(len - thickness * 1.75, -thickness * 0.56, thickness * 0.45, thickness * 1.12);
    ctx.strokeRect(len - thickness * 1.75, -thickness * 0.56, thickness * 0.45, thickness * 1.12);

    // Glossy 3D phosphor matchhead bulb
    const headGrad = ctx.createRadialGradient(
      len - thickness * 0.85,
      -thickness * 0.3,
      thickness * 0.15,
      len - thickness * 0.55,
      0,
      thickness * 1.2
    );
    if (lit) {
      headGrad.addColorStop(0, '#FFE07A');
      headGrad.addColorStop(0.35, '#FF4D2E');
      headGrad.addColorStop(1, '#8C150C');
    } else {
      headGrad.addColorStop(0, '#D47B52');
      headGrad.addColorStop(0.45, '#8F4225');
      headGrad.addColorStop(1, '#4A1F10');
    }
    ctx.beginPath();
    ctx.ellipse(len - thickness * 0.55, 0, thickness * 1.15, thickness * 0.9, 0, 0, Math.PI * 2);
    ctx.fillStyle = headGrad;
    ctx.fill();
    ctx.stroke();

    // Specular wax glint
    ctx.fillStyle = lit ? '#FFFCE0' : '#F2D8B8';
    ctx.beginPath();
    ctx.ellipse(len - thickness * 0.78, -thickness * 0.28, thickness * 0.38, thickness * 0.2, -0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawIntentIcon(ctx, type, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    if (type === 'attack' || type === 'multi') {
      const grad = ctx.createLinearGradient(-size, size, size, -size);
      grad.addColorStop(0, PALETTE.vermilionDark);
      grad.addColorStop(0.5, PALETTE.vermilion);
      grad.addColorStop(1, PALETTE.amberGlow);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(-size * 0.72, size * 0.65);
      ctx.lineTo(size * 0.42, -size * 0.68);
      ctx.lineTo(size * 0.76, -size * 0.76);
      ctx.lineTo(size * 0.65, -size * 0.34);
      ctx.lineTo(-size * 0.45, size * 0.74);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.brassBright;
      ctx.beginPath();
      ctx.moveTo(-size * 0.55, size * 0.05);
      ctx.lineTo(-size * 0.05, size * 0.55);
      ctx.lineTo(-size * 0.22, size * 0.72);
      ctx.lineTo(-size * 0.72, size * 0.22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (type === 'defend' || type === 'defend_attack') {
      const grad = ctx.createLinearGradient(-size, -size, size, size);
      grad.addColorStop(0, PALETTE.blueSoft);
      grad.addColorStop(0.55, PALETTE.blue);
      grad.addColorStop(1, PALETTE.blueDark);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.8);
      ctx.lineTo(size * 0.68, -size * 0.48);
      ctx.lineTo(size * 0.56, size * 0.22);
      ctx.lineTo(0, size * 0.82);
      ctx.lineTo(-size * 0.56, size * 0.22);
      ctx.lineTo(-size * 0.68, -size * 0.48);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.brassBright;
      ctx.beginPath();
      ctx.moveTo(0, -size * 0.46);
      ctx.lineTo(size * 0.3, -size * 0.28);
      ctx.lineTo(0, size * 0.38);
      ctx.lineTo(-size * 0.3, -size * 0.28);
      ctx.closePath();
      ctx.fill();
    } else if (type === 'buff' || type === 'charge') {
      ctx.fillStyle = PALETTE.brassBright;
      ctx.beginPath();
      ctx.moveTo(size * 0.14, -size * 0.84);
      ctx.lineTo(-size * 0.56, size * 0.08);
      ctx.lineTo(0, size * 0.08);
      ctx.lineTo(-size * 0.16, size * 0.84);
      ctx.lineTo(size * 0.6, -size * 0.12);
      ctx.lineTo(size * 0.02, -size * 0.12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = PALETTE.greenSoft;
      ctx.beginPath();
      ctx.arc(-size * 0.26, 0, size * 0.38, 0, Math.PI * 2);
      ctx.arc(size * 0.26, 0, size * 0.36, 0, Math.PI * 2);
      ctx.arc(0, -size * 0.28, size * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  drawCardArtwork(ctx, artKey, x, y, w, h, pat) {
    ctx.save();
    this.roundRectPath(ctx, x, y, w, h, 4);
    ctx.clip();

    const cx = x + w * 0.5;
    const cy = y + h * 0.52;

    if (artKey === 'phosphor_flare') {
      const bg = ctx.createRadialGradient(cx, cy - 4, 4, cx, cy, w * 0.72);
      bg.addColorStop(0, '#FFF5C2');
      bg.addColorStop(0.32, '#FF8C2A');
      bg.addColorStop(0.68, '#B82314');
      bg.addColorStop(1, '#1A2438');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      this.drawSunburst(ctx, cx, cy + 12, w * 0.95, 16, 'rgba(255,226,120,0.34)', 'rgba(230,61,42,0.18)');
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(x, y + h * 0.62, w, h * 0.38);
      this.drawMatchstick(ctx, cx - 44, y + h + 6, cx + 10, cy - 8, 7.2, true);
      this.drawMatchstick(ctx, cx + 44, y + h + 6, cx - 10, cy - 8, 7.2, true);
      this.drawMatchstick(ctx, cx, y + h + 10, cx, cy - 16, 7.8, true);
      this.drawMatchFlame(ctx, cx, cy - 10, 0.96, 0.4);
    } else if (artKey === 'striker_slash') {
      const bg = ctx.createLinearGradient(x, y, x + w, y + h);
      bg.addColorStop(0, '#132238');
      bg.addColorStop(0.55, '#2B4E73');
      bg.addColorStop(1, '#5C2618');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = pat.halftoneAmber;
      ctx.fillRect(x + w * 0.45, y, w * 0.55, h);
      // Glowing vermilion-gold sweeping crescent slash
      const slashGrad = ctx.createLinearGradient(x + 12, y + h, x + w - 8, y + 10);
      slashGrad.addColorStop(0, '#A12013');
      slashGrad.addColorStop(0.45, '#FF4D28');
      slashGrad.addColorStop(0.82, '#FFE070');
      slashGrad.addColorStop(1, '#FFFFFF');
      ctx.beginPath();
      ctx.moveTo(x + 10, y + h - 8);
      ctx.quadraticCurveTo(cx - 8, y + 4, x + w - 8, y + 14);
      ctx.quadraticCurveTo(cx + 12, y + 26, x + 26, y + h - 2);
      ctx.closePath();
      ctx.fillStyle = slashGrad;
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 1.9;
      ctx.stroke();
      this.drawMatchstick(ctx, x + 14, y + h - 10, x + w - 20, y + 18, 6.8, true);
      for (const [sx, sy, sr] of [[x + w - 22, y + 14, 4.2], [cx + 22, cy - 10, 3.2], [cx + 34, cy + 16, 2.8]]) {
        ctx.fillStyle = '#FFFCE0';
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (artKey === 'tin_buckler') {
      const bg = ctx.createRadialGradient(cx, cy, 8, cx, cy, w * 0.72);
      bg.addColorStop(0, '#3C6A96');
      bg.addColorStop(0.55, '#1B3A5E');
      bg.addColorStop(1, '#0F1B2C');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = pat.halftoneGold;
      ctx.fillRect(x, y, w, h * 0.45);
      // Sculpted Prussian tin shield with brushed steel sheen
      ctx.save();
      ctx.translate(cx, cy + 2);
      const shieldGrad = ctx.createLinearGradient(-30, -32, 30, 32);
      shieldGrad.addColorStop(0, '#6CA2D6');
      shieldGrad.addColorStop(0.4, '#24588B');
      shieldGrad.addColorStop(1, '#0E243D');
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.lineTo(31, -20);
      ctx.lineTo(25, 13);
      ctx.lineTo(0, 33);
      ctx.lineTo(-25, 13);
      ctx.lineTo(-31, -20);
      ctx.closePath();
      ctx.fillStyle = shieldGrad;
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(22, -14);
      ctx.lineTo(18, 9);
      ctx.lineTo(0, 24);
      ctx.lineTo(-18, 9);
      ctx.lineTo(-22, -14);
      ctx.closePath();
      ctx.strokeStyle = PALETTE.brassBright;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      this.drawMatchstick(ctx, -14, 12, 14, -12, 4.4, false);
      this.drawMatchstick(ctx, 14, 12, -14, -12, 4.4, false);
      // Specular metallic gleam
      ctx.fillStyle = 'rgba(255,252,240,0.28)';
      ctx.beginPath();
      ctx.moveTo(-19, -20);
      ctx.lineTo(-5, -24);
      ctx.lineTo(-17, 13);
      ctx.lineTo(-26, 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (artKey === 'bellows_draft') {
      const bg = ctx.createLinearGradient(x, y, x + w, y + h);
      bg.addColorStop(0, '#14382B');
      bg.addColorStop(0.55, '#276B50');
      bg.addColorStop(1, '#0F241C');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      this.drawSunburst(ctx, x + w - 16, cy, w * 0.9, 14, 'rgba(130,224,180,0.18)', 'rgba(20,56,43,0.12)');
      // Glowing gale wind ribbons
      for (let i = 0; i < 3; i += 1) {
        ctx.strokeStyle = i === 1 ? '#FFE88A' : '#EBF7F0';
        ctx.lineWidth = i === 1 ? 3 : 2.1;
        ctx.beginPath();
        ctx.moveTo(cx + 8, cy - 13 + i * 11);
        ctx.bezierCurveTo(cx + 28, cy - 23 + i * 10, cx + 42, cy + 5 + i * 7, x + w - 6, cy - 8 + i * 9);
        ctx.stroke();
      }
      ctx.save();
      ctx.translate(cx - 18, cy + 2);
      const woodGrad = ctx.createLinearGradient(0, -22, 0, 22);
      woodGrad.addColorStop(0, '#C77A4A');
      woodGrad.addColorStop(0.5, '#8A4426');
      woodGrad.addColorStop(1, '#471E0F');
      ctx.fillStyle = woodGrad;
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-28, -21);
      ctx.lineTo(18, -8);
      ctx.lineTo(18, 8);
      ctx.lineTo(-28, 21);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = PALETTE.brassBright;
      ctx.lineWidth = 2;
      for (let k = -10; k <= 10; k += 10) {
        ctx.beginPath();
        ctx.moveTo(-22, k);
        ctx.lineTo(12, k * 0.4);
        ctx.stroke();
      }
      const nozGrad = ctx.createLinearGradient(18, -6, 18, 6);
      nozGrad.addColorStop(0, '#FFE88A');
      nozGrad.addColorStop(1, '#9E6B14');
      ctx.fillStyle = nozGrad;
      ctx.fillRect(18, -5, 17, 10);
      ctx.strokeRect(18, -5, 17, 10);
      ctx.restore();
    } else if (artKey === 'sulfur_spark') {
      const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, w * 0.72);
      bg.addColorStop(0, '#FFE88A');
      bg.addColorStop(0.45, '#D46E1E');
      bg.addColorStop(1, '#2E1410');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(x, y + h * 0.56, w, h * 0.44);
      for (const [gx, gy, gr, c1, c2] of [
        [cx - 22, cy + 7, 21, '#4C82B8', '#152C47'],
        [cx + 22, cy + 7, 21, '#D47B46', '#542412'],
      ]) {
        ctx.save();
        ctx.translate(gx, gy);
        const g = ctx.createRadialGradient(-5, -5, 2, 0, 0, gr);
        g.addColorStop(0, c1);
        g.addColorStop(1, c2);
        ctx.fillStyle = g;
        ctx.strokeStyle = PALETTE.inkDeep;
        ctx.lineWidth = 2.1;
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
        ctx.fillStyle = PALETTE.brassBright;
        ctx.beginPath();
        ctx.arc(0, 0, 6.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      this.drawMatchFlame(ctx, cx, cy + 4, 0.78, 1.2);
    } else if (artKey === 'snuff_bell') {
      const bg = ctx.createLinearGradient(x, y, x, y + h);
      bg.addColorStop(0, '#162C47');
      bg.addColorStop(1, '#0C1626');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = pat.halftoneGold;
      ctx.fillRect(x, y, w, h * 0.45);
      const bellGrad = ctx.createLinearGradient(cx - 28, cy, cx + 28, cy);
      bellGrad.addColorStop(0, '#8A5A14');
      bellGrad.addColorStop(0.35, '#FFE88A');
      bellGrad.addColorStop(0.75, '#C78A22');
      bellGrad.addColorStop(1, '#5C3A0A');
      ctx.fillStyle = bellGrad;
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx, y + 11);
      ctx.lineTo(cx + 30, y + h - 12);
      ctx.lineTo(cx - 30, y + h - 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.brassBright;
      ctx.beginPath();
      ctx.arc(cx, y + 10, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (artKey === 'match_volley') {
      const bg = ctx.createRadialGradient(x + 24, y + h, 8, cx, cy, w * 0.9);
      bg.addColorStop(0, '#FFE484');
      bg.addColorStop(0.45, '#C9381E');
      bg.addColorStop(1, '#1C1624');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      this.drawSunburst(ctx, x + 20, y + h, w * 1.1, 14, 'rgba(255,226,120,0.3)', 'rgba(230,61,42,0.12)');
      this.drawMatchstick(ctx, x + 10, y + h - 6, x + w - 18, y + 14, 6.2, true);
      this.drawMatchstick(ctx, x + 16, y + h - 22, x + w - 12, y + 32, 6.2, true);
      this.drawMatchstick(ctx, x + 6, y + h - 34, x + w - 34, y + 10, 6.2, true);
      this.drawMatchFlame(ctx, x + w - 18, y + 16, 0.45, 0.5);
    } else if (artKey === 'anvil_guard' || artKey === 'tin_soldiers') {
      const bg = ctx.createRadialGradient(cx, cy, 8, cx, cy, w * 0.78);
      bg.addColorStop(0, '#3D6FA0');
      bg.addColorStop(0.6, '#183454');
      bg.addColorStop(1, '#0D1826');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      this.drawSunburst(ctx, cx, cy, w * 0.9, 14, 'rgba(130,190,245,0.18)', 'rgba(18,46,77,0.1)');
      ctx.save();
      ctx.translate(cx, cy + 2);
      const boxGrad = ctx.createLinearGradient(-38, -24, 38, 24);
      boxGrad.addColorStop(0, '#F5EBDC');
      boxGrad.addColorStop(0.5, '#C5B8A5');
      boxGrad.addColorStop(1, '#7D7265');
      ctx.fillStyle = boxGrad;
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.4;
      this.roundRectPath(ctx, -38, -24, 76, 48, 6);
      ctx.fill();
      ctx.stroke();
      const plateGrad = ctx.createLinearGradient(-31, -17, 31, 17);
      plateGrad.addColorStop(0, '#366899');
      plateGrad.addColorStop(1, '#10243C');
      ctx.fillStyle = plateGrad;
      this.roundRectPath(ctx, -31, -17, 62, 34, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,252,240,0.26)';
      ctx.beginPath();
      ctx.moveTo(-26, -17);
      ctx.lineTo(-8, -17);
      ctx.lineTo(-24, 17);
      ctx.lineTo(-31, 17);
      ctx.closePath();
      ctx.fill();
      const claspGrad = ctx.createLinearGradient(-13, -10, 13, 10);
      claspGrad.addColorStop(0, '#FFF0A0');
      claspGrad.addColorStop(0.5, '#D8A23C');
      claspGrad.addColorStop(1, '#7D5410');
      ctx.fillStyle = claspGrad;
      this.roundRectPath(ctx, -13, -10, 26, 20, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.beginPath();
      ctx.arc(0, -2, 3.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-1.8, 0, 3.6, 6);
      for (const [rx, ry] of [[-26, -12], [26, -12], [-26, 12], [26, 12]]) {
        ctx.fillStyle = PALETTE.brassBright;
        ctx.beginPath();
        ctx.arc(rx, ry, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else if (artKey === 'press_roller' || artKey === 'kiosk_ledger') {
      const bg = ctx.createLinearGradient(x, y, x + w, y + h);
      bg.addColorStop(0, '#1A4936');
      bg.addColorStop(1, '#0D2119');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = pat.halftoneGold;
      ctx.fillRect(x, y, w, h * 0.45);
      ctx.fillStyle = PALETTE.ivory;
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.2;
      ctx.fillRect(cx - 32, cy - 22, 64, 44);
      ctx.strokeRect(cx - 32, cy - 22, 64, 44);
      ctx.fillStyle = PALETTE.vermilion;
      ctx.fillRect(cx - 24, cy - 14, 48, 10);
      ctx.fillStyle = PALETTE.blue;
      ctx.fillRect(cx - 24, cy + 2, 32, 6);
      ctx.fillRect(cx - 24, cy + 12, 42, 4);
    } else if (artKey === 'foundry_furnace' || artKey === 'boiler_vent' || artKey === 'pyre_box') {
      const bg = ctx.createRadialGradient(cx, cy + 10, 6, cx, cy, w * 0.8);
      bg.addColorStop(0, '#FFE478');
      bg.addColorStop(0.45, '#D4381A');
      bg.addColorStop(1, '#26100C');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#141212';
      this.roundRectPath(ctx, cx - 28, cy - 14, 56, 40, 4);
      ctx.fill();
      ctx.fillStyle = '#FFE88A';
      for (let gx = -20; gx <= 12; gx += 11) {
        ctx.fillRect(cx + gx, cy - 8, 6, 28);
      }
      this.drawMatchFlame(ctx, cx, cy - 8, 0.72, 0.8);
    } else if (artKey === 'cobalt_lantern' || artKey === 'brass_moth' || artKey === 'sunburst_crest') {
      const bg = ctx.createRadialGradient(cx, cy, 4, cx, cy, w * 0.75);
      bg.addColorStop(0, '#FFF2AE');
      bg.addColorStop(0.4, '#346BA0');
      bg.addColorStop(1, '#0F1B2C');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      this.drawSunburst(ctx, cx, cy, w * 0.9, 16, 'rgba(255,226,120,0.24)', 'rgba(61,118,173,0.12)');
      ctx.fillStyle = PALETTE.ivory;
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      this.drawMatchFlame(ctx, cx, cy + 12, 0.62, 1.5);
    } else if (artKey === 'ash_clinker') {
      const bg = ctx.createLinearGradient(x, y, x, y + h);
      bg.addColorStop(0, '#3D3732');
      bg.addColorStop(1, '#1A1715');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#6D655E';
      ctx.strokeStyle = PALETTE.inkDeep;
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
      const bg = ctx.createRadialGradient(cx + 14, cy - 10, 6, cx, cy, w * 0.8);
      bg.addColorStop(0, '#FFE478');
      bg.addColorStop(0.5, '#C74020');
      bg.addColorStop(1, '#1B2234');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);
      this.drawSunburst(ctx, cx, cy, w * 0.85, 12, 'rgba(255,226,120,0.25)', 'rgba(230,61,42,0.15)');
      this.drawMatchstick(ctx, cx - 28, cy + 20, cx + 26, cy - 18, 6.8, true);
      this.drawMatchFlame(ctx, cx + 22, cy - 16, 0.6, 0.6);
    }

    // Subtle warm inner frame vignette & brass keyline
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    ctx.restore();
  }

  drawHeroRig(ctx, x, y, state, pat, time) {
    const bob = Math.sin(time * 2.4) * 2.0;
    const lunge = state && state.lunge ? state.lunge : 10;
    ctx.save();
    ctx.translate(x + lunge * 0.4, y + bob);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Ground contact shadow + warm amber firelight reflection pool beneath boots
    ctx.save();
    ctx.translate(8, 84 - bob);
    const pool = ctx.createRadialGradient(18, -2, 6, 6, 0, 86);
    pool.addColorStop(0, 'rgba(255,168,60,0.36)');
    pool.addColorStop(0.55, 'rgba(10,7,6,0.52)');
    pool.addColorStop(1, 'rgba(10,7,6,0)');
    ctx.fillStyle = pool;
    ctx.beginPath();
    ctx.ellipse(0, 0, 86, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(8,6,5,0.62)';
    ctx.beginPath();
    ctx.ellipse(0, 2, 62, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Sweeping Sculpted Golden-Ochre Scarf billowing behind (lit top edge + rich amber folds)
    const scarfGrad = ctx.createLinearGradient(-74, -44, -10, -8);
    scarfGrad.addColorStop(0, '#9E6810');
    scarfGrad.addColorStop(0.45, '#EBB428');
    scarfGrad.addColorStop(1, '#FFF0A0');
    ctx.beginPath();
    ctx.moveTo(-10, -37);
    ctx.bezierCurveTo(-48, -49, -68, -24, -84, -8);
    ctx.quadraticCurveTo(-74, 4, -62, 7);
    ctx.bezierCurveTo(-46, -10, -32, -21, -8, -23);
    ctx.closePath();
    ctx.fillStyle = scarfGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    // Scarf fold accent
    ctx.strokeStyle = 'rgba(120,68,12,0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-22, -31);
    ctx.quadraticCurveTo(-48, -26, -70, -4);
    ctx.stroke();

    // Flowing Crimson Coat Tail behind striding legs (deep shadowed crimson with brass lining)
    const tailGrad = ctx.createLinearGradient(-56, 8, -8, 72);
    tailGrad.addColorStop(0, '#78140C');
    tailGrad.addColorStop(0.65, '#B52416');
    tailGrad.addColorStop(1, '#540D07');
    ctx.beginPath();
    ctx.moveTo(-18, 4);
    ctx.bezierCurveTo(-50, 26, -64, 54, -56, 74);
    ctx.quadraticCurveTo(-34, 68, -8, 58);
    ctx.closePath();
    ctx.fillStyle = tailGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Athletic Striding Legs with Sculpted Cloth Trousers & Brass-Toed Leather Foundry Boots
    const drawLeg = (lx, ly, tilt, front) => {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(tilt);
      const legGrad = ctx.createLinearGradient(-10, 0, 12, 0);
      legGrad.addColorStop(0, front ? '#1A395E' : '#10223A');
      legGrad.addColorStop(0.65, front ? '#346696' : '#1E4066');
      legGrad.addColorStop(1, '#0C1728');
      ctx.fillStyle = legGrad;
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.quadraticCurveTo(10, 0, 11, 2);
      ctx.lineTo(9, 36);
      ctx.lineTo(-9, 36);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Knee strap
      ctx.fillStyle = PALETTE.rust;
      ctx.fillRect(-10, 22, 20, 5);
      ctx.strokeRect(-10, 22, 20, 5);

      // Sculpted leather work boot with brass toe-cap
      const bootGrad = ctx.createLinearGradient(-12, 32, 24, 48);
      bootGrad.addColorStop(0, '#783B1F');
      bootGrad.addColorStop(0.55, '#4A2110');
      bootGrad.addColorStop(1, '#220E06');
      ctx.fillStyle = bootGrad;
      ctx.beginPath();
      ctx.moveTo(-10, 31);
      ctx.lineTo(13, 31);
      ctx.quadraticCurveTo(25, 36, 26, 46);
      ctx.lineTo(-12, 46);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const toeGrad = ctx.createLinearGradient(12, 34, 24, 45);
      toeGrad.addColorStop(0, '#FFE88A');
      toeGrad.addColorStop(1, '#9E6814');
      ctx.fillStyle = toeGrad;
      ctx.beginPath();
      ctx.moveTo(14, 34);
      ctx.quadraticCurveTo(23, 37, 24, 45);
      ctx.lineTo(11, 45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };
    drawLeg(-18, 32, 0.24, false);
    drawLeg(18, 32, -0.18, true);

    // Sculpted Artisanal Matchmaker Greatcoat (curved heroic waist + warm firelight right rim + halftone shadow!)
    ctx.beginPath();
    ctx.moveTo(-27, -34);
    ctx.quadraticCurveTo(0, -40, 30, -33);
    ctx.quadraticCurveTo(28, -4, 24, 16);
    ctx.quadraticCurveTo(33, 30, 35, 46);
    ctx.quadraticCurveTo(0, 52, -33, 45);
    ctx.quadraticCurveTo(-28, 28, -23, 16);
    ctx.quadraticCurveTo(-27, -6, -27, -34);
    ctx.closePath();

    // Subtle 1934 silkscreen golden misregistration rim on upper-left
    ctx.save();
    ctx.translate(-2.4, -1.6);
    ctx.fillStyle = 'rgba(247,211,108,0.52)';
    ctx.fill();
    ctx.restore();

    const coatGrad = ctx.createLinearGradient(-32, -34, 36, 46);
    coatGrad.addColorStop(0, '#8E190E');
    coatGrad.addColorStop(0.32, '#DC3420');
    coatGrad.addColorStop(0.76, '#F45632');
    coatGrad.addColorStop(1, '#FFB058');
    ctx.fillStyle = coatGrad;
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = pat.halftoneInk;
    ctx.fillRect(-36, -38, 32, 92);
    // Warm halberd firelight rim stroke along right chest edge
    ctx.strokeStyle = 'rgba(255,234,148,0.68)';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(27, -32);
    ctx.quadraticCurveTo(26, -2, 23, 16);
    ctx.quadraticCurveTo(31, 30, 32, 44);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Tailored Prussian-Blue Double-Breasted Waistcoat & Broad Coat Lapels
    const vestGrad = ctx.createLinearGradient(-14, -32, 16, 38);
    vestGrad.addColorStop(0, '#102640');
    vestGrad.addColorStop(0.55, '#255A8E');
    vestGrad.addColorStop(1, '#3E7EB8');
    ctx.beginPath();
    ctx.moveTo(-15, -32);
    ctx.lineTo(17, -32);
    ctx.lineTo(11, 40);
    ctx.lineTo(-10, 40);
    ctx.closePath();
    ctx.fillStyle = vestGrad;
    ctx.fill();
    ctx.stroke();

    // Crisp ivory cravat collar + gleaming brass buttons
    ctx.fillStyle = PALETTE.ivory;
    ctx.beginPath();
    ctx.moveTo(-8, -32);
    ctx.lineTo(9, -32);
    ctx.lineTo(1, -17);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    for (let by = -9; by <= 21; by += 10) {
      ctx.fillStyle = PALETTE.brassBright;
      ctx.beginPath();
      ctx.arc(1, by, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Diagonal Phosphor Bandolier with Mini Match-Vials + Heavy Brass Belt Buckle
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2.1;
    const beltGrad = ctx.createLinearGradient(-28, 12, 30, 22);
    beltGrad.addColorStop(0, '#4A2010');
    beltGrad.addColorStop(0.5, '#8F4626');
    beltGrad.addColorStop(1, '#542514');
    ctx.fillStyle = beltGrad;
    this.roundRectPath(ctx, -28, 12, 58, 10, 3);
    ctx.fill();
    ctx.stroke();
    const buckleGrad = ctx.createLinearGradient(-7, 10, 10, 24);
    buckleGrad.addColorStop(0, '#FFF0A0');
    buckleGrad.addColorStop(0.5, '#D8A23C');
    buckleGrad.addColorStop(1, '#7D5410');
    ctx.fillStyle = buckleGrad;
    this.roundRectPath(ctx, -8, 9, 18, 15, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.inkDeep;
    ctx.fillRect(-3, 14, 8, 5);

    // Sculpted Dramatic Rogue-Artisan Head (shadowed brow, twin circular brass goggles, billowing scarf mask!)
    const headGrad = ctx.createLinearGradient(-16, -66, 18, -38);
    headGrad.addColorStop(0, '#2A221E');
    headGrad.addColorStop(0.55, '#59473A');
    headGrad.addColorStop(1, '#9E7E62');
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.arc(2, -52, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Twin Circular Steampunk Brass Printmaker Goggles with Glowing Cyan-Gold Lenses!
    ctx.fillStyle = '#3B2214';
    ctx.fillRect(-15, -59, 32, 8);
    ctx.strokeRect(-15, -59, 32, 8);
    for (const [gx, gr] of [[3, 6.2], [15.5, 5.8]]) {
      ctx.fillStyle = PALETTE.brassBright;
      ctx.beginPath();
      ctx.arc(gx, -55, gr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      const lens = ctx.createRadialGradient(gx - 1.5, -56.5, 1, gx, -55, gr - 1.4);
      lens.addColorStop(0, '#FFFFFF');
      lens.addColorStop(0.42, '#FFE88A');
      lens.addColorStop(0.82, '#4BA6D8');
      lens.addColorStop(1, '#122E4D');
      ctx.fillStyle = lens;
      ctx.beginPath();
      ctx.arc(gx, -55, gr - 2.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // High Wrapped Golden-Ochre Scarf Collar Mask covering lower jaw (dramatic rogue silhouette!)
    const collarGrad = ctx.createLinearGradient(-22, -46, 24, -24);
    collarGrad.addColorStop(0, '#9E6810');
    collarGrad.addColorStop(0.5, '#EBB428');
    collarGrad.addColorStop(1, '#FFF0A0');
    ctx.fillStyle = collarGrad;
    ctx.beginPath();
    ctx.moveTo(-19, -44);
    ctx.quadraticCurveTo(4, -49, 22, -43);
    ctx.quadraticCurveTo(23, -32, 18, -24);
    ctx.quadraticCurveTo(0, -19, -23, -25);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2.3;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(120,68,12,0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-16, -34);
    ctx.quadraticCurveTo(2, -31, 17, -34);
    ctx.stroke();

    // Sweeping Peaked 1934 Fire-Marshal Cap tilted heroically forward with Matchhead Crest
    const capGrad = ctx.createLinearGradient(-28, -88, 38, -58);
    capGrad.addColorStop(0, '#0E2036');
    capGrad.addColorStop(0.55, '#255A8E');
    capGrad.addColorStop(1, '#4C84BA');
    ctx.beginPath();
    ctx.moveTo(-27, -60);
    ctx.bezierCurveTo(-18, -94, 20, -94, 26, -65);
    ctx.quadraticCurveTo(41, -63, 44, -57);
    ctx.quadraticCurveTo(10, -56, -29, -57);
    ctx.closePath();
    ctx.fillStyle = capGrad;
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(-23, -61);
    ctx.quadraticCurveTo(2, -65, 25, -63);
    ctx.stroke();
    // Glowing Matchhead Crest Pin
    ctx.fillStyle = PALETTE.vermilionBright;
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(5, -78, 7.5, 10.5, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFCE0';
    ctx.beginPath();
    ctx.ellipse(3, -81, 2.8, 4, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Forward Lunging Right Arm + Ornate Brass-Fittings Giant Phosphor Match-Halberd!
    ctx.save();
    ctx.translate(16, -15);
    ctx.rotate(-0.24);
    const armGrad = ctx.createLinearGradient(0, -8, 0, 8);
    armGrad.addColorStop(0, '#FF6842');
    armGrad.addColorStop(0.55, '#DC3420');
    armGrad.addColorStop(1, '#78140C');
    ctx.fillStyle = armGrad;
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2.3;
    this.roundRectPath(ctx, -6, -8, 36, 16, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = buckleGrad;
    this.roundRectPath(ctx, 22, -9, 13, 18, 4);
    ctx.fill();
    ctx.stroke();
    this.drawMatchstick(ctx, -28, 16, 106, -36, 11.8, true);
    this.drawMatchFlame(ctx, 104, -38, 1.08, time * 4.5 + 0.5);
    ctx.restore();

    // Left Arm raising Sculpted Prussian-and-Brass Tin Buckler Shield (glows with warm fire rim!)
    ctx.save();
    ctx.translate(-35, -3);
    const bucklerGrad = ctx.createLinearGradient(-24, -30, 24, 30);
    bucklerGrad.addColorStop(0, '#5089C0');
    bucklerGrad.addColorStop(0.45, '#1E4C7A');
    bucklerGrad.addColorStop(1, '#0D2036');
    ctx.beginPath();
    ctx.moveTo(0, -33);
    ctx.lineTo(26, -19);
    ctx.lineTo(22, 16);
    ctx.lineTo(0, 35);
    ctx.lineTo(-22, 16);
    ctx.lineTo(-26, -19);
    ctx.closePath();
    ctx.fillStyle = bucklerGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(17, -13);
    ctx.lineTo(14, 12);
    ctx.lineTo(0, 25);
    ctx.lineTo(-14, 12);
    ctx.lineTo(-17, -13);
    ctx.closePath();
    ctx.stroke();
    // Shield specular highlight + central brass boss
    ctx.fillStyle = 'rgba(255,252,240,0.22)';
    ctx.beginPath();
    ctx.moveTo(-16, -18);
    ctx.lineTo(-4, -24);
    ctx.lineTo(-14, 14);
    ctx.lineTo(-21, 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.brassBright;
    ctx.beginPath();
    ctx.arc(0, -1, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  drawEnemyRig(ctx, rigType, x, y, opts, pat, time) {
    const recoil = (opts && opts.recoil) || 0;
    const scale = (opts && opts.scale) || 1;
    const bob = Math.sin(time * 2.1 + (opts && opts.phase ? opts.phase : 0)) * 2.2;
    ctx.save();
    ctx.translate(x + recoil, y + bob);
    ctx.scale(scale, scale);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    // Ground contact shadow + warm furnace bounce glow
    ctx.save();
    ctx.translate(6, 84 - bob / scale);
    const rx = rigType === 'boiler_hound' ? 92 : 66;
    const gPool = ctx.createRadialGradient(-10, -2, 6, 0, 0, rx);
    gPool.addColorStop(0, rigType === 'boiler_hound' ? 'rgba(255,120,36,0.42)' : 'rgba(255,190,80,0.26)');
    gPool.addColorStop(0.55, 'rgba(8,6,5,0.58)');
    gPool.addColorStop(1, 'rgba(8,6,5,0)');
    ctx.fillStyle = gPool;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(6,4,4,0.68)';
    ctx.beginPath();
    ctx.ellipse(0, 3, rx * 0.72, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (rigType === 'boiler_hound') {
      // Colossal Gaslit Cast-Iron Bellows-Hound Boiler (Sculpted Brushed Steel, Glowing Furnace & Brass Pipes!)
      // Coiled brass steam-pipe tail venting glowing ember mist
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 9.5;
      ctx.beginPath();
      ctx.moveTo(52, -10);
      ctx.bezierCurveTo(80, -20, 90, -50, 72, -62);
      ctx.stroke();
      ctx.strokeStyle = PALETTE.brassBright;
      ctx.lineWidth = 4.6;
      ctx.stroke();

      // Rear iron piston legs (shaded deep blue-steel)
      for (const lx of [-46, 26]) {
        const lg = ctx.createLinearGradient(lx, 20, lx + 18, 20);
        lg.addColorStop(0, '#0E1C2E');
        lg.addColorStop(0.5, '#25466B');
        lg.addColorStop(1, '#09111C');
        ctx.fillStyle = lg;
        ctx.strokeStyle = PALETTE.inkDeep;
        ctx.lineWidth = 2.4;
        this.roundRectPath(ctx, lx, 20, 19, 58, 6);
        ctx.fill();
        ctx.stroke();
      }

      // Twin Stovepipe Smokestacks with Glowing Warm Steam Wisps
      for (const [sx, tilt] of [[-24, -0.15], [22, 0.14]]) {
        ctx.save();
        ctx.translate(sx, -50);
        ctx.rotate(tilt);
        // Illuminated ember smoke plume
        const puff = ctx.createRadialGradient(0, -48, 3, 2, -52, 22);
        puff.addColorStop(0, 'rgba(255,212,130,0.48)');
        puff.addColorStop(0.55, 'rgba(130,108,94,0.28)');
        puff.addColorStop(1, 'rgba(30,24,20,0)');
        ctx.fillStyle = puff;
        ctx.beginPath();
        ctx.arc(2, -52, 22, 0, Math.PI * 2);
        ctx.fill();

        const pipeGrad = ctx.createLinearGradient(-10, 0, 10, 0);
        pipeGrad.addColorStop(0, '#4E2212');
        pipeGrad.addColorStop(0.4, '#BA643B');
        pipeGrad.addColorStop(1, '#3B180B');
        ctx.fillStyle = pipeGrad;
        ctx.strokeStyle = PALETTE.inkDeep;
        ctx.lineWidth = 2.3;
        this.roundRectPath(ctx, -9.5, -36, 19, 38, 3);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.brassBright;
        ctx.fillRect(-12.5, -38, 25, 7);
        ctx.strokeRect(-12.5, -38, 25, 7);
        ctx.restore();
      }

      // Massive Curved Cast-Iron Cylindrical Boiler Barrel (Metallic Cylindrical Shading + Silkscreen Rim!)
      ctx.beginPath();
      ctx.moveTo(-55, -48);
      ctx.quadraticCurveTo(0, -68, 57, -42);
      ctx.quadraticCurveTo(64, -8, 58, 26);
      ctx.quadraticCurveTo(0, 42, -57, 28);
      ctx.quadraticCurveTo(-63, -10, -55, -48);
      ctx.closePath();

      // Subtle silkscreen vermilion proof offset on upper edge
      ctx.save();
      ctx.translate(-2.8, -2.0);
      ctx.fillStyle = 'rgba(230,61,42,0.52)';
      ctx.fill();
      ctx.restore();

      const bodyGrad = ctx.createLinearGradient(0, -64, 0, 40);
      bodyGrad.addColorStop(0, '#5A8FC4');
      bodyGrad.addColorStop(0.22, '#2B5B8C');
      bodyGrad.addColorStop(0.68, '#142D4C');
      bodyGrad.addColorStop(1, '#2D1A18');
      ctx.fillStyle = bodyGrad;
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(-10, -14, 76, 60);
      // Curved brushed-steel top specular band
      ctx.fillStyle = 'rgba(220,242,255,0.22)';
      ctx.beginPath();
      ctx.ellipse(-4, -44, 46, 9, -0.06, 0, Math.PI * 2);
      ctx.fill();
      // Warm orange under-glow from firebox onto belly
      const bellyGlow = ctx.createRadialGradient(-22, 10, 4, -20, 12, 46);
      bellyGlow.addColorStop(0, 'rgba(255,148,46,0.45)');
      bellyGlow.addColorStop(1, 'rgba(255,148,46,0)');
      ctx.fillStyle = bellyGlow;
      ctx.fillRect(-62, -26, 126, 70);
      ctx.restore();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.9;
      ctx.stroke();

      // Sculpted Emerald-Brass Boiler Iron Straps & Glowing Rivets
      for (const bandY of [-19, 13]) {
        const bGrad = ctx.createLinearGradient(-56, bandY, 56, bandY);
        bGrad.addColorStop(0, '#163D2E');
        bGrad.addColorStop(0.38, '#3B8A6B');
        bGrad.addColorStop(1, '#102B20');
        ctx.fillStyle = bGrad;
        ctx.fillRect(-55, bandY, 112, 12);
        ctx.strokeStyle = PALETTE.inkDeep;
        ctx.lineWidth = 2;
        ctx.strokeRect(-55, bandY, 112, 12);
        for (let rxp = -44; rxp <= 46; rxp += 18) {
          ctx.fillStyle = PALETTE.brassBright;
          ctx.beginPath();
          ctx.arc(rxp, bandY + 6, 2.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Incandescent Glowing Furnace Firebox Grate Belly Door
      const grateHalo = ctx.createRadialGradient(-23, 4, 4, -23, 4, 34);
      grateHalo.addColorStop(0, 'rgba(255,220,90,0.65)');
      grateHalo.addColorStop(1, 'rgba(230,61,42,0)');
      ctx.fillStyle = grateHalo;
      ctx.beginPath();
      ctx.arc(-23, 4, 34, 0, Math.PI * 2);
      ctx.fill();

      this.roundRectPath(ctx, -41, -11, 36, 30, 5);
      const fireGrad = ctx.createLinearGradient(-41, -11, -41, 19);
      fireGrad.addColorStop(0, '#FFF5B8');
      fireGrad.addColorStop(0.45, '#FF9626');
      fireGrad.addColorStop(1, '#C42010');
      ctx.fillStyle = fireGrad;
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      for (let gx = -32; gx <= -14; gx += 9) {
        ctx.beginPath();
        ctx.moveTo(gx, -11);
        ctx.lineTo(gx, 19);
        ctx.stroke();
      }

      // Ornate Brass-Rimmed Ivory Steam Pressure Gauge
      ctx.fillStyle = PALETTE.brass;
      ctx.beginPath();
      ctx.arc(24, 0, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.fillStyle = PALETTE.ivory;
      ctx.beginPath();
      ctx.arc(24, 0, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = PALETTE.vermilion;
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      ctx.arc(24, 0, 13.5, -0.95, 0.6);
      ctx.stroke();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(24, 0);
      ctx.lineTo(35, -10);
      ctx.stroke();
      ctx.fillStyle = PALETTE.vermilion;
      ctx.beginPath();
      ctx.arc(24, 0, 3.2, 0, Math.PI * 2);
      ctx.fill();

      // Fierce Hinged Mahogany & Brass Accordion Bellows Hound Snout with Furnace Maw!
      ctx.save();
      ctx.translate(-52, -20);
      ctx.rotate(recoil > 0 ? 0.14 : -0.05);
      // Glowing throat fire inside jaws
      const mawGrad = ctx.createRadialGradient(-10, 4, 2, -14, 5, 32);
      mawGrad.addColorStop(0, '#FFF8C8');
      mawGrad.addColorStop(0.5, '#FF7C20');
      mawGrad.addColorStop(1, '#8C160C');
      ctx.fillStyle = mawGrad;
      ctx.beginPath();
      ctx.moveTo(-34, -1);
      ctx.lineTo(12, 1);
      ctx.lineTo(10, 14);
      ctx.lineTo(-30, 13);
      ctx.closePath();
      ctx.fill();

      // Upper armored mahogany-bronze snout
      const snoutGrad = ctx.createLinearGradient(-48, -28, 16, 4);
      snoutGrad.addColorStop(0, '#D47B46');
      snoutGrad.addColorStop(0.5, '#8A3E20');
      snoutGrad.addColorStop(1, '#471C0D');
      ctx.fillStyle = snoutGrad;
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(16, -28);
      ctx.quadraticCurveTo(-18, -28, -48, -18);
      ctx.lineTo(-52, -2);
      ctx.lineTo(14, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Accordion brass pleat ribs
      ctx.strokeStyle = PALETTE.brassBright;
      ctx.lineWidth = 2.1;
      for (const px of [-18, -30, -41]) {
        ctx.beginPath();
        ctx.moveTo(px, -21);
        ctx.lineTo(px - 2, -1);
        ctx.stroke();
      }
      // Lower hinged jaw
      ctx.fillStyle = '#522212';
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(12, 9);
      ctx.lineTo(-44, 13);
      ctx.lineTo(-36, 27);
      ctx.lineTo(16, 23);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Gleaming metallic fangs
      ctx.fillStyle = '#FFFDF5';
      for (let tx = -40; tx <= -8; tx += 10) {
        ctx.beginPath();
        ctx.moveTo(tx, -2);
        ctx.lineTo(tx + 5, 8);
        ctx.lineTo(tx + 9, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      // Glowing Fierce Brass Headlight Eye with Amber Halo!
      const eyeGlow = ctx.createRadialGradient(-8, -13, 2, -8, -13, 18);
      eyeGlow.addColorStop(0, 'rgba(255,244,160,0.9)');
      eyeGlow.addColorStop(1, 'rgba(255,155,45,0)');
      ctx.fillStyle = eyeGlow;
      ctx.beginPath();
      ctx.arc(-8, -13, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF7B8';
      ctx.beginPath();
      ctx.arc(-8, -13, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.vermilion;
      ctx.beginPath();
      ctx.arc(-10, -13, 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Front heavy hydraulic piston legs with brass greaves
      for (const lx of [-34, 16]) {
        const legG = ctx.createLinearGradient(lx, 28, lx + 22, 28);
        legG.addColorStop(0, '#968775');
        legG.addColorStop(0.45, '#DFD0B8');
        legG.addColorStop(1, '#5C5045');
        ctx.fillStyle = legG;
        ctx.strokeStyle = PALETTE.inkDeep;
        ctx.lineWidth = 2.4;
        this.roundRectPath(ctx, lx, 26, 21, 46, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.brass;
        this.roundRectPath(ctx, lx - 5, 64, 31, 14, 4);
        ctx.fill();
        ctx.stroke();
      }
    } else if (rigType === 'press_golem' || rigType === 'match_king') {
      // Colossal 1934 Heavy Brass-and-Steel Press-Golem / Sovereign Match-King Boss!
      const bodyCol = (opts && opts.tint) || PALETTE.blue;
      const isKing = rigType === 'match_king';
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.8;

      for (const lx of [-36, 14]) {
        const legG = ctx.createLinearGradient(lx, 22, lx + 24, 22);
        legG.addColorStop(0, '#3C1B0E');
        legG.addColorStop(0.5, '#8F4826');
        legG.addColorStop(1, '#261008');
        ctx.fillStyle = legG;
        this.roundRectPath(ctx, lx, 22, 24, 56, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.brass;
        this.roundRectPath(ctx, lx - 4, 68, 32, 13, 4);
        ctx.fill();
        ctx.stroke();
      }

      // Sculpted Armored Press Torso
      ctx.beginPath();
      this.roundRectPath(ctx, -56, -54, 112, 90, 14);
      ctx.save();
      ctx.translate(-3, -2);
      ctx.fillStyle = 'rgba(230,61,42,0.52)';
      ctx.fill();
      ctx.restore();
      const torsoG = ctx.createLinearGradient(-56, -54, 56, 36);
      torsoG.addColorStop(0, '#4E82B4');
      torsoG.addColorStop(0.45, bodyCol);
      torsoG.addColorStop(1, '#0F1B2C');
      ctx.fillStyle = torsoG;
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(0, -54, 60, 96);
      ctx.restore();
      ctx.stroke();

      // Glowing Brass Press-Roller Drum Core
      const drumG = ctx.createLinearGradient(0, -24, 0, 14);
      drumG.addColorStop(0, '#FFF0A0');
      drumG.addColorStop(0.5, '#D8A23C');
      drumG.addColorStop(1, '#784E10');
      ctx.fillStyle = drumG;
      this.roundRectPath(ctx, -40, -22, 80, 38, 7);
      ctx.fill();
      ctx.stroke();
      const coreG = ctx.createRadialGradient(0, -3, 3, 0, -3, 30);
      coreG.addColorStop(0, '#FFFFFF');
      coreG.addColorStop(0.5, '#FF9E30');
      coreG.addColorStop(1, '#B82010');
      ctx.fillStyle = coreG;
      this.roundRectPath(ctx, -30, -13, 60, 20, 4);
      ctx.fill();
      ctx.stroke();

      // Armored Piston Head & Blazing Visor
      ctx.fillStyle = '#EAE0CE';
      this.roundRectPath(ctx, -28, -90, 56, 38, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      this.roundRectPath(ctx, -20, -78, 40, 12, 4);
      ctx.fill();
      ctx.fillStyle = '#FFE06A';
      ctx.fillRect(-14, -74, 10, 4.5);
      ctx.fillRect(4, -74, 10, 4.5);
      if (isKing) {
        for (let k = -2; k <= 2; k += 1) {
          this.drawMatchstick(ctx, k * 10, -90, k * 14, -118, 5.2, true);
        }
        this.drawMatchFlame(ctx, 0, -118, 0.72, time * 5);
      }

      for (const side of [-1, 1]) {
        const fistG = ctx.createLinearGradient(side * 54 - 14, -26, side * 54 + 14, 28);
        fistG.addColorStop(0, '#C77042');
        fistG.addColorStop(0.5, '#82391E');
        fistG.addColorStop(1, '#3B160A');
        ctx.fillStyle = fistG;
        this.roundRectPath(ctx, side * 54 - 14, -26, 28, 56, 7);
        ctx.fill();
        ctx.stroke();
      }
    } else if (rigType === 'moth_lantern' || rigType === 'paper_tiger') {
      const bodyCol = (opts && opts.tint) || PALETTE.rust;
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.6;
      if (rigType === 'moth_lantern') {
        for (const side of [-1, 1]) {
          const wg = ctx.createLinearGradient(0, -40, side * 72, 20);
          wg.addColorStop(0, '#FFE478');
          wg.addColorStop(0.55, '#D89624');
          wg.addColorStop(1, '#783614');
          ctx.beginPath();
          ctx.moveTo(0, -16);
          ctx.bezierCurveTo(side * 72, -72, side * 82, 14, side * 12, 26);
          ctx.closePath();
          ctx.fillStyle = wg;
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = PALETTE.vermilion;
          ctx.beginPath();
          ctx.arc(side * 38, -16, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#FFF5C2';
          ctx.beginPath();
          ctx.arc(side * 38, -16, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = bodyCol;
        this.roundRectPath(ctx, -18, -44, 36, 76, 15);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFF5C2';
        ctx.beginPath();
        ctx.arc(0, -10, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        const tg = ctx.createLinearGradient(-46, -34, 46, 24);
        tg.addColorStop(0, '#FFE070');
        tg.addColorStop(0.55, '#D87C20');
        tg.addColorStop(1, '#783410');
        ctx.fillStyle = tg;
        this.roundRectPath(ctx, -46, -34, 92, 54, 18);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.inkDeep;
        for (let sx = -26; sx <= 26; sx += 16) ctx.fillRect(sx, -32, 6, 26);
        ctx.fillStyle = bodyCol;
        ctx.beginPath();
        ctx.arc(-44, -22, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFF5C2';
        ctx.beginPath();
        ctx.arc(-50, -26, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        for (const lx of [-34, 24]) {
          ctx.fillStyle = PALETTE.ochreDark;
          this.roundRectPath(ctx, lx, 16, 14, 52, 5);
          ctx.fill();
          ctx.stroke();
        }
      }
    } else if (rigType === 'kiosk_peddler' || rigType === 'tin_drummer') {
      const bodyCol = (opts && opts.tint) || PALETTE.blue;
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.6;
      for (const lx of [-15, 7]) {
        ctx.fillStyle = PALETTE.rustDark;
        this.roundRectPath(ctx, lx, 24, 12, 50, 4);
        ctx.fill();
        ctx.stroke();
      }
      const cg = ctx.createLinearGradient(-32, -32, 34, 34);
      cg.addColorStop(0, '#4A82B5');
      cg.addColorStop(0.5, bodyCol);
      cg.addColorStop(1, '#102034');
      ctx.beginPath();
      ctx.moveTo(-28, -32);
      ctx.lineTo(28, -32);
      ctx.lineTo(34, 34);
      ctx.lineTo(-34, 34);
      ctx.closePath();
      ctx.fillStyle = cg;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.brass;
      this.roundRectPath(ctx, -36, -6, 72, 26, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ivory;
      ctx.fillRect(-26, 0, 52, 14);
      ctx.strokeRect(-26, 0, 52, 14);
      ctx.fillStyle = PALETTE.ivory;
      ctx.beginPath();
      ctx.arc(0, -54, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.vermilion;
      this.roundRectPath(ctx, -24, -76, 48, 16, 5);
      ctx.fill();
      ctx.stroke();
    } else {
      // Sleek Sculpted Art-Deco Emerald & Brass Flint-Smith Automaton (Rim-Lit + Glowing Chest Core!)
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.4;

      for (const [lx, tilt] of [[-15, 0.12], [15, -0.12]]) {
        ctx.save();
        ctx.translate(lx, 22);
        ctx.rotate(tilt);
        const legG = ctx.createLinearGradient(-7, 0, 7, 0);
        legG.addColorStop(0, '#B86238');
        legG.addColorStop(0.5, '#78361A');
        legG.addColorStop(1, '#3B180B');
        ctx.fillStyle = legG;
        this.roundRectPath(ctx, -7.5, 0, 15, 52, 5);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PALETTE.brass;
        this.roundRectPath(ctx, -11, 44, 22, 12, 4);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Sculpted Emerald-Lacquer Art-Deco Armored Coat with Metallic Vertical Sheen
      ctx.beginPath();
      ctx.moveTo(-31, -35);
      ctx.quadraticCurveTo(0, -41, 31, -35);
      ctx.quadraticCurveTo(34, -2, 37, 34);
      ctx.quadraticCurveTo(0, 42, -37, 34);
      ctx.quadraticCurveTo(-34, -2, -31, -35);
      ctx.closePath();
      ctx.save();
      ctx.translate(-2.6, -1.8);
      ctx.fillStyle = 'rgba(230,61,42,0.44)';
      ctx.fill();
      ctx.restore();
      const coatG = ctx.createLinearGradient(-36, -34, 36, 36);
      coatG.addColorStop(0, '#5CB892');
      coatG.addColorStop(0.35, '#2A7256');
      coatG.addColorStop(0.85, '#133B2C');
      coatG.addColorStop(1, '#0B2219');
      ctx.fillStyle = coatG;
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.fillStyle = pat.halftoneInk;
      ctx.fillRect(0, -36, 40, 78);
      ctx.restore();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Sculpted Brass Shoulder Pauldrons
      for (const sx of [-29, 29]) {
        const pg = ctx.createRadialGradient(sx - 3, -31, 2, sx, -28, 13);
        pg.addColorStop(0, '#FFF0A0');
        pg.addColorStop(0.55, '#D8A23C');
        pg.addColorStop(1, '#784E10');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(sx, -28, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Glowing Faceted Amber Art-Deco Chest Furnace Lantern Core
      const chestGlow = ctx.createRadialGradient(0, -2, 2, 0, -2, 30);
      chestGlow.addColorStop(0, 'rgba(255,232,120,0.75)');
      chestGlow.addColorStop(1, 'rgba(255,155,45,0)');
      ctx.fillStyle = chestGlow;
      ctx.beginPath();
      ctx.arc(0, -2, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PALETTE.brass;
      this.roundRectPath(ctx, -17, -21, 34, 36, 6);
      ctx.fill();
      ctx.stroke();
      const diaG = ctx.createRadialGradient(0, -3, 1, 0, -3, 14);
      diaG.addColorStop(0, '#FFFFFF');
      diaG.addColorStop(0.55, '#FFE478');
      diaG.addColorStop(1, '#E65A28');
      ctx.fillStyle = diaG;
      ctx.beginPath();
      ctx.moveTo(0, -15);
      ctx.lineTo(11, -3);
      ctx.lineTo(0, 10);
      ctx.lineTo(-11, -3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Left Arm holding Riveted Steel-Blue Tin-Anvil Buckler
      ctx.save();
      ctx.translate(-34, -20);
      ctx.rotate(0.45);
      ctx.fillStyle = '#184A38';
      this.roundRectPath(ctx, -28, -7, 30, 14, 5);
      ctx.fill();
      ctx.stroke();
      ctx.translate(-26, 0);
      ctx.rotate(-0.45);
      const sg = ctx.createLinearGradient(-16, -22, 16, 22);
      sg.addColorStop(0, '#5A94CC');
      sg.addColorStop(0.5, '#1E4C7A');
      sg.addColorStop(1, '#0E243C');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(17, -13);
      ctx.lineTo(14, 14);
      ctx.lineTo(0, 26);
      ctx.lineTo(-14, 14);
      ctx.lineTo(-17, -13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = PALETTE.brassBright;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, -17);
      ctx.lineTo(11, -9);
      ctx.lineTo(9, 9);
      ctx.lineTo(0, 18);
      ctx.lineTo(-9, 9);
      ctx.lineTo(-11, -9);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Right Arm raising Gleaming Brass Striker-Hammer
      ctx.save();
      ctx.translate(34, -22);
      ctx.rotate(0.52);
      ctx.fillStyle = '#184A38';
      this.roundRectPath(ctx, -6, -42, 13, 44, 5);
      ctx.fill();
      ctx.stroke();
      const hamG = ctx.createLinearGradient(-18, -56, 18, -40);
      hamG.addColorStop(0, '#FFF0A0');
      hamG.addColorStop(0.5, '#D8A23C');
      hamG.addColorStop(1, '#784E10');
      ctx.fillStyle = hamG;
      this.roundRectPath(ctx, -19, -58, 38, 17, 4);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Spinning Cobalt-and-Brass 8-Spoked Flint-Wheel Head with Luminous Visor!
      ctx.save();
      ctx.translate(0, -61);
      const wheelG = ctx.createRadialGradient(-6, -6, 4, 0, 0, 30);
      wheelG.addColorStop(0, '#5A94CC');
      wheelG.addColorStop(0.6, '#1E4C7A');
      wheelG.addColorStop(1, '#0C1E34');
      ctx.fillStyle = wheelG;
      ctx.beginPath();
      for (let t = 0; t < 16; t += 1) {
        const a = (t / 16) * Math.PI * 2 + time * 0.4;
        const rr = t % 2 === 0 ? 29 : 21.5;
        const px = Math.cos(a) * rr;
        const py = Math.sin(a) * rr;
        if (t === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.brassBright;
      ctx.beginPath();
      ctx.arc(0, 0, 17.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ivory;
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      this.roundRectPath(ctx, -11, -5, 22, 8.5, 3);
      ctx.fill();
      ctx.fillStyle = '#FFF5A0';
      ctx.fillRect(-8, -2.5, 6.5, 3.5);
      ctx.fillRect(1.5, -2.5, 6.5, 3.5);
      ctx.restore();
    }

    ctx.restore();
  }

  drawRelicIcon(ctx, iconKey, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    const half = size * 0.5;
    const bg = ctx.createLinearGradient(-half, -half, half, half);
    bg.addColorStop(0, '#FFF8E6');
    bg.addColorStop(1, '#DECAA4');
    this.roundRectPath(ctx, -half, -half, size, size, 5);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    if (iconKey === 'flint_wheel') {
      ctx.fillStyle = PALETTE.brassBright;
      ctx.beginPath();
      ctx.arc(0, 0, half * 0.62, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = PALETTE.blue;
      ctx.beginPath();
      ctx.arc(0, 0, half * 0.28, 0, Math.PI * 2);
      ctx.fill();
    } else if (iconKey === 'red_wax') {
      ctx.fillStyle = PALETTE.vermilion;
      ctx.beginPath();
      ctx.arc(0, 1, half * 0.58, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = PALETTE.ivory;
      ctx.fillRect(-2, -6, 4, 12);
    } else if (iconKey === 'tin_snuffer') {
      ctx.fillStyle = PALETTE.blue;
      ctx.beginPath();
      ctx.moveTo(0, -half * 0.58);
      ctx.lineTo(half * 0.56, half * 0.48);
      ctx.lineTo(-half * 0.56, half * 0.48);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    } else {
      ctx.fillStyle = PALETTE.green;
      ctx.fillRect(-half * 0.52, -half * 0.42, size * 0.52, size * 0.42);
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 1.6;
      ctx.strokeRect(-half * 0.52, -half * 0.42, size * 0.52, size * 0.42);
      ctx.fillStyle = PALETTE.brassBright;
      ctx.beginPath();
      ctx.arc(0, 0, half * 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawPotionIcon(ctx, potion, x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    const s = size * 0.5;
    const fillCol = (potion && potion.color) || PALETTE.vermilion;

    // Brass cork & bottle neck
    ctx.fillStyle = PALETTE.brassBright;
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 1.6;
    this.roundRectPath(ctx, -s * 0.28, -s * 0.92, s * 0.56, s * 0.34, 2);
    ctx.fill();
    ctx.stroke();

    // Round vintage glass apothecary match-tin flask
    const flaskGrad = ctx.createRadialGradient(-s * 0.22, -s * 0.05, s * 0.1, 0, s * 0.14, s * 0.85);
    flaskGrad.addColorStop(0, '#FFFFFF');
    flaskGrad.addColorStop(0.28, fillCol);
    flaskGrad.addColorStop(1, '#1A1210');
    ctx.fillStyle = flaskGrad;
    ctx.beginPath();
    ctx.arc(0, s * 0.16, s * 0.66, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Specular glass crescent glint
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.beginPath();
    ctx.ellipse(-s * 0.25, -s * 0.04, s * 0.14, s * 0.26, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawMatchboxPile(ctx, x, y, count, label, variant, pat) {
    ctx.save();
    ctx.translate(x, y);

    // Rich cast shadow on mahogany workbench
    ctx.fillStyle = 'rgba(6,4,3,0.58)';
    this.roundRectPath(ctx, -50, -25, 108, 64, 7);
    ctx.fill();

    // Inner sliding cedar tray peeking right
    ctx.fillStyle = variant === 'draw' ? '#C7A97A' : '#524942';
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2.4;
    this.roundRectPath(ctx, -36, -30, 88, 54, 5);
    ctx.fill();
    ctx.stroke();

    // Peeked matchheads or charred tips
    for (let i = 0; i < 4; i += 1) {
      ctx.fillStyle = variant === 'draw' ? PALETTE.vermilionBright : PALETTE.sootLight;
      ctx.beginPath();
      ctx.ellipse(45, -19 + i * 11, 6, 3.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Outer lacquered matchbox sleeve with brass trim
    const sleeveGrad = ctx.createLinearGradient(-54, -33, -54, 27);
    if (variant === 'draw') {
      sleeveGrad.addColorStop(0, '#366FA6');
      sleeveGrad.addColorStop(1, '#122E4D');
    } else {
      sleeveGrad.addColorStop(0, '#9E4D2C');
      sleeveGrad.addColorStop(1, '#471F10');
    }
    this.roundRectPath(ctx, -54, -33, 88, 60, 6);
    ctx.fillStyle = sleeveGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Luminous ivory matchbox label face
    this.roundRectPath(ctx, -47, -26, 74, 44, 4);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 12px ${FONTS.title}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, -10, -15);

    ctx.fillStyle = variant === 'draw' ? PALETTE.blue : PALETTE.rustDark;
    ctx.font = `bold 26px ${FONTS.display}`;
    ctx.fillText(String(count), -10, 5);

    ctx.fillStyle = pat.strikerGrit;
    ctx.fillRect(-52, 20, 84, 6);
    ctx.restore();
  }
}

const MatchArt = new MatchArtLibrary();
