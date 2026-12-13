// Layered 1280x720 Live Battle Renderer & Shared Matchbox-Label Frame Primitives for MATCHSTRIKE.

const BattleRenderer = (() => {
  let staticStageCache = null;

  function drawMatchboxOuterFrame(ctx, pat, topOffset) {
    const y0 = topOffset || 54;
    const h = 682 - y0;
    ctx.fillStyle = pat.paper;
    ctx.fillRect(0, 0, 1280, 720);

    const sunGrad = ctx.createRadialGradient(340, 140, 70, 640, 340, 860);
    sunGrad.addColorStop(0, 'rgba(255,250,236,0.44)');
    sunGrad.addColorStop(0.55, 'rgba(244,232,207,0.0)');
    sunGrad.addColorStop(1, 'rgba(125,68,43,0.22)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, 1280, 720);

    ctx.save();
    MatchArt.roundRectPath(ctx, 10, y0, 1260, h, 16);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3.5;
    ctx.stroke();
    MatchArt.roundRectPath(ctx, 17, y0 + 7, 1246, h - 14, 12);
    ctx.strokeStyle = PALETTE.vermilion;
    ctx.lineWidth = 2.0;
    ctx.stroke();
    MatchArt.roundRectPath(ctx, 22, y0 + 12, 1236, h - 24, 9);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }

  function buildStaticStageCache(actIndex) {
    const c = document.createElement('canvas');
    c.width = 1280;
    c.height = 720;
    const ctx = c.getContext('2d');
    const pat = PrintTextures.get(ctx);

    drawMatchboxOuterFrame(ctx, pat, 54);

    // Layer 2: Distant Act Scenery + VISIBLE BENDAY HALFTONE SKY BAND
    ctx.save();
    MatchArt.roundRectPath(ctx, 23, 67, 1234, 301, 8);
    ctx.clip();

    ctx.fillStyle = pat.halftoneSky;
    ctx.fillRect(23, 67, 1234, 146);
    ctx.fillStyle = pat.halftoneOchreSky;
    ctx.fillRect(23, 185, 1234, 82);

    ctx.fillStyle = actIndex === 1 ? 'rgba(30,69,110,0.12)' : actIndex === 2 ? 'rgba(125,68,43,0.13)' : 'rgba(43,110,83,0.13)';
    for (let i = 0; i < 6; i += 1) {
      const ax = 54 + i * 212;
      ctx.beginPath();
      ctx.moveTo(ax, 368);
      ctx.lineTo(ax, 186);
      ctx.arc(ax + 76, 186, 76, Math.PI, 0, false);
      ctx.lineTo(ax + 152, 368);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(244,232,207,0.52)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ax + 76, 110);
      ctx.lineTo(ax + 76, 368);
      ctx.moveTo(ax, 232);
      ctx.lineTo(ax + 152, 232);
      ctx.moveTo(ax, 294);
      ctx.lineTo(ax + 152, 294);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(125,68,43,0.16)';
    ctx.fillRect(23, 142, 1234, 8);
    for (let bx = 130; bx < 1200; bx += 290) {
      ctx.fillRect(bx, 150, 8, 218);
    }
    ctx.fillStyle = 'rgba(125,68,43,0.18)';
    ctx.strokeStyle = 'rgba(27,25,23,0.22)';
    ctx.lineWidth = 1.5;
    for (const [cx, cy, cw, ch] of [[412, 314, 62, 54], [478, 332, 52, 36], [428, 276, 46, 38], [584, 326, 70, 42]]) {
      ctx.fillRect(cx, cy, cw, ch);
      ctx.strokeRect(cx, cy, cw, ch);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + cw, cy + ch);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(43,110,83,0.16)';
    ctx.beginPath();
    ctx.arc(522, 240, 32, 0, Math.PI, false);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(27,25,23,0.18)';
    ctx.beginPath();
    ctx.moveTo(522, 150);
    ctx.lineTo(522, 240);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,251,240,0.24)';
    for (let s = 0; s < 3; s += 1) {
      const sx = 86 + s * 320;
      ctx.beginPath();
      ctx.moveTo(sx, 67);
      ctx.lineTo(sx + 115, 67);
      ctx.lineTo(sx + 275, 368);
      ctx.lineTo(sx + 160, 368);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(27,25,23,0.09)';
    ctx.fillRect(920, 96, 30, 272);
    ctx.fillRect(980, 128, 24, 240);
    ctx.fillRect(1045, 110, 36, 258);
    ctx.restore();

    const drawCornerStamp = (sx, sy, line1, line2, accent) => {
      ctx.save();
      MatchArt.roundRectPath(ctx, sx, sy, 182, 54, 6);
      ctx.fillStyle = PALETTE.ivory;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      MatchArt.roundRectPath(ctx, sx + 4, sy + 4, 174, 46, 4);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = accent;
      ctx.font = `bold 15px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(line1, sx + 91, sy + 20);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `bold 11px ${FONTS.title}`;
      ctx.fillText(line2, sx + 91, sy + 39);
      ctx.restore();
    };
    drawCornerStamp(34, 72, 'SAFETY MATCHES', '★  4-COLOR PRESS · 1934  ★', PALETTE.vermilion);
    drawCornerStamp(1064, 72, 'STRIKE ON BOX', '★  PHOSPHOR EDITION  ★', PALETTE.blue);

    // Layer 3: Grounded Printshop Workbench Stage Floor
    const floorGrad = ctx.createLinearGradient(0, 368, 0, 454);
    floorGrad.addColorStop(0, '#E8D5B2');
    floorGrad.addColorStop(1, '#D0B88C');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(23, 368, 1234, 86);
    ctx.fillStyle = pat.halftoneInk;
    ctx.fillRect(23, 368, 1234, 26);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(23, 368);
    ctx.lineTo(1257, 368);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(125,68,43,0.32)';
    ctx.lineWidth = 1.3;
    for (let px = 140; px < 1200; px += 170) {
      ctx.beginPath();
      ctx.moveTo(px, 368);
      ctx.lineTo(px - 36, 454);
      ctx.stroke();
    }

    // Warm hand-dock workbench mat beneath cards
    const dockGrad = ctx.createLinearGradient(0, 454, 0, 670);
    dockGrad.addColorStop(0, '#DECAA4');
    dockGrad.addColorStop(1, '#C9AF82');
    ctx.fillStyle = dockGrad;
    ctx.fillRect(23, 454, 1234, 216);
    ctx.fillStyle = pat.halftoneOchre;
    ctx.fillRect(23, 454, 1234, 16);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(23, 454);
    ctx.lineTo(1257, 454);
    ctx.stroke();

    return c;
  }

  function drawTopBar(ctx, run, hitboxes) {
    const actDef = ACT_DEFINITIONS[(run.act || 1) - 1] || ACT_DEFINITIONS[0];
    ctx.fillStyle = PALETTE.ink;
    ctx.fillRect(0, 0, 1280, 50);
    ctx.fillStyle = PALETTE.ochre;
    ctx.fillRect(0, 47, 1280, 3);

    MatchArt.roundRectPath(ctx, 12, 8, 162, 33, 4);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ochre;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 21px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('MATCHSTRIKE', 93, 25);

    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.ochreLight;
    ctx.font = `bold 15px ${FONTS.title}`;
    ctx.fillText(`ACT ${actDef.roman}: ${actDef.name}`, 188, 19);
    ctx.fillStyle = PALETTE.stock;
    ctx.font = `bold 13px ${FONTS.body}`;
    const turnStr = run.combat ? `  ·  TURN ${run.combat.turn}` : `  ·  HP ${run.hp}/${run.maxHp}`;
    ctx.fillText(`ROOM ${run.room}/15${turnStr}  ·  SEED ${run.seed}`, 188, 37);

    // Relic Row (Center)
    const relicStartX = 576;
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.stockDark;
    ctx.font = `bold 12px ${FONTS.title}`;
    ctx.fillText('RELICS', relicStartX - 24, 25);
    const relics = (run.relics || []).slice(0, 5);
    for (let i = 0; i < relics.length; i += 1) {
      const r = relics[i];
      const rx = relicStartX + i * 50;
      MatchArt.drawRelicIcon(ctx, r.icon, rx, 24, 32);
      if (r.badge) {
        MatchArt.roundRectPath(ctx, rx + 5, 27, 23, 15, 3);
        ctx.fillStyle = PALETTE.ochre;
        ctx.fill();
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = PALETTE.ink;
        ctx.font = `bold 10.5px ${FONTS.title}`;
        ctx.textAlign = 'center';
        ctx.fillText(r.badge, rx + 16.5, 35);
      }
    }

    // Gold Counter
    ctx.textAlign = 'left';
    MatchArt.roundRectPath(ctx, 842, 10, 96, 30, 4);
    ctx.fillStyle = '#2B2723';
    ctx.fill();
    ctx.strokeStyle = PALETTE.ochre;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = PALETTE.ochre;
    ctx.beginPath();
    ctx.arc(858, 25, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.ivory;
    ctx.font = `bold 16px ${FONTS.title}`;
    ctx.fillText(`${run.gold} G`, 872, 26);

    const muted = typeof MatchAudio !== 'undefined' && MatchAudio.isMuted();
    const navButtons = [
      { id: 'nav_map', x: 950, w: 96, label: '[M] MAP' },
      { id: 'nav_deck', x: 1056, w: 112, label: `[D] DECK ${run.deck.length}` },
      { id: 'nav_sfx', x: 1178, w: 88, label: muted ? '[S] MUTE' : '[S] SFX' },
    ];
    for (const btn of navButtons) {
      MatchArt.roundRectPath(ctx, btn.x, 10, btn.w, 30, 4);
      ctx.fillStyle = PALETTE.stock;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ochre;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `bold 13.5px ${FONTS.title}`;
      ctx.textAlign = 'center';
      ctx.fillText(btn.label, btn.x + btn.w * 0.5, 26);
      if (hitboxes) {
        hitboxes.push({ id: btn.id, x: btn.x, y: 10, w: btn.w, h: 30 });
      }
    }
  }

  function drawBottomColophon(ctx, leftControls) {
    ctx.fillStyle = PALETTE.ink;
    ctx.fillRect(0, 686, 1280, 34);
    ctx.fillStyle = PALETTE.vermilion;
    ctx.fillRect(0, 686, 1280, 2.5);

    ctx.textBaseline = 'middle';
    ctx.font = `bold 13px ${FONTS.title}`;
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.stock;
    ctx.fillText(
      leftControls || '[1-5] PLAY CARD   ·   [CLICK] TARGET   ·   [E] END TURN   ·   [M] MAP   ·   [D] DECK',
      18,
      704
    );

    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.ochreLight;
    ctx.fillText('66 CARDS · 30 RELICS · 24 FOES · 6 BOSSES · 20 EVENTS · 3 ACTS · 3 ASCENSIONS', 1262, 704);
  }

  function drawStrikerStrip(ctx, combat, pat, time) {
    const x = 228;
    const y = 66;
    const w = 824;
    const h = 68;
    const notches = combat.strikerNotches;
    const maxNotches = StrikerMechanic.MAX_NOTCHES;
    const litCount = StrikerMechanic.countLitInHand(combat);
    const perNotch = StrikerMechanic.flarePerNotch(combat);
    const flareBonus = StrikerMechanic.flareBonus(combat);
    const backfireDmg = litCount * StrikerMechanic.backfireDamagePerLit(combat);

    ctx.save();
    ctx.fillStyle = pat.halftoneCardShadow;
    MatchArt.roundRectPath(ctx, x + 6, y + 6, w, h, 8);
    ctx.fill();

    MatchArt.roundRectPath(ctx, x, y, w, h, 8);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    MatchArt.roundRectPath(ctx, x + 8, y + 8, 218, h - 16, 5);
    ctx.fillStyle = notches >= 4 ? PALETTE.vermilion : notches >= 2 ? PALETTE.rust : PALETTE.blue;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFF3C4';
    ctx.font = `bold 12px ${FONTS.title}`;
    ctx.fillText(`STRIKER ${notches}/${maxNotches} ${notches >= 4 ? 'HOT' : 'WARM'}  (+${perNotch}/NOTCH)`, x + 15, y + 22);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 18px ${FONTS.display}`;
    ctx.fillText(`FLARE BONUS: +${flareBonus} DMG`, x + 15, y + 45);

    const trackX = x + 236;
    const trackW = 356;
    MatchArt.roundRectPath(ctx, trackX, y + 9, trackW, h - 18, 6);
    ctx.fillStyle = pat.strikerGrit;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    if (notches > 1) {
      ctx.strokeStyle = PALETTE.ochre;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(trackX + 38, y + 34);
      ctx.lineTo(trackX + 38 + (Math.min(notches, 5) - 1) * 70, y + 34);
      ctx.stroke();
    }

    for (let i = 1; i <= maxNotches; i += 1) {
      const nx = trackX + 38 + (i - 1) * 70;
      const ny = y + 34;
      const lit = i <= notches;
      const isFlash = i === 5;
      ctx.beginPath();
      ctx.moveTo(nx, ny - 18);
      ctx.lineTo(nx + 20, ny);
      ctx.lineTo(nx, ny + 18);
      ctx.lineTo(nx - 20, ny);
      ctx.closePath();
      ctx.fillStyle = lit ? (isFlash ? PALETTE.vermilionBright : PALETTE.vermilion) : isFlash ? PALETTE.ochre : PALETTE.stockDark;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      if (lit) {
        ctx.fillStyle = PALETTE.ochreLight;
        ctx.beginPath();
        ctx.arc(nx, ny, 9, 0, Math.PI * 2);
        ctx.fill();
        MatchArt.drawMatchFlame(ctx, nx, ny - 14, 0.34, time * 5 + i);
      }

      ctx.fillStyle = PALETTE.ink;
      ctx.font = `bold 15px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.fillText(isFlash ? '★5' : String(i), nx, ny + 1);
    }

    const riskX = x + 602;
    const riskW = 214;
    MatchArt.roundRectPath(ctx, riskX, y + 8, riskW, h - 16, 5);
    ctx.fillStyle = litCount > 0 ? '#2A211D' : PALETTE.green;
    ctx.fill();
    ctx.strokeStyle = litCount > 0 ? PALETTE.ochre : PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = litCount > 0 ? PALETTE.ochre : PALETTE.ivory;
    ctx.font = `bold 12.5px ${FONTS.title}`;
    ctx.fillText(litCount > 0 ? `BACKFIRE RISK (${litCount} LIT)` : 'HAND EXTINGUISHED', riskX + 12, y + 22);
    ctx.fillStyle = PALETTE.ivory;
    ctx.font = `bold 15.5px ${FONTS.title}`;
    ctx.fillText(litCount > 0 ? `END TURN: -${backfireDmg} HP + ASH` : 'SAFE TO END TURN', riskX + 12, y + 45);
    ctx.restore();
  }

  function drawUnitBars(ctx, x, y, width, unit, isHero, previewDamage) {
    ctx.save();
    const left = x - width * 0.5;
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 14.5px ${FONTS.title}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(unit.name.toUpperCase(), x, y - 14);

    MatchArt.roundRectPath(ctx, left, y - 2, width, 22, 4);
    ctx.fillStyle = '#2B2622';
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    const ratio = Math.max(0, Math.min(1, unit.hp / unit.maxHp));
    if (ratio > 0) {
      MatchArt.roundRectPath(ctx, left + 2, y, Math.max(8, (width - 4) * ratio), 18, 3);
      ctx.fillStyle = isHero ? PALETTE.vermilion : PALETTE.rustLight;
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
        ctx.fillStyle = '#FFE26A';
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
      ctx.fillStyle = 'rgba(255,251,242,0.22)';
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
      ctx.textAlign = 'left';
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = PALETTE.ink;
      ctx.strokeText(oldStr, sx, y + 10);
      ctx.fillStyle = '#D9CFC0';
      ctx.fillText(oldStr, sx, y + 10);
      ctx.strokeStyle = PALETTE.vermilion;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx - 2, y + 10);
      ctx.lineTo(sx + oldW + 2, y + 10);
      ctx.stroke();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 3.2;
      ctx.strokeText('→', sx + oldW + 4, y + 10);
      ctx.fillStyle = '#FFE26A';
      ctx.fillText('→', sx + oldW + 4, y + 10);
      ctx.strokeText(newStr, sx + oldW + arrowW, y + 10);
      ctx.fillStyle = afterHp === 0 ? '#FFE26A' : PALETTE.ivory;
      ctx.fillText(newStr, sx + oldW + arrowW, y + 10);
    } else {
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = PALETTE.ink;
      ctx.strokeText(`${unit.hp} / ${unit.maxHp}`, x, y + 10);
      ctx.fillStyle = PALETTE.ivory;
      ctx.fillText(`${unit.hp} / ${unit.maxHp}`, x, y + 10);
    }

    if (unit.block > 0) {
      const bx = left - 18;
      const by = y + 9;
      ctx.fillStyle = PALETTE.blue;
      ctx.strokeStyle = PALETTE.ink;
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
      ctx.fillStyle = PALETTE.ivory;
      ctx.font = `bold 14px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.fillText(String(unit.block), bx, by + 1);
    }

    const statuses = [];
    if (unit.spark > 0) statuses.push({ label: 'SPARK', value: unit.spark, color: PALETTE.ochre, darkText: true });
    if (unit.scorch > 0) statuses.push({ label: 'SCORCH', value: unit.scorch, color: PALETTE.vermilion });
    if (unit.vuln > 0) statuses.push({ label: 'VULN', value: unit.vuln, color: PALETTE.rust });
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
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = st.darkText ? PALETTE.ink : PALETTE.ivory;
      ctx.textAlign = 'center';
      ctx.fillText(text, sx + tw * 0.5, y + 33.5);
      sx += tw + 5;
    }
    ctx.restore();
  }

  function drawEnemyIntentPlaque(ctx, x, y, intent) {
    ctx.save();
    const isSplit = intent.type === 'defend_attack';
    const w = isSplit ? 148 : 130;
    const h = 44;
    const left = x - w * 0.5;
    const top = y - h * 0.5;

    ctx.fillStyle = 'rgba(27,25,23,0.18)';
    MatchArt.roundRectPath(ctx, left + 3, top + 3, w, h, 6);
    ctx.fill();

    MatchArt.roundRectPath(ctx, left, top, w, h, 6);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.fillStyle = intent.type === 'attack' ? PALETTE.vermilion : intent.type === 'defend_attack' || intent.type === 'defend' ? PALETTE.blue : PALETTE.ochre;
    ctx.fillRect(left + 2, top + 2, w - 4, 7);

    ctx.fillStyle = PALETTE.ivory;
    ctx.beginPath();
    ctx.moveTo(x - 7, top + h - 1);
    ctx.lineTo(x + 7, top + h - 1);
    ctx.lineTo(x, top + h + 8);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    if (isSplit) {
      MatchArt.drawIntentIcon(ctx, 'defend', left + 22, y + 4, 14);
      ctx.fillStyle = PALETTE.blue;
      ctx.font = `bold 21px ${FONTS.display}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(intent.block), left + 36, y + 5);
      ctx.fillStyle = PALETTE.soot;
      ctx.font = `bold 16px ${FONTS.title}`;
      ctx.fillText('+', left + 65, y + 5);
      MatchArt.drawIntentIcon(ctx, 'attack', left + 92, y + 4, 14);
      ctx.fillStyle = PALETTE.vermilion;
      ctx.font = `bold 21px ${FONTS.display}`;
      ctx.fillText(String(intent.damage), left + 108, y + 5);
    } else {
      MatchArt.drawIntentIcon(ctx, intent.type, left + 22, y + 4, 14);
      ctx.fillStyle = intent.type === 'attack' ? PALETTE.vermilion : PALETTE.ink;
      ctx.font = `bold 23px ${FONTS.display}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(intent.text, left + 38, y + 5);
      ctx.fillStyle = PALETTE.soot;
      ctx.font = `bold 10.5px ${FONTS.title}`;
      ctx.fillText(intent.sub || '', left + 78, y + 5);
    }
    ctx.restore();
  }

  function drawCard(ctx, card, cx, cy, angle, isLifted, pat, time, opts) {
    const scale = (opts && opts.scale) || 1;
    const w = 166;
    const h = 198;
    const arch = ARCHETYPE_COLORS[card.archetype] || ARCHETYPE_COLORS.strike;
    const lines = (opts && opts.lines) || card.lines || [];
    const playable = opts && opts.playable !== undefined ? opts.playable : true;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.rotate(angle);

    // Visible Benday Halftone Print Drop Shadow
    ctx.fillStyle = pat.halftoneCardShadow;
    MatchArt.roundRectPath(ctx, -w * 0.5 + (isLifted ? 11 : 7), -h * 0.5 + (isLifted ? 14 : 8), w, h, 8);
    ctx.fill();

    if (isLifted) {
      MatchArt.roundRectPath(ctx, -w * 0.5 - 4, -h * 0.5 - 4, w + 8, h + 8, 10);
      ctx.fillStyle = '#FFE070';
      ctx.fill();
    }

    MatchArt.roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 7);
    ctx.fillStyle = playable ? PALETTE.ivory : '#DED4C2';
    ctx.fill();

    const frameColor = card.rarity === 'rare' ? PALETTE.ochre : card.rarity === 'uncommon' ? PALETTE.blue : arch.primary;
    ctx.lineWidth = card.rarity === 'rare' ? 3.5 : 2.6;
    ctx.strokeStyle = PALETTE.ink;
    ctx.stroke();

    ctx.strokeStyle = frameColor;
    ctx.lineWidth = 3;
    ctx.strokeRect(-w * 0.5 + 5, -h * 0.5 + 5, w - 18, h - 10);

    MatchArt.drawSerratedStrikerEdge(ctx, w * 0.5 - 11, -h * 0.5 + 8, 10, h - 16, 13, pat);

    ctx.fillStyle = arch.primary;
    ctx.fillRect(-w * 0.5 + 7, -h * 0.5 + 8, w - 22, 23);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-w * 0.5 + 7, -h * 0.5 + 8, w - 22, 23);

    ctx.fillStyle = PALETTE.ivory;
    ctx.font = `bold 13px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const displayName = card.upgraded ? `${card.name.toUpperCase()}+` : card.name.toUpperCase();
    ctx.fillText(displayName, 6, -h * 0.5 + 20);

    MatchArt.drawCardArtwork(ctx, card.art, -w * 0.5 + 9, -h * 0.5 + 34, w - 26, 70, pat);

    if (card.rarity === 'rare') {
      for (const [rx, ry] of [[-w * 0.5 + 14, -h * 0.5 + 98], [w * 0.5 - 22, -h * 0.5 + 98]]) {
        ctx.fillStyle = PALETTE.ochre;
        ctx.beginPath();
        ctx.arc(rx, ry, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }

    MatchArt.roundRectPath(ctx, -w * 0.5 + 8, -h * 0.5 + 108, w - 24, 17, 4);
    ctx.fillStyle = arch.tint;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.fillStyle = arch.dark;
    ctx.font = `bold 9.8px ${FONTS.title}`;
    ctx.textAlign = 'center';
    ctx.fillText(`${card.type.toUpperCase()} · ${arch.label}`, -4, -h * 0.5 + 117);

    // Crisp Readable Rules Text (fits comfortably inside margins!)
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 13px ${FONTS.body}`;
    ctx.textAlign = 'center';
    const startTextY = -h * 0.5 + 143;
    for (let i = 0; i < lines.length; i += 1) {
      ctx.fillText(lines[i], -4, startTextY + i * 17.5);
    }

    // Circular Energy Cost Medallion Top-Left
    ctx.beginPath();
    ctx.arc(-w * 0.5 + 12, -h * 0.5 + 14, 16, 0, Math.PI * 2);
    ctx.fillStyle = !playable ? PALETTE.soot : card.cost === 0 ? PALETTE.green : PALETTE.ochre;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.fillStyle = (!playable || card.cost === 0) ? PALETTE.ivory : PALETTE.ink;
    ctx.font = `bold 19px ${FONTS.display}`;
    ctx.fillText(String(card.cost), -w * 0.5 + 12, -h * 0.5 + 15);

    if (card.lit) {
      MatchArt.roundRectPath(ctx, w * 0.5 - 78, -h * 0.5 - 12, 68, 20, 4);
      ctx.fillStyle = PALETTE.vermilion;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = PALETTE.ivory;
      ctx.font = `bold 12px ${FONTS.display}`;
      ctx.fillText('LIT +50%', w * 0.5 - 44, -h * 0.5 - 1.5);
      MatchArt.drawMatchFlame(ctx, w * 0.5 - 8, -h * 0.5 + 6, 0.52, time * 5.2 + cx);
    }
    ctx.restore();

    if (opts && opts.hotkey) {
      ctx.save();
      const ky = isLifted ? cy + h * 0.5 * scale + 14 : 668;
      MatchArt.roundRectPath(ctx, cx - 18, ky - 9, 36, 17, 4);
      ctx.fillStyle = isLifted ? '#FFE070' : '#2E2924';
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = isLifted ? PALETTE.ink : PALETTE.stock;
      ctx.font = `bold 11px ${FONTS.mono}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`[${opts.hotkey}]`, cx, ky);
      ctx.restore();
    }
  }

  function drawEnergyWheel(ctx, x, y, energy, maxEnergy) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(27,25,23,0.24)';
    ctx.beginPath();
    ctx.arc(3, 5, 45, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PALETTE.blue;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = PALETTE.ochre;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 36, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = PALETTE.ivory;
    ctx.beginPath();
    ctx.arc(0, 0, 31, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let i = 0; i < maxEnergy; i += 1) {
      const ang = -Math.PI * 0.8 + (i / Math.max(1, maxEnergy - 1)) * Math.PI * 0.6;
      const px = Math.cos(ang) * 40;
      const py = Math.sin(ang) * 40;
      ctx.fillStyle = i < energy ? PALETTE.vermilion : PALETTE.soot;
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 30px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${energy}/${maxEnergy}`, 0, -1);

    MatchArt.roundRectPath(ctx, -36, 22, 72, 18, 4);
    ctx.fillStyle = PALETTE.vermilion;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = PALETTE.ivory;
    ctx.font = `bold 11.5px ${FONTS.display}`;
    ctx.fillText('ENERGY', 0, 31.5);
    ctx.restore();
  }

  function drawEndTurnStamp(ctx, x, y, litCount) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(27,25,23,0.34)';
    MatchArt.roundRectPath(ctx, -64, -30, 134, 68, 9);
    ctx.fill();

    MatchArt.roundRectPath(ctx, -68, -36, 136, 70, 9);
    ctx.fillStyle = '#FFE070';
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.stroke();

    MatchArt.roundRectPath(ctx, -60, -28, 120, 54, 5);
    ctx.fillStyle = PALETTE.vermilion;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 21px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('END TURN', 0, -9);

    MatchArt.roundRectPath(ctx, -54, 5, 108, 17, 3);
    ctx.fillStyle = litCount > 0 ? '#FFE070' : PALETTE.ivory;
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 11.5px ${FONTS.title}`;
    ctx.fillText(litCount > 0 ? `[E] · ${litCount} LIT RISK!` : '[E] · SAFE', 0, 14);
    ctx.restore();
  }

  function drawTargetingArc(ctx, x1, y1, x2, y2, previewText, labelPos, ghostDmg) {
    ctx.save();
    const cx = (x1 + x2) * 0.5 - 42;
    const cy = Math.min(y1, y2) - 42;

    ctx.strokeStyle = PALETTE.ivory;
    ctx.lineWidth = 10.5;
    ctx.setLineDash([12, 8]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();

    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.strokeStyle = PALETTE.vermilion;
    ctx.lineWidth = 3.8;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(x2, y2, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.arc(x2, y2, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.vermilion;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(x2, y2, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#FFF5C2';
    ctx.beginPath();
    ctx.arc(x2, y2, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    if (ghostDmg) {
      ctx.save();
      ctx.translate(ghostDmg.x, ghostDmg.y);
      ctx.rotate(-0.06);
      ctx.fillStyle = 'rgba(255,244,196,0.95)';
      ctx.strokeStyle = PALETTE.vermilion;
      ctx.lineWidth = 2.6;
      ctx.setLineDash([6, 4]);
      MatchArt.roundRectPath(ctx, -58, -25, 116, 50, 8);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = `bold 28px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = PALETTE.ink;
      ctx.strokeText(ghostDmg.text, 0, -5);
      ctx.fillStyle = PALETTE.vermilion;
      ctx.fillText(ghostDmg.text, 0, -5);
      if (ghostDmg.sub) {
        ctx.font = `bold 11px ${FONTS.title}`;
        ctx.fillStyle = PALETTE.ink;
        ctx.fillText(ghostDmg.sub, 0, 15);
      }
      ctx.restore();
    }

    if (previewText) {
      const px = labelPos ? labelPos.x : (x1 + 2 * cx + x2) * 0.25;
      const py = labelPos ? labelPos.y : (y1 + 2 * cy + y2) * 0.25;
      ctx.font = `bold 14.5px ${FONTS.display}`;
      const tw = ctx.measureText(previewText).width + 24;
      MatchArt.roundRectPath(ctx, px - tw * 0.5, py - 15, tw, 30, 5);
      ctx.fillStyle = '#FFE070';
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = PALETTE.ink;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(previewText, px, py + 0.5);
    }
    ctx.restore();
  }

  function drawHeroBlockBadge(ctx, block) {
    if (block <= 0) return;
    ctx.save();
    ctx.translate(184, 168);
    const text = `+${block} BLOCK ACTIVE`;
    ctx.font = `bold 15px ${FONTS.display}`;
    const tw = ctx.measureText(text).width + 38;
    const bh = 34;
    MatchArt.roundRectPath(ctx, -tw * 0.5 + 3, -bh * 0.5 + 3, tw, bh, 6);
    ctx.fillStyle = 'rgba(27,25,23,0.28)';
    ctx.fill();
    MatchArt.roundRectPath(ctx, -tw * 0.5, -bh * 0.5, tw, bh, 6);
    ctx.fillStyle = PALETTE.blue;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ivory;
    ctx.lineWidth = 4.5;
    ctx.stroke();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    MatchArt.drawIntentIcon(ctx, 'defend', -tw * 0.5 + 18, 0, 11);
    ctx.fillStyle = PALETTE.ivory;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 10, 1);
    ctx.restore();
  }

  function drawFloatingPopups(ctx, popups) {
    for (const p of popups) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot || 0);
      if (p.burst) {
        ctx.fillStyle = PALETTE.ochre;
        ctx.strokeStyle = PALETTE.ink;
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
      ctx.strokeStyle = PALETTE.ink;
      ctx.strokeText(p.text, 0, 0);
      ctx.fillStyle = p.color || PALETTE.vermilion;
      ctx.fillText(p.text, 0, 0);
      ctx.restore();
    }
  }

  function render(ctx, run, time, hitboxes) {
    const combat = run.combat;
    if (!combat) return;
    const pat = PrintTextures.get(ctx);
    if (!staticStageCache || staticStageCache.actIndex !== run.act) {
      staticStageCache = buildStaticStageCache(run.act || 1);
      staticStageCache.actIndex = run.act || 1;
    }

    ctx.save();
    if (combat.shakeTime > 0) {
      const mag = combat.shakeTime * 18;
      ctx.translate(Math.sin(time * 65) * mag, Math.cos(time * 55) * mag * 0.6);
    }
    ctx.drawImage(staticStageCache, 0, 0);

    // Determine active lifted card (selected or hovered) & exact live target preview!
    const activeIdx = combat.selectedCardIndex >= 0
      ? combat.selectedCardIndex
      : combat.hoveredCardIndex;
    const activeCard = (activeIdx >= 0 && activeIdx < combat.hand.length) ? combat.hand[activeIdx] : null;
    const livingIdx = (combat.selectedEnemyIndex >= 0 && combat.enemies[combat.selectedEnemyIndex] && combat.enemies[combat.selectedEnemyIndex].alive)
      ? combat.selectedEnemyIndex
      : CombatSystem.firstLivingEnemyIndex(combat);
    const targetFoe = livingIdx >= 0 ? combat.enemies[livingIdx] : null;

    let previewDmg = 0;
    let targetPreview = null;
    if (activeCard && targetFoe && (activeCard.damage || activeCard.damageFromBlock)) {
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

    // Depth-sorted enemies & hero
    const livingEnemies = combat.enemies.filter((e) => e.alive);
    const sorted = livingEnemies.slice().sort((a, b) => a.y - b.y);

    const drawFoeEntry = (foe) => {
      MatchArt.drawEnemyRig(ctx, foe.rig, foe.x, foe.y, foe, pat, time);
      const foePrev = activeCard && (activeCard.target === 'all' || foe === targetFoe) ? previewDmg : 0;
      drawUnitBars(ctx, foe.x, 408, foe.tier === 'boss' ? 186 : 150, foe, false, foePrev);
      const intent = CombatSystem.buildIntentView(combat, foe);
      drawEnemyIntentPlaque(ctx, foe.x, 166, intent);
      if (hitboxes) {
        const idx = combat.enemies.indexOf(foe);
        hitboxes.push({ id: `enemy_${idx}`, index: idx, x: foe.x - 80, y: foe.y - 110, w: 160, h: 210 });
      }
    };

    for (const foe of sorted) {
      if (foe.y < 290) drawFoeEntry(foe);
    }

    MatchArt.drawHeroRig(ctx, combat.hero.x, combat.hero.y, combat.hero, pat, time);
    drawUnitBars(ctx, combat.hero.x + 8, 408, 148, combat.hero, true, 0);
    drawHeroBlockBadge(ctx, combat.hero.block);

    for (const foe of sorted) {
      if (foe.y >= 290) drawFoeEntry(foe);
    }

    drawStrikerStrip(ctx, combat, pat, time);

    // Sparks & Popups
    if (combat.sparks && combat.sparks.length > 0) {
      for (const s of combat.sparks) {
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.angle || 0);
        ctx.fillStyle = s.color;
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.ellipse(0, 0, s.len, s.w, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }
    if (combat.popups && combat.popups.length > 0) {
      drawFloatingPopups(ctx, combat.popups);
    }

    // Left/Right Hand Dock Apparatus
    drawEnergyWheel(ctx, 94, 514, combat.energy, combat.maxEnergy);
    MatchArt.drawMatchboxPile(ctx, 94, 622, combat.drawPile.length, 'DRAW', 'draw', pat);

    const litCount = StrikerMechanic.countLitInHand(combat);
    drawEndTurnStamp(ctx, 1184, 514, litCount);
    if (hitboxes) {
      hitboxes.push({ id: 'end_turn', x: 1116, y: 478, w: 136, h: 70 });
    }
    MatchArt.drawMatchboxPile(ctx, 1184, 622, combat.discardPile.length, 'DISCARD', 'discard', pat);

    // Fanned Hand (up to 10 cards, responsive spacing!)
    const hand = combat.hand;
    const total = hand.length;
    const cardSpacing = total <= 5 ? 176 : Math.max(106, Math.floor(860 / total));
    const baseStart = 640 - ((total - 1) * cardSpacing) * 0.5;

    const getCardTransform = (idx) => {
      const norm = total > 1 ? (idx - (total - 1) * 0.5) / ((total - 1) * 0.5) : 0;
      const isLift = idx === activeIdx;
      const cx = baseStart + idx * cardSpacing;
      const cy = isLift ? 536 : 556 + Math.abs(norm) * 7;
      const rot = isLift ? 0 : norm * 0.055;
      return { cx, cy, rot, isLift };
    };

    for (let i = 0; i < total; i += 1) {
      if (i === activeIdx) continue;
      const t = getCardTransform(i);
      const card = hand[i];
      const lines = StrikerMechanic.formatCardLines(combat, card, targetFoe);
      drawCard(ctx, card, t.cx, t.cy, t.rot, false, pat, time, {
        lines,
        playable: CombatSystem.canPlayCard(combat, i),
        hotkey: i < 9 ? i + 1 : null,
      });
      if (hitboxes) {
        hitboxes.push({ id: `card_${i}`, index: i, x: t.cx - 80, y: t.cy - 98, w: 160, h: 196 });
      }
    }

    if (activeIdx >= 0 && activeIdx < total) {
      const t = getCardTransform(activeIdx);
      const card = hand[activeIdx];
      const lines = StrikerMechanic.formatCardLines(combat, card, targetFoe);
      drawCard(ctx, card, t.cx, t.cy, t.rot, true, pat, time, {
        lines,
        playable: CombatSystem.canPlayCard(combat, activeIdx),
        hotkey: activeIdx < 9 ? activeIdx + 1 : null,
      });
      if (hitboxes) {
        hitboxes.push({ id: `card_${activeIdx}`, index: activeIdx, x: t.cx - 82, y: t.cy - 100, w: 164, h: 200 });
      }
      if (targetPreview) {
        drawTargetingArc(
          ctx,
          t.cx,
          t.cy - 100,
          targetPreview.x,
          targetPreview.y,
          targetPreview.label,
          targetPreview.labelPos,
          targetPreview.ghostDmg
        );
      }
    }

    ctx.restore();
    drawTopBar(ctx, run, hitboxes);
    drawBottomColophon(ctx);

    ctx.fillStyle = pat.tooth;
    ctx.fillRect(0, 0, 1280, 720);
  }

  return {
    drawMatchboxOuterFrame,
    drawTopBar,
    drawBottomColophon,
    drawCard,
    render,
  };
})();
