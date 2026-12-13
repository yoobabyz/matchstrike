// Layered 1280x720 Gaslit 1934 Match-Foundry Battle Renderer & Shared Collector Frame for MATCHSTRIKE.

class BattleStageRenderer {
  constructor() {
    this.staticStageCache = null;
  }

  drawMatchboxOuterFrame(ctx, pat, topOffset) {
    const y0 = topOffset || 54;
    const h = 682 - y0;

    // Rich lacquered mahogany collector's table background
    ctx.fillStyle = pat.wood;
    ctx.fillRect(0, 0, 1280, 720);

    // Warm overhead brass gallery lamp illumination vignette
    const lampGrad = ctx.createRadialGradient(640, 210, 60, 640, 360, 820);
    lampGrad.addColorStop(0, 'rgba(255,212,120,0.16)');
    lampGrad.addColorStop(0.55, 'rgba(20,28,44,0.34)');
    lampGrad.addColorStop(1, 'rgba(8,6,5,0.74)');
    ctx.fillStyle = lampGrad;
    ctx.fillRect(0, 0, 1280, 720);

    // Gilded 1934 Collector's Matchbox Triple Frame with corner brass rivets
    ctx.save();
    MatchArt.roundRectPath(ctx, 9, y0, 1262, h, 15);
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 4.5;
    ctx.stroke();

    MatchArt.roundRectPath(ctx, 13, y0 + 4, 1254, h - 8, 12);
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    MatchArt.roundRectPath(ctx, 19, y0 + 10, 1242, h - 20, 9);
    ctx.strokeStyle = PALETTE.vermilion;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    for (const [rx, ry] of [[24, y0 + 16], [1256, y0 + 16], [24, y0 + h - 16], [1256, y0 + h - 16]]) {
      ctx.fillStyle = PALETTE.brassBright;
      ctx.beginPath();
      ctx.arc(rx, ry, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    ctx.restore();
  }

  buildStaticStageCache(actIndex) {
    const c = document.createElement('canvas');
    c.width = 1280;
    c.height = 720;
    const ctx = c.getContext('2d');
    const pat = PrintTextures.get(ctx);

    this.drawMatchboxOuterFrame(ctx, pat, 54);

    // Layer 2: Dramatic Gaslit 1934 Foundry Hall Interior (deep atmospheric Prussian-walnut + warm glowing furnace bays!)
    ctx.save();
    MatchArt.roundRectPath(ctx, 21, 66, 1238, 304, 8);
    ctx.clip();

    const wallGrad = ctx.createLinearGradient(0, 66, 0, 370);
    if (actIndex === 1) {
      wallGrad.addColorStop(0, '#0E1726');
      wallGrad.addColorStop(0.58, '#1B2C42');
      wallGrad.addColorStop(1, '#3B251B');
    } else if (actIndex === 2) {
      wallGrad.addColorStop(0, '#121826');
      wallGrad.addColorStop(0.52, '#281F29');
      wallGrad.addColorStop(1, '#4C2518');
    } else {
      wallGrad.addColorStop(0, '#0D1E1D');
      wallGrad.addColorStop(0.55, '#19352E');
      wallGrad.addColorStop(1, '#3D2618');
    }
    ctx.fillStyle = wallGrad;
    ctx.fillRect(21, 66, 1238, 304);

    // Subtle Silkscreen Benday Gold/Amber Halftone Atmosphere Band across upper foundry sky
    ctx.fillStyle = pat.halftoneGold;
    ctx.fillRect(21, 66, 1238, 126);
    ctx.fillStyle = pat.halftoneAmber;
    ctx.fillRect(21, 210, 1238, 160);

    // Tall Arched Industrial Foundry Kiln Windows with Molten Amber Glow!
    for (let i = 0; i < 6; i += 1) {
      const ax = 48 + i * 214;
      const winGrad = ctx.createLinearGradient(ax, 126, ax, 368);
      winGrad.addColorStop(0, 'rgba(255,210,115,0.22)');
      winGrad.addColorStop(0.52, 'rgba(235,126,42,0.34)');
      winGrad.addColorStop(1, 'rgba(220,62,28,0.44)');
      ctx.fillStyle = winGrad;
      ctx.beginPath();
      ctx.moveTo(ax, 370);
      ctx.lineTo(ax, 192);
      ctx.arc(ax + 74, 192, 74, Math.PI, 0, false);
      ctx.lineTo(ax + 148, 370);
      ctx.closePath();
      ctx.fill();

      // Cast-iron arched window frame & mullions
      ctx.strokeStyle = 'rgba(12,16,24,0.82)';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(ax + 74, 118);
      ctx.lineTo(ax + 74, 370);
      ctx.moveTo(ax, 238);
      ctx.lineTo(ax + 148, 238);
      ctx.moveTo(ax, 298);
      ctx.lineTo(ax + 148, 298);
      ctx.stroke();
    }

    // Steel Gantry Catwalk Beam + Hanging Brass Gas-Lamp Domes with Volumetric Glow Cones!
    ctx.fillStyle = 'rgba(10,12,18,0.78)';
    ctx.fillRect(21, 142, 1238, 11);
    for (let bx = 148; bx < 1200; bx += 312) {
      ctx.fillRect(bx, 152, 10, 218);
    }

    for (const lx of [246, 986]) {
      // Volumetric golden gaslamp light cone slicing down across characters
      const cone = ctx.createRadialGradient(lx, 178, 8, lx, 260, 220);
      cone.addColorStop(0, 'rgba(255,232,148,0.28)');
      cone.addColorStop(0.45, 'rgba(255,176,72,0.12)');
      cone.addColorStop(1, 'rgba(255,176,72,0)');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.moveTo(lx - 24, 174);
      ctx.lineTo(lx + 24, 174);
      ctx.lineTo(lx + 190, 370);
      ctx.lineTo(lx - 190, 370);
      ctx.closePath();
      ctx.fill();

      // Hanging lamp cord & enamel shade
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(lx, 148);
      ctx.lineTo(lx, 172);
      ctx.stroke();
      ctx.fillStyle = PALETTE.brass;
      ctx.beginPath();
      ctx.arc(lx, 176, 16, Math.PI, 0, false);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFCE0';
      ctx.beginPath();
      ctx.arc(lx, 178, 6.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Atmospheric foundry press silhouettes & crates along far horizon
    ctx.fillStyle = 'rgba(14,10,10,0.52)';
    for (const [cx, cy, cw, ch] of [[418, 318, 64, 52], [486, 336, 54, 34], [588, 326, 72, 44]]) {
      ctx.fillRect(cx, cy, cw, ch);
      ctx.strokeStyle = 'rgba(216,162,60,0.18)';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(cx, cy, cw, ch);
    }

    // Rising subtle golden foundry ember motes in background air
    const moteRng = createRng(`FOUNDRY-EMBERS-${actIndex}`);
    for (let m = 0; m < 44; m += 1) {
      const mx = 40 + moteRng.next() * 1200;
      const my = 150 + moteRng.next() * 210;
      const mr = 1.1 + moteRng.next() * 2.1;
      ctx.fillStyle = m % 2 === 0 ? 'rgba(255,226,120,0.48)' : 'rgba(255,112,56,0.42)';
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Subtle vintage 1934 phillumeny frame hallmarks tucked cleanly on outer margins
    ctx.save();
    ctx.fillStyle = 'rgba(216,162,60,0.72)';
    ctx.font = `bold 10px ${FONTS.title}`;
    ctx.textAlign = 'left';
    ctx.fillText('★ SAFETY MATCHES · 1934', 32, 78);
    ctx.textAlign = 'right';
    ctx.fillText('STRIKE ON BOX · PHOSPHOR ★', 1248, 78);
    ctx.restore();

    // Layer 3: Oiled Foundry Mahogany & Wrought-Iron Stage Floor catching warm furnace reflections!
    const floorGrad = ctx.createLinearGradient(0, 368, 0, 452);
    floorGrad.addColorStop(0, '#4E3122');
    floorGrad.addColorStop(0.45, '#3A2318');
    floorGrad.addColorStop(1, '#25150E');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(21, 368, 1238, 84);

    // Warm orange furnace reflection sheen across center floorboards
    const reflGrad = ctx.createRadialGradient(640, 376, 40, 640, 410, 560);
    reflGrad.addColorStop(0, 'rgba(255,168,68,0.22)');
    reflGrad.addColorStop(1, 'rgba(255,168,68,0)');
    ctx.fillStyle = reflGrad;
    ctx.fillRect(21, 368, 1238, 84);

    // Perspective wooden floor planks & brass floor edge strip
    ctx.strokeStyle = 'rgba(12,6,4,0.52)';
    ctx.lineWidth = 1.6;
    for (let px = 110; px < 1220; px += 140) {
      ctx.beginPath();
      ctx.moveTo(px, 368);
      ctx.lineTo(px - 42, 452);
      ctx.stroke();
    }
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(21, 366, 1238, 3);
    ctx.fillStyle = PALETTE.inkDeep;
    ctx.fillRect(21, 369, 1238, 2);

    // Layer 4: Dark Velvet-Mahogany Card Collector's Dock Mat (makes bright luminous ivory matchbox cards POP!)
    const dockGrad = ctx.createLinearGradient(0, 452, 0, 670);
    dockGrad.addColorStop(0, '#1B2332');
    dockGrad.addColorStop(0.18, '#141B28');
    dockGrad.addColorStop(1, '#0E131D');
    ctx.fillStyle = dockGrad;
    ctx.fillRect(21, 452, 1238, 218);
    ctx.fillStyle = pat.halftoneGold;
    ctx.fillRect(21, 452, 1238, 14);
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(21, 450, 1238, 2.5);
    ctx.fillStyle = PALETTE.inkDeep;
    ctx.fillRect(21, 452.5, 1238, 2);

    return c;
  }

  drawTopBar(ctx, run, hitboxes) {
    const actDef = ACT_DEFINITIONS[(run.act || 1) - 1] || ACT_DEFINITIONS[0];
    const barGrad = ctx.createLinearGradient(0, 0, 0, 50);
    barGrad.addColorStop(0, '#1A1614');
    barGrad.addColorStop(1, '#0D0B0A');
    ctx.fillStyle = barGrad;
    ctx.fillRect(0, 0, 1280, 50);
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(0, 47, 1280, 3);

    // Brand Matchbox Enamel Plate
    MatchArt.roundRectPath(ctx, 10, 8, 154, 33, 4);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 20px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('MATCHSTRIKE', 87, 25);

    // Act, Room, Turn & Seed
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.brassBright;
    ctx.font = `bold 13.5px ${FONTS.title}`;
    ctx.fillText(`ACT ${actDef.roman}: ${actDef.name}`, 174, 18);
    ctx.fillStyle = PALETTE.stock;
    ctx.font = `bold 12px ${FONTS.body}`;
    const turnStr = run.combat ? ` · TURN ${run.combat.turn}` : ` · HP ${run.hp}/${run.maxHp}`;
    ctx.fillText(`ROOM ${run.room}/15${turnStr} · ${run.seed}`, 174, 36);

    // Subtle Brass Divider + 4 Relic Medallions (zero text collision on long Act III title!)
    ctx.fillStyle = PALETTE.brassDark;
    ctx.fillRect(444, 10, 1.5, 30);
    const relicStartX = 468;
    const relics = (run.relics || []).slice(0, 4);
    for (let i = 0; i < relics.length; i += 1) {
      const r = relics[i];
      const rx = relicStartX + i * 44;
      MatchArt.drawRelicIcon(ctx, r.icon, rx, 24, 30);
      if (r.badge) {
        MatchArt.roundRectPath(ctx, rx + 4, 27, 22, 14, 3);
        ctx.fillStyle = PALETTE.brassBright;
        ctx.fill();
        ctx.strokeStyle = PALETTE.inkDeep;
        ctx.lineWidth = 1.1;
        ctx.stroke();
        ctx.fillStyle = PALETTE.inkDeep;
        ctx.font = `bold 9.8px ${FONTS.title}`;
        ctx.textAlign = 'center';
        ctx.fillText(r.badge, rx + 15, 34.5);
      }
    }

    // 3-Slot Match-Tin Potion Belt (Clickable during battle + [Q]/[W] hotkeys!)
    const beltX = 636;
    MatchArt.roundRectPath(ctx, beltX, 7, 220, 35, 5);
    ctx.fillStyle = '#201B18';
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassDark;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    const potions = run.potions || [];
    const potKeys = ['Q', 'W', '3'];
    for (let i = 0; i < (run.maxPotions || 3); i += 1) {
      const px = beltX + 6 + i * 70;
      const p = potions[i];
      MatchArt.roundRectPath(ctx, px, 11, 66, 27, 4);
      ctx.fillStyle = p ? '#2E2622' : '#141110';
      ctx.fill();
      ctx.strokeStyle = p ? PALETTE.brass : '#3C342E';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      if (p) {
        MatchArt.drawPotionIcon(ctx, p, px + 14, 24.5, 22);
        ctx.textAlign = 'left';
        ctx.fillStyle = PALETTE.ivory;
        ctx.font = `bold 9.6px ${FONTS.display}`;
        ctx.fillText(p.short, px + 26, 20);
        ctx.fillStyle = PALETTE.brassBright;
        ctx.font = `bold 8.8px ${FONTS.mono}`;
        ctx.fillText(`[${potKeys[i]}]`, px + 26, 31.5);
        if (hitboxes && run.screen === 'battle') {
          hitboxes.push({ id: `potion_${i}`, index: i, x: px, y: 11, w: 66, h: 27 });
        }
      } else {
        ctx.textAlign = 'center';
        ctx.fillStyle = '#5C524A';
        ctx.font = `bold 9.5px ${FONTS.title}`;
        ctx.fillText('EMPTY', px + 33, 25);
      }
    }

    // Gold Counter
    ctx.textAlign = 'left';
    MatchArt.roundRectPath(ctx, 868, 10, 88, 30, 4);
    ctx.fillStyle = '#261E18';
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = PALETTE.brassBright;
    ctx.beginPath();
    ctx.arc(883, 25, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.ivory;
    ctx.font = `bold 15.5px ${FONTS.title}`;
    ctx.fillText(`${run.gold} G`, 895, 26);

    // Neutral Ivory Top-Right Utility Buttons (never compete with crimson/gold END TURN CTA!)
    const muted = typeof MatchAudio !== 'undefined' && MatchAudio.isMuted();
    const navButtons = [
      { id: 'nav_map', x: 966, w: 88, label: '[M] MAP' },
      { id: 'nav_deck', x: 1062, w: 114, label: `[D] DECK ${run.deck.length}` },
      { id: 'nav_sfx', x: 1184, w: 84, label: muted ? '[S] MUTE' : '[S] SFX' },
    ];
    for (const btn of navButtons) {
      MatchArt.roundRectPath(ctx, btn.x, 10, btn.w, 30, 4);
      ctx.fillStyle = PALETTE.stock;
      ctx.fill();
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `bold 13px ${FONTS.title}`;
      ctx.textAlign = 'center';
      ctx.fillText(btn.label, btn.x + btn.w * 0.5, 25.5);
      if (hitboxes) {
        hitboxes.push({ id: btn.id, x: btn.x, y: 10, w: btn.w, h: 30 });
      }
    }
  }

  drawBottomColophon(ctx) {
    ctx.fillStyle = '#0D0B0A';
    ctx.fillRect(0, 686, 1280, 34);
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(0, 686, 1280, 2.5);

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.font = `bold 14px ${FONTS.display}`;
    ctx.fillStyle = PALETTE.brassBright;
    ctx.fillText(
      '84 CARDS  ·  3 ARCHETYPES  ·  36 RELICS  ·  10 POTIONS  ·  3 CLASSES  ·  24 FOES  ·  6 BOSSES  ·  24 EVENTS  ·  3 ACTS  ·  10 ASCENSIONS',
      640,
      704
    );
  }

  drawStrikerStrip(ctx, combat, pat, time) {
    const x = 192;
    const y = 63;
    const w = 896;
    const h = 68;
    const notches = combat.strikerNotches;
    const maxNotches = StrikerMechanic.MAX_NOTCHES;
    const litCount = StrikerMechanic.countLitInHand(combat);
    const perNotch = StrikerMechanic.flarePerNotch(combat);
    const flareBonus = StrikerMechanic.flareBonus(combat);
    const backfireDmg = litCount * StrikerMechanic.backfireDamagePerLit(combat);

    ctx.save();
    ctx.fillStyle = 'rgba(6,4,3,0.62)';
    MatchArt.roundRectPath(ctx, x + 5, y + 6, w, h, 8);
    ctx.fill();

    const bodyGrad = ctx.createLinearGradient(x, y, x, y + h);
    bodyGrad.addColorStop(0, '#2B221D');
    bodyGrad.addColorStop(1, '#16110F');
    MatchArt.roundRectPath(ctx, x, y, w, h, 8);
    ctx.fillStyle = bodyGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    const leftGrad = ctx.createLinearGradient(x + 8, y + 8, x + 8, y + h - 8);
    if (notches >= 4) {
      leftGrad.addColorStop(0, '#FF5A32');
      leftGrad.addColorStop(1, '#AD1F12');
    } else if (notches >= 2) {
      leftGrad.addColorStop(0, '#BA5E32');
      leftGrad.addColorStop(1, '#6E3216');
    } else {
      leftGrad.addColorStop(0, '#2D649B');
      leftGrad.addColorStop(1, '#14304F');
    }
    MatchArt.roundRectPath(ctx, x + 8, y + 8, 240, h - 16, 5);
    ctx.fillStyle = leftGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFF5C2';
    ctx.font = `bold 12.5px ${FONTS.title}`;
    ctx.fillText(`STRIKER ${notches}/${maxNotches} ${notches >= 4 ? 'HOT' : 'WARM'} (+${perNotch}/NOTCH)`, x + 18, y + 22);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 19.5px ${FONTS.display}`;
    ctx.fillText(`FLARE BONUS: +${flareBonus} DMG`, x + 18, y + 45);

    const trackX = x + 258;
    const trackW = 392;
    MatchArt.roundRectPath(ctx, trackX, y + 9, trackW, h - 18, 6);
    ctx.fillStyle = pat.strikerGrit;
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    const stepX = 78;
    if (notches > 1) {
      ctx.strokeStyle = '#FFE478';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(trackX + 40, y + 34);
      ctx.lineTo(trackX + 40 + (Math.min(notches, 5) - 1) * stepX, y + 34);
      ctx.stroke();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }

    for (let i = 1; i <= maxNotches; i += 1) {
      const nx = trackX + 40 + (i - 1) * stepX;
      const ny = y + 34;
      const lit = i <= notches;
      const isFlash = i === 5;
      if (lit) {
        const g = ctx.createRadialGradient(nx, ny, 2, nx, ny, 30);
        g.addColorStop(0, 'rgba(255,220,90,0.78)');
        g.addColorStop(1, 'rgba(230,61,42,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(nx, ny, 30, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.moveTo(nx, ny - 19);
      ctx.lineTo(nx + 22, ny);
      ctx.lineTo(nx, ny + 19);
      ctx.lineTo(nx - 22, ny);
      ctx.closePath();
      ctx.fillStyle = lit ? (isFlash ? '#FF6B38' : '#E63D2A') : isFlash ? PALETTE.brassBright : '#968775';
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.3;
      ctx.stroke();

      if (lit) {
        ctx.fillStyle = '#FFF5B8';
        ctx.beginPath();
        ctx.arc(nx, ny, 10, 0, Math.PI * 2);
        ctx.fill();
        MatchArt.drawMatchFlame(ctx, nx, ny - 15, 0.38, time * 5 + i);
      }

      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `bold 15.5px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.fillText(isFlash ? '★5' : String(i), nx, ny + 1);
    }

    const riskX = x + 660;
    const riskW = 228;
    MatchArt.roundRectPath(ctx, riskX, y + 8, riskW, h - 16, 5);
    ctx.fillStyle = litCount > 0 ? '#4A1812' : PALETTE.greenDark;
    ctx.fill();
    ctx.strokeStyle = litCount > 0 ? PALETTE.brassBright : PALETTE.greenSoft;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = litCount > 0 ? '#FFE278' : '#D4F5E6';
    ctx.font = `bold 12.2px ${FONTS.title}`;
    ctx.fillText(litCount > 0 ? `BACKFIRE RISK (${litCount} LIT)` : 'HAND EXTINGUISHED', riskX + 12, y + 22);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 16px ${FONTS.title}`;
    ctx.fillText(litCount > 0 ? `END TURN: -${backfireDmg} HP + ASH` : 'SAFE TO END TURN', riskX + 12, y + 45);
    ctx.restore();
  }

  drawLastPlayTicker(ctx, lastLog) {
    if (!lastLog) return;
    ctx.save();
    ctx.font = `bold 11.8px ${FONTS.title}`;
    const cleanLog = lastLog.replace(/→/g, '—');
    const tw = Math.min(480, ctx.measureText(cleanLog).width + 28);
    const cx = 492;
    const tx = cx - tw * 0.5;
    MatchArt.roundRectPath(ctx, tx, 138, tw, 22, 4);
    ctx.fillStyle = 'rgba(14,18,28,0.88)';
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.fillStyle = PALETTE.brassBright;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cleanLog, cx, 149.5);
    ctx.restore();
  }

  drawUnitBars(ctx, x, y, width, unit, isHero, previewDamage) {
    ctx.save();
    const left = x - width * 0.5;
    ctx.font = `bold 14.5px ${FONTS.title}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 4;
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.strokeText(unit.name.toUpperCase(), x, y - 14);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fillText(unit.name.toUpperCase(), x, y - 14);

    MatchArt.roundRectPath(ctx, left, y - 2, width, 22, 4);
    ctx.fillStyle = '#181311';
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2;
    ctx.stroke();

    const ratio = Math.max(0, Math.min(1, unit.hp / unit.maxHp));
    if (ratio > 0) {
      const barGrad = ctx.createLinearGradient(left, y, left, y + 18);
      if (isHero) {
        barGrad.addColorStop(0, '#FF5C38');
        barGrad.addColorStop(1, '#A61E12');
      } else {
        barGrad.addColorStop(0, '#D46A3E');
        barGrad.addColorStop(1, '#7D2E16');
      }
      MatchArt.roundRectPath(ctx, left + 2, y, Math.max(8, (width - 4) * ratio), 18, 3);
      ctx.fillStyle = barGrad;
      ctx.fill();

      if (!isHero && previewDamage > 0) {
        const effDmg = Math.max(0, previewDamage - (unit.block || 0));
        const afterHp = Math.max(0, unit.hp - effDmg);
        const afterRatio = afterHp / unit.maxHp;
        const dmgStartX = left + 2 + (width - 4) * afterRatio;
        const dmgEndX = left + 2 + (width - 4) * ratio;
        const segW = Math.max(4, dmgEndX - dmgStartX);
        ctx.save();
        ctx.beginPath();
        ctx.rect(dmgStartX, y, segW, 18);
        ctx.clip();
        ctx.fillStyle = '#FFE46A';
        ctx.fillRect(dmgStartX, y, segW, 18);
        ctx.strokeStyle = PALETTE.vermilion;
        ctx.lineWidth = 2.2;
        for (let sx = dmgStartX - 18; sx < dmgStartX + segW + 18; sx += 9) {
          ctx.beginPath();
          ctx.moveTo(sx, y + 18);
          ctx.lineTo(sx + 14, y);
          ctx.stroke();
        }
        ctx.restore();
      }
      ctx.fillStyle = 'rgba(255,252,240,0.22)';
      ctx.fillRect(left + 4, y + 2, Math.max(4, (width - 8) * ratio), 5);
    }

    ctx.font = `bold 13.5px ${FONTS.title}`;
    ctx.textBaseline = 'middle';
    if (!isHero && previewDamage > 0) {
      const effDmg = Math.max(0, previewDamage - (unit.block || 0));
      const afterHp = Math.max(0, unit.hp - effDmg);
      const oldStr = String(unit.hp);
      const newStr = afterHp === 0 ? `0 / ${unit.maxHp} LETHAL` : `${afterHp} / ${unit.maxHp}`;
      const oldW = ctx.measureText(oldStr).width;
      const arrowW = 20;
      const newW = ctx.measureText(newStr).width;
      const totalW = oldW + arrowW + newW;
      const sx = x - totalW * 0.5;
      // Clean dark reading band behind lethal HP preview numbers so diagonal stripes never clutter digits!
      MatchArt.roundRectPath(ctx, sx - 6, y + 1, totalW + 12, 16, 3);
      ctx.fillStyle = 'rgba(11,9,8,0.78)';
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.strokeText(oldStr, sx, y + 9.5);
      ctx.fillStyle = '#D9CFC0';
      ctx.fillText(oldStr, sx, y + 9.5);
      ctx.strokeStyle = PALETTE.vermilionBright;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx - 2, y + 9.5);
      ctx.lineTo(sx + oldW + 2, y + 9.5);
      ctx.stroke();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 3.2;
      ctx.strokeText('>', sx + oldW + 6, y + 9.5);
      ctx.fillStyle = '#FFE46A';
      ctx.fillText('>', sx + oldW + 6, y + 9.5);
      ctx.strokeText(newStr, sx + oldW + arrowW, y + 9.5);
      ctx.fillStyle = afterHp === 0 ? '#FFE46A' : PALETTE.ivory;
      ctx.fillText(newStr, sx + oldW + arrowW, y + 9.5);
    } else {
      ctx.textAlign = 'center';
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.strokeText(`${unit.hp} / ${unit.maxHp}`, x, y + 9.5);
      ctx.fillStyle = PALETTE.ivory;
      ctx.fillText(`${unit.hp} / ${unit.maxHp}`, x, y + 9.5);
    }

    if (unit.block > 0) {
      const bx = left - 18;
      const by = y + 9;
      ctx.fillStyle = PALETTE.blue;
      ctx.strokeStyle = PALETTE.brassBright;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(bx, by - 16);
      ctx.lineTo(bx + 15, by - 9);
      ctx.lineTo(bx + 12, by + 9);
      ctx.lineTo(bx, by + 17);
      ctx.lineTo(bx - 12, by + 9);
      ctx.lineTo(bx - 15, by - 9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold 14px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.fillText(String(unit.block), bx, by + 1);
    }

    const statuses = [];
    if (unit.spark > 0) statuses.push({ label: 'SPARK', value: unit.spark, color: PALETTE.brassBright, darkText: true });
    if (unit.scorch > 0) statuses.push({ label: 'SCORCH', value: unit.scorch, color: PALETTE.vermilion });
    if (unit.vuln > 0) statuses.push({ label: 'VULN', value: unit.vuln, color: PALETTE.rustLight });
    if (unit.weak > 0) statuses.push({ label: 'WEAK', value: unit.weak, color: PALETTE.green });
    if (unit.plated > 0) statuses.push({ label: 'PLATED', value: unit.plated, color: PALETTE.blue });
    if (unit.thorns > 0) statuses.push({ label: 'COUNTER', value: unit.thorns, color: PALETTE.ochreDark });

    let sx = left;
    for (const st of statuses.slice(0, 3)) {
      const text = `${st.label} ${st.value}`;
      ctx.font = `bold 11.5px ${FONTS.title}`;
      const tw = ctx.measureText(text).width + 12;
      MatchArt.roundRectPath(ctx, sx, y + 24, tw, 18, 3);
      ctx.fillStyle = st.color;
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = st.darkText ? PALETTE.inkDeep : PALETTE.ivory;
      ctx.textAlign = 'center';
      ctx.fillText(text, sx + tw * 0.5, y + 33.5);
      sx += tw + 5;
    }
    ctx.restore();
  }

  drawEnemyIntentPlaque(ctx, x, y, intent) {
    ctx.save();
    const isSplit = intent.type === 'defend_attack';
    const isAtk = intent.type === 'attack' || intent.type === 'multi';
    const w = isSplit ? 156 : 140;
    const h = 44;
    const left = x - w * 0.5;
    const top = y - h * 0.5;

    ctx.fillStyle = 'rgba(4,4,6,0.58)';
    MatchArt.roundRectPath(ctx, left + 3, top + 4, w, h, 8);
    ctx.fill();

    // Bold High-Contrast Solid Silkscreen Intent Banner (pops loud at 320px & 768px!)
    const bgGrad = ctx.createLinearGradient(left, top, left, top + h);
    if (isAtk) {
      bgGrad.addColorStop(0, '#E63D2A');
      bgGrad.addColorStop(1, '#9E1A0E');
    } else if (isSplit || intent.type === 'defend') {
      bgGrad.addColorStop(0, '#2C6AA3');
      bgGrad.addColorStop(1, '#143354');
    } else {
      bgGrad.addColorStop(0, '#D89624');
      bgGrad.addColorStop(1, '#8C5B0E');
    }
    MatchArt.roundRectPath(ctx, left, top, w, h, 8);
    ctx.fillStyle = bgGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Pointer triangle
    ctx.fillStyle = isAtk ? '#9E1A0E' : isSplit || intent.type === 'defend' ? '#143354' : '#8C5B0E';
    ctx.beginPath();
    ctx.moveTo(x - 7, top + h - 1);
    ctx.lineTo(x + 7, top + h - 1);
    ctx.lineTo(x, top + h + 8);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 2;
    ctx.stroke();

    if (isSplit) {
      MatchArt.drawIntentIcon(ctx, 'defend', left + 24, y, 13);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold 22px ${FONTS.display}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(intent.block), left + 40, y + 1);
      ctx.fillStyle = '#FFE478';
      ctx.font = `bold 18px ${FONTS.display}`;
      ctx.fillText('+', left + 71, y + 1);
      MatchArt.drawIntentIcon(ctx, 'attack', left + 98, y, 13);
      ctx.fillStyle = '#FFE478';
      ctx.font = `bold 22px ${FONTS.display}`;
      ctx.fillText(String(intent.damage), left + 116, y + 1);
    } else {
      MatchArt.drawIntentIcon(ctx, intent.type, left + 24, y, 14);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold 24px ${FONTS.display}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      const mainLabel = isAtk ? `ATK ${intent.text}` : intent.text;
      ctx.fillText(mainLabel, left + 44, y + 1);
    }
    ctx.restore();
  }

  drawCastImpactEffect(ctx, fx) {
    if (!fx) return;
    ctx.save();
    const midX = (fx.x1 + fx.x2) * 0.5;
    const midY = Math.min(fx.y1, fx.y2) - 44;

    // 1. Blazing Molten Halberd Flame-Lance Arc shooting from Hero to Enemy!
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(255,100,40,0.42)';
    ctx.lineWidth = 22;
    ctx.beginPath();
    ctx.moveTo(fx.x1, fx.y1);
    ctx.quadraticCurveTo(midX, midY, fx.x2, fx.y2);
    ctx.stroke();

    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 11.5;
    ctx.stroke();

    const beamGrad = ctx.createLinearGradient(fx.x1, fx.y1, fx.x2, fx.y2);
    beamGrad.addColorStop(0, '#FFF8C8');
    beamGrad.addColorStop(0.5, '#FF9E30');
    beamGrad.addColorStop(1, '#E63D2A');
    ctx.strokeStyle = beamGrad;
    ctx.lineWidth = 7.2;
    ctx.stroke();

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // 2. Tilted Flying Matchbox Card Projectile mid-flight along arc!
    const t = 0.34;
    const px = (1 - t) * (1 - t) * fx.x1 + 2 * (1 - t) * t * midX + t * t * fx.x2;
    const py = (1 - t) * (1 - t) * fx.y1 + 2 * (1 - t) * t * midY + t * t * fx.y2;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-0.14);
    MatchArt.roundRectPath(ctx, -38, -22, 76, 44, 6);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.fillStyle = PALETTE.vermilion;
    ctx.fillRect(-34, -18, 68, 12);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 9.5px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('STRIKE!', 0, -12);
    ctx.fillStyle = PALETTE.inkDeep;
    ctx.font = `bold 13.5px ${FONTS.display}`;
    ctx.fillText(fx.cardLabel || 'SLASH+', 0, 8);
    ctx.restore();

    // 3. Dramatic Jagged Crimson-Gold Comic Starburst Impact right on target!
    ctx.save();
    ctx.translate(fx.x2, fx.y2);
    const pts = 20;
    ctx.beginPath();
    for (let i = 0; i < pts; i += 1) {
      const a = (i / pts) * Math.PI * 2 - 0.15;
      const r = i % 2 === 0 ? 58 : 34;
      const sx = Math.cos(a) * r * 1.18;
      const sy = Math.sin(a) * r * 0.88;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    const burstGrad = ctx.createRadialGradient(0, 0, 6, 0, 0, 62);
    burstGrad.addColorStop(0, '#FFF5B8');
    burstGrad.addColorStop(0.42, '#FF7B28');
    burstGrad.addColorStop(1, '#C92014');
    ctx.fillStyle = burstGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 3.2;
    ctx.stroke();

    ctx.font = `bold 36px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 6.5;
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.strokeText(fx.dmgText, 0, -2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(fx.dmgText, 0, -2);

    if (fx.subText) {
      ctx.font = `bold 12.5px ${FONTS.display}`;
      const sw = ctx.measureText(fx.subText).width + 22;
      MatchArt.roundRectPath(ctx, -sw * 0.5, 30, sw, 24, 5);
      ctx.fillStyle = '#FFE470';
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.fillText(fx.subText, 0, 42.5);
    }
    ctx.restore();
    ctx.restore();
  }

  drawCard(ctx, card, cx, cy, angle, isLifted, pat, time, opts) {
    const scale = (opts && opts.scale) || 1;
    const w = 168;
    const h = 204;
    const arch = ARCHETYPE_COLORS[card.archetype] || ARCHETYPE_COLORS.strike;
    const lines = (opts && opts.lines) || card.lines || [];
    const playable = opts && opts.playable !== undefined ? opts.playable : true;
    const tag = opts && opts.tag;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.rotate(angle);

    // Rich halftone shadow onto dark collector's mat
    ctx.fillStyle = 'rgba(4,4,6,0.62)';
    MatchArt.roundRectPath(ctx, -w * 0.5 + (isLifted ? 11 : 7), -h * 0.5 + (isLifted ? 14 : 8), w, h, 8);
    ctx.fill();

    // Golden luminous halo when card is selected / lifted!
    if (isLifted) {
      const aura = ctx.createRadialGradient(0, 0, w * 0.35, 0, 0, w * 0.85);
      aura.addColorStop(0, 'rgba(255,228,112,0.58)');
      aura.addColorStop(1, 'rgba(255,168,54,0)');
      ctx.fillStyle = aura;
      ctx.fillRect(-w * 0.85, -h * 0.72, w * 1.7, h * 1.44);

      MatchArt.roundRectPath(ctx, -w * 0.5 - 4.5, -h * 0.5 - 4.5, w + 9, h + 9, 10);
      ctx.fillStyle = '#FFE678';
      ctx.fill();
    }

    // Bright luminous ivory 1934 matchbox label stock
    const cardBg = ctx.createLinearGradient(0, -h * 0.5, 0, h * 0.5);
    if (playable) {
      cardBg.addColorStop(0, '#FFFDF7');
      cardBg.addColorStop(1, '#EFE0C4');
    } else {
      cardBg.addColorStop(0, '#D8CEBC');
      cardBg.addColorStop(1, '#BEB29E');
    }
    MatchArt.roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 7);
    ctx.fillStyle = cardBg;
    ctx.fill();

    ctx.lineWidth = card.rarity === 'rare' ? 3.4 : 2.6;
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.stroke();

    // Metallic foil inner border graded by rarity
    const frameGrad = ctx.createLinearGradient(-w * 0.5, -h * 0.5, w * 0.5, h * 0.5);
    if (card.rarity === 'rare') {
      frameGrad.addColorStop(0, '#FFF0A0');
      frameGrad.addColorStop(0.5, '#D8A23C');
      frameGrad.addColorStop(1, '#8F6218');
    } else if (card.rarity === 'uncommon') {
      frameGrad.addColorStop(0, '#7AB4E6');
      frameGrad.addColorStop(0.5, '#1E4C7A');
      frameGrad.addColorStop(1, '#102844');
    } else {
      frameGrad.addColorStop(0, arch.foil || arch.primary);
      frameGrad.addColorStop(1, arch.dark);
    }
    ctx.strokeStyle = frameGrad;
    ctx.lineWidth = 3.2;
    ctx.strokeRect(-w * 0.5 + 5, -h * 0.5 + 5, w - 18, h - 10);

    // Signature Serrated Phosphorus Striker Edge on right margin
    MatchArt.drawSerratedStrikerEdge(ctx, w * 0.5 - 11, -h * 0.5 + 8, 10, h - 16, 13, pat);

    // Archetype Title Ribbon
    const hdrGrad = ctx.createLinearGradient(-w * 0.5 + 7, -h * 0.5 + 8, w * 0.5 - 15, -h * 0.5 + 31);
    hdrGrad.addColorStop(0, arch.dark);
    hdrGrad.addColorStop(0.5, arch.primary);
    hdrGrad.addColorStop(1, arch.dark);
    ctx.fillStyle = hdrGrad;
    ctx.fillRect(-w * 0.5 + 7, -h * 0.5 + 8, w - 22, 23);
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-w * 0.5 + 7, -h * 0.5 + 8, w - 22, 23);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 12.8px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const displayName = card.upgraded ? `${card.name.toUpperCase()}+` : card.name.toUpperCase();
    ctx.fillText(displayName, 6, -h * 0.5 + 20);

    // Richly Lit Card Illustration Plate
    MatchArt.drawCardArtwork(ctx, card.art, -w * 0.5 + 9, -h * 0.5 + 34, w - 26, 70, pat);

    if (card.rarity === 'rare') {
      for (const [rx, ry] of [[-w * 0.5 + 14, -h * 0.5 + 98], [w * 0.5 - 22, -h * 0.5 + 98]]) {
        ctx.fillStyle = PALETTE.brassBright;
        ctx.beginPath();
        ctx.arc(rx, ry, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = PALETTE.inkDeep;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }

    // Type & Archetype Strip
    MatchArt.roundRectPath(ctx, -w * 0.5 + 8, -h * 0.5 + 108, w - 24, 17, 4);
    ctx.fillStyle = arch.tint;
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.fillStyle = arch.dark;
    ctx.font = `bold 9.6px ${FONTS.title}`;
    ctx.textAlign = 'center';
    ctx.fillText(`${card.type.toUpperCase()} · ${arch.label}`, -4, -h * 0.5 + 117);

    // Crisp Readable Rules Text
    ctx.fillStyle = PALETTE.inkDeep;
    ctx.font = `bold 12.6px ${FONTS.body}`;
    ctx.textAlign = 'center';
    const startTextY = tag ? -h * 0.5 + 140 : -h * 0.5 + 148;
    for (let i = 0; i < lines.length; i += 1) {
      ctx.fillText(lines[i], -4, startTextY + i * 16.5);
    }

    // Dynamic Colored Mechanic Consequence Pill at Bottom of Card!
    if (tag) {
      MatchArt.roundRectPath(ctx, -w * 0.5 + 8, h * 0.5 - 29, w - 24, 20, 4);
      ctx.fillStyle = tag.fill;
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = tag.textColor;
      ctx.font = `bold 10.6px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tag.text, -4, h * 0.5 - 18.5);
    }

    // Embossed Circular Brass Energy Cost Medallion Top-Left
    const costGrad = ctx.createRadialGradient(-w * 0.5 + 8, -h * 0.5 + 10, 2, -w * 0.5 + 12, -h * 0.5 + 14, 17);
    if (!playable) {
      costGrad.addColorStop(0, '#7D756C');
      costGrad.addColorStop(1, '#3B3632');
    } else if (card.cost === 0) {
      costGrad.addColorStop(0, '#62BA94');
      costGrad.addColorStop(1, '#194936');
    } else {
      costGrad.addColorStop(0, '#FFF2AE');
      costGrad.addColorStop(0.55, '#EBB428');
      costGrad.addColorStop(1, '#9E6810');
    }
    ctx.beginPath();
    ctx.arc(-w * 0.5 + 12, -h * 0.5 + 14, 16, 0, Math.PI * 2);
    ctx.fillStyle = costGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.fillStyle = !playable || card.cost === 0 ? '#FFFFFF' : PALETTE.inkDeep;
    ctx.font = `bold 19px ${FONTS.display}`;
    ctx.fillText(String(card.cost), -w * 0.5 + 12, -h * 0.5 + 15);

    // LIT +50% Blaze Tag & Flame
    if (card.lit) {
      MatchArt.roundRectPath(ctx, w * 0.5 - 78, -h * 0.5 - 12, 68, 20, 4);
      ctx.fillStyle = PALETTE.vermilion;
      ctx.fill();
      ctx.strokeStyle = PALETTE.brassBright;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold 12px ${FONTS.display}`;
      ctx.fillText('LIT +50%', w * 0.5 - 44, -h * 0.5 - 1.5);
      MatchArt.drawMatchFlame(ctx, w * 0.5 - 8, -h * 0.5 + 6, 0.5, time * 5.2 + cx);
    }
    ctx.restore();

    // External Brass Keycap below card (distinct from circular cost badge!)
    if (opts && opts.hotkey) {
      ctx.save();
      const ky = isLifted ? cy + h * 0.5 * scale + 13 : 668;
      MatchArt.roundRectPath(ctx, cx - 18, ky - 9, 36, 17, 4);
      ctx.fillStyle = isLifted ? '#FFE678' : '#26211D';
      ctx.fill();
      ctx.strokeStyle = isLifted ? PALETTE.inkDeep : PALETTE.brassDark;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = isLifted ? PALETTE.inkDeep : PALETTE.stock;
      ctx.font = `bold 11px ${FONTS.mono}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`[${opts.hotkey}]`, cx, ky);
      ctx.restore();
    }
  }

  drawEnergyWheel(ctx, x, y, energy, maxEnergy) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(4,4,6,0.58)';
    ctx.beginPath();
    ctx.arc(3, 6, 46, 0, Math.PI * 2);
    ctx.fill();

    const outerG = ctx.createRadialGradient(-12, -12, 6, 0, 0, 45);
    outerG.addColorStop(0, '#4E8AC2');
    outerG.addColorStop(0.65, '#1B446E');
    outerG.addColorStop(1, '#0D2138');
    ctx.fillStyle = outerG;
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = PALETTE.ivory;
    ctx.beginPath();
    ctx.arc(0, 0, 31, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    for (let i = 0; i < maxEnergy; i += 1) {
      const ang = -Math.PI * 0.8 + (i / Math.max(1, maxEnergy - 1)) * Math.PI * 0.6;
      const px = Math.cos(ang) * 40;
      const py = Math.sin(ang) * 40;
      ctx.fillStyle = i < energy ? PALETTE.vermilionBright : PALETTE.soot;
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    ctx.fillStyle = PALETTE.inkDeep;
    ctx.font = `bold 30px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${energy}/${maxEnergy}`, 0, -1);

    MatchArt.roundRectPath(ctx, -36, 22, 72, 18, 4);
    ctx.fillStyle = PALETTE.vermilion;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 11.5px ${FONTS.display}`;
    ctx.fillText('ENERGY', 0, 31.5);
    ctx.restore();
  }

  drawEndTurnStamp(ctx, x, y, litCount) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(4,4,6,0.62)';
    MatchArt.roundRectPath(ctx, -64, -30, 134, 68, 9);
    ctx.fill();

    // High-Luminance Gold Bevel Outer Ring (unmistakable CTA even in grayscale!)
    const rimGrad = ctx.createLinearGradient(-68, -36, 68, 34);
    rimGrad.addColorStop(0, '#FFF5B8');
    rimGrad.addColorStop(0.5, '#F2C040');
    rimGrad.addColorStop(1, '#B88014');
    MatchArt.roundRectPath(ctx, -68, -36, 136, 70, 9);
    ctx.fillStyle = rimGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 3;
    ctx.stroke();

    const btnGrad = ctx.createLinearGradient(0, -28, 0, 26);
    btnGrad.addColorStop(0, '#FF5C35');
    btnGrad.addColorStop(1, '#A61E12');
    MatchArt.roundRectPath(ctx, -60, -28, 120, 54, 5);
    ctx.fillStyle = btnGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 21px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('END TURN', 0, -9);

    MatchArt.roundRectPath(ctx, -54, 5, 108, 17, 3);
    ctx.fillStyle = litCount > 0 ? '#FFE678' : PALETTE.ivory;
    ctx.fill();
    ctx.fillStyle = PALETTE.inkDeep;
    ctx.font = `bold 11.5px ${FONTS.title}`;
    ctx.fillText(litCount > 0 ? `[E] · ${litCount} LIT RISK!` : '[E] · SAFE', 0, 14);
    ctx.restore();
  }

  drawTargetingArc(ctx, x1, y1, x2, y2, previewText, labelPos, ghostDmg) {
    ctx.save();
    const cx = (x1 + x2) * 0.5 - 42;
    const cy = Math.min(y1, y2) - 42;

    // Bright luminous ivory-gold & crimson dashed targeting ribbon
    ctx.strokeStyle = 'rgba(255,248,220,0.92)';
    ctx.lineWidth = 10.5;
    ctx.setLineDash([12, 8]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();

    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.strokeStyle = PALETTE.vermilionBright;
    ctx.lineWidth = 3.8;
    ctx.stroke();
    ctx.setLineDash([]);

    // High-contrast double-ring ivory + vermilion target reticle (crystal clear in grayscale!)
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(x2, y2, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.arc(x2, y2, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.vermilionBright;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(x2, y2, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#FFFCE0';
    ctx.beginPath();
    ctx.arc(x2, y2, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    if (ghostDmg) {
      ctx.save();
      ctx.translate(ghostDmg.x, ghostDmg.y);
      ctx.rotate(-0.06);
      ctx.fillStyle = 'rgba(255,248,214,0.96)';
      ctx.strokeStyle = PALETTE.vermilionBright;
      ctx.lineWidth = 2.8;
      ctx.setLineDash([6, 4]);
      MatchArt.roundRectPath(ctx, -60, -26, 120, 52, 8);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = `bold 29px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.strokeText(ghostDmg.text, 0, -5);
      ctx.fillStyle = PALETTE.vermilion;
      ctx.fillText(ghostDmg.text, 0, -5);
      if (ghostDmg.sub) {
        ctx.font = `bold 11px ${FONTS.title}`;
        ctx.fillStyle = PALETTE.inkDeep;
        ctx.fillText(ghostDmg.sub, 0, 16);
      }
      ctx.restore();
    }

    if (previewText) {
      const px = labelPos ? labelPos.x : (x1 + 2 * cx + x2) * 0.25;
      const py = labelPos ? labelPos.y : (y1 + 2 * cy + y2) * 0.25;
      ctx.font = `bold 14.5px ${FONTS.display}`;
      const tw = ctx.measureText(previewText).width + 26;
      MatchArt.roundRectPath(ctx, px - tw * 0.5, py - 15, tw, 30, 5);
      ctx.fillStyle = '#FFE678';
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(previewText, px, py + 0.5);
    }
    ctx.restore();
  }

  drawHeroBlockBadge(ctx, block) {
    if (block <= 0) return;
    ctx.save();
    ctx.translate(184, 174);
    const text = `+${block} BLOCK ACTIVE`;
    ctx.font = `bold 15px ${FONTS.display}`;
    const tw = ctx.measureText(text).width + 38;
    const bh = 34;
    MatchArt.roundRectPath(ctx, -tw * 0.5 + 3, -bh * 0.5 + 3, tw, bh, 6);
    ctx.fillStyle = 'rgba(4,4,6,0.52)';
    ctx.fill();
    MatchArt.roundRectPath(ctx, -tw * 0.5, -bh * 0.5, tw, bh, 6);
    ctx.fillStyle = PALETTE.blue;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 3.2;
    ctx.stroke();
    MatchArt.drawIntentIcon(ctx, 'defend', -tw * 0.5 + 18, 0, 11);
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 10, 1);
    ctx.restore();
  }

  drawFloatingPopups(ctx, popups) {
    for (const p of popups) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot || 0);
      if (p.burst) {
        ctx.fillStyle = PALETTE.brassBright;
        ctx.strokeStyle = PALETTE.inkDeep;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let i = 0; i < 24; i += 1) {
          const a = (i / 24) * Math.PI * 2;
          const r = i % 2 === 0 ? 44 : 28;
          const px = Math.cos(a) * r * 1.15;
          const py = Math.sin(a) * r * 0.82;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.font = `bold ${p.size || 24}px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 5;
      ctx.strokeStyle = PALETTE.ivory;
      ctx.strokeText(p.text, 0, 0);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.strokeText(p.text, 0, 0);
      ctx.fillStyle = p.color || PALETTE.vermilion;
      ctx.fillText(p.text, 0, 0);
      ctx.restore();
    }
  }

  render(ctx, run, time, hitboxes) {
    const combat = run.combat;
    if (!combat) return;
    const pat = PrintTextures.get(ctx);
    if (!this.staticStageCache || this.staticStageCache.actIndex !== run.act) {
      this.staticStageCache = this.buildStaticStageCache(run.act || 1);
      this.staticStageCache.actIndex = run.act || 1;
    }

    ctx.save();
    if (combat.shakeTime > 0) {
      const mag = combat.shakeTime * 18;
      ctx.translate(Math.sin(time * 65) * mag, Math.cos(time * 55) * mag * 0.6);
    }
    ctx.drawImage(this.staticStageCache, 0, 0);

    const activeIdx = combat.selectedCardIndex >= 0
      ? combat.selectedCardIndex
      : combat.hoveredCardIndex;
    const activeCard = activeIdx >= 0 && activeIdx < combat.hand.length ? combat.hand[activeIdx] : null;
    const livingIdx = combat.selectedEnemyIndex >= 0 && combat.enemies[combat.selectedEnemyIndex] && combat.enemies[combat.selectedEnemyIndex].alive
      ? combat.selectedEnemyIndex
      : CombatSystem.firstLivingEnemyIndex(combat);
    const targetFoe = livingIdx >= 0 ? combat.enemies[livingIdx] : null;

    const showAimPreview = !combat.lastCastEffect;
    let previewDmg = 0;
    let targetPreview = null;
    if (showAimPreview && activeCard && targetFoe && (activeCard.damage || activeCard.damageFromBlock)) {
      const perHit = StrikerMechanic.computeCardDamage(combat, activeCard, targetFoe);
      const hits = activeCard.hits || 1;
      previewDmg = perHit * hits;
      const unvuln = StrikerMechanic.computeCardDamage(combat, activeCard, null) * hits;
      const isLethal = previewDmg - (targetFoe.block || 0) >= targetFoe.hp;
      const vulnTag = targetFoe.vuln > 0 ? ` (${unvuln} × 1.5 VULN)` : '';
      const lethalTag = isLethal ? ' · LETHAL!' : '';
      targetPreview = {
        x: targetFoe.x - 86,
        y: targetFoe.y - 10,
        label: `${activeCard.name.toUpperCase()}: ${previewDmg} DMG${vulnTag}${lethalTag}`,
        labelPos: { x: 520, y: 312 },
        ghostDmg: { x: targetFoe.x - 134, y: 224, text: `-${previewDmg}!`, sub: isLethal ? 'PREVIEW LETHAL' : 'PREVIEW HIT' },
      };
    }

    const livingEnemies = combat.enemies.filter((e) => e.alive);
    const sorted = livingEnemies.slice().sort((a, b) => a.y - b.y);

    const drawFoeEntry = (foe) => {
      const rigScale = foe.tier === 'boss' ? 1.15 : foe.y < 280 ? 1.08 : 1.12;
      MatchArt.drawEnemyRig(ctx, foe.rig, foe.x, foe.y - 4, { ...foe, scale: rigScale }, pat, time);
      const foePrev = showAimPreview && activeCard && (activeCard.target === 'all' || foe === targetFoe) ? previewDmg : 0;
      this.drawUnitBars(ctx, foe.x, 398, foe.tier === 'boss' ? 192 : 166, foe, false, foePrev);
      const intent = CombatSystem.buildIntentView(combat, foe);
      const intentY = foe.y < 280 ? 156 : 168;
      this.drawEnemyIntentPlaque(ctx, foe.x, intentY, intent);
      if (hitboxes) {
        const idx = combat.enemies.indexOf(foe);
        hitboxes.push({ id: `enemy_${idx}`, index: idx, x: foe.x - 80, y: foe.y - 110, w: 160, h: 210 });
      }
    };

    for (const foe of sorted) {
      if (foe.y < 290) drawFoeEntry(foe);
    }

    ctx.save();
    ctx.translate(combat.hero.x, combat.hero.y - 6);
    ctx.scale(1.12, 1.12);
    MatchArt.drawHeroRig(ctx, 0, 0, combat.hero, pat, time);
    ctx.restore();
    this.drawUnitBars(ctx, combat.hero.x + 8, 398, 154, combat.hero, true, 0);
    this.drawHeroBlockBadge(ctx, combat.hero.block);

    for (const foe of sorted) {
      if (foe.y >= 290) drawFoeEntry(foe);
    }

    if (combat.sparks && combat.sparks.length > 0) {
      for (const s of combat.sparks) {
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.angle || 0);
        ctx.fillStyle = s.color;
        ctx.strokeStyle = PALETTE.inkDeep;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, s.len, s.w, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }

    if (combat.lastCastEffect) {
      this.drawCastImpactEffect(ctx, combat.lastCastEffect);
    }

    this.drawStrikerStrip(ctx, combat, pat, time);
    if (!combat.lastCastEffect) this.drawLastPlayTicker(ctx, combat.lastLog);

    if (combat.popups && combat.popups.length > 0) {
      this.drawFloatingPopups(ctx, combat.popups);
    }

    this.drawEnergyWheel(ctx, 94, 514, combat.energy, combat.maxEnergy);
    MatchArt.drawMatchboxPile(ctx, 94, 622, combat.drawPile.length, 'DRAW', 'draw', pat);

    const litCount = StrikerMechanic.countLitInHand(combat);
    this.drawEndTurnStamp(ctx, 1184, 506, litCount);
    if (hitboxes) {
      hitboxes.push({ id: 'end_turn', x: 1116, y: 470, w: 136, h: 70 });
    }
    MatchArt.drawMatchboxPile(ctx, 1184, 602, combat.discardPile.length, 'DISCARD', 'discard', pat);

    // Exhaust Pile Counter directly beneath Discard Matchbox
    ctx.save();
    MatchArt.roundRectPath(ctx, 1126, 646, 114, 24, 5);
    ctx.fillStyle = '#201B18';
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassDark;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = PALETTE.stock;
    ctx.font = `bold 12px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`EXHAUST · ${(combat.exhaustPile || []).length}`, 1183, 658.5);
    ctx.restore();

    // Responsive Fanned Hand (up to 10 cards)
    const hand = combat.hand;
    const total = hand.length;
    const cardSpacing = total <= 5 ? 178 : Math.max(106, Math.floor(860 / total));
    const baseStart = 640 - ((total - 1) * cardSpacing) * 0.5;

    const getCardTransform = (idx) => {
      const norm = total > 1 ? (idx - (total - 1) * 0.5) / ((total - 1) * 0.5) : 0;
      const isLift = idx === activeIdx;
      const cx = baseStart + idx * cardSpacing;
      const cy = isLift ? 536 : 554 + Math.abs(norm) * 7;
      const rot = isLift ? 0 : norm * 0.048;
      return { cx, cy, rot, isLift };
    };

    for (let i = 0; i < total; i += 1) {
      if (i === activeIdx) continue;
      const t = getCardTransform(i);
      const card = hand[i];
      const lines = StrikerMechanic.formatCardLines(combat, card, targetFoe);
      const tag = StrikerMechanic.computeCardTag(combat, card, targetFoe);
      this.drawCard(ctx, card, t.cx, t.cy, t.rot, false, pat, time, {
        lines,
        tag,
        playable: CombatSystem.canPlayCard(combat, i),
        hotkey: i < 9 ? i + 1 : null,
      });
      if (hitboxes) {
        hitboxes.push({ id: `card_${i}`, index: i, x: t.cx - 82, y: t.cy - 100, w: 164, h: 202 });
      }
    }

    if (activeIdx >= 0 && activeIdx < total) {
      const t = getCardTransform(activeIdx);
      const card = hand[activeIdx];
      const lines = StrikerMechanic.formatCardLines(combat, card, targetFoe);
      const tag = StrikerMechanic.computeCardTag(combat, card, targetFoe);
      this.drawCard(ctx, card, t.cx, t.cy, t.rot, true, pat, time, {
        lines,
        tag,
        playable: CombatSystem.canPlayCard(combat, activeIdx),
        hotkey: activeIdx < 9 ? activeIdx + 1 : null,
      });
      if (hitboxes) {
        hitboxes.push({ id: `card_${activeIdx}`, index: activeIdx, x: t.cx - 84, y: t.cy - 102, w: 168, h: 204 });
      }
      if (targetPreview) {
        this.drawTargetingArc(
          ctx,
          t.cx,
          t.cy - 102,
          targetPreview.x,
          targetPreview.y,
          targetPreview.label,
          targetPreview.labelPos,
          targetPreview.ghostDmg
        );
      }
    }

    ctx.restore();
    this.drawTopBar(ctx, run, hitboxes);
    this.drawBottomColophon(ctx);

    ctx.fillStyle = pat.tooth;
    ctx.fillRect(0, 0, 1280, 720);
  }
}

const BattleRenderer = new BattleStageRenderer();
