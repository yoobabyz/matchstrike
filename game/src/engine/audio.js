// Offline Web Audio Synthesizer for MATCHSTRIKE (zero external audio files, starts on first user input).

const MatchAudio = (() => {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    if (!ctx && typeof window !== 'undefined') {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        try {
          ctx = new Ctx();
        } catch {
          ctx = null;
        }
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playNoise(duration, filterFreq, gainPeak, q) {
    const ac = ensureContext();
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

  function playTone(type, startFreq, endFreq, duration, gainPeak) {
    const ac = ensureContext();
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

  function play(kind) {
    if (muted) return;
    if (kind === 'strike') {
      playNoise(0.11, 2400, 0.14, 1.8);
      playTone('triangle', 520, 180, 0.12, 0.13);
    } else if (kind === 'flare') {
      playNoise(0.28, 950, 0.24, 0.9);
      playTone('sawtooth', 320, 62, 0.32, 0.16);
      playTone('triangle', 640, 220, 0.22, 0.12);
    } else if (kind === 'block') {
      playTone('square', 440, 310, 0.11, 0.09);
      playTone('triangle', 880, 660, 0.14, 0.08);
    } else if (kind === 'backfire') {
      playNoise(0.22, 600, 0.18, 1.2);
      playTone('sawtooth', 170, 75, 0.24, 0.14);
    } else if (kind === 'card') {
      playNoise(0.05, 3200, 0.07, 2.2);
      playTone('sine', 420, 580, 0.05, 0.06);
    } else if (kind === 'victory') {
      playTone('triangle', 440, 554, 0.18, 0.11);
      setTimeout(() => playTone('triangle', 554, 659, 0.18, 0.11), 110);
      setTimeout(() => playTone('triangle', 659, 880, 0.30, 0.13), 220);
    } else {
      playTone('sine', 500, 620, 0.06, 0.06);
    }
  }

  function toggleMute() {
    muted = !muted;
    return muted;
  }

  function isMuted() {
    return muted;
  }

  return { play, toggleMute, isMuted };
})();
