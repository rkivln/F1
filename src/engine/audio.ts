// Procedural Web Audio API F1 V6 Turbo Hybrid Synthesizer
// Harmonic engine note, ERS electric whine, turbo whistle, gearshift pop, tire scrub, rain, thunder, curb rumble
export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private engOsc1: OscillatorNode | null = null;
  private engOsc2: OscillatorNode | null = null;
  private engOsc3: OscillatorNode | null = null;
  private engGain: GainNode | null = null;
  private engFilter: BiquadFilterNode | null = null;
  private turboOsc: OscillatorNode | null = null;
  private turboGain: GainNode | null = null;
  private tireNoiseGain: GainNode | null = null;
  private tireFilter: BiquadFilterNode | null = null;
  private rainNoiseGain: GainNode | null = null;
  private windNoiseGain: GainNode | null = null;
  private muted = false;
  private started = false;

  public unlock(): void {
    if (this.started) {
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.34;
      this.masterGain.connect(this.ctx.destination);

      // Engine harmonic stack (F1 V6 turbo hybrid firing orders)
      this.engFilter = this.ctx.createBiquadFilter();
      this.engFilter.type = 'lowpass';
      this.engFilter.frequency.value = 1400;
      this.engFilter.Q.value = 2.4;

      this.engGain = this.ctx.createGain();
      this.engGain.gain.value = 0.0;
      this.engFilter.connect(this.engGain);
      this.engGain.connect(this.masterGain);

      this.engOsc1 = this.ctx.createOscillator();
      this.engOsc1.type = 'sawtooth';
      this.engOsc1.frequency.value = 120;
      this.engOsc1.connect(this.engFilter);

      this.engOsc2 = this.ctx.createOscillator();
      this.engOsc2.type = 'triangle';
      this.engOsc2.frequency.value = 240;
      this.engOsc2.connect(this.engFilter);

      this.engOsc3 = this.ctx.createOscillator();
      this.engOsc3.type = 'sawtooth';
      this.engOsc3.frequency.value = 360;
      const g3 = this.ctx.createGain();
      g3.gain.value = 0.4;
      this.engOsc3.connect(g3);
      g3.connect(this.engFilter);

      // High-pitched hybrid MGU-K / Turbo whine
      this.turboOsc = this.ctx.createOscillator();
      this.turboOsc.type = 'sine';
      this.turboOsc.frequency.value = 900;
      this.turboGain = this.ctx.createGain();
      this.turboGain.gain.value = 0;
      this.turboOsc.connect(this.turboGain);
      this.turboGain.connect(this.masterGain);

      // Shared white noise buffer for tire scrub, rain, wind
      const bufSize = this.ctx.sampleRate * 2;
      const noiseBuf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

      // Tire squeal / scrub
      const tireSrc = this.ctx.createBufferSource();
      tireSrc.buffer = noiseBuf;
      tireSrc.loop = true;
      this.tireFilter = this.ctx.createBiquadFilter();
      this.tireFilter.type = 'bandpass';
      this.tireFilter.frequency.value = 1650;
      this.tireFilter.Q.value = 5.5;
      this.tireNoiseGain = this.ctx.createGain();
      this.tireNoiseGain.gain.value = 0;
      tireSrc.connect(this.tireFilter);
      this.tireFilter.connect(this.tireNoiseGain);
      this.tireNoiseGain.connect(this.masterGain);

      // Rain ambience
      const rainSrc = this.ctx.createBufferSource();
      rainSrc.buffer = noiseBuf;
      rainSrc.loop = true;
      const rainFilter = this.ctx.createBiquadFilter();
      rainFilter.type = 'highpass';
      rainFilter.frequency.value = 1400;
      this.rainNoiseGain = this.ctx.createGain();
      this.rainNoiseGain.gain.value = 0;
      rainSrc.connect(rainFilter);
      rainFilter.connect(this.rainNoiseGain);
      this.rainNoiseGain.connect(this.masterGain);

      // Aero wind rush
      const windSrc = this.ctx.createBufferSource();
      windSrc.buffer = noiseBuf;
      windSrc.loop = true;
      const windFilter = this.ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 420;
      windFilter.Q.value = 0.8;
      this.windNoiseGain = this.ctx.createGain();
      this.windNoiseGain.gain.value = 0;
      windSrc.connect(windFilter);
      windFilter.connect(this.windNoiseGain);
      this.windNoiseGain.connect(this.masterGain);

      this.engOsc1.start();
      this.engOsc2.start();
      this.engOsc3.start();
      this.turboOsc.start();
      tireSrc.start();
      rainSrc.start();
      windSrc.start();
      this.started = true;
    } catch {
      // Ignore audio failures on restricted devices
    }
  }

  public setMuted(m: boolean): void {
    this.muted = m;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(m ? 0 : 0.34, this.ctx.currentTime, 0.05);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public silenceEngine(): void {
    if (!this.ctx || !this.engGain || !this.turboGain || !this.tireNoiseGain || !this.windNoiseGain) return;
    const t = this.ctx.currentTime;
    this.engGain.gain.setTargetAtTime(0, t, 0.08);
    this.turboGain.gain.setTargetAtTime(0, t, 0.08);
    this.tireNoiseGain.gain.setTargetAtTime(0, t, 0.08);
    this.windNoiseGain.gain.setTargetAtTime(0, t, 0.08);
  }

  public update(
    rpm: number,
    maxRpm: number,
    throttle: number,
    speedKmh: number,
    slip: number,
    rainIntensity: number,
    ersActive: boolean
  ): void {
    if (!this.ctx || !this.started) return;
    const t = this.ctx.currentTime;
    const normRpm = Math.max(0.18, Math.min(1.05, rpm / Math.max(1000, maxRpm)));
    const baseHz = 78 + normRpm * 275;

    this.engOsc1?.frequency.setTargetAtTime(baseHz, t, 0.03);
    this.engOsc2?.frequency.setTargetAtTime(baseHz * 2.01, t, 0.03);
    this.engOsc3?.frequency.setTargetAtTime(baseHz * 3.0, t, 0.03);
    this.engFilter?.frequency.setTargetAtTime(600 + normRpm * 2400 + throttle * 1600, t, 0.04);
    this.engGain?.gain.setTargetAtTime(0.08 + throttle * 0.14 + normRpm * 0.08, t, 0.04);

    this.turboOsc?.frequency.setTargetAtTime(950 + normRpm * 2600 + (ersActive ? 650 : 0), t, 0.05);
    this.turboGain?.gain.setTargetAtTime(0.008 + normRpm * 0.018 + (ersActive ? 0.025 : 0), t, 0.06);

    const tireLevel = Math.min(0.18, Math.max(0, slip - 0.12) * 0.25);
    this.tireNoiseGain?.gain.setTargetAtTime(tireLevel, t, 0.04);
    this.tireFilter?.frequency.setTargetAtTime(1400 + slip * 850, t, 0.04);

    this.rainNoiseGain?.gain.setTargetAtTime(rainIntensity * 0.14, t, 0.15);
    this.windNoiseGain?.gain.setTargetAtTime(Math.min(0.16, (speedKmh / 340) * 0.14), t, 0.08);
  }

  public playShiftPop(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(145, t);
    osc.frequency.exponentialRampToValueAtTime(38, t + 0.085);
    g.gain.setValueAtTime(0.28, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.1);
  }

  public playCountdownBeep(isGo = false): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isGo ? 880 : 440, t);
    g.gain.setValueAtTime(isGo ? 0.35 : 0.22, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (isGo ? 0.42 : 0.18));
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + (isGo ? 0.45 : 0.2));
  }

  public playThunder(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const t = this.ctx.currentTime;
    const dur = 2.6;
    const buf = this.ctx.createBuffer(1, this.ctx.sampleRate * dur, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.9));
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(220, t);
    f.frequency.exponentialRampToValueAtTime(55, t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.55, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(this.masterGain);
    src.start(t);
  }
}
