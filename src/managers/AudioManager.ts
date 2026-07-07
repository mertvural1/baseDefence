export class AudioManager {
  listener: AudioListener | null = null;
  private audioContext: AudioContext | null = null;

  constructor() {
    // audio will be attached to camera externally
  }

  init(listener: AudioListener) {
    this.listener = listener;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioContext) {
      const AudioCtx = window.AudioContext || (window as Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.audioContext = new AudioCtx();
    }
    if (this.audioContext.state === 'suspended') {
      void this.audioContext.resume();
    }
    return this.audioContext;
  }

  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume = 0.03, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime + delay);
    gainNode.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
    gainNode.gain.exponentialRampToValueAtTime(Math.max(volume, 0.0001), ctx.currentTime + delay + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    oscillator.start(ctx.currentTime + delay);
    oscillator.stop(ctx.currentTime + delay + duration + 0.02);
  }

  playSound(url: string, volume = 1.0) {
    if (url && (url.includes('.wav') || url.includes('.mp3') || url.includes('.ogg'))) {
      this.playTone(660, 0.08, 'square', Math.min(volume * 0.03, 0.05));
      return;
    }
    this.playTone(880, 0.06, 'triangle', Math.min(volume * 0.025, 0.04));
  }

  playShoot() {
    this.playTone(720, 0.04, 'square', 0.025);
  }

  playHit() {
    this.playTone(220, 0.06, 'sawtooth', 0.02);
  }

  playExplosion() {
    this.playTone(140, 0.18, 'sawtooth', 0.035);
    this.playTone(80, 0.16, 'square', 0.025, 0.03);
  }

  playLevelUp() {
    this.playTone(523, 0.08, 'triangle', 0.03);
    this.playTone(659, 0.1, 'triangle', 0.03, 0.07);
  }

  playGameOver() {
    this.playTone(220, 0.2, 'sawtooth', 0.03);
    this.playTone(180, 0.25, 'square', 0.025, 0.12);
  }
}

// minimal type to avoid importing three here
type AudioListener = any;
