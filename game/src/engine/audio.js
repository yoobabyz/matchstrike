// Offline Web Audio Synthesizer for MATCHSTRIKE (match strike hiss, flare blast, tin shield, backfire).

class MatchAudioSynth {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        try {
          this.ctx = new Ctx();
        } catch {
          this.ctx = null;
        }
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playNoise(duration, filterFreq, gainPeak, q) {
    const ac = this.ensureContext();
    if (!ac) return;
    const len = Math.floor(ac.sampleRate * duration);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq;
    filter.Q.value = q || 1.4;
    const gain = ac.createGain();
    gain.gain.setValueAtTime(gainPeak, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start();
  }

  playTone(type, startFreq, endFreq, duration, gainPeak) {
    const ac = this.ensureContext();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), ac.currentTime + duration);
    gain.gain.setValueAtTime(gainPeak, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + duration + 0.01);
  }

  play(kind) {
    if (this.muted) return;
    if (kind === 'strike') {
      this.playNoise(0.11, 2400, 0.14, 1.8);
      this.playTone('triangle', 520, 180, 0.12, 0.13);
    } else if (kind === 'flare') {
      this.playNoise(0.28, 950, 0.24, 0.9);
      this.playTone('sawtooth', 320, 62, 0.32, 0.16);
      this.playTone('triangle', 640, 220, 0.22, 0.12);
    } else if (kind === 'block') {
      this.playTone('square', 440, 310, 0.11, 0.09);
      this.playTone('triangle', 880, 660, 0.14, 0.08);
    } else if (kind === 'potion') {
      this.playTone('sine', 520, 880, 0.14, 0.11);
      this.playNoise(0.09, 1800, 0.08, 2.0);
    } else if (kind === 'backfire') {
      this.playNoise(0.22, 600, 0.18, 1.2);
      this.playTone('sawtooth', 170, 75, 0.24, 0.14);
    } else if (kind === 'card') {
      this.playNoise(0.05, 3200, 0.07, 2.2);
      this.playTone('sine', 420, 580, 0.05, 0.06);
    } else if (kind === 'victory') {
      this.playTone('triangle', 440, 554, 0.18, 0.11);
      setTimeout(() => this.playTone('triangle', 554, 659, 0.18, 0.11), 110);
      setTimeout(() => this.playTone('triangle', 659, 880, 0.30, 0.13), 220);
    } else {
      this.playTone('sine', 500, 620, 0.06, 0.06);
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  isMuted() {
    return this.muted;
  }
}

const MatchAudio = new MatchAudioSynth();
