// Responsive Mouse & Keyboard Controller for MATCHSTRIKE (Cards, Potions, Classes, Map, Shop, Rest & Events).

class InputHandler {
  canvasCoords(canvas, evt) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((evt.clientX - rect.left) / rect.width) * 1280,
      y: ((evt.clientY - rect.top) / rect.height) * 720,
    };
  }

  hitTest(getHitboxes, pt) {
    const boxes = getHitboxes();
    for (let i = boxes.length - 1; i >= 0; i -= 1) {
      const b = boxes[i];
      if (pt.x >= b.x && pt.x <= b.x + b.w && pt.y >= b.y && pt.y <= b.y + b.h) {
        return b;
      }
    }
    return null;
  }

  cycleHeroClass(run) {
    const curId = (run.heroClass && run.heroClass.id) || HERO_CLASSES[0].id;
    const idx = HERO_CLASSES.findIndex((c) => c.id === curId);
    run.heroClass = HERO_CLASSES[(idx + 1) % HERO_CLASSES.length];
    if (typeof MatchAudio !== 'undefined') MatchAudio.play('card');
  }

  handleAction(hit, getRun, setRun) {
    const run = getRun();
    if (!run || !hit) return;

    if (hit.id === 'nav_sfx') {
      MatchAudio.toggleMute();
      return;
    }
    if (hit.id === 'nav_deck') {
      if (run.screen === 'deck') {
        run.screen = run.prevScreen || 'map';
      } else if (run.screen !== 'victory' && run.screen !== 'gameover') {
        run.prevScreen = run.screen;
        run.screen = 'deck';
      }
      return;
    }
    if (hit.id === 'nav_map') {
      if (run.screen === 'deck') run.screen = run.prevScreen || 'map';
      else if (run.screen === 'shop' || run.screen === 'rest') run.screen = 'map';
      return;
    }

    if (run.screen === 'battle' && run.combat) {
      const combat = run.combat;
      if (hit.id === 'end_turn') {
        CombatSystem.endTurn(combat);
        if (combat.outcome) RunSystem.finalizeCombatOutcome(run);
        return;
      }
      if (hit.id.startsWith('potion_')) {
        CombatSystem.usePotion(combat, run, hit.index);
        if (combat.outcome) RunSystem.finalizeCombatOutcome(run);
        return;
      }
      if (hit.id.startsWith('card_')) {
        const idx = hit.index;
        if (!CombatSystem.canPlayCard(combat, idx)) return;
        const card = combat.hand[idx];
        if (card.target === 'self' || card.target === 'all' || combat.selectedCardIndex === idx) {
          CombatSystem.playCard(combat, idx, combat.selectedEnemyIndex);
          if (combat.outcome) RunSystem.finalizeCombatOutcome(run);
        } else {
          combat.selectedCardIndex = idx;
          MatchAudio.play('card');
        }
        return;
      }
      if (hit.id.startsWith('enemy_')) {
        combat.selectedEnemyIndex = hit.index;
        if (combat.selectedCardIndex >= 0) {
          CombatSystem.playCard(combat, combat.selectedCardIndex, hit.index);
          if (combat.outcome) RunSystem.finalizeCombatOutcome(run);
        }
        return;
      }
    }

    if (run.screen === 'map') {
      if (hit.id.startsWith('map_act_')) {
        run.viewingAct = hit.act;
        MatchAudio.play('card');
        return;
      }
      if (hit.id.startsWith('map_node_')) {
        RunSystem.enterMapNode(run, hit.nodeId);
        MatchAudio.play('card');
        return;
      }
    }

    if (run.screen === 'reward') {
      if (hit.id.startsWith('reward_card_')) {
        RunSystem.pickRewardCard(run, hit.index);
      } else if (hit.id === 'reward_relic') {
        RunSystem.claimRewardRelic(run);
      } else if (hit.id === 'reward_potion') {
        RunSystem.claimRewardPotion(run);
      } else if (hit.id === 'reward_reroll') {
        RunSystem.rerollRewardCards(run);
      } else if (hit.id === 'reward_skip' || hit.id === 'reward_continue') {
        RunSystem.skipReward(run);
      }
      return;
    }

    if (run.screen === 'shop') {
      if (hit.id === 'leave_room') run.screen = 'map';
      else if (hit.id.startsWith('shop_card_')) RunSystem.buyShopItem(run, 'card', Number(hit.id.split('_')[2]));
      else if (hit.id === 'shop_relic') RunSystem.buyShopItem(run, 'relic', 0);
      else if (hit.id === 'shop_potion') RunSystem.buyShopItem(run, 'potion', 0);
      else if (hit.id === 'shop_remove') RunSystem.buyShopItem(run, 'remove', 0);
      return;
    }

    if (run.screen === 'rest') {
      if (hit.id === 'rest_heal') RunSystem.resolveRest(run, 'heal');
      else if (hit.id === 'rest_upgrade') RunSystem.resolveRest(run, 'upgrade');
      return;
    }

    if (run.screen === 'event') {
      if (hit.id.startsWith('event_choice_')) {
        RunSystem.resolveEventChoice(run, Number(hit.id.split('_')[2]));
      }
      return;
    }

    if (run.screen === 'deck' && hit.id === 'close_deck') {
      run.screen = run.prevScreen || 'map';
      return;
    }

    if (hit.id === 'cycle_class') {
      this.cycleHeroClass(run);
      return;
    }

    const classId = (run.heroClass && run.heroClass.id) || 'matchmaker';
    if (hit.id === 'new_run') {
      const freshSeed = `MS-${Math.floor(1000 + Math.random() * 8999)}`;
      setRun(RunSystem.createRun(freshSeed, run.ascension.level, classId));
    } else if (hit.id === 'daily_run') {
      setRun(RunSystem.createRun(MatchRNG.dailySeedCode(), run.ascension.level, classId));
    }
  }

  attach(canvas, getRun, setRun, getHitboxes) {
    canvas.addEventListener('mousemove', (evt) => {
      const run = getRun();
      if (!run || run.screen !== 'battle' || !run.combat) return;
      const pt = this.canvasCoords(canvas, evt);
      const hit = this.hitTest(getHitboxes, pt);
      run.combat.hoveredCardIndex = hit && hit.id.startsWith('card_') ? hit.index : -1;
    });

    canvas.addEventListener('mousedown', (evt) => {
      if (evt.button === 2) {
        const run = getRun();
        if (run && run.combat) run.combat.selectedCardIndex = -1;
        return;
      }
      const pt = this.canvasCoords(canvas, evt);
      this.handleAction(this.hitTest(getHitboxes, pt), getRun, setRun);
    });

    canvas.addEventListener('contextmenu', (evt) => evt.preventDefault());

    window.addEventListener('keydown', (evt) => {
      const run = getRun();
      if (!run) return;
      const key = evt.key.toLowerCase();

      if (key === 's' && run.screen === 'battle') {
        MatchAudio.toggleMute();
        return;
      }
      if (key === 'd' && run.screen !== 'victory' && run.screen !== 'gameover') {
        if (run.screen === 'deck') run.screen = run.prevScreen || 'map';
        else {
          run.prevScreen = run.screen;
          run.screen = 'deck';
        }
        return;
      }
      if (key === 'escape') {
        if (run.screen === 'deck') run.screen = run.prevScreen || 'map';
        else if (run.screen === 'shop') run.screen = 'map';
        else if (run.combat) run.combat.selectedCardIndex = -1;
        return;
      }

      if (run.screen === 'battle' && run.combat) {
        const combat = run.combat;
        if (key === 'e') {
          CombatSystem.endTurn(combat);
          if (combat.outcome) RunSystem.finalizeCombatOutcome(run);
          return;
        }
        if (key === 'q') {
          CombatSystem.usePotion(combat, run, 0);
          if (combat.outcome) RunSystem.finalizeCombatOutcome(run);
          return;
        }
        if (key === 'w') {
          CombatSystem.usePotion(combat, run, 1);
          if (combat.outcome) RunSystem.finalizeCombatOutcome(run);
          return;
        }
        if (key === 'tab') {
          evt.preventDefault();
          const alive = combat.enemies.map((e, i) => (e.alive ? i : -1)).filter((i) => i >= 0);
          if (alive.length > 0) {
            const curPos = alive.indexOf(combat.selectedEnemyIndex);
            combat.selectedEnemyIndex = alive[(curPos + 1) % alive.length];
          }
          return;
        }
        const num = Number(key);
        if (num >= 1 && num <= 9 && num <= combat.hand.length) {
          const idx = num - 1;
          if (!CombatSystem.canPlayCard(combat, idx)) return;
          const card = combat.hand[idx];
          if (card.target === 'self' || card.target === 'all' || combat.selectedCardIndex === idx) {
            CombatSystem.playCard(combat, idx, combat.selectedEnemyIndex);
            if (combat.outcome) RunSystem.finalizeCombatOutcome(run);
          } else {
            combat.selectedCardIndex = idx;
            MatchAudio.play('card');
          }
        }
        return;
      }

      if (run.screen === 'map') {
        if (key === '1' || key === '2' || key === '3') {
          run.viewingAct = Number(key);
          return;
        }
        if (key === ' ' || key === 'enter') {
          const reach = MapSystem.reachableNodeIds(run.maps[run.act]);
          if (reach.length > 0) RunSystem.enterMapNode(run, reach[0]);
        }
        return;
      }

      if (run.screen === 'reward') {
        if (key === '1' || key === '2' || key === '3') RunSystem.pickRewardCard(run, Number(key) - 1);
        else if (key === 'r') RunSystem.rerollRewardCards(run);
        else if (key === 's' || key === ' ') RunSystem.skipReward(run);
        return;
      }

      if (run.screen === 'rest') {
        if (key === '1') RunSystem.resolveRest(run, 'heal');
        else if (key === '2') RunSystem.resolveRest(run, 'upgrade');
        return;
      }

      if (run.screen === 'event') {
        if (key === '1' || key === '2' || key === '3') RunSystem.resolveEventChoice(run, Number(key) - 1);
        return;
      }

      if (run.screen === 'victory' || run.screen === 'gameover') {
        if (key === 'c') {
          this.cycleHeroClass(run);
        } else if (key === 'r') {
          const classId = (run.heroClass && run.heroClass.id) || 'matchmaker';
          const freshSeed = `MS-${Math.floor(1000 + Math.random() * 8999)}`;
          setRun(RunSystem.createRun(freshSeed, run.ascension.level, classId));
        }
      }
    });
  }
}

const InputController = new InputHandler();
