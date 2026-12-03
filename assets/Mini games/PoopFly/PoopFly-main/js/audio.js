/**
 * ============================================================================
 * POOP FLY — Synthesized 64-Bit Web Audio API Sound Engine
 * ============================================================================
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.lastFlapTime = 0;

    // High-Octane Power-Up Music Sequencer State
    this.musicTimer = null;
    this.activeMusicType = null;
    this.musicStep = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopPowerUpMusic();
    }
    return this.muted;
  }

  playTone(freq, endFreq, duration, type = 'square', gainVal = 0.08, delay = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  playNoise(duration = 0.1, gainVal = 0.08, filterFreq = 1200) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const bufferSize = Math.floor(this.ctx.sampleRate * duration);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq;

    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start(now);
    noise.stop(now + duration);
  }

  playFlap() {
    const nowMs = performance.now();
    if (nowMs - this.lastFlapTime < 55) return;
    this.lastFlapTime = nowMs;
    this.playTone(155, 240, 0.045, 'sawtooth', 0.045);
  }

  playEat(energyAmount = 10) {
    const base = energyAmount >= 50 ? 520 : energyAmount >= 30 ? 440 : 360;
    this.playTone(base, base * 1.25, 0.07, 'square', 0.08, 0);
    this.playTone(base * 1.25, base * 1.6, 0.09, 'square', 0.08, 0.06);
    if (energyAmount >= 30) {
      this.playTone(base * 1.6, base * 2.0, 0.12, 'triangle', 0.09, 0.12);
    }
  }

  playPoopDrop() {
    this.playTone(420, 140, 0.14, 'sine', 0.08);
  }

  playPoopSplat() {
    this.playNoise(0.12, 0.09, 650);
    this.playTone(190, 85, 0.11, 'sawtooth', 0.07);
  }

  playHurt() {
    this.playNoise(0.18, 0.14, 900);
    this.playTone(220, 70, 0.22, 'sawtooth', 0.12);
  }

  playRatTelegraph() {
    this.playTone(950, 1380, 0.06, 'square', 0.05, 0);
    this.playTone(1100, 1520, 0.06, 'square', 0.05, 0.07);
  }

  playRatPounce() {
    this.playTone(260, 620, 0.14, 'sawtooth', 0.07);
  }

  playDogBark() {
    this.playNoise(0.16, 0.14, 500);
    this.playTone(190, 95, 0.22, 'sawtooth', 0.14, 0);
    this.playTone(165, 80, 0.18, 'square', 0.1, 0.05);
  }

  playBirdDive() {
    this.playTone(1250, 480, 0.28, 'sawtooth', 0.07);
  }

  playSwatWindup() {
    this.playTone(180, 340, 0.18, 'triangle', 0.06);
  }

  playSwatStrike() {
    this.playNoise(0.14, 0.18, 1600);
    this.playTone(300, 65, 0.15, 'sawtooth', 0.15);
  }

  playPortalEnter() {
    this.playTone(320, 880, 0.35, 'sine', 0.1, 0);
    this.playTone(440, 1120, 0.35, 'triangle', 0.08, 0.08);
  }

  playPortalEmerge() {
    this.playTone(680, 260, 0.24, 'sine', 0.09, 0);
    this.playTone(520, 840, 0.18, 'square', 0.06, 0.12);
  }

  playPowerUpPickup() {
    this.playTone(392, 523.25, 0.08, 'square', 0.09, 0);
    this.playTone(523.25, 659.25, 0.08, 'square', 0.09, 0.07);
    this.playTone(659.25, 783.99, 0.08, 'square', 0.09, 0.14);
    this.playTone(783.99, 1046.5, 0.18, 'triangle', 0.11, 0.21);
  }

  playApexDash() {
    this.playNoise(0.09, 0.11, 2200);
    this.playTone(280, 920, 0.11, 'sawtooth', 0.09, 0);
  }

  playSonicScreech() {
    this.playNoise(0.22, 0.16, 850);
    this.playTone(980, 180, 0.26, 'sawtooth', 0.13, 0);
    this.playTone(140, 55, 0.28, 'square', 0.12, 0.03);
  }

  playVortexImplode() {
    this.playTone(160, 960, 0.18, 'sine', 0.12, 0);
    this.playNoise(0.24, 0.16, 1100);
    this.playTone(840, 90, 0.25, 'sawtooth', 0.14, 0.16);
  }

  playPhoenixFire() {
    this.playNoise(0.07, 0.08, 1800);
    this.playTone(520, 210, 0.08, 'sawtooth', 0.06, 0);
  }

  playChronoShift(entering = true) {
    if (entering) {
      this.playTone(880, 220, 0.35, 'sine', 0.11, 0);
      this.playTone(660, 165, 0.35, 'triangle', 0.09, 0.06);
    } else {
      this.playTone(220, 1100, 0.28, 'sawtooth', 0.13, 0);
      this.playNoise(0.18, 0.15, 1500);
    }
  }

  playGameOver() {
    this.stopPowerUpMusic();
    this.playTone(360, 320, 0.18, 'sawtooth', 0.1, 0);
    this.playTone(300, 260, 0.18, 'sawtooth', 0.1, 0.18);
    this.playTone(240, 180, 0.22, 'sawtooth', 0.1, 0.36);
    this.playTone(170, 85, 0.45, 'sawtooth', 0.12, 0.56);
  }

  /**
   * ==========================================================================
   * HIGH-OCTANE POWER-UP MUSIC SEQUENCER (5 Distinct Adrenaline Synth Tracks)
   * ==========================================================================
   * 1. apex_overdrive : 192 BPM Cyber-Eurobeat / Nitro Drum & Bass Shred
   * 2. sonic_screech  : 165 BPM Heavy Festival Dubstep / Subwoofer Wub Drop
   * 3. kinetic_vortex : 176 BPM Dark Cosmic Psy-Techno / Gravity-Well Spiral
   * 4. phoenix_barrage: 188 BPM Blazing Speed-Metal / Arcade Shmup Boss Riff
   * 5. chrono_shift   : 174 BPM Time-Warp Glitch-Core / Overclocked Synth
   */
  startPowerUpMusic(type) {
    this.stopPowerUpMusic();
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    this.activeMusicType = type;
    this.musicStep = 0;

    // 16th-note step intervals (ms) for high-octane tempos
    const stepMsMap = {
      apex_overdrive: 78,   // ~192 BPM hyper-velocity
      sonic_screech: 91,    // ~165 BPM heavy bass drop
      kinetic_vortex: 85,   // ~176 BPM driving cosmic techno
      phoenix_barrage: 80,  // ~188 BPM speed-metal shred
      chrono_shift: 86      // ~174 BPM glitch-core clockwork
    };
    const stepMs = stepMsMap[type] || 82;

    this.tickPowerUpMusicStep();
    this.musicTimer = setInterval(() => {
      if (this.muted || !this.activeMusicType) return;
      this.tickPowerUpMusicStep();
    }, stepMs);
  }

  stopPowerUpMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    this.activeMusicType = null;
  }

  playKick(gainVal = 0.14) {
    this.playTone(155, 36, 0.09, 'sine', gainVal, 0);
    this.playTone(95, 28, 0.07, 'triangle', gainVal * 0.7, 0);
  }

  playSnare(gainVal = 0.1) {
    this.playNoise(0.085, gainVal, 1850);
    this.playTone(230, 110, 0.06, 'triangle', gainVal * 0.65, 0);
  }

  playHiHat(open = false, gainVal = 0.045) {
    this.playNoise(open ? 0.075 : 0.028, gainVal, 5200);
  }

  tickPowerUpMusicStep() {
    const s = this.musicStep % 16;
    const bar = Math.floor(this.musicStep / 16) % 4;
    this.musicStep++;

    switch (this.activeMusicType) {
      case 'apex_overdrive':
        this.stepApexOverdrive(s, bar);
        break;
      case 'sonic_screech':
        this.stepSonicScreech(s, bar);
        break;
      case 'kinetic_vortex':
        this.stepKineticVortex(s, bar);
        break;
      case 'phoenix_barrage':
        this.stepPhoenixBarrage(s, bar);
        break;
      case 'chrono_shift':
      default:
        this.stepChronoShift(s, bar);
        break;
    }
  }

  // 1. APEX OVERDRIVE — 192 BPM Cyber-Eurobeat / Nitro Drum & Bass Shred
  stepApexOverdrive(s, bar) {
    // High-speed D&B / Eurobeat percussion
    if (s === 0 || s === 4 || s === 8 || s === 10 || s === 12) this.playKick(0.13);
    if (s === 4 || s === 12 || s === 15) this.playSnare(0.095);
    this.playHiHat(s % 4 === 2, 0.045);

    // Galloping Octave Nitro Bass (E -> G -> A -> B)
    const roots = [82.41, 98.0, 110.0, 123.47];
    const root = roots[bar];
    const bassFreq = s % 2 === 0 ? root : root * 2;
    this.playTone(bassFreq, bassFreq, 0.065, 'sawtooth', 0.075, 0);

    // Screaming Eurobeat Lead Riff
    const leadPattern = [
      659.25, 783.99, 987.77, 783.99,
      880.0, 783.99, 659.25, 587.33,
      659.25, 783.99, 1046.5, 987.77,
      880.0, 987.77, 1174.66, 1318.5
    ];
    const note = leadPattern[s] * (bar === 3 ? 1.122 : 1.0);
    this.playTone(note, note * 1.01, 0.07, 'square', 0.06, 0);
  }

  // 2. SONIC SCREECH — 165 BPM Heavy Dubstep / Bass-House Subwoofer Drop
  stepSonicScreech(s, bar) {
    // Festival Stomp Kick & Snare
    if (s === 0 || s === 3 || s === 6 || s === 8 || s === 11) this.playKick(0.15);
    if (s === 4 || s === 12) this.playSnare(0.12);
    if (s % 2 === 1) this.playHiHat(true, 0.05);

    // Filthy Wobble Bass Drop (Sweeping pitch + harmonics)
    const wobbleRoots = [55.0, 58.27, 65.41, 49.0];
    const wRoot = wobbleRoots[bar];
    if (s % 2 === 0) {
      this.playTone(wRoot * 2, wRoot * 5.5, 0.08, 'sawtooth', 0.095, 0);
      this.playTone(wRoot, wRoot, 0.08, 'square', 0.08, 0);
    } else {
      this.playTone(wRoot * 5.5, wRoot * 1.5, 0.07, 'sawtooth', 0.085, 0);
    }

    // High-Voltage Screech Synth Stabs
    if (s === 0 || s === 3 || s === 6 || s === 10 || s === 14) {
      const stab = s === 14 ? 1174.66 : 880.0;
      this.playTone(stab, stab * 0.72, 0.08, 'sawtooth', 0.07, 0);
    }
  }

  // 3. KINETIC VORTEX — 176 BPM Dark Cosmic Psy-Techno / Gravity-Well Spiral
  stepKineticVortex(s, bar) {
    // Relentless 4-on-the-floor Dark Techno Kick
    if (s % 4 === 0) this.playKick(0.14);
    if (s === 4 || s === 12) this.playSnare(0.085);
    if (s % 2 === 1) this.playHiHat(false, 0.05);

    // Rolling 16th-note Psy-Trance Sub-Bass
    const subFreq = bar % 2 === 0 ? 69.3 : 82.41; // C#2 / E2
    if (s % 4 !== 0) {
      this.playTone(subFreq, subFreq * 0.96, 0.06, 'sawtooth', 0.08, 0);
    }

    // Swirling Hypnotic Vortex Arpeggio (Spiraling Up & Down)
    const spiralNotes = [
      277.18, 329.63, 415.3, 554.37,
      659.25, 554.37, 415.3, 329.63,
      311.13, 369.99, 466.16, 622.25,
      739.99, 622.25, 466.16, 369.99
    ];
    const arp = spiralNotes[s];
    this.playTone(arp, arp * 1.03, 0.075, 'triangle', 0.075, 0);
  }

  // 4. PHOENIX BARRAGE — 188 BPM Blazing Speed-Metal / Shmup Boss Shred
  stepPhoenixBarrage(s, bar) {
    // Double-Kick Thrash Metal Drums
    if (s % 2 === 0 || s === 15) this.playKick(0.13);
    if (s === 4 || s === 12) this.playSnare(0.11);
    this.playHiHat(s % 4 === 0, 0.05);

    // Chugging Palm-Muted Power-Chord Bass (D2 / F2 / G2 / G#2)
    const metalRoots = [73.42, 87.31, 98.0, 103.83];
    const chug = metalRoots[bar];
    this.playTone(chug, chug, 0.055, 'sawtooth', 0.085, 0);
    this.playTone(chug * 1.498, chug * 1.498, 0.055, 'square', 0.05, 0); // Fifth power chord

    // Blazing Harmonic-Minor Guitar-Synth Shred Solo
    const shredSolo = [
      587.33, 698.46, 880.0, 932.33,
      880.0, 698.46, 659.25, 554.37,
      587.33, 880.0, 1046.5, 1174.66,
      1108.73, 932.33, 880.0, 1174.66
    ];
    const soloFreq = shredSolo[s];
    this.playTone(soloFreq, soloFreq, 0.068, 'sawtooth', 0.068, 0);
  }

  // 5. CHRONO-SHIFT — 174 BPM Time-Warp Glitch-Core / Overclocked Quantum Synth
  stepChronoShift(s, bar) {
    // Rapid Clockwork Polyrhythm Ticks + Breakcore Snare
    this.playTone(s % 2 === 0 ? 1900 : 1450, 900, 0.018, 'square', 0.035, 0);
    if (s === 0 || s === 6 || s === 10) this.playKick(0.12);
    if (s === 4 || s === 12 || (bar % 2 === 1 && s === 14)) this.playSnare(0.085);

    // Warped Quantum Sub-Bass
    const qRoots = [110.0, 87.31, 98.0, 73.42];
    if (s % 4 === 0 || s === 14) {
      this.playTone(qRoots[bar], qRoots[bar] * 0.85, 0.09, 'triangle', 0.085, 0);
    }

    // Crystalline Glitch-Core Arpeggio
    const crystalArp = [
      880.0, 1318.5, 1046.5, 987.77,
      783.99, 1174.66, 880.0, 659.25,
      987.77, 1567.98, 1318.5, 1174.66,
      1046.5, 880.0, 1318.5, 1760.0
    ];
    const cFreq = crystalArp[s];
    this.playTone(cFreq, cFreq * (s % 3 === 0 ? 1.06 : 1.0), 0.06, 'sine', 0.075, 0);
  }
}

window.soundEngine = new SoundEngine();
