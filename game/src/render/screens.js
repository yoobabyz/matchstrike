// Dedicated 1934 Gaslit Collector Renderers for Map, Draft Showcase, Shop, Rest, Event, Deck & Exhibition Codex.

class ScreenSuiteRenderer {
  drawStampButton(ctx, x, y, w, h, label, sub, fill, textColor, hitboxes, id) {
    ctx.save();
    ctx.fillStyle = 'rgba(4,4,6,0.52)';
    MatchArt.roundRectPath(ctx, x + 4, y + 5, w, h, 7);
    ctx.fill();

    MatchArt.roundRectPath(ctx, x, y, w, h, 7);
    ctx.fillStyle = fill || PALETTE.vermilion;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    MatchArt.roundRectPath(ctx, x + 4, y + 4, w - 8, h - 8, 4);
    ctx.strokeStyle = 'rgba(255,252,240,0.34)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = textColor || '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `bold ${sub ? 16.5 : 17.5}px ${FONTS.display}`;
    ctx.fillText(label, x + w * 0.5, sub ? y + h * 0.38 : y + h * 0.5);
    if (sub) {
      ctx.font = `bold 11px ${FONTS.title}`;
      ctx.fillText(sub, x + w * 0.5, y + h * 0.72);
    }
    ctx.restore();
    if (hitboxes && id) hitboxes.push({ id, x, y, w, h });
  }

  drawMapNodeIcon(ctx, type, x, y, r) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = PALETTE.inkDeep;
    ctx.lineWidth = 2;
    ctx.fillStyle = PALETTE.ivory;
    if (type === 'battle') {
      MatchArt.drawIntentIcon(ctx, 'attack', 0, 0, r * 0.72);
    } else if (type === 'elite') {
      ctx.fillStyle = PALETTE.brassBright;
      ctx.beginPath();
      ctx.moveTo(-r * 0.65, r * 0.45);
      ctx.lineTo(-r * 0.65, -r * 0.35);
      ctx.lineTo(-r * 0.25, 0);
      ctx.lineTo(0, -r * 0.65);
      ctx.lineTo(r * 0.25, 0);
      ctx.lineTo(r * 0.65, -r * 0.35);
      ctx.lineTo(r * 0.65, r * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (type === 'shop') {
      ctx.fillStyle = PALETTE.brassBright;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.58, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `bold 14px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('$', 0, 1);
    } else if (type === 'rest') {
      MatchArt.drawMatchFlame(ctx, 0, r * 0.48, 0.44, 0.5);
    } else if (type === 'event') {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold 19px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('?', 0, 1);
    } else if (type === 'boss') {
      MatchArt.drawMatchFlame(ctx, 0, r * 0.45, 0.6, 0.9);
      ctx.strokeStyle = PALETTE.brassBright;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // === SCREEN 2: MAHOGANY DESK & ILLUMINATED 3-ACT EXPEDITION CHART (02-map.jpg) ===
  renderMap(ctx, run, time, hitboxes) {
    const pat = PrintTextures.get(ctx);
    BattleRenderer.drawMatchboxOuterFrame(ctx, pat, 54);
    BattleRenderer.drawTopBar(ctx, run, hitboxes);

    const viewAct = run.viewingAct || run.act;
    const map = run.maps[viewAct];
    const actDef = ACT_DEFINITIONS[viewAct - 1];
    const reachable = viewAct === run.act ? MapSystem.reachableNodeIds(map) : [];

    // Left Illuminated Aged Parchment Map Scroll lying on dark mahogany desk
    ctx.save();
    ctx.fillStyle = 'rgba(4,4,6,0.58)';
    MatchArt.roundRectPath(ctx, 38, 78, 894, 592, 10);
    ctx.fill();

    MatchArt.roundRectPath(ctx, 34, 74, 894, 592, 10);
    ctx.fillStyle = pat.paper;
    ctx.fill();

    ctx.save();
    MatchArt.roundRectPath(ctx, 34, 74, 894, 592, 10);
    ctx.clip();
    // Warm overhead lamp pool + aged parchment border vignette
    const pGrad = ctx.createRadialGradient(480, 350, 80, 480, 370, 520);
    pGrad.addColorStop(0, 'rgba(255,250,235,0.48)');
    pGrad.addColorStop(0.65, 'rgba(244,231,205,0.0)');
    pGrad.addColorStop(1, 'rgba(110,64,32,0.34)');
    ctx.fillStyle = pGrad;
    ctx.fillRect(34, 74, 894, 592);

    // Subtle vintage compass rose watermark at lower left
    ctx.save();
    ctx.translate(158, 558);
    ctx.strokeStyle = 'rgba(132,69,43,0.16)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 54, 0, Math.PI * 2);
    ctx.arc(0, 0, 42, 0, Math.PI * 2);
    ctx.stroke();
    for (let k = 0; k < 8; k += 1) {
      const a = (k / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * (k % 2 === 0 ? 64 : 38), Math.sin(a) * (k % 2 === 0 ? 64 : 38));
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();

    MatchArt.roundRectPath(ctx, 34, 74, 894, 592, 10);
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 3;
    ctx.stroke();
    MatchArt.roundRectPath(ctx, 40, 80, 882, 580, 7);
    ctx.strokeStyle = 'rgba(132,69,43,0.45)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // 3-Act Brass Tabs along top of Map Scroll
    for (let a = 1; a <= 3; a += 1) {
      const def = ACT_DEFINITIONS[a - 1];
      const tx = 50 + (a - 1) * 288;
      const active = a === viewAct;
      const cleared = a < run.act;
      MatchArt.roundRectPath(ctx, tx, 88, 274, 38, 6);
      ctx.fillStyle = active ? PALETTE.vermilion : cleared ? PALETTE.green : '#252B38';
      ctx.fill();
      ctx.strokeStyle = active ? PALETTE.brassBright : PALETTE.inkDeep;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold 14.2px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const badge = cleared ? ' ✓' : a === run.act ? ' ●' : '';
      ctx.fillText(`ACT ${def.roman}: ${def.name}${badge}`, tx + 137, 107);
      if (hitboxes) hitboxes.push({ id: `map_act_${a}`, act: a, x: tx, y: 88, w: 274, h: 38 });
    }

    // Horizontal 15-Floor Branching Expedition Railway Chart
    const chartLeft = 84;
    const chartRight = 874;
    const chartTop = 172;
    const chartBottom = 608;
    const nodePos = (node) => {
      const fx = chartLeft + ((node.floor - 1) / 14) * (chartRight - chartLeft);
      const fy = node.type === 'boss'
        ? (chartTop + chartBottom) * 0.5
        : chartTop + (node.lane / 3.0) * (chartBottom - chartTop);
      return { x: fx, y: fy };
    };

    ctx.strokeStyle = 'rgba(132,69,43,0.22)';
    ctx.lineWidth = 1.2;
    for (let f = 1; f <= 15; f += 1) {
      const gx = chartLeft + ((f - 1) / 14) * (chartRight - chartLeft);
      ctx.beginPath();
      ctx.moveTo(gx, 148);
      ctx.lineTo(gx, 630);
      ctx.stroke();
      if (f === 1 || f === 5 || f === 8 || f === 12 || f === 15) {
        ctx.fillStyle = f === 15 ? PALETTE.vermilion : PALETTE.rustDark;
        ctx.font = `bold 12px ${FONTS.title}`;
        ctx.textAlign = 'center';
        ctx.fillText(f === 15 ? 'BOSS' : `F${f}`, gx, 141);
        ctx.fillText(f === 15 ? 'ROOM 15' : `R${f}`, gx, 645);
      }
    }

    const visitedSet = new Set(map.visitedIds);
    for (const node of map.nodes) {
      const p1 = nodePos(node);
      for (const nextId of node.next) {
        const nxt = map.byId[nextId];
        if (!nxt) continue;
        const p2 = nodePos(nxt);
        const isVisitedEdge = visitedSet.has(node.id) && visitedSet.has(nextId);
        const isNextEdge = node.id === map.currentNodeId && reachable.includes(nextId);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        if (isVisitedEdge) {
          ctx.strokeStyle = PALETTE.vermilion;
          ctx.lineWidth = 5.4;
          ctx.setLineDash([]);
        } else if (isNextEdge) {
          ctx.strokeStyle = PALETTE.ochreDark;
          ctx.lineWidth = 4.4;
          ctx.setLineDash([8, 5]);
        } else {
          ctx.strokeStyle = 'rgba(24,20,18,0.34)';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([4, 4]);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    for (const node of map.nodes) {
      const pos = nodePos(node);
      const meta = MapSystem.NODE_META[node.type];
      const isCurrent = node.id === map.currentNodeId;
      const isReachable = reachable.includes(node.id);
      const isVisited = visitedSet.has(node.id);
      const r = node.type === 'boss' ? 31 : isReachable || isCurrent ? 22 : 17.5;

      if (isReachable) {
        const pulse = 5 + Math.sin(time * 5) * 3;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, r + pulse, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(235,180,40,0.48)';
        ctx.fill();
        ctx.strokeStyle = PALETTE.vermilion;
        ctx.lineWidth = 2.8;
        ctx.stroke();
      }
      if (isCurrent) {
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, r + 6.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FFE478';
        ctx.fill();
        ctx.strokeStyle = PALETTE.inkDeep;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
      ctx.fillStyle = isVisited && !isCurrent ? '#C9B99F' : meta.color;
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = isCurrent || isReachable ? 3 : 2.2;
      ctx.stroke();

      this.drawMapNodeIcon(ctx, node.type, pos.x, pos.y, r);

      if (isCurrent) {
        MatchArt.roundRectPath(ctx, pos.x - 28, pos.y - r - 25, 56, 19, 4);
        ctx.fillStyle = PALETTE.vermilion;
        ctx.fill();
        ctx.strokeStyle = PALETTE.brassBright;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold 11px ${FONTS.display}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('YOU', pos.x, pos.y - r - 15.5);
      }

      if (isReachable && hitboxes) {
        hitboxes.push({ id: `map_node_${node.id}`, nodeId: node.id, x: pos.x - r - 6, y: pos.y - r - 6, w: (r + 6) * 2, h: (r + 6) * 2 });
      }
    }
    ctx.restore();

    // Right Sidebar: Deep Velvet-Navy & Brass Expedition Ledger + Spotlighted Act Boss!
    ctx.save();
    MatchArt.roundRectPath(ctx, 944, 74, 302, 592, 10);
    const sideGrad = ctx.createLinearGradient(944, 74, 944, 666);
    sideGrad.addColorStop(0, '#1B283C');
    sideGrad.addColorStop(1, '#111824');
    ctx.fillStyle = sideGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2.8;
    ctx.stroke();

    MatchArt.roundRectPath(ctx, 956, 86, 278, 46, 6);
    ctx.fillStyle = PALETTE.vermilionDark;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 18px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('EXPEDITION CHART', 1095, 102);
    ctx.fillStyle = PALETTE.brassBright;
    ctx.font = `bold 11.2px ${FONTS.title}`;
    ctx.fillText(actDef.subtitle.toUpperCase(), 1095, 121);

    // Typed Node Legend (high-contrast cream on dark velvet)
    const types = ['battle', 'elite', 'shop', 'rest', 'event', 'boss'];
    for (let i = 0; i < types.length; i += 1) {
      const t = types[i];
      const meta = MapSystem.NODE_META[t];
      const ly = 154 + i * 35;
      ctx.beginPath();
      ctx.arc(978, ly, 13, 0, Math.PI * 2);
      ctx.fillStyle = meta.color;
      ctx.fill();
      ctx.strokeStyle = PALETTE.brassBright;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      this.drawMapNodeIcon(ctx, t, 978, ly, 13);

      ctx.textAlign = 'left';
      ctx.fillStyle = PALETTE.ivory;
      ctx.font = `bold 13.5px ${FONTS.display}`;
      ctx.fillText(meta.label, 1002, ly - 5);
      ctx.fillStyle = PALETTE.stockDark;
      ctx.font = `bold 10.6px ${FONTS.body}`;
      ctx.fillText(meta.hint, 1002, ly + 10);
    }

    // Dramatically Spotlighted Act Boss Showcase Box!
    const bossDef = ENEMY_BY_ID[map.bossId] || BOSS_CATALOG[0];
    MatchArt.roundRectPath(ctx, 956, 368, 278, 202, 8);
    const bossBg = ctx.createRadialGradient(1095, 476, 16, 1095, 476, 145);
    bossBg.addColorStop(0, '#4A261B');
    bossBg.addColorStop(0.65, '#1D1822');
    bossBg.addColorStop(1, '#0E121B');
    ctx.fillStyle = bossBg;
    ctx.fill();
    ctx.strokeStyle = PALETTE.vermilionBright;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.fillStyle = PALETTE.brassBright;
    ctx.font = `bold 11.8px ${FONTS.title}`;
    ctx.textAlign = 'center';
    ctx.fillText(`ACT ${actDef.roman} BOSS SUMMIT (ROOM 15)`, 1095, 386);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 17.5px ${FONTS.display}`;
    ctx.fillText(bossDef.name.toUpperCase(), 1095, 408);

    MatchArt.drawEnemyRig(ctx, bossDef.rig, 1095, 496, { scale: 0.62, tint: bossDef.tint, phase: 0.2 }, pat, time);
    ctx.fillStyle = PALETTE.brassBright;
    ctx.font = `bold 12.8px ${FONTS.title}`;
    ctx.fillText(`HP: ${Math.round(bossDef.hp * run.ascension.foeHpMult)}  ·  ${run.ascension.name}`, 1095, 556);

    if (reachable.length > 0) {
      const nextNode = map.byId[reachable[0]];
      const nMeta = MapSystem.NODE_META[nextNode.type];
      this.drawStampButton(
        ctx,
        956,
        584,
        278,
        66,
        `ENTER ROOM ${nextNode.floor}: ${nMeta.label}`,
        'CLICK ANY PULSING NODE OR [SPACE]',
        PALETTE.vermilion,
        '#FFFFFF',
        hitboxes,
        `map_node_${nextNode.id}`
      );
    }
    ctx.restore();

    BattleRenderer.drawBottomColophon(
      ctx,
      '[CLICK NODE] TRAVEL ROOM  ·  [1-3] VIEW ACT I-III  ·  [SPACE] ADVANCE  ·  [D] DECK'
    );
    ctx.fillStyle = pat.tooth;
    ctx.fillRect(0, 0, 1280, 720);
  }

  // === SCREEN 3: VELVET & BRASS GALLERY-LIT DRAFT SHOWCASE (03-reward.jpg) ===
  renderReward(ctx, run, time, hitboxes) {
    const pat = PrintTextures.get(ctx);
    const reward = run.reward;
    if (!reward) return;

    BattleRenderer.drawMatchboxOuterFrame(ctx, pat, 54);
    BattleRenderer.drawTopBar(ctx, run, hitboxes);

    // Top Velvet & Gold Victory Ribbon
    ctx.save();
    MatchArt.roundRectPath(ctx, 36, 72, 1208, 72, 8);
    const hdrBg = ctx.createLinearGradient(36, 72, 36, 144);
    hdrBg.addColorStop(0, '#1D2B42');
    hdrBg.addColorStop(1, '#111A28');
    ctx.fillStyle = hdrBg;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    MatchArt.roundRectPath(ctx, 46, 82, 344, 52, 6);
    const badgeGrad = ctx.createLinearGradient(46, 82, 46, 134);
    badgeGrad.addColorStop(0, '#FF5C35');
    badgeGrad.addColorStop(1, '#A61E12');
    ctx.fillStyle = badgeGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 21.5px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(reward.encounterKind === 'elite' ? 'ELITE CLEARED — DRAFT 1 OF 3' : 'VICTORY — DRAFT 1 OF 3 CARDS', 218, 100);
    ctx.fillStyle = '#FFF0A0';
    ctx.font = `bold 12px ${FONTS.title}`;
    ctx.fillText(`EARNED +${reward.goldGain} GOLD  ·  PICK A SYNERGY CARD`, 218, 122);

    // Deck Archetype Tally Pills
    const counts = RunSystem.countDeckArchetypes(run.deck);
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.brassBright;
    ctx.font = `bold 12.5px ${FONTS.title}`;
    ctx.fillText('CURRENT DECK COMPOSITION:', 412, 95);
    const pills = [
      { label: `STRIKE CHAIN: ${counts.strike}`, col: PALETTE.vermilion },
      { label: `PHOSPHOR FLARE: ${counts.flare}`, col: PALETTE.ochreDark },
      { label: `TIN & FLINT: ${counts.flint}`, col: PALETTE.blue },
      { label: `TOTAL: ${run.deck.length} CARDS`, col: '#3A322C' },
    ];
    let px = 412;
    for (const p of pills) {
      ctx.font = `bold 13px ${FONTS.display}`;
      const pw = ctx.measureText(p.label).width + 24;
      MatchArt.roundRectPath(ctx, px, 106, pw, 26, 5);
      ctx.fillStyle = p.col;
      ctx.fill();
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.fillText(p.label, px + pw * 0.5, 119.5);
      px += pw + 10;
    }
    ctx.restore();

    // Center Showcase: 3 Gallery-Spotlighted Velvet Pedestals with Enlarged Matchbox Draft Cards!
    const dummyCombat = { isDraftPreview: true, strikerNotches: 3, hero: { spark: 0, block: 10, weak: 0 }, relicIds: run.relics.map((r) => r.id), hand: [] };
    const cardCenters = [265, 640, 1015];
    for (let i = 0; i < reward.cards.length; i += 1) {
      const card = reward.cards[i];
      const cx = cardCenters[i];
      const cy = 308;
      const lines = StrikerMechanic.formatCardLines(dummyCombat, card, null);
      const isPicked = reward.cardPicked && reward.pickedId === card.id;

      // Dark Velvet Collector Pedestal + Overhead Warm Golden Gallery Spotlight!
      MatchArt.roundRectPath(ctx, cx - 156, 158, 312, 380, 10);
      const pedGrad = ctx.createRadialGradient(cx, 278, 22, cx, 330, 230);
      pedGrad.addColorStop(0, isPicked ? 'rgba(255,216,112,0.34)' : 'rgba(255,204,104,0.22)');
      pedGrad.addColorStop(0.55, '#192538');
      pedGrad.addColorStop(1, '#0F1624');
      ctx.fillStyle = pedGrad;
      ctx.fill();
      ctx.strokeStyle = isPicked || i === 0 ? PALETTE.brassBright : PALETTE.brassDark;
      ctx.lineWidth = isPicked || i === 0 ? 3 : 2;
      ctx.stroke();

      BattleRenderer.drawCard(ctx, card, cx, cy, 0, i === 0 && !reward.cardPicked, pat, time, {
        scale: 1.32,
        lines,
        playable: true,
      });

      // Gleaming Gold SYNERGY CALLOUT RIBBON directly beneath each card
      MatchArt.roundRectPath(ctx, cx - 144, 462, 288, 34, 5);
      const synGrad = ctx.createLinearGradient(cx - 144, 462, cx + 144, 496);
      synGrad.addColorStop(0, '#FFF0A0');
      synGrad.addColorStop(0.5, '#F2C040');
      synGrad.addColorStop(1, '#D89624');
      ctx.fillStyle = synGrad;
      ctx.fill();
      ctx.strokeStyle = PALETTE.inkDeep;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `bold 12px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`★ ${card.synergy}`, cx, 479.5);

      // Pick CTA plate
      MatchArt.roundRectPath(ctx, cx - 94, 503, 188, 25, 4);
      ctx.fillStyle = isPicked ? PALETTE.green : PALETTE.vermilionDark;
      ctx.fill();
      ctx.strokeStyle = PALETTE.brassBright;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold 12.5px ${FONTS.title}`;
      ctx.fillText(isPicked ? 'ADDED TO DECK ✓' : `[${i + 1}] DRAFT THIS CARD`, cx, 516);

      if (hitboxes && !reward.cardPicked) {
        hitboxes.push({ id: `reward_card_${i}`, index: i, x: cx - 156, y: 158, w: 312, h: 380 });
      }
    }

    // Bottom Collector Tray: Bonus Elite Relic + Bonus Match-Tin Potion + Reroll / Skip / Continue
    MatchArt.roundRectPath(ctx, 36, 552, 1208, 108, 8);
    ctx.fillStyle = '#151E2E';
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Bonus Relic Pickup Card (x: 48..424)
    if (reward.bonusRelic) {
      const rel = reward.bonusRelic;
      MatchArt.roundRectPath(ctx, 48, 565, 376, 82, 7);
      ctx.fillStyle = reward.relicClaimed ? '#1B3A2E' : '#2C221A';
      ctx.fill();
      ctx.strokeStyle = reward.relicClaimed ? PALETTE.greenSoft : PALETTE.brassBright;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      MatchArt.drawRelicIcon(ctx, rel.icon, 86, 606, 48);
      ctx.textAlign = 'left';
      ctx.fillStyle = reward.relicClaimed ? '#9CF0C8' : PALETTE.brassBright;
      ctx.font = `bold 11.2px ${FONTS.title}`;
      ctx.fillText(reward.relicClaimed ? 'ELITE RELIC CLAIMED ✓' : 'BONUS ELITE RELIC — CLICK TO CLAIM', 120, 583);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold 16.5px ${FONTS.display}`;
      ctx.fillText(`${rel.name.toUpperCase()} (${rel.rarity.toUpperCase()})`, 120, 605);
      ctx.fillStyle = PALETTE.stock;
      ctx.font = `bold 11.8px ${FONTS.body}`;
      ctx.fillText(rel.desc, 120, 628);
      if (hitboxes && !reward.relicClaimed) {
        hitboxes.push({ id: 'reward_relic', x: 48, y: 565, w: 376, h: 82 });
      }
    }

    // Bonus Match-Tin Potion Pickup Card (x: 436..724)
    if (reward.bonusPotion) {
      const pot = reward.bonusPotion;
      MatchArt.roundRectPath(ctx, 436, 565, 290, 82, 7);
      ctx.fillStyle = reward.potionClaimed ? '#1B3A2E' : '#221E2C';
      ctx.fill();
      ctx.strokeStyle = reward.potionClaimed ? PALETTE.greenSoft : PALETTE.amberGlow;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      MatchArt.drawPotionIcon(ctx, pot, 470, 606, 44);
      ctx.textAlign = 'left';
      ctx.fillStyle = reward.potionClaimed ? '#9CF0C8' : PALETTE.amberGlow;
      ctx.font = `bold 11.2px ${FONTS.title}`;
      ctx.fillText(reward.potionClaimed ? 'POTION STOWED ✓' : 'BONUS MATCH-TIN POTION', 500, 583);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold 16px ${FONTS.display}`;
      ctx.fillText(pot.name.toUpperCase(), 500, 605);
      ctx.fillStyle = PALETTE.stock;
      ctx.font = `bold 11.5px ${FONTS.body}`;
      ctx.fillText(pot.desc, 500, 628);
      if (hitboxes && !reward.potionClaimed) {
        hitboxes.push({ id: 'reward_potion', x: 436, y: 565, w: 290, h: 82 });
      }
    }

    this.drawStampButton(
      ctx,
      740,
      572,
      166,
      68,
      `[R] REROLL (${reward.rerollCost}G)`,
      `GOLD: ${run.gold}G`,
      run.gold >= reward.rerollCost && !reward.cardPicked ? PALETTE.blue : PALETTE.soot,
      '#FFFFFF',
      hitboxes,
      'reward_reroll'
    );
    this.drawStampButton(
      ctx,
      916,
      572,
      154,
      68,
      '[S] SKIP (+15G)',
      'KEEP DECK SLIM',
      PALETTE.green,
      '#FFFFFF',
      hitboxes,
      'reward_skip'
    );
    this.drawStampButton(
      ctx,
      1080,
      572,
      152,
      68,
      'MAP →',
      '[SPACE] NEXT',
      PALETTE.vermilion,
      '#FFFFFF',
      hitboxes,
      'reward_continue'
    );

    BattleRenderer.drawBottomColophon(
      ctx,
      '[1-3] DRAFT  ·  [CLICK] RELIC / POTION  ·  [R] REROLL  ·  [S] SKIP  ·  [SPACE] MAP'
    );
    ctx.fillStyle = pat.tooth;
    ctx.fillRect(0, 0, 1280, 720);
  }

  // === SCREEN 4: GILDED 1934 EXHIBITION VICTORY BROADSHEET & CODEX (04-codex-runend.jpg) ===
  renderRunEndOrCodex(ctx, run, time, hitboxes) {
    const pat = PrintTextures.get(ctx);
    const isVictory = run.screen === 'victory';
    const isDefeat = run.screen === 'gameover';
    const isDeckView = run.screen === 'deck';
    const heroCls = run.heroClass || HERO_CLASSES[0];

    BattleRenderer.drawMatchboxOuterFrame(ctx, pat, 54);
    BattleRenderer.drawTopBar(ctx, run, hitboxes);

    // Top Embossed Exhibition Banner
    MatchArt.roundRectPath(ctx, 36, 70, 1208, 78, 8);
    const banGrad = ctx.createLinearGradient(36, 70, 1244, 148);
    if (isVictory) {
      banGrad.addColorStop(0, '#B52214');
      banGrad.addColorStop(0.5, '#E63D2A');
      banGrad.addColorStop(1, '#8C1A10');
    } else if (isDefeat) {
      banGrad.addColorStop(0, '#2A221E');
      banGrad.addColorStop(1, '#14100E');
    } else {
      banGrad.addColorStop(0, '#1B446E');
      banGrad.addColorStop(1, '#0F2640');
    }
    ctx.fillStyle = banGrad;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 2.8;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFF0A0';
    ctx.font = `bold 13px ${FONTS.title}`;
    ctx.fillText(
      isVictory
        ? `GRAND PHILLUMENY CHAMPION · ${heroCls.name} · ALL 3 ACTS CLEARED!`
        : isDefeat
          ? `MATCH EXTINGUISHED · ${heroCls.name} · RUN SUMMARY`
          : `ACTIVE DECK & PHILLUMENY CODEX · ${heroCls.name}`,
      56,
      92
    );
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 30px ${FONTS.display}`;
    const score = RunSystem.computeRunScore(run);
    ctx.fillText(
      isVictory ? `RUN VICTORY — SCORE ${score}` : isDefeat ? `RUN ENDED (ACT ${run.act} · ROOM ${run.room}) — SCORE ${score}` : `DECK (${run.deck.length} CARDS) & CODEX ARCHIVE`,
      56,
      123
    );

    if (isDeckView) {
      this.drawStampButton(ctx, 1020, 82, 206, 54, '[ESC / D] BACK', 'RETURN TO GAME', '#FFE478', PALETTE.inkDeep, hitboxes, 'close_deck');
    } else {
      const shortCls = heroCls.id === 'matchmaker' ? 'MATCHMAKER' : heroCls.id === 'stoker' ? 'STOKER' : 'WARDEN';
      this.drawStampButton(ctx, 646, 82, 188, 54, `CLASS: ${shortCls}`, '[C] SWITCH CLASS', '#1E3C5C', '#FFFFFF', hitboxes, 'cycle_class');
      this.drawStampButton(ctx, 846, 82, 186, 54, '[R] NEW RUN', 'FRESH SEED', '#FFE478', PALETTE.inkDeep, hitboxes, 'new_run');
      this.drawStampButton(ctx, 1044, 82, 186, 54, 'DAILY SEED', MatchRNG.dailySeedCode(), PALETTE.ivory, PALETTE.inkDeep, hitboxes, 'daily_run');
    }

    // Left Column: Illuminated Parchment Run Ledger & Unlocks Seals (x: 36..522, y: 160..666)
    MatchArt.roundRectPath(ctx, 36, 160, 486, 506, 10);
    ctx.fillStyle = pat.paper;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.fillStyle = PALETTE.velvetNavy;
    ctx.fillRect(46, 172, 466, 32);
    ctx.fillStyle = PALETTE.brassBright;
    ctx.font = `bold 16px ${FONTS.display}`;
    ctx.textAlign = 'left';
    ctx.fillText('FACTORY RUN LEDGER', 60, 189);

    const stats = [
      ['ARTISAN CLASS', heroCls.name],
      ['ACT & FLOOR REACHED', `ACT ${ACT_DEFINITIONS[run.act - 1].roman} · ROOM ${run.room} / 15`],
      ['PROOF ASCENSION', `${run.ascension.name} (10 LEVELS)`],
      ['BATTLES / ELITES / BOSSES', `${run.battlesWon} W · ${run.elitesWon} ELITES · ${run.bossesSlain} BOSSES`],
      ['PHOSPHOR FLARES TRIGGERED', `${run.flaresTriggered} FLARES`],
      ['TOTAL / PEAK SINGLE HIT', `${run.totalDamage} DMG · PEAK ${run.bestTurnHit} DMG`],
      ['TURNS, GOLD & SEED', `${run.turnsPlayed}T · ${run.gold}G · ${run.seed}`],
    ];
    for (let i = 0; i < stats.length; i += 1) {
      const sy = 222 + i * 33;
      if (i % 2 === 0) {
        ctx.fillStyle = 'rgba(132,69,43,0.12)';
        ctx.fillRect(48, sy - 13, 462, 28);
      }
      ctx.textAlign = 'left';
      ctx.fillStyle = PALETTE.soot;
      ctx.font = `bold 12.6px ${FONTS.title}`;
      ctx.fillText(stats[i][0], 58, sy);
      ctx.textAlign = 'right';
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `bold 14px ${FONTS.display}`;
      ctx.fillText(stats[i][1], 500, sy);
    }

    // Gilded Unlocks & Prestige Seals Box
    MatchArt.roundRectPath(ctx, 48, 460, 462, 192, 8);
    ctx.fillStyle = '#192538';
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassBright;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.brassBright;
    ctx.font = `bold 15px ${FONTS.display}`;
    ctx.fillText('★  UNLOCKS & PRESTIGE SEALS', 64, 484);

    const unlocks = run.unlocksEarned.length > 0
      ? run.unlocksEarned
      : [`PROOF ASCENSION ${run.codex.unlockedAscension + 1} READY`, `BEST RUN SCORE: ${Math.max(score, run.codex.bestScore)}`, `TOTAL WINS: ${run.codex.runsWon} / ${run.codex.runsPlayed} RUNS`];
    for (let i = 0; i < unlocks.length; i += 1) {
      const uy = 522 + i * 40;
      MatchArt.roundRectPath(ctx, 64, uy - 15, 430, 31, 5);
      ctx.fillStyle = PALETTE.ivory;
      ctx.fill();
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `bold 13.5px ${FONTS.title}`;
      ctx.fillText(`✦  ${unlocks[i]}`, 78, uy + 0.5);
    }

    // Right Column Top: Deep Velvet Final Deck Matchbox Rack (x: 540..1244, y: 160..428)
    MatchArt.roundRectPath(ctx, 540, 160, 704, 268, 10);
    ctx.fillStyle = '#151E2E';
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.fillStyle = PALETTE.vermilionDark;
    ctx.fillRect(550, 172, 684, 32);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 15.5px ${FONTS.display}`;
    ctx.textAlign = 'left';
    const archCounts = RunSystem.countDeckArchetypes(run.deck);
    ctx.fillText(`FINAL DECK LIST (${run.deck.length} CARDS)  —  STRIKE ${archCounts.strike} · FLARE ${archCounts.flare} · FLINT ${archCounts.flint}`, 564, 189);

    const grouped = [];
    const seen = new Map();
    for (const c of run.deck) {
      const key = `${c.id}_${c.upgraded ? 1 : 0}`;
      if (seen.has(key)) seen.get(key).qty += 1;
      else {
        const entry = { def: CARD_BY_ID[c.id], upgraded: c.upgraded, qty: 1 };
        seen.set(key, entry);
        grouped.push(entry);
      }
    }

    const cols = 3;
    const cellW = 220;
    const cellH = 26;
    for (let i = 0; i < Math.min(21, grouped.length); i += 1) {
      const item = grouped[i];
      const col = i % cols;
      const row = Math.floor(i / cols);
      const gx = 556 + col * (cellW + 8);
      const gy = 212 + row * (cellH + 4);
      const arch = ARCHETYPE_COLORS[item.def.archetype] || ARCHETYPE_COLORS.strike;

      MatchArt.roundRectPath(ctx, gx, gy, cellW, cellH, 4);
      ctx.fillStyle = PALETTE.ivory;
      ctx.fill();
      ctx.strokeStyle = arch.primary;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.fillStyle = item.def.cost === 0 ? PALETTE.green : PALETTE.brassBright;
      ctx.fillRect(gx + 3, gy + 3, 21, cellH - 6);
      ctx.fillStyle = item.def.cost === 0 ? '#FFFFFF' : PALETTE.inkDeep;
      ctx.font = `bold 12.5px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.fillText(String(item.def.cost), gx + 13.5, gy + cellH * 0.5 + 1);

      ctx.textAlign = 'left';
      ctx.fillStyle = PALETTE.inkDeep;
      ctx.font = `bold 12px ${FONTS.title}`;
      const nm = item.upgraded ? `${item.def.name}+` : item.def.name;
      ctx.fillText(nm.slice(0, 18), gx + 30, gy + cellH * 0.5 + 1);

      ctx.textAlign = 'right';
      ctx.fillStyle = arch.dark;
      ctx.font = `bold 12.5px ${FONTS.display}`;
      ctx.fillText(`×${item.qty}`, gx + cellW - 8, gy + cellH * 0.5 + 1);
    }

    // Right Column Bottom: Illuminated Velvet Phillumeny Codex Archive (x: 540..1244, y: 440..666)
    MatchArt.roundRectPath(ctx, 540, 440, 704, 226, 10);
    ctx.fillStyle = '#151E2E';
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.fillStyle = PALETTE.greenDark;
    ctx.fillRect(550, 452, 684, 32);
    ctx.fillStyle = PALETTE.brassBright;
    ctx.font = `bold 15.5px ${FONTS.display}`;
    ctx.textAlign = 'left';
    ctx.fillText('PHILLUMENY CODEX — DISCOVERED CONTENT ARCHIVE (3/3 ACTS CLEARED)', 564, 469);

    const codex = run.codex;
    const rows = [
      { label: 'CARDS DISCOVERED', cur: codex.cards.length, max: CARD_CATALOG.length, col: PALETTE.vermilionBright },
      { label: 'RELICS DISCOVERED', cur: codex.relics.length, max: RELIC_CATALOG.length, col: PALETTE.brassBright },
      { label: 'MATCH-TIN POTIONS', cur: (codex.potions || []).length, max: POTION_CATALOG.length, col: PALETTE.amberGlow },
      { label: 'FOES ENCOUNTERED', cur: codex.foes.length, max: ENEMY_CATALOG.length, col: PALETTE.blueSoft },
      { label: 'ACT BOSSES FACED', cur: codex.bosses.length, max: BOSS_CATALOG.length, col: PALETTE.rustLight },
      { label: 'EVENTS EXPERIENCED', cur: codex.events.length, max: EVENT_CATALOG.length, col: PALETTE.greenSoft },
    ];
    for (let i = 0; i < rows.length; i += 1) {
      const r = rows[i];
      const col = i % 2;
      const row = Math.floor(i / 2);
      const rx = 558 + col * 340;
      const ry = 502 + row * 52;
      ctx.textAlign = 'left';
      ctx.fillStyle = PALETTE.ivory;
      ctx.font = `bold 12.4px ${FONTS.title}`;
      ctx.fillText(r.label, rx, ry);
      ctx.textAlign = 'right';
      ctx.fillStyle = r.col;
      ctx.font = `bold 15px ${FONTS.display}`;
      ctx.fillText(`${r.cur} / ${r.max}`, rx + 322, ry);

      MatchArt.roundRectPath(ctx, rx, ry + 11, 322, 16, 4);
      ctx.fillStyle = '#0C111A';
      ctx.fill();
      ctx.strokeStyle = PALETTE.brassDark;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      const pct = Math.min(1, r.cur / Math.max(1, r.max));
      if (pct > 0) {
        MatchArt.roundRectPath(ctx, rx + 2, ry + 13, Math.max(8, 318 * pct), 12, 3);
        ctx.fillStyle = r.col;
        ctx.fill();
      }
    }

    BattleRenderer.drawBottomColophon(
      ctx,
      isDeckView
        ? '[ESC / D] RETURN TO RUN  ·  ALL 84 CARDS, 36 RELICS & 10 POTIONS TRACKED IN CODEX'
        : '[R] NEW RUN  ·  [C] SWITCH CLASS (3 CLASSES)  ·  [CLICK DAILY SEED] DAILY SEED'
    );
    ctx.fillStyle = pat.tooth;
    ctx.fillRect(0, 0, 1280, 720);
  }

  // === INTERACTIVE KIOSK MERCHANT SHOP (CARDS + RELIC + POTION + CARD TRIM) ===
  renderShop(ctx, run, time, hitboxes) {
    const pat = PrintTextures.get(ctx);
    const shop = run.shop;
    BattleRenderer.drawMatchboxOuterFrame(ctx, pat, 54);
    BattleRenderer.drawTopBar(ctx, run, hitboxes);

    MatchArt.roundRectPath(ctx, 36, 74, 1208, 62, 8);
    ctx.fillStyle = '#1B283C';
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.fillStyle = PALETTE.brassBright;
    ctx.font = `bold 24px ${FONTS.display}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`KIOSK MERCHANT — GOLD: ${run.gold} G`, 58, 106);
    this.drawStampButton(ctx, 1046, 82, 184, 46, '[ESC] LEAVE', null, PALETTE.vermilion, '#FFFFFF', hitboxes, 'leave_room');

    const dummyCombat = { isDraftPreview: true, strikerNotches: 3, hero: { spark: 0, block: 10, weak: 0 }, relicIds: run.relics.map((r) => r.id), hand: [] };
    for (let i = 0; i < shop.cards.length; i += 1) {
      const c = shop.cards[i];
      const cx = 148 + i * 212;
      const lines = StrikerMechanic.formatCardLines(dummyCombat, c, null);
      BattleRenderer.drawCard(ctx, c, cx, 288, 0, false, pat, time, { lines, playable: !c.sold && run.gold >= c.price });
      this.drawStampButton(
        ctx,
        cx - 72,
        406,
        144,
        42,
        c.sold ? 'SOLD ✓' : `BUY ${c.price}G`,
        null,
        c.sold ? PALETTE.soot : run.gold >= c.price ? PALETTE.blue : PALETTE.sootLight,
        '#FFFFFF',
        hitboxes,
        c.sold ? null : `shop_card_${i}`
      );
    }

    if (shop.relic) {
      MatchArt.roundRectPath(ctx, 906, 174, 162, 274, 8);
      ctx.fillStyle = '#182232';
      ctx.fill();
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      MatchArt.drawRelicIcon(ctx, shop.relic.icon, 987, 230, 52);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold 13.5px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.fillText(shop.relic.name.toUpperCase().slice(0, 17), 987, 278);
      ctx.fillStyle = PALETTE.stock;
      ctx.font = `bold 11px ${FONTS.body}`;
      ctx.fillText(shop.relic.desc.slice(0, 22), 987, 308);
      ctx.fillText(shop.relic.desc.slice(22, 44), 987, 326);
      this.drawStampButton(
        ctx,
        920,
        396,
        134,
        42,
        shop.relic.sold ? 'SOLD ✓' : `BUY ${shop.relic.price}G`,
        null,
        shop.relic.sold ? PALETTE.soot : PALETTE.vermilion,
        '#FFFFFF',
        hitboxes,
        shop.relic.sold ? null : 'shop_relic'
      );
    }

    if (shop.potion) {
      MatchArt.roundRectPath(ctx, 1080, 174, 162, 274, 8);
      ctx.fillStyle = '#201B2A';
      ctx.fill();
      ctx.strokeStyle = PALETTE.amberGlow;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      MatchArt.drawPotionIcon(ctx, shop.potion, 1161, 230, 52);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `bold 13.5px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.fillText(shop.potion.name.toUpperCase(), 1161, 278);
      ctx.fillStyle = PALETTE.stock;
      ctx.font = `bold 11px ${FONTS.body}`;
      ctx.fillText(shop.potion.desc.slice(0, 22), 1161, 308);
      ctx.fillText(shop.potion.desc.slice(22, 44), 1161, 326);
      this.drawStampButton(
        ctx,
        1094,
        396,
        134,
        42,
        shop.potion.sold ? 'SOLD ✓' : `BUY ${shop.potion.price}G`,
        null,
        shop.potion.sold ? PALETTE.soot : PALETTE.green,
        '#FFFFFF',
        hitboxes,
        shop.potion.sold ? null : 'shop_potion'
      );
    }

    this.drawStampButton(
      ctx,
      360,
      540,
      560,
      74,
      shop.removed ? 'CARD PURGED ✓' : `TRIM 1 STARTER / CURSE CARD (${shop.removePrice}G)`,
      'KEEP YOUR MATCHBOOK LEAN & CONSISTENT',
      shop.removed ? PALETTE.soot : PALETTE.greenDark,
      '#FFFFFF',
      hitboxes,
      shop.removed ? null : 'shop_remove'
    );

    BattleRenderer.drawBottomColophon(ctx, '[CLICK] BUY CARD / RELIC / POTION / TRIM  ·  [ESC] RETURN TO MAP');
    ctx.fillStyle = pat.tooth;
    ctx.fillRect(0, 0, 1280, 720);
  }

  renderRest(ctx, run, time, hitboxes) {
    const pat = PrintTextures.get(ctx);
    BattleRenderer.drawMatchboxOuterFrame(ctx, pat, 54);
    BattleRenderer.drawTopBar(ctx, run, hitboxes);

    MatchArt.roundRectPath(ctx, 180, 108, 920, 524, 12);
    ctx.fillStyle = '#151E2E';
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 3;
    ctx.stroke();

    MatchArt.drawMatchFlame(ctx, 640, 258, 1.55, time * 4);
    ctx.fillStyle = PALETTE.brassBright;
    ctx.font = `bold 32px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.fillText('PRESS WORKSHOP REST SITE', 640, 318);
    ctx.fillStyle = PALETTE.stock;
    ctx.font = `bold 16px ${FONTS.body}`;
    ctx.fillText(`Current HP: ${run.hp} / ${run.maxHp}  ·  Choose one preparation before moving onward`, 640, 354);

    const healAmt = Math.round(run.maxHp * 0.35);
    this.drawStampButton(ctx, 250, 412, 350, 130, `[1] REST & HEAL (+${healAmt} HP)`, 'WARM BY THE BRAZIER', PALETTE.green, '#FFFFFF', hitboxes, 'rest_heal');
    this.drawStampButton(ctx, 680, 412, 350, 130, '[2] RE-PRESS A CARD (+3 POWER)', 'UPGRADE A DECK CARD', PALETTE.vermilion, '#FFFFFF', hitboxes, 'rest_upgrade');

    BattleRenderer.drawBottomColophon(ctx, '[1] HEAL HP  ·  [2] UPGRADE CARD');
    ctx.fillStyle = pat.tooth;
    ctx.fillRect(0, 0, 1280, 720);
  }

  renderEvent(ctx, run, time, hitboxes) {
    const pat = PrintTextures.get(ctx);
    const ev = run.activeEvent;
    if (!ev) return;
    BattleRenderer.drawMatchboxOuterFrame(ctx, pat, 54);
    BattleRenderer.drawTopBar(ctx, run, hitboxes);

    MatchArt.roundRectPath(ctx, 160, 100, 960, 544, 12);
    ctx.fillStyle = pat.paper;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 3;
    ctx.stroke();

    MatchArt.roundRectPath(ctx, 184, 122, 912, 68, 6);
    ctx.fillStyle = PALETTE.velvetNavy;
    ctx.fill();
    ctx.strokeStyle = PALETTE.brass;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = PALETTE.brassBright;
    ctx.font = `bold 12px ${FONTS.title}`;
    ctx.textAlign = 'left';
    ctx.fillText('WORKSHOP EVENT', 208, 142);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 26px ${FONTS.display}`;
    ctx.fillText(ev.title.toUpperCase(), 208, 169);

    ctx.fillStyle = PALETTE.inkDeep;
    ctx.font = `bold 18px ${FONTS.body}`;
    ctx.fillText(ev.body, 208, 238);

    for (let i = 0; i < ev.choices.length; i += 1) {
      const ch = ev.choices[i];
      const cy = 302 + i * 96;
      const canAfford = !(ch.goldDelta && ch.goldDelta < 0 && run.gold < -ch.goldDelta);
      this.drawStampButton(
        ctx,
        208,
        cy,
        864,
        76,
        `[${i + 1}] ${ch.label}`,
        ch.desc,
        canAfford ? (i === 0 ? PALETTE.vermilion : i === 1 ? PALETTE.blue : PALETTE.green) : PALETTE.soot,
        '#FFFFFF',
        hitboxes,
        canAfford ? `event_choice_${i}` : null
      );
    }

    BattleRenderer.drawBottomColophon(ctx, '[1-3] CHOOSE EVENT OUTCOME');
    ctx.fillStyle = pat.tooth;
    ctx.fillRect(0, 0, 1280, 720);
  }
}

const ScreenRenderer = new ScreenSuiteRenderer();
