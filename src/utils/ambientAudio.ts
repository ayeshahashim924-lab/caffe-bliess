/* ============================================================================
   WEB AUDIO SYNTHESIZED CAFE AMBIENT JAZZ & CRYSTAL CHIME
   Off by default; zero external MP3 requests so it works cleanly offline.
   ============================================================================ */

class CafeAmbientAudio {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private chordTimer: number | null = null;
  private masterGain: GainNode | null = null;
  private chordIndex = 0;

  // Warm jazz seventh/ninth voicings (Fmaj9 -> Dm9 -> Bbmaj7 -> C13sus4)
  private readonly chords = [
    [174.61, 220.0, 261.63, 329.63, 392.0],
    [146.83, 220.0, 261.63, 329.63, 349.23],
    [116.54, 174.61, 220.0, 293.66, 349.23],
    [130.81, 196.0, 233.08, 293.66, 349.23],
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public playClickChime(forcePlay = false): void {
    if (!this.isPlaying && !forcePlay) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1046.5, now); // C6 delicate glass chime
    osc.frequency.exponentialRampToValueAtTime(1318.5, now + 0.08);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.38);
  }

  private playWarmChord(): void {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const notes = this.chords[this.chordIndex % this.chords.length];
    this.chordIndex++;

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const noteGain = ctx.createGain();

      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(820, now);

      const start = now + i * 0.08;
      noteGain.gain.setValueAtTime(0.0001, start);
      noteGain.gain.linearRampToValueAtTime(0.032 / Math.sqrt(notes.length), start + 0.6);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, start + 4.4);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain!);

      osc.start(start);
      osc.stop(start + 4.6);
    });
  }

  public toggle(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (this.isPlaying) {
      this.isPlaying = false;
      if (this.chordTimer !== null) {
        window.clearInterval(this.chordTimer);
        this.chordTimer = null;
      }
      if (this.masterGain) {
        this.masterGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
      }
      return false;
    }

    this.isPlaying = true;
    this.masterGain = ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(0.75, ctx.currentTime + 0.6);
    this.masterGain.connect(ctx.destination);

    this.playClickChime(true);
    this.playWarmChord();
    this.chordTimer = window.setInterval(() => {
      this.playWarmChord();
    }, 4200);

    return true;
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const cafeAudio = new CafeAmbientAudio();
