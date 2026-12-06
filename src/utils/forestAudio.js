const CHIME_NOTES = [392.0, 440.0, 493.88, 587.33, 659.25, 739.99];

const ACCENT_FREQS = {
  gold: 587.33, // D5
  lavender: 493.88, // B4
  blush: 440.0, // A4
  moonlight: 392.0, // G4
};

let audioCtx = null;
let masterGain = null;
let chimeTimer = null;
let enabled = false;

function scheduleNextChime() {
  if (!enabled) return;
  const delayMs = 2400 + Math.random() * 2600;

  chimeTimer = window.setTimeout(() => {
    if (!enabled || !audioCtx || !masterGain) return;
    const freq = CHIME_NOTES[Math.floor(Math.random() * CHIME_NOTES.length)];
    triggerTone(freq, 0.042, 2.5);
    scheduleNextChime();
  }, delayMs);
}

function stopChimeLoop() {
  if (chimeTimer) {
    window.clearTimeout(chimeTimer);
    chimeTimer = null;
  }
}

function triggerTone(freq, peakGain = 0.055, decaySeconds = 1.9) {
  if (!enabled || !audioCtx || !masterGain || audioCtx.state !== 'running') return;
  try {
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decaySeconds);

    osc.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    osc.stop(now + decaySeconds + 0.1);
  } catch {
    // Ignore transient scheduling errors
  }
}

function ensureAudioEngine() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (!audioCtx) {
    audioCtx = new AudioCtx();
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);

    const padFilter = audioCtx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(520, audioCtx.currentTime);
    padFilter.connect(masterGain);

    [196.0, 293.66].forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const oscGain = audioCtx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      oscGain.gain.setValueAtTime(idx === 0 ? 0.042 : 0.018, audioCtx.currentTime);
      osc.connect(oscGain);
      oscGain.connect(padFilter);
      osc.start();
    });
  }

  return audioCtx;
}

export async function startForestAudio() {
  enabled = true;
  const ctx = ensureAudioEngine();
  if (!ctx || !masterGain) {
    enabled = false;
    return false;
  }

  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      // Allow UI toggle cleanly even under autoplay-restricted contexts
    }
  }

  if (!enabled) return false;
  const now = ctx.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
  masterGain.gain.linearRampToValueAtTime(0.85, now + 1.1);
  stopChimeLoop();
  scheduleNextChime();
  return true;
}

export function stopForestAudio() {
  enabled = false;
  stopChimeLoop();
  if (audioCtx && masterGain) {
    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(masterGain.gain.value, now);
    masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
  }
}

export function disposeForestAudio() {
  enabled = false;
  stopChimeLoop();
  if (audioCtx && audioCtx.state !== 'closed') {
    audioCtx.close().catch(() => {});
  }
  audioCtx = null;
  masterGain = null;
}

/**
 * Plays a subtle harmonic chime note mapped to botanical accent when audio is active.
 */
export function playBotanicalNote(accent = 'gold') {
  if (!enabled) return;
  const freq = ACCENT_FREQS[accent] || ACCENT_FREQS.gold;
  triggerTone(freq, 0.052, 1.4);
}
