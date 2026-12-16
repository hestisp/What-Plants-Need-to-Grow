// Web Audio API synthesized sound effects, gentle garden music, and voice narration

class SoundEngine {
  private ctx: AudioContext | null = null;
  private musicInterval: number | null = null;
  private musicEnabled = true;
  private sfxEnabled = true;
  private voiceEnabled = true;
  private noteIndex = 0;

  // Cheerful pentatonic marimba melody in C major (safe, gentle for kids)
  private readonly melodyNotes = [
    523.25, // C5
    659.25, // E5
    783.99, // G5
    659.25, // E5
    587.33, // D5
    698.46, // F5
    659.25, // E5
    523.25, // C5
    523.25, // C5
    783.99, // G5
    880.0,  // A5
    783.99, // G5
    659.25, // E5
    587.33, // D5
    523.25, // C5
    0,      // soft rest
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock() {
    this.ensureContext();
    if (this.musicEnabled && this.musicInterval === null) {
      this.startMusic();
    }
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.12,
    delay = 0
  ) {
    if (freq <= 0) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public startMusic() {
    if (!this.musicEnabled || this.musicInterval !== null) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.musicInterval = window.setInterval(() => {
      if (!this.musicEnabled) return;
      const freq = this.melodyNotes[this.noteIndex % this.melodyNotes.length];
      this.noteIndex += 1;
      if (freq > 0) {
        this.playTone(freq, 0.36, 'triangle', 0.035);
      }
    }, 520);
  }

  public stopMusic() {
    if (this.musicInterval !== null) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (enabled) {
      this.ensureContext();
      this.startMusic();
    } else {
      this.stopMusic();
    }
  }

  public isMusicEnabled() {
    return this.musicEnabled;
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public setVoiceEnabled(enabled: boolean) {
    this.voiceEnabled = enabled;
    if (!enabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  public isVoiceEnabled() {
    return this.voiceEnabled;
  }

  public playClick() {
    if (!this.sfxEnabled) return;
    this.playTone(587.33, 0.09, 'sine', 0.08);
  }

  public playCorrect() {
    if (!this.sfxEnabled) return;
    this.playTone(523.25, 0.14, 'triangle', 0.14, 0);
    this.playTone(659.25, 0.14, 'triangle', 0.14, 0.09);
    this.playTone(783.99, 0.24, 'triangle', 0.16, 0.18);
    this.playTone(1046.5, 0.32, 'sine', 0.14, 0.28);
  }

  public playTryAgain() {
    if (!this.sfxEnabled) return;
    this.playTone(392.0, 0.14, 'sine', 0.09, 0);
    this.playTone(329.63, 0.22, 'sine', 0.09, 0.12);
  }

  public playStar() {
    if (!this.sfxEnabled) return;
    this.playTone(880.0, 0.12, 'sine', 0.13, 0);
    this.playTone(1174.66, 0.24, 'sine', 0.15, 0.08);
  }

  public playFanfare() {
    if (!this.sfxEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const delays = [0, 0.11, 0.22, 0.34, 0.5, 0.62];
    const durations = [0.14, 0.14, 0.14, 0.22, 0.14, 0.45];
    notes.forEach((n, i) => {
      this.playTone(n, durations[i], 'triangle', 0.15, delays[i]);
    });
  }

  public speak(text: string, force = false) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!this.voiceEnabled && !force) return;

    try {
      window.speechSynthesis.cancel();
      // Strip emoji characters for clean speech reading
      const cleanText = text.replace(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu, '').trim();
      if (!cleanText) return;

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'en-US';
      utterance.rate = 0.92;
      utterance.pitch = 1.08;
      utterance.volume = 0.95;

      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(
        (v) =>
          v.lang.startsWith('en') &&
          (v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Natural'))
      );
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }
      window.speechSynthesis.speak(utterance);
    } catch {
      // Speech synthesis not supported or blocked
    }
  }

  public stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
}

export const soundEngine = new SoundEngine();
