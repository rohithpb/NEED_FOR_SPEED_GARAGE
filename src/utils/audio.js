/**
 * Ambient Garage Audio Generator (Web Audio API)
 * Generates an understated, cinematic low-frequency synth drone and engine rumble
 * without requiring external sound files.
 */

let audioCtx = null;
let masterGain = null;
let osc1 = null;
let osc2 = null;
let noiseNode = null;
let isPlaying = false;

export const initGarageAudio = () => {
  if (typeof window === 'undefined') return false;

  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return false;

    if (!audioCtx) {
      audioCtx = new AudioContext();

      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);

      // Low sub drone (55Hz - A1 note)
      osc1 = audioCtx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(55, audioCtx.currentTime);

      const filter1 = audioCtx.createBiquadFilter();
      filter1.type = 'lowpass';
      filter1.frequency.setValueAtTime(140, audioCtx.currentTime);
      filter1.Q.setValueAtTime(3, audioCtx.currentTime);

      osc1.connect(filter1);
      filter1.connect(masterGain);
      osc1.start();

      // Atmospheric detuned pad (110Hz - A2 note with subtle flutter)
      osc2 = audioCtx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(110.5, audioCtx.currentTime);

      const filter2 = audioCtx.createBiquadFilter();
      filter2.type = 'lowpass';
      filter2.frequency.setValueAtTime(260, audioCtx.currentTime);

      osc2.connect(filter2);
      filter2.connect(masterGain);
      osc2.start();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    // Smoothly fade in volume to a comfortable, subtle ambient level
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 1.2);
    isPlaying = true;
    return true;
  } catch (err) {
    console.warn('Web Audio could not be initialized:', err);
    return false;
  }
};

export const muteGarageAudio = () => {
  if (masterGain && audioCtx) {
    try {
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.6);
      isPlaying = false;
      return true;
    } catch {
      // Ignored
    }
  }
  return false;
};

export const toggleGarageAudio = () => {
  if (isPlaying) {
    muteGarageAudio();
    return false;
  } else {
    return initGarageAudio();
  }
};
