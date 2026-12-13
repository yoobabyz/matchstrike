// MATCHSTRIKE Main Application Loop, Fixed Timestep & Deterministic Shot Replay Harness.

const MatchstrikeApp = (() => {
  let activeRun = null;
  let activeHitboxes = [];

  function renderFrame(ctx, run, time) {
    activeHitboxes = [];
    if (run.screen === 'battle') {
      BattleRenderer.render(ctx, run, time, activeHitboxes);
    } else if (run.screen === 'map') {
      ScreenRenderer.renderMap(ctx, run, time, activeHitboxes);
    } else if (run.screen === 'reward') {
      ScreenRenderer.renderReward(ctx, run, time, activeHitboxes);
    } else if (run.screen === 'shop') {
      ScreenRenderer.renderShop(ctx, run, time, activeHitboxes);
    } else if (run.screen === 'rest') {
      ScreenRenderer.renderRest(ctx, run, time, activeHitboxes);
    } else if (run.screen === 'event') {
      ScreenRenderer.renderEvent(ctx, run, time, activeHitboxes);
    } else {
      ScreenRenderer.renderRunEndOrCodex(ctx, run, time, activeHitboxes);
    }
  }

  function start() {
    const canvas = document.getElementById('game-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const params = new URLSearchParams(window.location.search);
    const shot = params.get('shot');
    const seed = params.get('seed') || 'MS-1934';

    if (shot) {
      activeRun = RunSystem.buildShowcaseRun(shot);
      renderFrame(ctx, activeRun, 0.8);
      window.__MATCHSTRIKE_READY__ = true;
      window.__MATCHSTRIKE__ = { getRun: () => activeRun };
      return;
    }

    // Normal playable game: start on Act I Battle (or Map via ?start=map) so player immediately sees action!
    activeRun = RunSystem.createRun(seed, 0);
    const firstNodes = MapSystem.reachableNodeIds(activeRun.maps[1]);
    if (params.get('start') !== 'map' && firstNodes.length > 0) {
      RunSystem.enterMapNode(activeRun, firstNodes[0]);
    }

    InputController.attach(
      canvas,
      () => activeRun,
      (nextRun) => {
        activeRun = nextRun;
      },
      () => activeHitboxes
    );

    window.__MATCHSTRIKE__ = { getRun: () => activeRun };
    window.__MATCHSTRIKE_READY__ = true;

    let lastTs = null;
    let simTime = 0;
    function tick(ts) {
      if (lastTs === null) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      simTime += dt;
      if (activeRun && activeRun.combat) {
        CombatSystem.updateVisuals(activeRun.combat, dt);
      }
      renderFrame(ctx, activeRun, simTime);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  window.addEventListener('DOMContentLoaded', start);
  return { start };
})();
