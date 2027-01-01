/**
 * Gentle, self-contained Islamic ambient background music synthesizer (Web Audio API).
 * Composed in D Hijaz maqam (D, Eb, F#, G, A, Bb, C#, D) evoking peaceful pesantren atmosphere.
 * Requires zero external MP3 assets so it never breaks offline or on CORS-restricted hosts.
 * Never auto-plays before user gesture.
 */

const HIJAZ_NOTES = [
  146.83, // D3
  155.56, // Eb3
  185.0,  // F#3
  196.0,  // G3
  220.0,  // A3
  233.08, // Bb3
  277.18, // C#4
  293.66, // D4
  311.13, // Eb4
  369.99, // F#4
  392.0,  // G4
  440.0,  // A4
];

// Serene contemplative melodic phrase (indices into HIJAZ_NOTES)
const MELODY_PATTERN: Array<{ note: number; beats: number; vel: number }> = [
  { note: 7, beats: 2, vel: 0.22 },
  { note: 9, beats: 1.5, vel: 0.19 },
  { note: 8, beats: 1.5, vel: 0.17 },
  { note: 7, beats: 2.5, vel: 0.21 },
  { note: 6, beats: 1.5, vel: 0.16 },
  { note: 4, beats: 3, vel: 0.2 },
  { note: 7, beats: 1.5, vel: 0.18 },
  { note: 10, beats: 2, vel: 0.2 },
  { note: 9, beats: 1.5, vel: 0.18 },
  { note: 11, beats: 2.5, vel: 0.21 },
  { note: 9, beats: 1.5, vel: 0.17 },
  { note: 8, beats: 1.5, vel: 0.16 },
  { note: 7, beats: 3.5, vel: 0.22 },
  { note: 4, beats: 2, vel: 0.16 },
  { note: 5, beats: 1.5, vel: 0.15 },
  { note: 4, beats: 1.5, vel: 0.16 },
  { note: 2, beats: 2, vel: 0.16 },
  { note: 1, beats: 1.5, vel: 0.14 },
  { note: 0, beats: 4, vel: 0.2 },
];

export class IslamicAmbientPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private isPlaying = false;
  private isMuted = false;
  private stepIndex = 0;
  private timerId: number | null = null;
  private reverbNode: ConvolverNode | null = null;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.34;
      this.masterGain.connect(this.ctx.destination);

      // Build soft hall impulse response for warm spacious feel
      this.reverbNode = this.createHallReverb(this.ctx, 2.8, 2.6);
      const wetGain = this.ctx.createGain();
      wetGain.gain.value = 0.42;
      this.reverbNode.connect(wetGain);
      wetGain.connect(this.masterGain);
    }
    return this.ctx;
  }

  private createHallReverb(
    ctx: AudioContext,
    duration: number,
    decay: number
  ): ConvolverNode {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
      }
    }
    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  }

  private startDrone(): void {
    const ctx = this.ensureContext();
    if (!this.masterGain || this.droneGain) return;

    this.droneGain = ctx.createGain();
    this.droneGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    this.droneGain.gain.exponentialRampToValueAtTime(0.09, ctx.currentTime + 2.4);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 340;
    filter.Q.value = 0.8;

    const freqs = [73.42, 110.0, 146.83]; // D2, A2, D3 warm fifth drone
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 1 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      const voiceGain = ctx.createGain();
      voiceGain.gain.value = idx === 0 ? 0.55 : idx === 1 ? 0.3 : 0.22;
      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start();
    });

    filter.connect(this.droneGain);
    this.droneGain.connect(this.masterGain);
    if (this.reverbNode) {
      this.droneGain.connect(this.reverbNode);
    }
  }

  private playPluck(freq: number, velocity: number, durationSec: number): void {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + durationSec * 0.9);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(velocity, now + 0.035);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = 0.28;

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    if (this.reverbNode) {
      env.connect(this.reverbNode);
    }

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + durationSec + 0.05);
    osc2.stop(now + durationSec + 0.05);
  }

  private scheduleNext = (): void => {
    if (!this.isPlaying) return;
    const step = MELODY_PATTERN[this.stepIndex % MELODY_PATTERN.length];
    const beatMs = 760;
    const durationSec = Math.max(1.8, (step.beats * beatMs) / 1000 * 1.45);
    this.playPluck(HIJAZ_NOTES[step.note], step.vel, durationSec);

    // Occasional gentle low octave accompaniment on downbeats
    if (this.stepIndex % 4 === 0 && step.note >= 7) {
      this.playPluck(HIJAZ_NOTES[step.note - 7], step.vel * 0.55, durationSec * 1.15);
    }

    this.stepIndex += 1;
    this.timerId = window.setTimeout(this.scheduleNext, step.beats * beatMs);
  };

  async play(): Promise<void> {
    const ctx = this.ensureContext();
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    if (this.isPlaying) return;
    this.isPlaying = true;
    if (this.masterGain) {
      const target = this.isMuted ? 0.0001 : 0.34;
      this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.25);
    }
    this.startDrone();
    this.scheduleNext();
  }

  pause(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.22);
    }
  }

  setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.ctx && this.masterGain && this.isPlaying) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(
        muted ? 0.0001 : 0.34,
        this.ctx.currentTime,
        0.18
      );
    }
  }

  dispose(): void {
    this.pause();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.droneGain = null;
    this.masterGain = null;
    this.reverbNode = null;
  }
}
