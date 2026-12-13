// Dedicated 1934 Silkscreen Matchbox-Label Renderers for Map, Draft Reward, Shop, Rest, Event, Deck & Codex/Run-End.

const ScreenRenderer = (() => {
  function drawStampButton(ctx, x, y, w, h, label, sub, fill, textColor, hitboxes, id) {
    ctx.save();
    ctx.fillStyle = 'rgba(27,25,23,0.26)';
    MatchArt.roundRectPath(ctx, x + 4, y + 4, w, h, 7);
    ctx.fill();
    MatchArt.roundRectPath(ctx, x, y, w, h, 7);
    ctx.fillStyle = fill || PALETTE.vermilion;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    MatchArt.roundRectPath(ctx, x + 4, y + 4, w - 8, h - 8, 4);
    ctx.strokeStyle = 'rgba(255,251,240,0.45)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = textColor || PALETTE.ivory;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `bold ${sub ? 17 : 18}px ${FONTS.display}`;
    ctx.fillText(label, x + w * 0.5, sub ? y + h * 0.38 : y + h * 0.5);
    if (sub) {
      ctx.font = `bold 11.5px ${FONTS.title}`;
      ctx.fillText(sub, x + w * 0.5, y + h * 0.72);
    }
    ctx.restore();
    if (hitboxes && id) hitboxes.push({ id, x, y, w, h });
  }

  function drawMapNodeIcon(ctx, type, x, y, r) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.fillStyle = PALETTE.ivory;
    if (type === 'battle') {
      MatchArt.drawIntentIcon(ctx, 'attack', 0, 0, r * 0.72);
    } else if (type === 'elite') {
      // Crowned Flame Emblem
      ctx.fillStyle = PALETTE.ochre;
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
      ctx.fillStyle = PALETTE.ochre;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.58, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `bold 14px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('$', 0, 1);
    } else if (type === 'rest') {
      MatchArt.drawMatchFlame(ctx, 0, r * 0.48, 0.46, 0.5);
    } else if (type === 'event') {
      ctx.fillStyle = PALETTE.ivory;
      ctx.font = `bold 19px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('?', 0, 1);
    } else if (type === 'boss') {
      MatchArt.drawMatchFlame(ctx, 0, r * 0.45, 0.62, 0.9);
      ctx.strokeStyle = PALETTE.ochre;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // === SCREEN 2: 3-ACT BRANCHING EXPEDITION MAP (02-map.jpg) ===
  function renderMap(ctx, run, time, hitboxes) {
    const pat = PrintTextures.get(ctx);
    BattleRenderer.drawMatchboxOuterFrame(ctx, pat, 54);
    BattleRenderer.drawTopBar(ctx, run, hitboxes);

    const viewAct = run.viewingAct || run.act;
    const map = run.maps[viewAct];
    const actDef = ACT_DEFINITIONS[viewAct - 1];
    const reachable = viewAct === run.act ? MapSystem.reachableNodeIds(map) : [];

    // Left/Main Cartography Chart Panel (x: 34..928, y: 74..664)
    ctx.save();
    MatchArt.roundRectPath(ctx, 34, 74, 894, 592, 10);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.8;
    ctx.stroke();

    // Benday halftone band behind map top
    ctx.save();
    MatchArt.roundRectPath(ctx, 36, 76, 890, 588, 9);
    ctx.clip();
    ctx.fillStyle = pat.halftoneSky;
    ctx.fillRect(36, 76, 890, 96);
    ctx.fillStyle = pat.halftoneOchreSky;
    ctx.fillRect(36, 560, 890, 104);
    ctx.restore();

    // 3-Act Switcher Tabs along top of Map Card
    for (let a = 1; a <= 3; a += 1) {
      const def = ACT_DEFINITIONS[a - 1];
      const tx = 48 + (a - 1) * 290;
      const active = a === viewAct;
      const cleared = a < run.act;
      MatchArt.roundRectPath(ctx, tx, 86, 276, 38, 6);
      ctx.fillStyle = active ? PALETTE.vermilion : cleared ? PALETTE.green : PALETTE.stock;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.fillStyle = active || cleared ? PALETTE.ivory : PALETTE.ink;
      ctx.font = `bold 14.5px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const badge = cleared ? ' ✓' : a === run.act ? ' ●' : '';
      ctx.fillText(`ACT ${def.roman}: ${def.name}${badge}`, tx + 138, 105);
      if (hitboxes) hitboxes.push({ id: `map_act_${a}`, act: a, x: tx, y: 86, w: 276, h: 38 });
    }

    // Horizontal Left-to-Right 15-Floor Branching Route Chart (reads like a vintage 1934 Railway/Factory Line!)
    const chartLeft = 82;
    const chartRight = 876;
    const chartTop = 166;
    const chartBottom = 612;
    const nodePos = (node) => {
      const fx = chartLeft + ((node.floor - 1) / 14) * (chartRight - chartLeft);
      const fy = node.type === 'boss'
        ? (chartTop + chartBottom) * 0.5
        : chartTop + (node.lane / 3.0) * (chartBottom - chartTop);
      return { x: fx, y: fy };
    };

    // Subtle floor grid ticks & labels (Floor 1 -> 5 -> 8 -> 12 -> BOSS 15)
    ctx.strokeStyle = 'rgba(125,68,43,0.20)';
    ctx.lineWidth = 1.2;
    for (let f = 1; f <= 15; f += 1) {
      const gx = chartLeft + ((f - 1) / 14) * (chartRight - chartLeft);
      ctx.beginPath();
      ctx.moveTo(gx, 146);
      ctx.lineTo(gx, 632);
      ctx.stroke();
      if (f === 1 || f === 5 || f === 8 || f === 12 || f === 15) {
        ctx.fillStyle = f === 15 ? PALETTE.vermilion : PALETTE.rust;
        ctx.font = `bold 12px ${FONTS.title}`;
        ctx.textAlign = 'center';
        ctx.fillText(f === 15 ? 'BOSS' : `F${f}`, gx, 140);
        ctx.fillText(f === 15 ? 'ROOM 15' : `R${f}`, gx, 646);
      }
    }

    // Draw Connecting Ink Roads (visited path highlighted in bold Vermilion!)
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
          ctx.lineWidth = 5;
          ctx.setLineDash([]);
        } else if (isNextEdge) {
          ctx.strokeStyle = PALETTE.ochreDark;
          ctx.lineWidth = 4.2;
          ctx.setLineDash([8, 5]);
        } else {
          ctx.strokeStyle = 'rgba(27,25,23,0.34)';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([4, 4]);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    // Draw All Typed Matchbox Stamp Nodes
    for (const node of map.nodes) {
      const pos = nodePos(node);
      const meta = MapSystem.NODE_META[node.type];
      const isCurrent = node.id === map.currentNodeId;
      const isReachable = reachable.includes(node.id);
      const isVisited = visitedSet.has(node.id);
      const r = node.type === 'boss' ? 30 : isReachable || isCurrent ? 21 : 17;

      // Pulsing golden halo on reachable next rooms!
      if (isReachable) {
        const pulse = 5 + Math.sin(time * 5) * 3;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, r + pulse, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(235,180,40,0.45)';
        ctx.fill();
        ctx.strokeStyle = PALETTE.vermilion;
        ctx.lineWidth = 2.6;
        ctx.stroke();
      }
      if (isCurrent) {
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, r + 6, 0, Math.PI * 2);
        ctx.fillStyle = '#FFE070';
        ctx.fill();
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 2.4;
        ctx.stroke();
      }

      // Node Stamp Circle
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
      ctx.fillStyle = isVisited && !isCurrent ? '#C9BEAA' : meta.color;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = isCurrent || isReachable ? 3 : 2.2;
      ctx.stroke();

      drawMapNodeIcon(ctx, node.type, pos.x, pos.y, r);

      if (isCurrent) {
        MatchArt.roundRectPath(ctx, pos.x - 28, pos.y - r - 24, 56, 18, 4);
        ctx.fillStyle = PALETTE.ink;
        ctx.fill();
        ctx.fillStyle = '#FFE070';
        ctx.font = `bold 11px ${FONTS.display}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('YOU', pos.x, pos.y - r - 15);
      }

      if (isReachable && hitboxes) {
        hitboxes.push({ id: `map_node_${node.id}`, nodeId: node.id, x: pos.x - r - 6, y: pos.y - r - 6, w: (r + 6) * 2, h: (r + 6) * 2 });
      }
    }
    ctx.restore();

    // Right Sidebar Panel: Expedition Legend, Next-Room Preview & Act Boss Silhouette (x: 944..1246, y: 74..666)
    ctx.save();
    MatchArt.roundRectPath(ctx, 944, 74, 302, 592, 10);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.8;
    ctx.stroke();

    // Sidebar Header Banner
    MatchArt.roundRectPath(ctx, 956, 86, 278, 44, 6);
    ctx.fillStyle = PALETTE.blue;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = PALETTE.ivory;
    ctx.font = `bold 18px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('EXPEDITION CHART', 1095, 102);
    ctx.fillStyle = PALETTE.ochreLight;
    ctx.font = `bold 11.5px ${FONTS.title}`;
    ctx.fillText(`${actDef.subtitle.toUpperCase()}`, 1095, 120);

    // Typed Node Legend (6 Rooms)
    const types = ['battle', 'elite', 'shop', 'rest', 'event', 'boss'];
    for (let i = 0; i < types.length; i += 1) {
      const t = types[i];
      const meta = MapSystem.NODE_META[t];
      const ly = 152 + i * 36;
      ctx.beginPath();
      ctx.arc(978, ly, 13, 0, Math.PI * 2);
      ctx.fillStyle = meta.color;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2;
      ctx.stroke();
      drawMapNodeIcon(ctx, t, 978, ly, 13);

      ctx.textAlign = 'left';
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `bold 13.5px ${FONTS.display}`;
      ctx.fillText(meta.label, 1002, ly - 5);
      ctx.fillStyle = PALETTE.soot;
      ctx.font = `bold 10.6px ${FONTS.body}`;
      ctx.fillText(meta.hint, 1002, ly + 10);
    }

    // Act Boss Preview Box
    const bossDef = ENEMY_BY_ID[map.bossId] || BOSS_CATALOG[0];
    MatchArt.roundRectPath(ctx, 956, 372, 278, 198, 8);
    ctx.fillStyle = PALETTE.stock;
    ctx.fill();
    ctx.strokeStyle = PALETTE.vermilion;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.fillStyle = PALETTE.vermilion;
    ctx.font = `bold 12px ${FONTS.title}`;
    ctx.textAlign = 'center';
    ctx.fillText(`ACT ${actDef.roman} BOSS SUMMIT (ROOM 15)`, 1095, 390);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 17px ${FONTS.display}`;
    ctx.fillText(bossDef.name.toUpperCase(), 1095, 412);

    MatchArt.drawEnemyRig(ctx, bossDef.rig, 1095, 496, { scale: 0.62, tint: bossDef.tint, phase: 0.2 }, pat, time);
    ctx.fillStyle = PALETTE.rustDark;
    ctx.font = `bold 13px ${FONTS.title}`;
    ctx.fillText(`HP: ${Math.round(bossDef.hp * run.ascension.foeHpMult)}  ·  ${run.ascension.name}`, 1095, 556);

    // Quick Action CTA Button to enter first reachable room
    if (reachable.length > 0) {
      const nextNode = map.byId[reachable[0]];
      const nMeta = MapSystem.NODE_META[nextNode.type];
      drawStampButton(
        ctx,
        956,
        584,
        278,
        66,
        `ENTER ROOM ${nextNode.floor}: ${nMeta.label}`,
        'CLICK ANY PULSING NODE OR PRESS [SPACE]',
        PALETTE.vermilion,
        '#FFFFFF',
        hitboxes,
        `map_node_${nextNode.id}`
      );
    }
    ctx.restore();

    BattleRenderer.drawBottomColophon(
      ctx,
      '[CLICK NODE] TRAVEL ROOM   ·   [1-3] VIEW ACT I-III   ·   [SPACE] ADVANCE   ·   [D] DECK'
    );
    ctx.fillStyle = pat.tooth;
    ctx.fillRect(0, 0, 1280, 720);
  }

  // === SCREEN 3: POST-BATTLE DRAFT & SYNERGY WORKBENCH (03-reward.jpg) ===
  function renderReward(ctx, run, time, hitboxes) {
    const pat = PrintTextures.get(ctx);
    const reward = run.reward;
    if (!reward) return;

    BattleRenderer.drawMatchboxOuterFrame(ctx, pat, 54);
    BattleRenderer.drawTopBar(ctx, run, hitboxes);

    // Top Victory Banner inside frame
    ctx.save();
    MatchArt.roundRectPath(ctx, 38, 74, 1204, 72, 8);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    MatchArt.roundRectPath(ctx, 48, 84, 340, 52, 6);
    ctx.fillStyle = PALETTE.vermilion;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 22px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(reward.encounterKind === 'elite' ? 'ELITE CLEARED — DRAFT 1 OF 3' : 'VICTORY — DRAFT 1 OF 3 CARDS', 218, 102);
    ctx.fillStyle = '#FFE070';
    ctx.font = `bold 12px ${FONTS.title}`;
    ctx.fillText(`EARNED +${reward.goldGain} GOLD  ·  PICK A SYNERGY CARD`, 218, 124);

    // Deck Archetype Tally Pills (shows how deck is shaping up!)
    const counts = RunSystem.countDeckArchetypes(run.deck);
    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 13px ${FONTS.title}`;
    ctx.fillText('CURRENT DECK COMPOSITION:', 412, 97);
    const pills = [
      { label: `STRIKE CHAIN: ${counts.strike}`, col: PALETTE.vermilion },
      { label: `PHOSPHOR FLARE: ${counts.flare}`, col: PALETTE.ochreDark },
      { label: `TIN & FLINT: ${counts.flint}`, col: PALETTE.blue },
      { label: `TOTAL: ${run.deck.length} CARDS`, col: PALETTE.ink },
    ];
    let px = 412;
    for (const p of pills) {
      ctx.font = `bold 13px ${FONTS.display}`;
      const pw = ctx.measureText(p.label).width + 24;
      MatchArt.roundRectPath(ctx, px, 108, pw, 26, 5);
      ctx.fillStyle = p.col;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = PALETTE.ivory;
      ctx.textAlign = 'center';
      ctx.fillText(p.label, px + pw * 0.5, 121.5);
      px += pw + 10;
    }
    ctx.restore();

    // Center Showcase: 3 Enlarged Matchbox-Label Draft Cards with EXPLICIT DECK SYNERGY RIBBONS!
    const dummyCombat = { isDraftPreview: true, strikerNotches: 3, hero: { spark: 0, block: 10, weak: 0 }, relicIds: run.relics.map((r) => r.id), hand: [] };
    const cardCenters = [265, 640, 1015];
    for (let i = 0; i < reward.cards.length; i += 1) {
      const card = reward.cards[i];
      const cx = cardCenters[i];
      const cy = 310;
      const lines = StrikerMechanic.formatCardLines(dummyCombat, card, null);
      const isPicked = reward.cardPicked && reward.pickedId === card.id;

      // Backdrop pedestal plaque for each reward slot
      MatchArt.roundRectPath(ctx, cx - 154, 160, 308, 378, 10);
      ctx.fillStyle = isPicked ? '#FBF0D2' : PALETTE.stock;
      ctx.fill();
      ctx.strokeStyle = isPicked ? PALETTE.vermilion : PALETTE.ink;
      ctx.lineWidth = isPicked ? 3.2 : 2.2;
      ctx.stroke();

      BattleRenderer.drawCard(ctx, card, cx, cy, 0, i === 0 && !reward.cardPicked, pat, time, {
        scale: 1.32,
        lines,
        playable: true,
      });

      // Bold SYNERGY CALLOUT RIBBON directly beneath each card!
      MatchArt.roundRectPath(ctx, cx - 142, 464, 284, 34, 5);
      ctx.fillStyle = '#FFE070';
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `bold 12px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`★ ${card.synergy}`, cx, 481.5);

      // Keycap pick strip
      MatchArt.roundRectPath(ctx, cx - 86, 504, 172, 24, 4);
      ctx.fillStyle = reward.cardPicked ? PALETTE.green : PALETTE.ink;
      ctx.fill();
      ctx.fillStyle = PALETTE.ivory;
      ctx.font = `bold 12.5px ${FONTS.title}`;
      ctx.fillText(isPicked ? 'ADDED TO DECK ✓' : `[${i + 1}] DRAFT THIS CARD`, cx, 516.5);

      if (hitboxes && !reward.cardPicked) {
        hitboxes.push({ id: `reward_card_${i}`, index: i, x: cx - 154, y: 160, w: 308, h: 378 });
      }
    }

    // Bottom Tray: Bonus Relic Pickup + Reroll + Skip/Continue
    MatchArt.roundRectPath(ctx, 38, 554, 1204, 106, 8);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    if (reward.bonusRelic) {
      const rel = reward.bonusRelic;
      MatchArt.roundRectPath(ctx, 56, 568, 540, 78, 7);
      ctx.fillStyle = reward.relicClaimed ? '#E1EFE8' : '#FBF0D2';
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      MatchArt.drawRelicIcon(ctx, rel.icon, 100, 607, 48);
      ctx.textAlign = 'left';
      ctx.fillStyle = PALETTE.vermilion;
      ctx.font = `bold 12px ${FONTS.title}`;
      ctx.fillText(reward.relicClaimed ? 'ELITE RELIC CLAIMED ✓' : 'BONUS ELITE RELIC — CLICK TO CLAIM!', 138, 586);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `bold 18px ${FONTS.display}`;
      ctx.fillText(`${rel.name.toUpperCase()} (${rel.rarity.toUpperCase()})`, 138, 608);
      ctx.fillStyle = PALETTE.soot;
      ctx.font = `bold 13px ${FONTS.body}`;
      ctx.fillText(rel.desc, 138, 629);
      if (hitboxes && !reward.relicClaimed) {
        hitboxes.push({ id: 'reward_relic', x: 56, y: 568, w: 540, h: 78 });
      }
    } else {
      ctx.textAlign = 'left';
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `bold 17px ${FONTS.display}`;
      ctx.fillText('MATCHBOOK PRESS REWARD TABLE', 64, 594);
      ctx.fillStyle = PALETTE.soot;
      ctx.font = `bold 13.5px ${FONTS.body}`;
      ctx.fillText('Every drafted card immediately joins your draw pile for the remaining rooms.', 64, 620);
    }

    drawStampButton(
      ctx,
      628,
      574,
      200,
      66,
      `[R] REROLL (${reward.rerollCost}G)`,
      `GOLD: ${run.gold}G`,
      run.gold >= reward.rerollCost && !reward.cardPicked ? PALETTE.blue : PALETTE.soot,
      PALETTE.ivory,
      hitboxes,
      'reward_reroll'
    );
    drawStampButton(
      ctx,
      848,
      574,
      180,
      66,
      '[S] SKIP (+15G)',
      'KEEP DECK SLIM',
      PALETTE.green,
      PALETTE.ivory,
      hitboxes,
      'reward_skip'
    );
    drawStampButton(
      ctx,
      1044,
      574,
      182,
      66,
      'MAP →',
      '[SPACE] CONTINUE',
      PALETTE.vermilion,
      '#FFFFFF',
      hitboxes,
      'reward_continue'
    );

    BattleRenderer.drawBottomColophon(
      ctx,
      '[1-3] PICK CARD   ·   [CLICK RELIC] CLAIM   ·   [R] REROLL   ·   [S] SKIP (+15G)   ·   [SPACE] MAP'
    );
    ctx.fillStyle = pat.tooth;
    ctx.fillRect(0, 0, 1280, 720);
  }

  // === SCREEN 4: RUN END SUMMARY + FINAL DECK + CODEX ARCHIVE (04-codex-runend.jpg) ===
  function renderRunEndOrCodex(ctx, run, time, hitboxes) {
    const pat = PrintTextures.get(ctx);
    const isVictory = run.screen === 'victory';
    const isDefeat = run.screen === 'gameover';
    const isDeckView = run.screen === 'deck';

    BattleRenderer.drawMatchboxOuterFrame(ctx, pat, 54);
    BattleRenderer.drawTopBar(ctx, run, hitboxes);

    // Top Broadsheet Headline Banner
    MatchArt.roundRectPath(ctx, 36, 72, 1208, 76, 8);
    ctx.fillStyle = isVictory ? PALETTE.vermilion : isDefeat ? PALETTE.ink : PALETTE.blue;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.8;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFE070';
    ctx.font = `bold 13px ${FONTS.title}`;
    ctx.fillText(
      isVictory ? 'GRAND PHILLUMENY CHAMPION · ALL 3 ACTS CLEARED!' : isDefeat ? 'MATCH EXTINGUISHED · RUN SUMMARY' : 'ACTIVE DECK & PHILLUMENY CODEX',
      58,
      94
    );
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold 30px ${FONTS.display}`;
    const score = RunSystem.computeRunScore(run);
    ctx.fillText(
      isVictory ? `RUN VICTORY — SCORE ${score}` : isDefeat ? `RUN ENDED (ACT ${run.act} · ROOM ${run.room}) — SCORE ${score}` : `DECK (${run.deck.length} CARDS) & CODEX ARCHIVE`,
      58,
      124
    );

    if (isDeckView) {
      drawStampButton(ctx, 1020, 84, 206, 52, '[ESC / D] BACK', 'RETURN TO GAME', '#FFE070', PALETTE.ink, hitboxes, 'close_deck');
    } else {
      drawStampButton(ctx, 816, 84, 198, 52, '[R] NEW RUN', 'FRESH SEED', '#FFE070', PALETTE.ink, hitboxes, 'new_run');
      drawStampButton(ctx, 1028, 84, 198, 52, 'DAILY SEED', MatchRNG.dailySeedCode(), PALETTE.ivory, PALETTE.ink, hitboxes, 'daily_run');
    }

    // Left Column: Run Ledger & Unlocks Plaque (x: 36..522, y: 162..664)
    MatchArt.roundRectPath(ctx, 36, 162, 486, 502, 10);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.fillStyle = PALETTE.blue;
    ctx.fillRect(46, 174, 466, 32);
    ctx.fillStyle = PALETTE.ivory;
    ctx.font = `bold 16px ${FONTS.display}`;
    ctx.textAlign = 'left';
    ctx.fillText('FACTORY RUN LEDGER', 60, 191);

    const stats = [
      ['ACT & FLOOR REACHED', `ACT ${ACT_DEFINITIONS[run.act - 1].roman} · ROOM ${run.room} / 15`],
      ['PROOF DIFFICULTY', run.ascension.name],
      ['BATTLES / ELITES / BOSSES', `${run.battlesWon} W · ${run.elitesWon} ELITES · ${run.bossesSlain} BOSSES`],
      ['PHOSPHOR FLARES TRIGGERED', `${run.flaresTriggered} FLARES`],
      ['TOTAL / PEAK SINGLE HIT', `${run.totalDamage} DMG · PEAK ${run.bestTurnHit} DMG`],
      ['TURNS PLAYED & GOLD', `${run.turnsPlayed} TURNS · ${run.gold} GOLD`],
      ['RUN SEED', run.seed],
    ];
    for (let i = 0; i < stats.length; i += 1) {
      const sy = 224 + i * 33;
      if (i % 2 === 0) {
        ctx.fillStyle = 'rgba(222,202,164,0.35)';
        ctx.fillRect(48, sy - 13, 462, 28);
      }
      ctx.textAlign = 'left';
      ctx.fillStyle = PALETTE.soot;
      ctx.font = `bold 13px ${FONTS.title}`;
      ctx.fillText(stats[i][0], 58, sy);
      ctx.textAlign = 'right';
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `bold 14.5px ${FONTS.display}`;
      ctx.fillText(stats[i][1], 500, sy);
    }

    // Unlocks Earned Box
    MatchArt.roundRectPath(ctx, 48, 462, 462, 186, 8);
    ctx.fillStyle = '#FBF0D2';
    ctx.fill();
    ctx.strokeStyle = PALETTE.ochreDark;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = PALETTE.vermilion;
    ctx.font = `bold 15px ${FONTS.display}`;
    ctx.fillText('★  UNLOCKS & PRESTIGE SEALS', 64, 486);

    const unlocks = run.unlocksEarned.length > 0
      ? run.unlocksEarned
      : [`ASCENSION LEVEL ${run.codex.unlockedAscension + 1} READY`, `BEST RUN SCORE: ${Math.max(score, run.codex.bestScore)}`, `TOTAL WINS: ${run.codex.runsWon} / ${run.codex.runsPlayed} RUNS`];
    for (let i = 0; i < unlocks.length; i += 1) {
      const uy = 522 + i * 38;
      MatchArt.roundRectPath(ctx, 64, uy - 15, 430, 30, 5);
      ctx.fillStyle = PALETTE.ivory;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `bold 13.5px ${FONTS.title}`;
      ctx.fillText(`✦  ${unlocks[i]}`, 78, uy);
    }

    // Right Column Top: Final Deck Visual Strip Gallery (x: 540..1244, y: 162..430)
    MatchArt.roundRectPath(ctx, 540, 162, 704, 268, 10);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.fillStyle = PALETTE.vermilion;
    ctx.fillRect(550, 174, 684, 32);
    ctx.fillStyle = PALETTE.ivory;
    ctx.font = `bold 16px ${FONTS.display}`;
    ctx.textAlign = 'left';
    const archCounts = RunSystem.countDeckArchetypes(run.deck);
    ctx.fillText(`FINAL DECK LIST (${run.deck.length} CARDS)  —  STRIKE ${archCounts.strike} · FLARE ${archCounts.flare} · FLINT ${archCounts.flint}`, 564, 191);

    // Group deck cards by id with quantities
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
      const gy = 213 + row * (cellH + 4);
      const arch = ARCHETYPE_COLORS[item.def.archetype] || ARCHETYPE_COLORS.strike;

      MatchArt.roundRectPath(ctx, gx, gy, cellW, cellH, 4);
      ctx.fillStyle = arch.tint;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Cost pill
      ctx.fillStyle = item.def.cost === 0 ? PALETTE.green : PALETTE.ochre;
      ctx.fillRect(gx + 3, gy + 3, 21, cellH - 6);
      ctx.fillStyle = item.def.cost === 0 ? PALETTE.ivory : PALETTE.ink;
      ctx.font = `bold 12.5px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.fillText(String(item.def.cost), gx + 13.5, gy + cellH * 0.5 + 1);

      // Card name
      ctx.textAlign = 'left';
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `bold 12px ${FONTS.title}`;
      const nm = item.upgraded ? `${item.def.name}+` : item.def.name;
      ctx.fillText(nm.slice(0, 18), gx + 30, gy + cellH * 0.5 + 1);

      // Qty badge
      ctx.textAlign = 'right';
      ctx.fillStyle = arch.dark;
      ctx.font = `bold 12.5px ${FONTS.display}`;
      ctx.fillText(`×${item.qty}`, gx + cellW - 8, gy + cellH * 0.5 + 1);
    }

    // Right Column Bottom: PHILLUMENY CODEX DISCOVERY METERS (x: 540..1244, y: 444..664)
    MatchArt.roundRectPath(ctx, 540, 444, 704, 220, 10);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.fillStyle = PALETTE.green;
    ctx.fillRect(550, 456, 684, 32);
    ctx.fillStyle = PALETTE.ivory;
    ctx.font = `bold 16px ${FONTS.display}`;
    ctx.textAlign = 'left';
    ctx.fillText('PHILLUMENY CODEX — DISCOVERED CONTENT ARCHIVE', 564, 473);

    const codex = run.codex;
    const rows = [
      { label: 'CARDS DISCOVERED', cur: codex.cards.length, max: CARD_CATALOG.length, col: PALETTE.vermilion },
      { label: 'RELICS DISCOVERED', cur: codex.relics.length, max: RELIC_CATALOG.length, col: PALETTE.ochreDark },
      { label: 'FOES ENCOUNTERED', cur: codex.foes.length, max: ENEMY_CATALOG.length, col: PALETTE.blue },
      { label: 'ACT BOSSES FACED', cur: codex.bosses.length, max: BOSS_CATALOG.length, col: PALETTE.rust },
      { label: 'EVENTS EXPERIENCED', cur: codex.events.length, max: EVENT_CATALOG.length, col: PALETTE.green },
      { label: 'ACTS CONQUERED', cur: codex.actsCleared.length, max: ACT_DEFINITIONS.length, col: PALETTE.ink },
    ];
    for (let i = 0; i < rows.length; i += 1) {
      const r = rows[i];
      const col = i % 2;
      const row = Math.floor(i / 2);
      const rx = 558 + col * 340;
      const ry = 504 + row * 50;
      ctx.textAlign = 'left';
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `bold 12.5px ${FONTS.title}`;
      ctx.fillText(r.label, rx, ry);
      ctx.textAlign = 'right';
      ctx.fillStyle = r.col;
      ctx.font = `bold 15px ${FONTS.display}`;
      ctx.fillText(`${r.cur} / ${r.max}`, rx + 322, ry);

      // Progress bar
      MatchArt.roundRectPath(ctx, rx, ry + 11, 322, 16, 4);
      ctx.fillStyle = PALETTE.stockDark;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.6;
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
        ? '[ESC / D] RETURN TO RUN   ·   ALL 66 CARDS & 30 RELICS TRACKED IN CODEX'
        : '[R] START NEW RUN   ·   [CLICK DAILY SEED] PLAY TODAY’S SEED   ·   [1-3] PROOF ASCENSION'
    );
    ctx.fillStyle = pat.tooth;
    ctx.fillRect(0, 0, 1280, 720);
  }

  // === SHOP, REST, EVENT & TITLE SCREENS (Full Interactive Playability!) ===
  function renderShop(ctx, run, time, hitboxes) {
    const pat = PrintTextures.get(ctx);
    const shop = run.shop;
    BattleRenderer.drawMatchboxOuterFrame(ctx, pat, 54);
    BattleRenderer.drawTopBar(ctx, run, hitboxes);

    MatchArt.roundRectPath(ctx, 38, 76, 1204, 62, 8);
    ctx.fillStyle = PALETTE.ochre;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 24px ${FONTS.display}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`KIOSK MERCHANT — GOLD: ${run.gold} G`, 60, 108);
    drawStampButton(ctx, 1044, 84, 184, 46, '[ESC] LEAVE', null, PALETTE.vermilion, '#FFFFFF', hitboxes, 'leave_room');

    const dummyCombat = { strikerNotches: 3, hero: { spark: 0, block: 10, weak: 0 }, relicIds: run.relics.map((r) => r.id), hand: [] };
    for (let i = 0; i < shop.cards.length; i += 1) {
      const c = shop.cards[i];
      const cx = 190 + i * 240;
      const lines = StrikerMechanic.formatCardLines(dummyCombat, c, null);
      BattleRenderer.drawCard(ctx, c, cx, 290, 0, false, pat, time, { lines, playable: !c.sold && run.gold >= c.price });
      drawStampButton(
        ctx,
        cx - 72,
        410,
        144,
        42,
        c.sold ? 'SOLD ✓' : `BUY ${c.price}G`,
        null,
        c.sold ? PALETTE.soot : run.gold >= c.price ? PALETTE.blue : PALETTE.sootLight,
        PALETTE.ivory,
        hitboxes,
        c.sold ? null : `shop_card_${i}`
      );
    }

    if (shop.relic) {
      MatchArt.roundRectPath(ctx, 1020, 178, 214, 274, 8);
      ctx.fillStyle = PALETTE.ivory;
      ctx.fill();
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      MatchArt.drawRelicIcon(ctx, shop.relic.icon, 1127, 236, 56);
      ctx.fillStyle = PALETTE.ink;
      ctx.font = `bold 15px ${FONTS.display}`;
      ctx.textAlign = 'center';
      ctx.fillText(shop.relic.name.toUpperCase(), 1127, 286);
      ctx.font = `bold 12px ${FONTS.body}`;
      ctx.fillText(shop.relic.desc.slice(0, 30), 1127, 314);
      ctx.fillText(shop.relic.desc.slice(30, 60), 1127, 332);
      drawStampButton(
        ctx,
        1044,
        396,
        166,
        44,
        shop.relic.sold ? 'SOLD ✓' : `BUY ${shop.relic.price}G`,
        null,
        shop.relic.sold ? PALETTE.soot : PALETTE.vermilion,
        PALETTE.ivory,
        hitboxes,
        shop.relic.sold ? null : 'shop_relic'
      );
    }

    drawStampButton(
      ctx,
      380,
      540,
      520,
      72,
      shop.removed ? 'CARD PURGED ✓' : `TRIM 1 STARTER / CURSE CARD (${shop.removePrice}G)`,
      'KEEP YOUR MATCHBOOK LEAN & CONSISTENT',
      shop.removed ? PALETTE.soot : PALETTE.green,
      PALETTE.ivory,
      hitboxes,
      shop.removed ? null : 'shop_remove'
    );

    BattleRenderer.drawBottomColophon(ctx, '[CLICK] BUY CARD / RELIC / TRIM   ·   [ESC] RETURN TO MAP');
    ctx.fillStyle = pat.tooth;
    ctx.fillRect(0, 0, 1280, 720);
  }

  function renderRest(ctx, run, time, hitboxes) {
    const pat = PrintTextures.get(ctx);
    BattleRenderer.drawMatchboxOuterFrame(ctx, pat, 54);
    BattleRenderer.drawTopBar(ctx, run, hitboxes);

    MatchArt.roundRectPath(ctx, 180, 110, 920, 520, 12);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.stroke();

    MatchArt.drawMatchFlame(ctx, 640, 260, 1.5, time * 4);
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 32px ${FONTS.display}`;
    ctx.textAlign = 'center';
    ctx.fillText('PRESS WORKSHOP REST SITE', 640, 318);
    ctx.fillStyle = PALETTE.soot;
    ctx.font = `bold 16px ${FONTS.body}`;
    ctx.fillText(`Current HP: ${run.hp} / ${run.maxHp}  ·  Choose one preparation before moving onward`, 640, 354);

    const healAmt = Math.round(run.maxHp * 0.35);
    drawStampButton(ctx, 250, 412, 350, 130, `[1] REST & HEAL (+${healAmt} HP)`, 'WARM BY THE BRAZIER', PALETTE.green, PALETTE.ivory, hitboxes, 'rest_heal');
    drawStampButton(ctx, 680, 412, 350, 130, '[2] RE-PRESS A CARD (+3 POWER)', 'UPGRADE A DECK CARD', PALETTE.vermilion, '#FFFFFF', hitboxes, 'rest_upgrade');

    BattleRenderer.drawBottomColophon(ctx, '[1] HEAL HP   ·   [2] UPGRADE CARD');
    ctx.fillStyle = pat.tooth;
    ctx.fillRect(0, 0, 1280, 720);
  }

  function renderEvent(ctx, run, time, hitboxes) {
    const pat = PrintTextures.get(ctx);
    const ev = run.activeEvent;
    if (!ev) return;
    BattleRenderer.drawMatchboxOuterFrame(ctx, pat, 54);
    BattleRenderer.drawTopBar(ctx, run, hitboxes);

    MatchArt.roundRectPath(ctx, 160, 102, 960, 540, 12);
    ctx.fillStyle = PALETTE.ivory;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 3;
    ctx.stroke();

    MatchArt.roundRectPath(ctx, 184, 124, 912, 66, 6);
    ctx.fillStyle = PALETTE.blue;
    ctx.fill();
    ctx.fillStyle = PALETTE.ochreLight;
    ctx.font = `bold 12px ${FONTS.title}`;
    ctx.textAlign = 'left';
    ctx.fillText('WORKSHOP EVENT', 208, 144);
    ctx.fillStyle = PALETTE.ivory;
    ctx.font = `bold 26px ${FONTS.display}`;
    ctx.fillText(ev.title.toUpperCase(), 208, 170);

    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 18px ${FONTS.body}`;
    ctx.fillText(ev.body, 208, 240);

    for (let i = 0; i < ev.choices.length; i += 1) {
      const ch = ev.choices[i];
      const cy = 304 + i * 96;
      const canAfford = !(ch.goldDelta && ch.goldDelta < 0 && run.gold < -ch.goldDelta);
      drawStampButton(
        ctx,
        208,
        cy,
        864,
        76,
        `[${i + 1}] ${ch.label}`,
        ch.desc,
        canAfford ? (i === 0 ? PALETTE.vermilion : i === 1 ? PALETTE.blue : PALETTE.green) : PALETTE.soot,
        PALETTE.ivory,
        hitboxes,
        canAfford ? `event_choice_${i}` : null
      );
    }

    BattleRenderer.drawBottomColophon(ctx, '[1-3] CHOOSE EVENT OUTCOME');
    ctx.fillStyle = pat.tooth;
    ctx.fillRect(0, 0, 1280, 720);
  }

  return { renderMap, renderReward, renderRunEndOrCodex, renderShop, renderRest, renderEvent };
})();
