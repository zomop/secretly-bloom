/**
 * Client-side eerie jumpscare sound synthesized with the Web Audio API.
 * No audio files or network requests needed; plays immediately inside the
 * visitor's submit gesture so autoplay policies do not block it.
 */

export type HorrorSoundHandle = {
  stop: () => void;
  setMuted: (muted: boolean) => void;
};

const PEAK_GAIN = 0.28;

type AudioWindow = Window & {
  AudioContext?: typeof AudioContext;
  webkitAudioContext?: typeof AudioContext;
};

export function playHorrorSound(): HorrorSoundHandle | null {
  if (typeof window === "undefined") return null;

  const w = window as AudioWindow;
  const Ctor = w.AudioContext ?? w.webkitAudioContext;
  if (!Ctor) return null;

  let ctx: AudioContext;
  try {
    ctx = new Ctor();
  } catch {
    return null;
  }
  void ctx.resume();

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(PEAK_GAIN, now + 0.012);
  master.gain.setValueAtTime(PEAK_GAIN, now + 0.32);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 2.7);
  master.connect(ctx.destination);

  const stopNodes: Array<OscillatorNode | AudioBufferSourceNode> = [];

  // 1. Sudden low impact: sub-bass drop that hits on the first frame.
  const sub = ctx.createOscillator();
  const subGain = ctx.createGain();
  sub.type = "sine";
  sub.frequency.setValueAtTime(110, now);
  sub.frequency.exponentialRampToValueAtTime(34, now + 0.55);
  subGain.gain.setValueAtTime(0.65, now);
  subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
  sub.connect(subGain).connect(master);
  sub.start(now);
  sub.stop(now + 0.85);
  stopNodes.push(sub);

  // 2. Dissonant cluster with descending lowpass filter — the "wrong" chord.
  const clusterFilter = ctx.createBiquadFilter();
  clusterFilter.type = "lowpass";
  clusterFilter.frequency.setValueAtTime(900, now);
  clusterFilter.frequency.exponentialRampToValueAtTime(180, now + 2.2);
  clusterFilter.Q.value = 3;
  const clusterGain = ctx.createGain();
  clusterGain.gain.setValueAtTime(0.19, now);
  clusterGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
  clusterFilter.connect(clusterGain).connect(master);

  for (const freq of [92.5, 98.0, 131.0, 138.6]) {
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.linearRampToValueAtTime(freq * 0.94, now + 2.4);
    osc.connect(clusterFilter);
    osc.start(now);
    osc.stop(now + 2.45);
    stopNodes.push(osc);
  }

  // 3. Sharp, detuned shriek that bends downward.
  const shriekFilter = ctx.createBiquadFilter();
  shriekFilter.type = "bandpass";
  shriekFilter.frequency.setValueAtTime(1500, now);
  shriekFilter.Q.value = 3.5;
  const shriekGain = ctx.createGain();
  shriekGain.gain.setValueAtTime(0.0001, now);
  shriekGain.gain.linearRampToValueAtTime(0.14, now + 0.025);
  shriekGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
  shriekFilter.connect(shriekGain).connect(master);

  const vibrato = ctx.createOscillator();
  const vibratoGain = ctx.createGain();
  vibrato.frequency.value = 11;
  vibratoGain.gain.value = 38;
  vibrato.connect(vibratoGain);
  vibrato.start(now);
  vibrato.stop(now + 1.2);
  stopNodes.push(vibrato);

  for (const [start, end, type] of [
    [1320, 480, "sawtooth"],
    [1880, 690, "sine"],
  ] as const) {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(start, now);
    osc.frequency.exponentialRampToValueAtTime(end, now + 1.05);
    vibratoGain.connect(osc.frequency);
    osc.connect(shriekFilter);
    osc.start(now);
    osc.stop(now + 1.15);
    stopNodes.push(osc);
  }

  // 4. Short static crackle on impact + a faint whispery tail.
  const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 2.4), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  const crackle = ctx.createBufferSource();
  crackle.buffer = buffer;
  const crackleFilter = ctx.createBiquadFilter();
  crackleFilter.type = "highpass";
  crackleFilter.frequency.value = 1400;
  const crackleGain = ctx.createGain();
  crackleGain.gain.setValueAtTime(0.26, now);
  crackleGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
  crackle.connect(crackleFilter).connect(crackleGain).connect(master);
  crackle.start(now);
  crackle.stop(now + 0.25);
  stopNodes.push(crackle);

  const whisper = ctx.createBufferSource();
  whisper.buffer = buffer;
  const whisperFilter = ctx.createBiquadFilter();
  whisperFilter.type = "bandpass";
  whisperFilter.frequency.setValueAtTime(520, now);
  whisperFilter.Q.value = 7;
  const whisperGain = ctx.createGain();
  whisperGain.gain.setValueAtTime(0.0001, now);
  whisperGain.gain.linearRampToValueAtTime(0.07, now + 1.1);
  whisperGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);
  whisper.connect(whisperFilter).connect(whisperGain).connect(master);
  whisper.start(now);
  whisper.stop(now + 2.55);
  stopNodes.push(whisper);

  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    for (const node of stopNodes) {
      try {
        node.stop();
      } catch {
        // Already stopped — fine.
      }
    }
    void ctx.close();
  };

  return {
    stop: () => {
      if (closed) return;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.02);
      window.setTimeout(close, 120);
    },
    setMuted: (muted: boolean) => {
      if (closed) return;
      master.gain.cancelScheduledValues(ctx.currentTime);
      if (muted) {
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.02);
      } else {
        master.gain.setTargetAtTime(PEAK_GAIN, ctx.currentTime, 0.03);
        void ctx.resume();
      }
    },
  };
}
