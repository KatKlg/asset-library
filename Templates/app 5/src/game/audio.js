export class Soundscape {
  constructor() {
    this.enabled = true;
    this.context = null;
    this.master = null;
  }

  start() {
    if (!this.enabled) return;
    if (!this.context) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      this.context = new AudioContext();
      this.master = this.context.createGain();
      this.master.gain.value = 0.23;
      this.master.connect(this.context.destination);
      const length = this.context.sampleRate * 4;
      const buffer = this.context.createBuffer(1, length, this.context.sampleRate);
      const data = buffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < length; i++) {
        last = (last + (Math.random() * 2 - 1) * 0.017) / 1.017;
        data[i] = last * 2;
      }
      this.wind = this.context.createBufferSource();
      this.wind.buffer = buffer;
      this.wind.loop = true;
      const filter = this.context.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 480;
      const gain = this.context.createGain();
      gain.gain.value = 0.32;
      this.wind.connect(filter).connect(gain).connect(this.master);
      this.wind.start();
    }
    if (this.context.state === 'suspended') this.context.resume().catch(() => {});
  }

  setEnabled(value) {
    this.enabled = value;
    if (this.master && this.context) this.master.gain.setTargetAtTime(value ? 0.23 : 0, this.context.currentTime, 0.1);
    if (value) this.start();
  }

  setPaused(value) {
    if (this.master && this.context) this.master.gain.setTargetAtTime(this.enabled ? value ? 0.06 : 0.23 : 0, this.context.currentTime, 0.2);
  }

  tone(freq, duration, type = 'sine', volume = 0.25, endFreq = freq) {
    if (!this.enabled || !this.context || !this.master) return;
    const time = this.context.currentTime;
    const osc = this.context.createOscillator();
    const gain = this.context.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), time + duration);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(volume, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    osc.connect(gain).connect(this.master);
    osc.start(time);
    osc.stop(time + duration + 0.025);
  }

  play(name) {
    this.start();
    if (name === 'attack') { this.tone(190, 0.15, 'triangle', 0.18, 45); this.tone(1300, 0.09, 'sine', 0.06, 120); }
    if (name === 'hit') { this.tone(95, 0.21, 'triangle', 0.45, 36); this.tone(520, 0.09, 'square', 0.07, 60); }
    if (name === 'dodge') this.tone(330, 0.3, 'sine', 0.12, 80);
    if (name === 'hurt') this.tone(80, 0.35, 'sawtooth', 0.15, 38);
    if (name === 'spell') { this.tone(330, 1.1, 'sine', 0.23, 660); this.tone(495, 1.3, 'sine', 0.15, 990); }
    if (name === 'heal') { this.tone(330, 0.9, 'sine', 0.22, 440); this.tone(660, 1.2, 'sine', 0.12, 880); }
    if (name === 'bell' || name === 'win') { this.tone(220, 2.8, 'sine', 0.45); this.tone(557, 2.1, 'sine', 0.14); this.tone(881, 1.8, 'sine', 0.08); }
    if (name === 'select') this.tone(440, 0.15, 'sine', 0.1, 330);
  }

  dispose() {
    this.wind?.stop();
    this.context?.close().catch(() => {});
  }
}
