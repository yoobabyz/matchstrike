// MATCHSTRIKE Main Application Loop, Fixed Timestep & Deterministic Shot Replay Harness.

class MatchstrikeGame {
  constructor() {
    this.activeRun = null;
    this.activeHitboxes = [];
  }

  renderFrame(ctx, run, time) {
    this.activeHitboxes = [];
    if (run.screen === 'battle') {
      BattleRenderer.render(ctx, run, time, this.activeHitboxes);
    } else if (run.screen === 'map') {
      ScreenRenderer.renderMap(ctx, run, time, this.activeHitboxes);
    } else if (run.screen === 'reward') {
      ScreenRenderer.renderReward(ctx, run, time, this.activeHitboxes);
    } else if (run.screen === 'shop') {
      ScreenRenderer.renderShop(ctx, run, time, this.activeHitboxes);
    } else if (run.screen === 'rest') {
      ScreenRenderer.renderRest(ctx, run, time, this.activeHitboxes);
    } else if (run.screen === 'event') {
      ScreenRenderer.renderEvent(ctx, run, time, this.activeHitboxes);
    } else {
      ScreenRenderer.renderRunEndOrCodex(ctx, run, time, this.activeHitboxes);
    }
  }

  start() {
    const canvas = document.getElementById('game-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const params = new URLSearchParams(window.location.search);
    const shot = params.get('shot');
    const seed = params.get('seed') || 'MS-1934';
    const classId = params.get('class') || 'matchmaker';

    if (shot) {
      this.activeRun = RunSystem.buildShowcaseRun(shot);
      this.renderFrame(ctx, this.activeRun, 0.8);
      window.__MATCHSTRIKE_READY__ = true;
      window.__MATCHSTRIKE__ = { getRun: () => this.activeRun };
      return;
    }

    this.activeRun = RunSystem.createRun(seed, 0, classId);
    const firstNodes = MapSystem.reachableNodeIds(this.activeRun.maps[1]);
    if (params.get('start') !== 'map' && firstNodes.length > 0) {
      RunSystem.enterMapNode(this.activeRun, firstNodes[0]);
    }

    InputController.attach(
      canvas,
      () => this.activeRun,
      (nextRun) => {
        this.activeRun = nextRun;
      },
      () => this.activeHitboxes
    );

    window.__MATCHSTRIKE__ = { getRun: () => this.activeRun };
    window.__MATCHSTRIKE_READY__ = true;

    let lastTs = null;
    let simTime = 0;
    const tick = (ts) => {
      if (lastTs === null) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      simTime += dt;
      if (this.activeRun && this.activeRun.combat) {
        CombatSystem.updateVisuals(this.activeRun.combat, dt);
      }
      this.renderFrame(ctx, this.activeRun, simTime);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}

const MatchstrikeApp = new MatchstrikeGame();
window.addEventListener('DOMContentLoaded', () => MatchstrikeApp.start());
