/** Gentle two-note chime and optional ambient noise using the Web Audio API (no audio files). */
let ctx: AudioContext | undefined;
function audio() {
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return undefined;
  ctx ??= new AC();
  return ctx;
}

export function chime() {
  const ac = audio();
  if (!ac) return;
  const now = ac.currentTime;
  [659.25, 987.77].forEach((freq, i) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, now + i * 0.18);
    gain.gain.linearRampToValueAtTime(0.18, now + i * 0.18 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.18 + 1.2);
    osc.connect(gain).connect(ac.destination);
    osc.start(now + i * 0.18);
    osc.stop(now + i * 0.18 + 1.3);
  });
}

export type NoiseKind = 'off' | 'brown' | 'pink' | 'rain';
let noiseNode: AudioBufferSourceNode | undefined;
let noiseGain: GainNode | undefined;

export function setNoise(kind: NoiseKind, volume = 0.25) {
  const ac = audio();
  noiseNode?.stop();
  noiseNode = undefined;
  if (!ac || kind === 'off') return;
  const len = ac.sampleRate * 4;
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  let b0 = 0, b1 = 0, b2 = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    if (kind === 'brown') {
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.5;
    } else {
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      const pink = (b0 + b1 + b2 + white * 0.1848) * 0.12;
      data[i] = kind === 'rain' ? pink * (0.6 + 0.4 * Math.sin(i / 900) * Math.random()) : pink;
    }
  }
  const src = ac.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  noiseGain = ac.createGain();
  noiseGain.gain.value = volume;
  src.connect(noiseGain).connect(ac.destination);
  src.start();
  noiseNode = src;
}

export function setNoiseVolume(v: number) {
  if (noiseGain) noiseGain.gain.value = v;
}
