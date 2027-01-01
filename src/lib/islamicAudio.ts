import { AUDIO } from '../config/invitationConfig';

/**
 * Background music player backed by the official invitation MP3 asset.
 * Loops seamlessly, fades smoothly on play/pause, and only plays after user gesture.
 */
export class IslamicAmbientPlayer {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private isMuted = false;
  private fadeTimerId: number | null = null;
  private readonly src: string;
  private readonly targetVolume = 0.72;

  constructor(src: string = AUDIO.backgroundMusic) {
    this.src = src;
  }

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      const audio = new Audio(this.src);
      audio.loop = true;
      audio.preload = 'auto';
      audio.muted = this.isMuted;
      try {
        audio.volume = this.targetVolume;
      } catch {
        // Some mobile browsers treat volume as read-only
      }
      this.audio = audio;
    }
    return this.audio;
  }

  private clearFade(): void {
    if (this.fadeTimerId !== null) {
      window.clearInterval(this.fadeTimerId);
      this.fadeTimerId = null;
    }
  }

  private fadeTo(audio: HTMLAudioElement, target: number, durationMs: number, onDone?: () => void): void {
    this.clearFade();
    let startVolume = target;
    try {
      startVolume = audio.volume;
    } catch {
      onDone?.();
      return;
    }

    const steps = 16;
    const stepTime = Math.max(16, Math.round(durationMs / steps));
    let currentStep = 0;

    this.fadeTimerId = window.setInterval(() => {
      currentStep += 1;
      const progress = Math.min(1, currentStep / steps);
      const nextVolume = startVolume + (target - startVolume) * progress;
      try {
        audio.volume = Math.max(0, Math.min(1, nextVolume));
      } catch {
        this.clearFade();
        onDone?.();
        return;
      }

      if (currentStep >= steps) {
        this.clearFade();
        onDone?.();
      }
    }, stepTime);
  }

  async play(): Promise<void> {
    const audio = this.ensureAudio();
    this.clearFade();
    audio.muted = this.isMuted;

    if (!this.isPlaying) {
      try {
        audio.volume = 0;
      } catch {
        // Ignore read-only volume
      }
    }

    await audio.play();
    this.isPlaying = true;

    if (!this.isMuted) {
      this.fadeTo(audio, this.targetVolume, 900);
    } else {
      try {
        audio.volume = this.targetVolume;
      } catch {
        // Ignore read-only volume
      }
    }
  }

  pause(): void {
    this.isPlaying = false;
    const audio = this.audio;
    if (!audio) return;

    this.fadeTo(audio, 0, 320, () => {
      if (!this.isPlaying && this.audio) {
        this.audio.pause();
      }
    });
  }

  setMuted(muted: boolean): void {
    this.isMuted = muted;
    const audio = this.audio;
    if (!audio) return;

    audio.muted = muted;
    if (!muted && this.isPlaying) {
      this.clearFade();
      try {
        audio.volume = this.targetVolume;
      } catch {
        // Ignore read-only volume
      }
    }
  }

  dispose(): void {
    this.isPlaying = false;
    this.clearFade();
    if (this.audio) {
      this.audio.pause();
      this.audio.src = '';
      this.audio.load();
      this.audio = null;
    }
  }
}
