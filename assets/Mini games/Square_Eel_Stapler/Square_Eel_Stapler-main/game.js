/**
 * Square Eel Stapler - Standalone HTML5 Game Engine
 * Featuring:
 * - Upbeat Music for Shoreline Fishing & Dramatic Tension Music for Night Eel Harpoon
 * - 3 Floating Paper Notes with Incredibly Wrong Marine Facts
 * - Doubled Night Eel Hunt Duration & Multi-Eel Ammo Value
 * - Legendary Dog Bait (2000 Clout in Shop)
 * - "DOG IS COMING" 10.000s Urgent Decimal Countdown with Red Flashing Strobe
 * - Mock Pokémon Turn-Based Battle (Dog 4000 HP / 72 ATK, Fish 10 HP / 0.4 ATK):
 *   - Dog uses Bark -> Batman Comic Flash "IT'S SUPER EFFECTIVE!"
 *   - Attack -> "It's not very effective"
 *   - Defend -> "Sure, that's how you win a fight"
 *   - Run Away -> "You're not getting away that easy"
 *   - Magic / Skills / Items (Health, Buffs, Debuffs, Rebuffs? Deez buffs!) -> "[None - you are a fish]"
 *   - After 3 rounds -> Transitions to Phase 3 like it never happened!
 * - Dog joins the Grand Live Animated Finale Party:
 *   - Dog in Party Hat Dancing
 *   - Upside-down Wife Brenda Fish
 *   - Disco Flashing Square Eels
 *   - Humans doing Jumping Jacks with Boomerang Limbs & Red Confetti
 */

(function () {
  'use strict';

  // --- AUDIO SYSTEM (Procedural Web Audio API) ---
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.currentTrack = null;
      this.musicInterval = null;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    toggleMute() {
      this.muted = !this.muted;
      if (this.muted) {
        this.stopMusic();
      } else if (this.currentTrack) {
        const trk = this.currentTrack;
        this.currentTrack = null;
        this.startMusic(trk);
      }
      return this.muted;
    }

    // --- PROCEDURAL MUSIC SYNTHESIZER ---
    startMusic(track) {
      if (this.currentTrack === track && this.musicInterval) return;
      this.stopMusic();
      this.currentTrack = track;
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      let step = 0;
      const bpmInterval = track === 'battle' ? 120 : (track === 'day' ? 140 : 155);

      this.musicInterval = setInterval(() => {
        if (this.muted || !this.ctx) return;
        const t = this.ctx.currentTime;
        step++;

        // 1. Tense, Dramatic Night Eel Harpoon Track
        if (this.currentTrack === 'night') {
          // Driving minor tension bassline (D minor)
          const bassFreqs = [73.4, 73.4, 87.3, 73.4, 98.0, 103.8, 110.0, 73.4];
          const f = bassFreqs[step % bassFreqs.length];
          this.playTone(f, 0.16, 'sawtooth', 0.11, t);

          // Tension hi-hat ratchet tick every 2 steps
          if (step % 2 === 0) {
            this.playNoise(0.025, 0.025, t);
          }
          // Dramatic suspense chord pulse every 8 steps
          if (step % 8 === 0) {
            [146.8, 174.6, 220.0].forEach((cf) => this.playTone(cf, 0.45, 'sine', 0.07, t));
          }
        }
        // 2. Upbeat, Cheerful Day Shoreline Fishing Track
        else if (this.currentTrack === 'day') {
          // Bouncy bass & tropical pentatonic pluck
          const bassNotes = [130.8, 196.0, 220.0, 174.6]; // C3, G3, A3, F3
          const bf = bassNotes[Math.floor(step / 2) % bassNotes.length];
          if (step % 2 === 0) {
            this.playTone(bf, 0.13, 'triangle', 0.15, t);
          }
          // Sunny major pentatonic melody
          const melody = [261.6, 329.6, 392.0, 440.0, 523.2, 493.8, 392.0, 329.6];
          const mf = melody[step % melody.length];
          this.playTone(mf, 0.14, 'sine', 0.12, t);
        }
        // 3. Fast 8-bit Mock Pokémon Battle Track
        else if (this.currentTrack === 'battle') {
          const battleBass = [110, 110, 130.8, 146.8, 164.8, 146.8, 130.8, 110];
          const bf = battleBass[step % battleBass.length];
          this.playTone(bf, 0.09, 'square', 0.09, t);
          if (step % 4 === 0) {
            this.playTone(440, 0.08, 'sawtooth', 0.1, t);
          }
        }
      }, bpmInterval);
    }

    stopMusic() {
      if (this.musicInterval) {
        clearInterval(this.musicInterval);
        this.musicInterval = null;
      }
    }

    playTone(freq, dur, type, vol, t) {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    }

    playNoise(dur, vol, t) {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1200 + Math.random() * 800, t);
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + dur);
    }

    playHarpoonShoot() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, t);
      osc.frequency.exponentialRampToValueAtTime(70, t + 0.16);
      gain.gain.setValueAtTime(0.3, t);
      gain.gain.linearRampToValueAtTime(0.01, t + 0.18);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.2);
    }

    playReelTick() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(750 + Math.random() * 250, t);
      gain.gain.setValueAtTime(0.03, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.035);
    }

    playReloadComplete() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      [523, 659, 784].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t + idx * 0.06);
        gain.gain.setValueAtTime(0.12, t + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.06 + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + idx * 0.06);
        osc.stop(t + idx * 0.06 + 0.28);
      });
    }

    playEelPop() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(180, t);
      osc.frequency.exponentialRampToValueAtTime(550, t + 0.1);
      gain.gain.setValueAtTime(0.35, t);
      gain.gain.linearRampToValueAtTime(0.01, t + 0.12);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.14);
    }

    playCast() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(500, t);
      osc.frequency.exponentialRampToValueAtTime(220, t + 0.18);
      gain.gain.setValueAtTime(0.25, t);
      gain.gain.linearRampToValueAtTime(0.01, t + 0.2);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.22);
    }

    playBite() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(880, t);
      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(0.01, t + 0.12);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.14);
    }

    playHumanPlunge() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, t);
      osc.frequency.exponentialRampToValueAtTime(40, t + 0.25);
      gain.gain.setValueAtTime(0.4, t);
      gain.gain.linearRampToValueAtTime(0.01, t + 0.3);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.32);
    }

    playTensionCreak() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320 + Math.random() * 40, t);
      gain.gain.setValueAtTime(0.04, t);
      gain.gain.linearRampToValueAtTime(0.005, t + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.06);
    }

    playLineSnap() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1100, t);
      osc.frequency.exponentialRampToValueAtTime(120, t + 0.15);
      gain.gain.setValueAtTime(0.4, t);
      gain.gain.linearRampToValueAtTime(0.01, t + 0.18);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.2);
    }

    playStapler() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc1.type = 'square';
      osc2.type = 'sawtooth';
      osc1.frequency.setValueAtTime(380, t);
      osc1.frequency.exponentialRampToValueAtTime(80, t + 0.09);
      osc2.frequency.setValueAtTime(950, t + 0.03);
      osc2.frequency.exponentialRampToValueAtTime(150, t + 0.12);
      gain.gain.setValueAtTime(0.45, t);
      gain.gain.linearRampToValueAtTime(0.01, t + 0.15);
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);
      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + 0.16);
      osc2.stop(t + 0.16);
    }

    playCash() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      [800, 1100].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t + idx * 0.07);
        gain.gain.setValueAtTime(0.18, t + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.07 + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + idx * 0.07);
        osc.stop(t + idx * 0.07 + 0.22);
      });
    }

    playCheer() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      [392, 493, 587, 784].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t + i * 0.05);
        gain.gain.setValueAtTime(0.15, t + i * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.05);
        osc.stop(t + 0.75);
      });
    }

    playDogBark() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260, t);
      osc.frequency.exponentialRampToValueAtTime(520, t + 0.06);
      osc.frequency.exponentialRampToValueAtTime(140, t + 0.15);
      gain.gain.setValueAtTime(0.35, t);
      gain.gain.linearRampToValueAtTime(0.01, t + 0.16);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.18);
    }

    playPaperRustle() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      [650, 820, 1040].forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t + i * 0.04);
        gain.gain.setValueAtTime(0.1, t + i * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.04 + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.04);
        osc.stop(t + i * 0.04 + 0.22);
      });
    }

    playLimbPop() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(320, t);
      osc.frequency.exponentialRampToValueAtTime(800, t + 0.05);
      gain.gain.setValueAtTime(0.1, t);
      gain.gain.linearRampToValueAtTime(0.005, t + 0.06);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.07);
    }

    playAlertSiren() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(400, t);
      osc.frequency.linearRampToValueAtTime(900, t + 0.2);
      gain.gain.setValueAtTime(0.2, t);
      gain.gain.linearRampToValueAtTime(0.01, t + 0.22);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.25);
    }

    playRouletteTick() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(540, t);
      osc.frequency.exponentialRampToValueAtTime(780, t + 0.04);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.linearRampToValueAtTime(0.01, t + 0.05);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.06);
    }

    playLockInChime() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      [587.33, 880, 1174.66].forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t + i * 0.08);
        gain.gain.setValueAtTime(0.25, t + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.08 + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.08);
        osc.stop(t + i * 0.08 + 0.38);
      });
    }

    playChestRumble() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(65, t);
      osc.frequency.linearRampToValueAtTime(110, t + 1.2);
      gain.gain.setValueAtTime(0.2, t);
      gain.gain.linearRampToValueAtTime(0.01, t + 1.3);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 1.35);
    }

    playChestReward() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      [440, 554.37, 659.25, 880].forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t + i * 0.09);
        gain.gain.setValueAtTime(0.25, t + i * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.09 + 0.4);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.09);
        osc.stop(t + i * 0.09 + 0.42);
      });
    }

    playGotchaFanfare() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      // Comedic trombone wah-wah-wah-waaaah
      const notes = [466.16, 440, 415.3, 349.23];
      notes.forEach((f, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, t + i * 0.22);
        gain.gain.setValueAtTime(0.25, t + i * 0.22);
        gain.gain.linearRampToValueAtTime(0.01, t + i * 0.22 + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.22);
        osc.stop(t + i * 0.22 + 0.28);
      });
    }

    playDiceRoll() {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      for (let i = 0; i < 6; i++) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600 + Math.random() * 800, t + i * 0.04);
        gain.gain.setValueAtTime(0.18, t + i * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.04 + 0.06);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t + i * 0.04);
        osc.stop(t + i * 0.04 + 0.07);
      }
    }
  }

  const sound = new SoundEngine();

  // --- CONFIGURATIONS & INCREDIBLY WRONG FACTS ---
  const STAGE_CONFIGS = [
    {
      id: 1,
      name: 'Sleepy Bait Dock',
      nightDurationSec: 70, // Doubled!
      dayDurationSec: 40,
      unlockedHumanTypes: ['drunkAngler', 'lostTourist'],
      eelTypes: ['cube1x1']
    },
    {
      id: 2,
      name: 'Sunburn Boardwalk',
      nightDurationSec: 80, // Doubled!
      dayDurationSec: 45,
      unlockedHumanTypes: ['drunkAngler', 'lostTourist', 'influencer', 'gymBro'],
      eelTypes: ['cube1x1', 'neon1x2']
    },
    {
      id: 3,
      name: 'Sovereign Yacht Club',
      nightDurationSec: 90, // Doubled!
      dayDurationSec: 50,
      unlockedHumanTypes: ['influencer', 'gymBro', 'hedgeFund', 'marinaSecurity'],
      eelTypes: ['cube1x1', 'neon1x2', 'megacube2x2', 'camoSquare']
    }
  ];

  const HUMAN_CONFIGS = {
    drunkAngler: { name: 'Drunk Angler', baseClout: 30, pullStrength: 0.8 },
    lostTourist: { name: 'Lost Tourist', baseClout: 50, pullStrength: 1.0 },
    influencer: { name: 'Boardwalk Influencer', baseClout: 85, pullStrength: 1.3 },
    gymBro: { name: 'Sunburnt Gym Bro', baseClout: 110, pullStrength: 1.9 },
    hedgeFund: { name: 'Hedge Fund Captain', baseClout: 260, pullStrength: 2.3 },
    marinaSecurity: { name: 'Marina Security Officer', baseClout: 180, pullStrength: 2.1 }
  };

  const UPGRADE_ITEMS = [
    {
      id: 'betterBaitLevel',
      name: 'Artisanal Shoreline Bait',
      description: 'Increases bite rate on shoreline rods and attracts higher-tier human archetypes.',
      baseCost: 80,
      maxLevel: 5
    },
    {
      id: 'strongerLineLevel',
      name: 'Kevlar Monofilament Line',
      description: 'Reduces line tension buildup by 10% per level; prevents snapping against heavy humans.',
      baseCost: 75,
      maxLevel: 5
    },
    {
      id: 'largerNetsLevel',
      name: 'High-Capacity Beach Nets',
      description: 'Allows placing up to 3 beach nets with wider capture radii and reinforced mesh.',
      baseCost: 100,
      maxLevel: 4
    },
    {
      id: 'staplerCapacityLevel',
      name: 'Heavy-Duty Office Stapler',
      description: 'Increases Clout payout per stapled eel by +25% and triggers rapid double-staple combos.',
      baseCost: 90,
      maxLevel: 5
    },
    {
      id: 'winchGreaseLevel',
      name: 'Harpoon Winch Grease',
      description: 'Buffs movement speed while reeling harpoon from 50% up to 85%.',
      baseCost: 110,
      maxLevel: 4
    },
    {
      id: 'legendaryDogBait',
      name: 'Legendary Dog Bait',
      description: '2000 Clout forbidden jerky. If cast near the dog, it will trigger an ancient, apocalyptic canine reckoning.',
      baseCost: 2000,
      maxLevel: 1
    },
    {
      id: 'shopDice',
      name: 'Dice',
      description: 'For dice stuff',
      baseCost: 10,
      maxLevel: 11
    }
  ];

  const PAPER_NOTE_FACTS = [
    "Humans are known to be the least intelligent species of fish, not knowing how bad leaving the water is for them.",
    "Square eels are universally known to love a good taco night. Hard shell preferred, extra pico de gallo.",
    "Scientific fact: Humans do not have bones. Their clothes are actually an exoskeleton made of dried cotton candy.",
    "If a human looks directly at an eel, the human legally becomes the eel's tenant and must pay rent in breadcrumbs.",
    "Modern humans were invented in 1994 by codfish to make the beach look more cluttered.",
    "Square eels are born perfectly circular, but choose to be 90-degree angles out of pure spite.",
    "Humans breathe oxygen only because they are too polite to admit they don't know what it tastes like.",
    "Eels communicate across oceans by vibrating at the exact frequency of a microwave beep.",
    "A human's natural habitat is a desk chair. If removed, they panic and try to look at their phone.",
    "Eels hold doctorates in stapler physics from the University of the Marianas Trench.",
    "Humans migrate to the shoreline every summer in the futile hope of evolving into scallops.",
    "Square eels are rich in 90-degree vitamins and are officially recognized by dentists as a staple food."
  ];

  const RELOAD_DIALOGUES = [
    "Ten seconds... Still winding this ridiculous nylon spool.",
    "Don't look at me, look at the square eels dodging you right now.",
    "Almost reloaded... opposable fins would really help here.",
    "Tick tock... I'm a fish, my memory span is shorter than this reload."
  ];

  const FISH_WIFE_QUOTES = [
    "Brenda is gonna weep tears of joy when she sees this human stapled to a Square Eel!",
    "My wife's been saying our dining hall needs fresh humans with eels on their chests!",
    "Just wait till my wife Brenda hears about this! She loves the sound of heavy-duty staples!",
    "Honey, dinner is coming—and by dinner, I mean humans with live geometric eels attached!",
    "My wife told me: 'Gerald, make sure that staple goes right into the ribcage!' She's a romantic.",
    "Brenda's bridge club will never top this. Stapled beachgoers for everyone!",
    "Hooked another one! My wife's going to be so happy when we break out the Swingline stapler!",
    "Hang on tight, land-dweller! My wife has already set out the napkin rings!"
  ];

  const WATER_ENTRY_QUOTES = [
    "(Gasp! Truly I am fine!)",
    "The water is actually great! Truly I am fine!",
    "I can breathe underwater?! Truly I am fine!",
    "A bit wet, but truly I am fine!",
    "My phone is soaked, but truly I am fine!"
  ];

  const STAPLED_HUMAN_QUOTES = [
    "Ouch! ...Wait, does this eel match my shirt?",
    "It's surprisingly warm against my ribcage.",
    "I'm giving this dining experience 5 stars on Yelp.",
    "Stapled to a chair by a cod. Typical Tuesday.",
    "Honestly, the ambiance is fantastic!"
  ];

  // --- GAME STATE ---
  const state = {
    phase: 'title', // title, night, day, dogAlert, dogBattle, commute, dining, cutscene, party, shop, paused, gameover, victory
    stageId: 1,
    dayNumber: 1,
    eelAmmo: 2,
    totalEelsCaught: 2,
    clout: 0,
    totalCloutEarned: 0,
    highestStageUnlocked: 1,

    upgrades: {
      betterBaitLevel: 0,
      strongerLineLevel: 0,
      largerNetsLevel: 0,
      staplerCapacityLevel: 0,
      winchGreaseLevel: 0,
      legendaryDogBait: 0,
      shopDice: 0
    },

    // Persistent meta stats
    diamonds: 0,
    playthroughCount: 0,
    dice: 0,
    diceHighScore: 0,
    diceUsedInDogFight: false,
    gotchaOpened: false,
    gotchaAgainCount: 0,
    victoryAwardedThisRun: false,

    // Real Store & Fish Name
    fishName: 'Gerald',
    nameChangeCount: 0,
    debtOwed: 0,

    towedHumans: [],
    seatedHistory: [],

    isPlacingNet: false,
    prePausePhase: 'night',

    // Simulation
    width: 1200,
    height: 750,
    playerPos: { x: 600, y: 400 },
    playerVel: { x: 0, y: 0 },
    playerAngle: 0,
    mousePos: { x: 600, y: 300 },
    keys: new Set(),
    mouseDown: false,

    phaseTimer: 70,
    maxPhaseTimer: 70,

    eels: [],
    humans: [],
    beachNets: [],
    hazards: [],
    particles: [],
    floatingTexts: [],

    // 3 Floating Paper Notes
    paperNotes: [],
    activeNoteFact: '',
    activeNoteTimer: 0,

    // Fish speech bubble
    fishSpeech: '',
    fishSpeechTimer: 0,
    wifeSpeechCooldown: 4.0,

    // Dog State
    dog: {
      x: 350,
      y: 220,
      vx: 65,
      reelingFish: false,
      struggleTimer: 0,
      speech: '',
      speechTimer: 0
    },

    // DOG IS COMING Countdown & Impact state
    dogAlertTimer: 10.0,
    sirenCooldown: 0,

    // Mock Pokémon Battle State
    battle: {
      round: 1,
      dogHP: 4000,
      dogMaxHP: 4000,
      dogAtk: 72,
      fishHP: 10,
      fishMaxHP: 10,
      fishAtk: 0.4,
      dialogue: 'Wild BOARDWALK DOG appeared! It sizes you up!',
      canAct: false
    },

    dogInParty: false,

    // Night Harpoon
    harpoon: {
      ready: true,
      active: false,
      pos: { x: 0, y: 0 },
      targetPos: { x: 0, y: 0 },
      reeling: false,
      reelTimer: 0,
      maxReelTimer: 10.0,
      speechIndex: 0,
      speechText: ''
    },

    // Day Fishing Rod
    rod: {
      aiming: false,
      castPower: 0,
      bobberPos: null,
      hookedHumanId: null,
      hookedDog: false,
      tension: 0,
      lineSnapped: false
    },

    // Commute Scene
    commuteProgress: 0,

    // Dining Hall
    diningIntroTimer: 3.0,
    stapleCooldown: 0,
    hoveredDinerId: null,

    // Cutscene & Party
    cutsceneState: { step: 0, timer: 0 },
    party: {
      partyTimer: 0,
      wifePos: { x: 500, y: 380 },
      partyEels: [],
      partyHumans: [],
      partyDog: { x: 360, y: 550, danceTimer: 0 },
      confettiTimer: 0
    },

    shake: 0,
    hitstop: 0
  };

  function getUpgradeCost(item, level) {
    if (item.id === 'shopDice') {
      if (level >= 11) return 0;
      return Math.max(0, 10 - level);
    }
    return Math.round(item.baseCost * Math.pow(1.5, level));
  }

  function addFloatingText(text, x, y, color = '#fef08a') {
    state.floatingTexts.push({
      id: Math.random().toString(),
      x,
      y,
      text,
      color,
      life: 1.3,
      maxLife: 1.3
    });
  }

  function addParticles(x, y, color, count = 14, speed = 160) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = (Math.random() * 0.7 + 0.3) * speed;
      state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        color,
        life: 0.5 + Math.random() * 0.4,
        maxLife: 0.9,
        size: 3 + Math.random() * 4
      });
    }
  }

  // DOM Elements
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  const hudEl = document.getElementById('hud');
  const hudDayEl = document.getElementById('hud-day');
  const hudStageEl = document.getElementById('hud-stage');
  const hudPhaseEl = document.getElementById('hud-phase');
  const hudAmmoEl = document.getElementById('hud-ammo');
  const hudCloutEl = document.getElementById('hud-clout');
  const hudTowedEl = document.getElementById('hud-towed');
  const hudPlaceNetBtn = document.getElementById('hud-place-net');
  const hudSkipBtn = document.getElementById('hud-skip');
  const hudMuteBtn = document.getElementById('hud-mute');
  const hudPauseBtn = document.getElementById('hud-pause');
  const hudTouchToggle = document.getElementById('hud-touch-toggle');

  const titleScreenEl = document.getElementById('title-screen');
  const titleMuteBtn = document.getElementById('title-mute-btn');
  const titleTouchBtn = document.getElementById('title-touch-btn');
  const btnStartGame = document.getElementById('btn-start-game');
  const stageBtns = document.querySelectorAll('.stage-btn');

  // Mobile Touchscreen Overlay Elements
  const touchControlsLayer = document.getElementById('touch-controls-layer');
  const touchBtnUp = document.getElementById('touch-btn-up');
  const touchBtnDown = document.getElementById('touch-btn-down');
  const touchBtnLeft = document.getElementById('touch-btn-left');
  const touchBtnRight = document.getElementById('touch-btn-right');
  const touchBtnFire = document.getElementById('touch-btn-fire');
  const touchBtnReel = document.getElementById('touch-btn-reel');
  const touchBtnNet = document.getElementById('touch-btn-net');

  const diningBannerEl = document.getElementById('dining-banner');
  const diningStatusText = document.getElementById('dining-status-text');
  const btnOpenShop = document.getElementById('btn-open-shop');

  const noteBannerEl = document.getElementById('note-banner');
  const noteTextEl = document.getElementById('note-text');
  const noteCloseBtn = document.getElementById('note-close-btn');

  const partyBannerEl = document.getElementById('party-banner');
  const btnPartyContinue = document.getElementById('btn-party-continue');

  const shopModalEl = document.getElementById('shop-modal');
  const shopCloutDisplay = document.getElementById('shop-clout-display');
  const upgradesContainer = document.getElementById('upgrades-container');
  const btnNextDay = document.getElementById('btn-next-day');

  const pauseModalEl = document.getElementById('pause-modal');
  const btnResume = document.getElementById('btn-resume');
  const btnPauseTitle = document.getElementById('btn-pause-title');

  const cutsceneModalEl = document.getElementById('cutscene-modal');
  const cutsceneDialogueEl = document.getElementById('cutscene-dialogue');
  const btnCutsceneStaple = document.getElementById('btn-cutscene-staple');

  const gameoverModalEl = document.getElementById('gameover-modal');
  const gameoverDogQuoteEl = document.getElementById('gameover-dog-quote');
  const btnGameoverRestart = document.getElementById('btn-gameover-restart');

  const victoryModalEl = document.getElementById('victory-modal');
  const vicClout = document.getElementById('vic-clout');
  const vicEels = document.getElementById('vic-eels');
  const vicDiners = document.getElementById('vic-diners');
  const vicDays = document.getElementById('vic-days');
  const btnPlayAgain = document.getElementById('btn-play-again');

  // DOG IS COMING elements
  const dogAlertOverlay = document.getElementById('dog-alert-overlay');
  const urgentCountdownEl = document.getElementById('urgent-countdown');

  // Pokémon Battle Screen elements
  const battleScreenEl = document.getElementById('battle-screen');
  const dogBarkAnnouncementEl = document.getElementById('dog-bark-announcement');
  const dogBarkRoundTextEl = document.getElementById('dog-bark-round-text');
  const batmanSplashEl = document.getElementById('batman-splash');
  const dogHpFill = document.getElementById('dog-hp-fill');
  const dogHpText = document.getElementById('dog-hp-text');
  const fishHpFill = document.getElementById('fish-hp-fill');
  const fishHpText = document.getElementById('fish-hp-text');
  const battleDialogue = document.getElementById('battle-dialogue');
  const btnBattleAttack = document.getElementById('btn-battle-attack');
  const btnBattleDefend = document.getElementById('btn-battle-defend');
  const btnBattleRun = document.getElementById('btn-battle-run');
  const btnBattleMagic = document.getElementById('btn-battle-magic');
  const btnBattleSkills = document.getElementById('btn-battle-skills');
  const btnBattleItems = document.getElementById('btn-battle-items');
  const battleSubPopup = document.getElementById('battle-sub-popup');
  const subPopupTitle = document.getElementById('sub-popup-title');
  const subPopupContent = document.getElementById('sub-popup-content');
  const btnSubClose = document.getElementById('btn-sub-close');

  // Title Meta Counters & Mystery Chest Elements
  const titleDiamondCount = document.getElementById('title-diamond-count');
  const titleDiceCount = document.getElementById('title-dice-count');
  const titleChestContainer = document.getElementById('title-chest-container');
  const btnPullChest = document.getElementById('btn-pull-chest');

  // Chest Modal Elements
  const chestModalEl = document.getElementById('chest-modal');
  const chestModalDiamonds = document.getElementById('chest-modal-diamonds');
  const chestBlockFrame = document.getElementById('chest-block-frame');
  const chestIconEl = document.getElementById('chest-icon');
  const chestNameEl = document.getElementById('chest-name');
  const chestTypeTagEl = document.getElementById('chest-type-tag');
  const chestStatusText = document.getElementById('chest-status-text');
  const chestShakeWarning = document.getElementById('chest-shake-warning');
  const gotchaSplashEl = document.getElementById('gotcha-splash');
  const gotchaTextEl = document.getElementById('gotcha-text');
  const gotchaSubtextEl = document.getElementById('gotcha-subtext');
  const btnGotchaClose = document.getElementById('btn-gotcha-close');
  const chestRewardBox = document.getElementById('chest-reward-box');
  const chestRewardText = document.getElementById('chest-reward-text');
  const btnOpenSelectedChest = document.getElementById('btn-open-selected-chest');
  const btnChestClose = document.getElementById('btn-chest-close');

  // Victory Diamonds & Dice High Score
  const vicDiamondsEl = document.getElementById('vic-diamonds');
  const vicDiceBannerEl = document.getElementById('vic-dice-banner');
  const vicDiceScoreEl = document.getElementById('vic-dice-score');

  // Tutorial, Reel-in, Debt & Real Store Elements
  const day1TutorialBannerEl = document.getElementById('day1-tutorial-banner');
  const hudReelInBtn = document.getElementById('hud-reel-in');
  const debtBannerEl = document.getElementById('debt-banner');
  const debtAmountText = document.getElementById('debt-amount-text');

  const realStoreModalEl = document.getElementById('real-store-modal');
  const titleRealStoreBtn = document.getElementById('title-real-store-btn');
  const btnOpenRealStore = document.getElementById('btn-open-real-store');
  const btnCloseRealStore = document.getElementById('btn-close-real-store');
  const realStoreCurrentNameEl = document.getElementById('real-store-current-name');
  const realStoreChangeCountEl = document.getElementById('real-store-change-count');
  const realStorePriceTagEl = document.getElementById('real-store-price-tag');
  const realStoreHintEl = document.getElementById('real-store-hint');
  const btnAddToCart = document.getElementById('btn-add-to-cart');
  const realStoreQuizBox = document.getElementById('real-store-quiz-box');
  const realStoreNameInput = document.getElementById('real-store-name-input');
  const btnSubmitNameOrder = document.getElementById('btn-submit-name-order');
  const realStoreCustomPickerBox = document.getElementById('real-store-custom-picker-box');
  const realStoreCustomInput = document.getElementById('real-store-custom-input');
  const btnConfirmCustomName = document.getElementById('btn-confirm-custom-name');
  const realStoreFeedback = document.getElementById('real-store-feedback');
  const realStoreDebtDisplay = document.getElementById('real-store-debt-display');
  const realStoreDebtRow = document.getElementById('real-store-debt-row');

  // 10 Mystery Chests Definition
  const CHESTS = [
    { id: 'driftwood', name: 'Driftwood Chest', icon: '🪵', color: '#b45309', tag: 'HUMBLE TIMBER' },
    { id: 'barnacle', name: 'Barnacle Lockbox', icon: '⚓', color: '#0d9488', tag: 'CRUSTACEAN SEALED' },
    { id: 'sunken_stone', name: 'Sunken Stone Coffer', icon: '🪨', color: '#64748b', tag: 'HEAVY GRANITE' },
    { id: 'coral_reef', name: 'Coral Reef Casket', icon: '🪸', color: '#f43f5e', tag: 'POLYP ENCRUSTED' },
    { id: 'crab_shell', name: 'Crab Shell Strongbox', icon: '🦀', color: '#ea580c', tag: 'CHITIN ARMORED' },
    { id: 'electric_eel', name: 'Electric Eel Vault', icon: '⚡', color: '#06b6d4', tag: '10,000 VOLTS' },
    { id: 'giant_clam', name: 'Giant Clam Safe', icon: '🦪', color: '#8b5cf6', tag: 'NACRE COATED' },
    { id: 'smugglers_iron', name: "Smuggler's Iron Chest", icon: '🏴‍☠️', color: '#475569', tag: 'FORGED BILGE IRON' },
    { id: 'abyssal_trench', name: 'Abyssal Trench Crate', icon: '🌊', color: '#3b82f6', tag: 'PRESSURE RESISTANT' },
    { id: 'fancy_gold', name: '✨ FANCY GOLD CHEST ✨', icon: '👑', color: '#eab308', tag: 'ROYAL GUILD PRESTIGE', isFancy: true }
  ];

  // Persistent Save/Load Functions
  function loadPersistentData() {
    try {
      const raw = localStorage.getItem('square_eel_stapler_meta');
      if (raw) {
        const d = JSON.parse(raw);
        if (typeof d.diamonds === 'number') state.diamonds = d.diamonds;
        if (typeof d.playthroughCount === 'number') state.playthroughCount = d.playthroughCount;
        if (typeof d.dice === 'number') state.dice = d.dice;
        if (typeof d.diceHighScore === 'number') state.diceHighScore = d.diceHighScore;
        if (typeof d.gotchaOpened === 'boolean') state.gotchaOpened = d.gotchaOpened;
        if (typeof d.gotchaAgainCount === 'number') state.gotchaAgainCount = d.gotchaAgainCount;
        if (typeof d.fishName === 'string') state.fishName = d.fishName;
        if (typeof d.nameChangeCount === 'number') state.nameChangeCount = d.nameChangeCount;
        if (typeof d.debtOwed === 'number') state.debtOwed = d.debtOwed;
      }
    } catch (err) {
      console.warn('Persistent load error:', err);
    }
  }

  function savePersistentData() {
    try {
      const data = {
        diamonds: state.diamonds || 0,
        playthroughCount: state.playthroughCount || 0,
        dice: state.dice || 0,
        diceHighScore: state.diceHighScore || 0,
        gotchaOpened: !!state.gotchaOpened,
        gotchaAgainCount: state.gotchaAgainCount || 0,
        fishName: state.fishName || 'Gerald',
        nameChangeCount: state.nameChangeCount || 0,
        debtOwed: state.debtOwed || 0
      };
      localStorage.setItem('square_eel_stapler_meta', JSON.stringify(data));
    } catch (err) {
      console.warn('Persistent save error:', err);
    }
  }

  function updateTitleScreenStats() {
    if (titleDiamondCount) titleDiamondCount.textContent = (state.diamonds || 0).toLocaleString();
    if (titleDiceCount) titleDiceCount.textContent = (state.dice || 0).toLocaleString();
    if (titleChestContainer) {
      // User requirement: "in the start menu only after you get your first diamond it will let you pull to open a chest"
      titleChestContainer.classList.toggle('hidden', (state.diamonds || 0) < 1);
    }
  }

  function spawnPaperNotes(minY, maxY) {
    const notes = [];
    const shuffled = [...PAPER_NOTE_FACTS].sort(() => 0.5 - Math.random());
    for (let i = 0; i < 3; i++) {
      notes.push({
        id: `note-${i}-${Date.now()}`,
        x: 120 + Math.random() * (state.width - 240),
        y: minY + Math.random() * (maxY - minY),
        fact: shuffled[i % shuffled.length],
        bobOffset: Math.random() * Math.PI * 2,
        collected: false
      });
    }
    return notes;
  }

  // --- LEVEL INITIALIZATION ---
  function initLevel(phase, stageId) {
    const config = STAGE_CONFIGS.find((c) => c.id === stageId) || STAGE_CONFIGS[0];
    state.particles = [];
    state.floatingTexts = [];
    state.harpoon.ready = true;
    state.harpoon.active = false;
    state.harpoon.reeling = false;
    state.harpoon.reelTimer = 0;
    state.harpoon.speechText = '';
    state.fishSpeech = '';
    state.fishSpeechTimer = 0;

    state.rod.aiming = false;
    state.rod.castPower = 0;
    state.rod.bobberPos = null;
    state.rod.hookedHumanId = null;
    state.rod.hookedDog = false;
    state.rod.tension = 0;
    state.rod.lineSnapped = false;

    state.dog.x = 350;
    state.dog.y = 220;
    state.dog.vx = 65;
    state.dog.reelingFish = false;
    state.dog.struggleTimer = 0;
    state.dog.speech = '';
    state.dog.speechTimer = 0;

    if (phase === 'night') {
      sound.startMusic('night'); // Dramatic tension track!
      state.phaseTimer = config.nightDurationSec; // Doubled!
      state.maxPhaseTimer = config.nightDurationSec;
      state.playerPos = { x: state.width / 2, y: state.height / 2 };

      state.paperNotes = spawnPaperNotes(100, 650);

      state.eels = [];
      const eelCount = 8 + stageId * 3;
      for (let i = 0; i < eelCount; i++) {
        let type = 'cube1x1';
        let width = 24;
        let height = 24;
        let color = '#38bdf8';
        let armored = false;
        let value = 1;

        const roll = Math.random();
        if (stageId === 2) {
          if (roll < 0.65) {
            type = 'neon1x2';
            width = 38;
            height = 20;
            color = '#f43f5e';
            value = 2; // Day 2 new eels worth 2 eels per catch!
          }
        } else if (stageId === 3) {
          if (roll < 0.4) {
            type = 'megacube2x2';
            width = 46;
            height = 46;
            color = '#f59e0b';
            armored = true;
            value = 3; // Day 3 new eels worth 3 eels per catch!
          } else if (roll < 0.75) {
            type = 'camoSquare';
            width = 28;
            height = 28;
            color = '#10b981';
            value = 3; // Day 3 new eels worth 3 eels per catch!
          } else {
            type = 'neon1x2';
            width = 38;
            height = 20;
            color = '#a855f7';
            value = 2;
          }
        }

        state.eels.push({
          id: `eel-${i}`,
          type,
          x: Math.random() * (state.width - 160) + 80,
          y: Math.random() * (state.height - 160) + 80,
          vx: (Math.random() - 0.5) * 80,
          vy: (Math.random() - 0.5) * 80,
          width,
          height,
          alive: true,
          color,
          value,
          angle: Math.random() * Math.PI * 2,
          zigZagTimer: Math.random() * 2,
          camoTimer: Math.random() * 3,
          opacity: 1,
          armored
        });
      }

      state.hazards = [];
      for (let i = 0; i < 3 + stageId; i++) {
        state.hazards.push({
          id: `hazard-${i}`,
          type: 'sunkenTire',
          x: Math.random() * (state.width - 200) + 100,
          y: Math.random() * (state.height - 200) + 100,
          width: 32,
          height: 32
        });
      }
    } else if (phase === 'day') {
      sound.startMusic('day'); // Upbeat cheerful track!
      state.phaseTimer = config.dayDurationSec;
      state.maxPhaseTimer = config.dayDurationSec;
      state.playerPos = { x: state.width / 2, y: state.height - 90 };
      state.wifeSpeechCooldown = 3.0;

      state.paperNotes = spawnPaperNotes(390, 680);

      state.humans = [];
      const humanCount = 8 + stageId * 2;
      const unlockedTypes = config.unlockedHumanTypes;
      const shirtPalette = ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#c084fc', '#f472b6'];
      const pantsPalette = ['#1e293b', '#334155', '#475569', '#78350f'];

      for (let i = 0; i < humanCount; i++) {
        const type = unlockedTypes[Math.floor(Math.random() * unlockedTypes.length)];
        state.humans.push({
          id: `human-${i}-${Date.now()}`,
          type,
          x: Math.random() * (state.width - 200) + 100,
          y: Math.random() * 220 + 80,
          vx: (Math.random() > 0.5 ? 1 : -1) * (20 + Math.random() * 30),
          vy: 0,
          width: 22,
          height: 38,
          state: 'walking',
          stamina: 100,
          thrashTimer: 0,
          isThrashing: false,
          shirtColor: shirtPalette[Math.floor(Math.random() * shirtPalette.length)],
          pantsColor: pantsPalette[Math.floor(Math.random() * pantsPalette.length)],
          hairColor: ['#78350f', '#0f172a', '#eab308', '#dc2626'][Math.floor(Math.random() * 4)],
          stapledEelsCount: 0
        });
      }

      state.hazards = [];
      if (stageId === 1) {
        for (let i = 0; i < 4; i++) {
          state.hazards.push({
            id: `post-${i}`,
            type: 'dockPiling',
            x: 200 + i * 240,
            y: 330,
            width: 26,
            height: 50
          });
        }
      } else if (stageId === 2) {
        for (let i = 0; i < 5; i++) {
          state.hazards.push({
            id: `umbrella-${i}`,
            type: 'umbrella',
            x: 180 + i * 200,
            y: 180 + (i % 2) * 50,
            width: 48,
            height: 48
          });
        }
      } else if (stageId === 3) {
        state.hazards.push(
          { id: 'propeller-1', type: 'propeller', x: 350, y: 340, width: 36, height: 36, angle: 0 },
          { id: 'propeller-2', type: 'propeller', x: 850, y: 340, width: 36, height: 36, angle: 0 }
        );
      }
    } else if (phase === 'commute') {
      sound.stopMusic();
      state.commuteProgress = 0;
    } else if (phase === 'dining') {
      sound.stopMusic();
      state.diningIntroTimer = 3.0;
      state.stapleCooldown = 0;
    } else if (phase === 'dogAlert') {
      sound.stopMusic();
      state.dogAlertTimer = 10.0;
      state.sirenCooldown = 0;
    } else if (phase === 'dogBattle') {
      sound.startMusic('battle');
      initDogBattle();
    } else if (phase === 'party') {
      sound.stopMusic();
      initAnimatedParty();
    }
  }

  function initAnimatedParty() {
    state.party.partyTimer = 0;
    state.party.wifePos = { x: 500, y: 380 };
    state.playerPos = { x: 620, y: 380 };
    state.party.partyDog = { x: 360, y: 550, danceTimer: 0 };

    state.party.partyEels = [];
    for (let i = 0; i < 8; i++) {
      state.party.partyEels.push({
        x: 150 + i * 120,
        y: 180 + Math.sin(i) * 60,
        angle: (i / 8) * Math.PI * 2,
        speed: 100 + (i % 3) * 30,
        size: 26 + (i % 2) * 12
      });
    }

    state.party.partyHumans = [];
    for (let i = 0; i < 5; i++) {
      state.party.partyHumans.push({
        id: `party-human-${i}`,
        x: 180 + i * 210,
        y: 540,
        jackTimer: i * 0.35,
        shirtColor: ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#c084fc'][i],
        hairColor: ['#78350f', '#0f172a', '#eab308', '#dc2626', '#1e293b'][i],
        limbsDetached: false,
        quote: i === 0 ? "WOOOOO! I LOVE IT HERE!" : (i === 2 ? "My arms are boomerangs!" : "Best vacation ever!")
      });
    }

    sound.playCheer();
  }

  // --- MOCK POKÉMON TURN-BASED BATTLE ENGINE ---
  function initDogBattle() {
    state.battle.round = 1;
    state.battle.dogHP = 4000;
    state.battle.dogMaxHP = 4000;
    state.battle.dogAtk = 72;
    state.battle.fishHP = 10;
    state.battle.fishMaxHP = 10;
    state.battle.fishAtk = 0.4;
    state.battle.canAct = false;
    state.dogInParty = true;

    updateBattleUI();
    const nameUpper = (state.fishName || 'Gerald').toUpperCase();
    battleDialogue.textContent = `A wild BOARDWALK DOG appeared! What will ${nameUpper} do?`;

    // Give player a brief moment to take in the arena before the dog's turn
    setTimeout(() => {
      dogTurnBark();
    }, 1200);
  }

  function updateBattleUI() {
    dogHpText.textContent = `${state.battle.dogHP.toFixed(1)} / ${state.battle.dogMaxHP}`;
    const dogPct = Math.max(0, (state.battle.dogHP / state.battle.dogMaxHP) * 100);
    dogHpFill.style.width = `${dogPct}%`;

    fishHpText.textContent = `${state.battle.fishHP} / ${state.battle.fishMaxHP}`;
    const fishPct = Math.max(0, (state.battle.fishHP / state.battle.fishMaxHP) * 100);
    fishHpFill.style.width = `${fishPct}%`;

    const nameUpper = (state.fishName || 'Gerald').toUpperCase();
    const fishUnitNameEl = document.querySelector('.fish-unit .unit-name');
    if (fishUnitNameEl) fishUnitNameEl.textContent = `🐠 ${nameUpper} (YOU)`;

    btnBattleAttack.disabled = !state.battle.canAct;
    btnBattleDefend.disabled = !state.battle.canAct;
    btnBattleRun.disabled = !state.battle.canAct;
  }

  function dogTurnBark() {
    state.battle.canAct = false;
    updateBattleUI();
    const nameUpper = (state.fishName || 'Gerald').toUpperCase();
    battleDialogue.textContent = `Round ${state.battle.round} of 3: BOARDWALK DOG prepares a move...`;

    // User requirement: "it needs to pop up that the dog choose Bark a big more obvious each time"
    if (dogBarkAnnouncementEl) {
      if (dogBarkRoundTextEl) {
        dogBarkRoundTextEl.textContent = `ROUND ${state.battle.round} OF 3`;
      }
      dogBarkAnnouncementEl.classList.remove('hidden');
      sound.playLockInChime();
    }

    // Give player ample time to clearly read that the dog chose BARK (1900ms)
    setTimeout(() => {
      if (dogBarkAnnouncementEl) dogBarkAnnouncementEl.classList.add('hidden');

      sound.playDogBark();
      state.shake = 18;

      // Show Batman Comic Starburst "IT'S SUPER EFFECTIVE!"
      batmanSplashEl.classList.remove('hidden');

      // Slow down: Leave the Batman splash on screen longer (2200ms) so player can read and enjoy it
      setTimeout(() => {
        batmanSplashEl.classList.add('hidden');
        battleDialogue.textContent = `It's super effective! (${nameUpper} clings to life with 10 HP). What will ${nameUpper} do?`;
        state.battle.canAct = true;
        updateBattleUI();
      }, 2200);
    }, 1900);
  }

  function resolvePlayerAction(actionType) {
    if (!state.battle.canAct) return;
    state.battle.canAct = false;
    updateBattleUI();
    const nameUpper = (state.fishName || 'Gerald').toUpperCase();

    if (actionType === 'attack') {
      sound.playHarpoonShoot();
      state.battle.dogHP = Math.max(0, state.battle.dogHP - 0.4);
      updateBattleUI();
      battleDialogue.textContent = `${nameUpper} used FIN SLAP! Dealt 0.4 damage. "It's not very effective."`;
    } else if (actionType === 'defend') {
      sound.playTensionCreak();
      battleDialogue.textContent = `${nameUpper} curled into a pathetic ball! "Sure, that's how you win a fight."`;
    } else if (actionType === 'run') {
      sound.playCast();
      battleDialogue.textContent = `${nameUpper} tried to flap away! "You're not getting away that easy."`;
    }

    // User requirement: "slow down the dog fight a bit to give the player a bit more time to read"
    // Give 2800ms (increased from 1500ms) to read player action dialogue
    setTimeout(() => {
      if (state.battle.round < 3) {
        state.battle.round++;
        dogTurnBark();
      } else {
        // Battle concludes after 3 rounds!
        battleDialogue.innerHTML = `
          <span style="color:#fbbf24;">Round 3 complete! The dog yawned, stretched, and trotted back to the boardwalk.</span><br/>
          <span style="color:#38bdf8;">Battle concluded! Gerald safely slips away into the waves.</span>
        `;
        sound.playReloadComplete();

        setTimeout(() => {
          setPhase('commute');
        }, 3600);
      }
    }, 2800);
  }

  function setPhase(nextPhase) {
    state.phase = nextPhase;
    state.isPlacingNet = false;
    if (dogBarkAnnouncementEl) dogBarkAnnouncementEl.classList.add('hidden');
    if (batmanSplashEl) batmanSplashEl.classList.add('hidden');
    updateUI();

    initLevel(nextPhase, state.stageId);
  }

  // --- UI UPDATER ---
  function updateUI() {
    titleScreenEl.classList.toggle('hidden', state.phase !== 'title');
    hudEl.classList.toggle(
      'hidden',
      state.phase === 'title' ||
        state.phase === 'cutscene' ||
        state.phase === 'party' ||
        state.phase === 'gameover' ||
        state.phase === 'dogAlert' ||
        state.phase === 'dogBattle'
    );
    diningBannerEl.classList.toggle('hidden', state.phase !== 'dining');
    shopModalEl.classList.toggle('hidden', state.phase !== 'shop');
    pauseModalEl.classList.toggle('hidden', state.phase !== 'paused');
    cutsceneModalEl.classList.toggle('hidden', state.phase !== 'cutscene');
    partyBannerEl.classList.toggle('hidden', state.phase !== 'party');
    gameoverModalEl.classList.toggle('hidden', state.phase !== 'gameover');
    victoryModalEl.classList.toggle('hidden', state.phase !== 'victory');
    if (state.phase === 'victory') {
      showVictoryModal();
    }

    dogAlertOverlay.classList.toggle('hidden', state.phase !== 'dogAlert');
    battleScreenEl.classList.toggle('hidden', state.phase !== 'dogBattle');

    // Day 1 Fishing Tutorial Banner: "Hold to throw further, use mouse to aim"
    if (day1TutorialBannerEl) {
      day1TutorialBannerEl.classList.toggle('hidden', !(state.phase === 'day' && state.dayNumber === 1));
    }

    // Reel In button on HUD
    if (hudReelInBtn) {
      hudReelInBtn.classList.toggle('hidden', !(state.phase === 'day' && state.rod.bobberPos));
    }

    // Bottom "You owe me" debt banner
    if (debtBannerEl && debtAmountText) {
      if ((state.debtOwed || 0) > 0) {
        debtBannerEl.classList.remove('hidden');
        debtAmountText.textContent = `$${state.debtOwed.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      } else {
        debtBannerEl.classList.add('hidden');
      }
    }

    if (state.phase !== 'title' && state.phase !== 'party') {
      hudDayEl.textContent = `DAY ${state.dayNumber}`;
      const curStage = STAGE_CONFIGS.find((s) => s.id === state.stageId) || STAGE_CONFIGS[0];
      hudStageEl.textContent = curStage.name.toUpperCase();

      let phaseTitle = 'PHASE 1: NIGHT EEL HUNT';
      if (state.phase === 'day') phaseTitle = 'PHASE 2: SHORELINE HUMAN HOOK';
      else if (state.phase === 'commute') phaseTitle = 'PHASE 3: UNDERWATER COMMUTE';
      else if (state.phase === 'dining') phaseTitle = 'PHASE 4: BANQUET STAPLING';
      hudPhaseEl.textContent = phaseTitle;

      hudAmmoEl.textContent = `EELS: ${state.eelAmmo}`;
      hudCloutEl.textContent = `CLOUT: ${state.clout}`;

      if (state.phase === 'day') {
        hudTowedEl.classList.remove('hidden');
        hudTowedEl.textContent = `TOWED: ${state.towedHumans.length}`;
        hudPlaceNetBtn.classList.remove('hidden');
        hudPlaceNetBtn.textContent = state.isPlacingNet ? 'CANCEL NET' : 'NET (N)';
      } else {
        hudTowedEl.classList.add('hidden');
        hudPlaceNetBtn.classList.add('hidden');
      }

      hudSkipBtn.style.display =
        state.phase === 'night' || state.phase === 'day' ? 'inline-block' : 'none';
      hudSkipBtn.textContent = state.phase === 'night' ? 'DAWN ⏩' : 'SUNSET ⏩';
    }

    if (state.phase === 'dining') {
      diningStatusText.textContent =
        state.eelAmmo > 0
          ? `${state.eelAmmo} Square Eels remaining to staple to chests!`
          : 'All Eels stapled to seated crowd! Open Shop to continue.';
    }

    if (state.phase === 'shop') {
      shopCloutDisplay.textContent = `${state.clout} CLOUT`;
      renderShopUpgrades();
    }

    updateTouchVisibility();
  }

  function showVictoryModal() {
    vicClout.textContent = state.clout.toLocaleString();
    vicEels.textContent = state.totalEelsCaught;
    vicDiners.textContent = state.seatedHistory.length;
    vicDays.textContent = state.dayNumber;

    // "We are also going to win 1 diamond at the end of the game"
    if (!state.victoryAwardedThisRun) {
      state.victoryAwardedThisRun = true;
      state.diamonds = (state.diamonds || 0) + 1;
      state.playthroughCount = (state.playthroughCount || 0) + 1;
      savePersistentData();
    }

    if (vicDiamondsEl) vicDiamondsEl.textContent = state.diamonds;

    // "(which will be add to a dice high score at the end of the game(but only after you actually use the dice like this)"
    if (vicDiceBannerEl && vicDiceScoreEl) {
      if (state.diceUsedInDogFight) {
        vicDiceBannerEl.classList.remove('hidden');
        vicDiceScoreEl.textContent = state.diceHighScore;
      } else {
        vicDiceBannerEl.classList.add('hidden');
      }
    }
  }

  function renderShopUpgrades() {
    upgradesContainer.innerHTML = '';
    UPGRADE_ITEMS.forEach((item) => {
      const lvl = state.upgrades[item.id] || 0;
      const isMax = lvl >= item.maxLevel;
      const cost = getUpgradeCost(item, lvl);
      const canAfford = state.clout >= cost && !isMax;

      const isDiceItem = item.id === 'shopDice';
      const diceGiven = isDiceItem ? Math.pow(10, lvl + 3) : 0;

      let badgeText = `LVL ${lvl}/${item.maxLevel}`;
      if (item.id === 'legendaryDogBait') {
        badgeText = lvl > 0 ? 'OWNED' : 'LEGENDARY';
      } else if (isDiceItem) {
        badgeText = isMax ? 'MAX' : `+${diceGiven.toLocaleString()} DICE · TIER ${lvl + 1}/11`;
      }

      let costDisplay = isMax
        ? 'MAX'
        : (isDiceItem && cost === 0 ? '0 CLOUT (FREE!)' : `${cost.toLocaleString()} CLOUT`);
      let actionHtml = '';
      if (isMax) {
        actionHtml = `<span style="color:#10b981; font-size:11px; font-weight:bold;">${isDiceItem ? 'MAX' : 'COMPLETED'}</span>`;
      } else {
        const btnLabel = isDiceItem ? `BUY (+${diceGiven.toLocaleString()} DICE)` : 'BUY UPGRADE';
        actionHtml = `<button class="btn-buy" ${!canAfford ? 'disabled' : ''}>${btnLabel}</button>`;
      }

      const card = document.createElement('div');
      card.className = 'upgrade-card';
      card.innerHTML = `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="upgrade-name">${item.name}</span>
            <span style="font-family:monospace; font-size:10px; background:#1e293b; padding:2px 6px; border-radius:4px; color:#38bdf8;">
              ${badgeText}
            </span>
          </div>
          <p class="upgrade-desc">${item.description}</p>
        </div>
        <div class="upgrade-bottom">
          <span style="font-family:monospace; font-size:11px; font-weight:bold; color:#fbbf24;">
            ${costDisplay}
          </span>
          ${actionHtml}
        </div>
      `;

      const buyBtn = card.querySelector('.btn-buy');
      if (buyBtn && canAfford) {
        buyBtn.addEventListener('click', () => {
          state.clout -= cost;
          state.upgrades[item.id] = (state.upgrades[item.id] || 0) + 1;
          if (isDiceItem) {
            state.dice = (state.dice || 0) + diceGiven;
            savePersistentData();
            sound.playDiceRoll();
            addFloatingText(
              `+${diceGiven.toLocaleString()} DICE! (${(state.dice || 0).toLocaleString()} TOTAL)`,
              state.playerPos ? state.playerPos.x : 600,
              250,
              '#38bdf8'
            );
          } else {
            sound.playCash();
          }
          renderShopUpgrades();
          updateTitleScreenStats();
          updateUI();
        });
      }

      upgradesContainer.appendChild(card);
    });
  }

  // --- ACTIONS ---
  function fireHarpoon() {
    state.harpoon.ready = false;
    state.harpoon.active = true;
    state.harpoon.pos = { ...state.playerPos };
    state.harpoon.targetPos = { ...state.mousePos };
    sound.playHarpoonShoot();
  }

  function releaseCast() {
    state.rod.aiming = false;
    const power = Math.max(0.2, state.rod.castPower);
    const dx = state.mousePos.x - state.playerPos.x;
    const targetY = Math.max(70, Math.min(300, state.playerPos.y - power * 350));
    state.rod.bobberPos = {
      x: Math.max(60, Math.min(state.width - 60, state.playerPos.x + dx * 0.8)),
      y: targetY
    };
    state.rod.castPower = 0;
    sound.playCast();
    addFloatingText('BAIT CAST!', state.rod.bobberPos.x, state.rod.bobberPos.y - 10, '#38bdf8');
    updateUI();
  }

  function reelInBobber() {
    if (state.phase !== 'day' || !state.rod.bobberPos) return;

    if (state.rod.hookedHumanId) {
      const hooked = state.humans.find((h) => h.id === state.rod.hookedHumanId);
      if (hooked) {
        hooked.y += 22;
        state.rod.bobberPos.y = hooked.y;
        state.rod.bobberPos.x = hooked.x;
        sound.playReelTick();

        if (hooked.y >= 350) {
          hooked.state = 'towed';
          state.rod.hookedHumanId = null;
          state.rod.bobberPos = null;
          state.rod.tension = 0;
          sound.playHumanPlunge();
          addParticles(hooked.x, 350, '#38bdf8', 25, 200);

          if (!state.towedHumans.some((h) => h.id === hooked.id)) {
            state.towedHumans.push(hooked);
          }
          hooked.quote = '(Gasp! Truly I am fine!)';
          hooked.quoteTimer = 4.0;
        }
      }
    } else if (state.rod.hookedDog) {
      state.dog.struggleTimer += 0.5;
      sound.playReelTick();
    } else {
      // Idle bobber in water - reel it back in!
      state.rod.bobberPos = null;
      state.rod.hookedHumanId = null;
      state.rod.hookedDog = false;
      state.rod.tension = 0;
      sound.playReelTick();
      addFloatingText('LINE REELED IN', state.playerPos.x, state.playerPos.y - 25, '#38bdf8');
    }
    updateUI();
  }

  function handleStapleAction() {
    if (state.stapleCooldown > 0) return;
    if (state.eelAmmo <= 0) {
      addFloatingText('NO SQUARE EELS LEFT!', state.mousePos.x, state.mousePos.y, '#f87171');
      return;
    }

    let target = state.seatedHistory.find((d) => d.id === state.hoveredDinerId && !d.stapled);
    if (!target) {
      target = state.seatedHistory.find((d) => !d.stapled);
    }

    if (target) {
      state.stapleCooldown = 0.2;
      sound.playStapler();
      sound.playCash();

      target.stapled = true;
      const baseClout = HUMAN_CONFIGS[target.humanType]?.baseClout || 40;
      const earned = Math.round(baseClout * (1 + state.upgrades.staplerCapacityLevel * 0.25));

      state.eelAmmo--;
      state.clout += earned;
      state.totalCloutEarned += earned;

      addFloatingText(`+${earned} CLOUT!`, state.mousePos.x, state.mousePos.y - 20, '#4ade80');
      addParticles(state.mousePos.x, state.mousePos.y, '#f59e0b', 16, 180);

      const quote = STAPLED_HUMAN_QUOTES[Math.floor(Math.random() * STAPLED_HUMAN_QUOTES.length)];
      target.speech = quote;
      target.speechTimer = 3.5;

      updateUI();
    }
  }

  function triggerSpecialCutscene() {
    setPhase('cutscene');
    state.cutsceneState.step = 0;
    cutsceneDialogueEl.textContent = `"See Brenda? I told you they'd love it!"`;
    btnCutsceneStaple.disabled = false;
    btnCutsceneStaple.textContent = 'STAPLE THE SQUARE EEL! 📌';
    sound.playReloadComplete();
  }

  btnCutsceneStaple.addEventListener('click', () => {
    if (state.cutsceneState.step === 0) {
      state.cutsceneState.step = 1;
      sound.playStapler();
      sound.playCheer();
      state.shake = 12;

      for (let i = 0; i < 90; i++) {
        const colors = ['#f59e0b', '#38bdf8', '#10b981', '#ec4899', '#a855f7'];
        addParticles(
          state.width / 2 + (Math.random() - 0.5) * 200,
          state.height / 2 + (Math.random() - 0.5) * 100,
          colors[Math.floor(Math.random() * colors.length)],
          2,
          260
        );
      }

      state.clout += 100;
      state.totalCloutEarned += 100;
      addFloatingText('+100 GALA CLOUT!', state.width / 2, state.height / 2 - 80, '#fbbf24');

      cutsceneDialogueEl.innerHTML = `
        <span style="color:#4ade80; font-size:18px;">★ PINNED TO CHEST WITH 100% ACCURACY! ★</span><br/>
        <span style="color:#ffffff;">Human Volunteer: "WOOOOO! I LOVE IT HERE!"</span><br/>
        <span style="color:#38bdf8;">Wife Brenda: "Gerald darling, you nailed it! LET'S PARTY!"</span>
      `;

      btnCutsceneStaple.textContent = 'ENTER THE LIVE BANQUET PARTY! ➔';
    } else {
      setPhase('party');
    }
  });

  btnPartyContinue.addEventListener('click', () => {
    vicClout.textContent = state.clout;
    vicEels.textContent = state.totalEelsCaught;
    vicDiners.textContent = state.seatedHistory.length;
    vicDays.textContent = state.dayNumber;
    setPhase('victory');
  });

  // --- UPDATE SIMULATION TICK ---
  function update(dt) {
    if (
      state.phase === 'paused' ||
      state.phase === 'title' ||
      state.phase === 'victory' ||
      state.phase === 'gameover'
    )
      return;

    if (state.hitstop > 0) {
      state.hitstop -= dt;
      return;
    }
    if (state.shake > 0) {
      state.shake = Math.max(0, state.shake - dt * 30);
    }

    // Particles
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) state.particles.splice(i, 1);
    }

    // Floating text
    for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
      const ft = state.floatingTexts[i];
      ft.y -= 28 * dt;
      ft.life -= dt;
      if (ft.life <= 0) state.floatingTexts.splice(i, 1);
    }

    // Fish speech timer
    if (state.fishSpeechTimer > 0) {
      state.fishSpeechTimer -= dt;
      if (state.fishSpeechTimer <= 0) state.fishSpeech = '';
    }

    // Active Note Banner Timer
    if (state.activeNoteTimer > 0) {
      state.activeNoteTimer -= dt;
      if (state.activeNoteTimer <= 0) {
        noteBannerEl.classList.add('hidden');
      }
    }

    // Floating Paper Notes Collection Check
    if (state.phase === 'night' || state.phase === 'day') {
      for (const note of state.paperNotes) {
        if (!note.collected) {
          const d = Math.hypot(state.playerPos.x - note.x, state.playerPos.y - note.y);
          if (d < 45) {
            note.collected = true;
            sound.playPaperRustle();
            addParticles(note.x, note.y, '#fef08a', 15, 140);
            addFloatingText('📜 NOTE DISCOVERED!', note.x, note.y - 20, '#fef08a');

            state.activeNoteFact = note.fact;
            state.activeNoteTimer = 7.5;
            noteTextEl.textContent = `"${note.fact}"`;
            noteBannerEl.classList.remove('hidden');
          }
        }
      }
    }

    // ==========================================
    // DOG IS COMING COUNTDOWN TICK
    // ==========================================
    if (state.phase === 'dogAlert') {
      state.dogAlertTimer -= dt;
      urgentCountdownEl.textContent = Math.max(0, state.dogAlertTimer).toFixed(3);

      state.sirenCooldown -= dt;
      if (state.sirenCooldown <= 0) {
        state.sirenCooldown = 0.45;
        sound.playAlertSiren();
      }

      // At countdown end -> DOG SLAMS IN AT BREAKNECK SPEED!
      if (state.dogAlertTimer <= 0) {
        sound.playHumanPlunge();
        state.shake = 30;
        addParticles(state.playerPos.x, state.playerPos.y, '#ef4444', 40, 300);
        setPhase('dogBattle');
        return;
      }
      return;
    }

    // ==========================================
    // 1. NIGHT PHASE (Eel Hunt)
    // ==========================================
    if (state.phase === 'night') {
      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        addFloatingText('DAWN ARRIVES! SHORELINE FISHING BEGINS', state.width / 2, 200, '#fde047');
        setPhase('day');
        return;
      }

      if (state.harpoon.reeling) {
        state.harpoon.reelTimer -= dt;
        if (Math.random() < 0.2) sound.playReelTick();

        const dialogueIdx = Math.floor((10.0 - state.harpoon.reelTimer) / 4.5);
        state.harpoon.speechText =
          RELOAD_DIALOGUES[Math.min(dialogueIdx, RELOAD_DIALOGUES.length - 1)];

        if (state.harpoon.reelTimer <= 0) {
          state.harpoon.reeling = false;
          state.harpoon.ready = true;
          state.harpoon.speechText = "Aha! Harpoon ready. Let's roll.";
          sound.playReloadComplete();
          addFloatingText('HARPOON READY!', state.playerPos.x, state.playerPos.y - 40, '#22c55e');
          setTimeout(() => {
            if (state.harpoon.speechText.includes('ready')) state.harpoon.speechText = '';
          }, 3500);
        }
      }

      const winchBuff = Math.min(0.35, state.upgrades.winchGreaseLevel * 0.08);
      const speedMult = state.harpoon.reeling ? 0.5 + winchBuff : 1.0;
      const baseSpeed = 260 * speedMult;

      let mx = 0,
        my = 0;
      if (state.keys.has('KeyW') || state.keys.has('ArrowUp')) my -= 1;
      if (state.keys.has('KeyS') || state.keys.has('ArrowDown')) my += 1;
      if (state.keys.has('KeyA') || state.keys.has('ArrowLeft')) mx -= 1;
      if (state.keys.has('KeyD') || state.keys.has('ArrowRight')) mx += 1;

      if (mx !== 0 && my !== 0) {
        mx *= 0.7071;
        my *= 0.7071;
      }

      state.playerPos.x = Math.max(
        40,
        Math.min(state.width - 40, state.playerPos.x + mx * baseSpeed * dt)
      );
      state.playerPos.y = Math.max(
        40,
        Math.min(state.height - 40, state.playerPos.y + my * baseSpeed * dt)
      );

      const pdx = state.mousePos.x - state.playerPos.x;
      const pdy = state.mousePos.y - state.playerPos.y;
      state.playerAngle = Math.atan2(pdy, pdx);

      if (state.harpoon.active) {
        const hdx = state.harpoon.targetPos.x - state.harpoon.pos.x;
        const hdy = state.harpoon.targetPos.y - state.harpoon.pos.y;
        const dist = Math.hypot(hdx, hdy);
        const harpoonSpeed = 1200;

        if (dist < harpoonSpeed * dt || dist < 15) {
          state.harpoon.active = false;
          state.harpoon.reeling = true;
          state.harpoon.reelTimer = state.harpoon.maxReelTimer;
          state.harpoon.speechText = RELOAD_DIALOGUES[0];
          addFloatingText('MISSED! REELING (10s)', state.playerPos.x, state.playerPos.y - 30, '#f87171');
        } else {
          state.harpoon.pos.x += (hdx / dist) * harpoonSpeed * dt;
          state.harpoon.pos.y += (hdy / dist) * harpoonSpeed * dt;

          for (const eel of state.eels) {
            if (!eel.alive) continue;
            const hitR = (eel.width + eel.height) / 4 + 8;
            if (Math.hypot(state.harpoon.pos.x - eel.x, state.harpoon.pos.y - eel.y) < hitR) {
              eel.alive = false;
              state.harpoon.active = false;
              state.harpoon.reeling = true;
              state.harpoon.reelTimer = state.harpoon.maxReelTimer;
              state.harpoon.speechText = RELOAD_DIALOGUES[0];

              state.hitstop = 0.05;
              state.shake = 8;
              sound.playEelPop();
              addParticles(eel.x, eel.y, eel.color, 20, 220);

              const ammoYield = eel.value || 1;
              state.eelAmmo += ammoYield;
              state.totalEelsCaught += ammoYield;
              addFloatingText(`+${ammoYield} SQUARE EEL AMMO!`, eel.x, eel.y - 15, '#22d3ee');
              updateUI();
              break;
            }
          }
        }
      }

      for (const eel of state.eels) {
        if (!eel.alive) continue;
        if (eel.type === 'neon1x2') {
          eel.zigZagTimer += dt * (state.harpoon.reeling ? 6 : 3);
          const px = -Math.sin(eel.angle);
          const py = Math.cos(eel.angle);
          eel.vx = Math.cos(eel.angle) * 120 + px * Math.sin(eel.zigZagTimer) * 110;
          eel.vy = Math.sin(eel.angle) * 120 + py * Math.sin(eel.zigZagTimer) * 110;
        } else if (eel.type === 'camoSquare') {
          eel.camoTimer += dt;
          eel.opacity = 0.2 + Math.abs(Math.sin(eel.camoTimer)) * 0.75;
        }

        eel.x += eel.vx * dt;
        eel.y += eel.vy * dt;

        if (eel.x < 50 || eel.x > state.width - 50) {
          eel.vx *= -1;
          eel.angle = Math.PI - eel.angle;
        }
        if (eel.y < 50 || eel.y > state.height - 50) {
          eel.vy *= -1;
          eel.angle = -eel.angle;
        }
      }

      if (state.eels.filter((e) => e.alive).length < 3) {
        state.eels.push({
          id: `eel-respawn-${Date.now()}`,
          type: 'cube1x1',
          x: Math.random() < 0.5 ? 60 : state.width - 60,
          y: Math.random() * (state.height - 120) + 60,
          vx: (Math.random() - 0.5) * 80,
          vy: (Math.random() - 0.5) * 80,
          width: 24,
          height: 24,
          alive: true,
          color: '#38bdf8',
          value: 1,
          angle: Math.random() * Math.PI * 2,
          zigZagTimer: 0,
          camoTimer: 0,
          opacity: 1,
          armored: false
        });
      }
    }

    // ==========================================
    // 2. DAY PHASE (Shoreline Human & Dog Hooking)
    // ==========================================
    else if (state.phase === 'day') {
      state.phaseTimer -= dt;
      if (state.phaseTimer <= 0) {
        addFloatingText('SUNSET! TOWING HUMANS TO BANQUET HALL', state.width / 2, 200, '#fb923c');
        setPhase('commute');
        return;
      }

      state.wifeSpeechCooldown -= dt;
      if (state.wifeSpeechCooldown <= 0) {
        state.wifeSpeechCooldown = 7.5 + Math.random() * 4.0;
        state.fishSpeech = FISH_WIFE_QUOTES[Math.floor(Math.random() * FISH_WIFE_QUOTES.length)];
        state.fishSpeechTimer = 4.0;
      }

      if (state.dog.speechTimer > 0) {
        state.dog.speechTimer -= dt;
        if (state.dog.speechTimer <= 0) state.dog.speech = '';
      }

      if (!state.dog.reelingFish) {
        state.dog.x += state.dog.vx * dt;
        if (state.dog.x < 120) {
          state.dog.x = 120;
          state.dog.vx = Math.abs(state.dog.vx);
        } else if (state.dog.x > state.width - 120) {
          state.dog.x = state.width - 120;
          state.dog.vx = -Math.abs(state.dog.vx);
        }
      }

      let mx = 0,
        my = 0;
      if (state.keys.has('KeyW') || state.keys.has('ArrowUp')) my -= 1;
      if (state.keys.has('KeyS') || state.keys.has('ArrowDown')) my += 1;
      if (state.keys.has('KeyA') || state.keys.has('ArrowLeft')) mx -= 1;
      if (state.keys.has('KeyD') || state.keys.has('ArrowRight')) mx += 1;

      if (mx !== 0 && my !== 0) {
        mx *= 0.7071;
        my *= 0.7071;
      }

      // Normal dog reel-in struggle
      if (state.dog.reelingFish) {
        state.dog.struggleTimer += dt;
        state.playerPos.y -= 130 * dt;

        if (my > 0) state.playerPos.y += 180 * dt;
        if (Math.random() < 0.15) sound.playReelTick();

        if (state.dog.struggleTimer > 3.8 || state.playerPos.y > 580) {
          state.dog.reelingFish = false;
          state.rod.hookedDog = false;
          state.rod.bobberPos = null;
          sound.playLineSnap();
          addParticles(state.playerPos.x, state.playerPos.y, '#38bdf8', 20, 180);
          addFloatingText('BROKE FREE FROM THE DOG!', state.playerPos.x, state.playerPos.y - 30, '#22c55e');

          state.dog.speech = 'Catching dogs is ruff, heh';
          state.dog.speechTimer = 4.5;
          sound.playDogBark();
        } else if (state.playerPos.y <= 352) {
          state.dog.reelingFish = false;
          state.rod.hookedDog = false;
          state.playerPos.y = 330;
          sound.playHumanPlunge();
          gameoverDogQuoteEl.textContent = `"How could you let me do that to you? It's embarrassing."`;
          setPhase('gameover');
          return;
        }
      } else {
        state.playerPos.x = Math.max(
          50,
          Math.min(state.width - 50, state.playerPos.x + mx * 240 * dt)
        );
        state.playerPos.y = Math.max(
          370,
          Math.min(state.height - 50, state.playerPos.y + my * 240 * dt)
        );
      }

      if (state.rod.aiming) {
        state.rod.castPower = Math.min(1.0, state.rod.castPower + dt * 0.9);
      }

      // Check Dog Hooking
      if (state.rod.bobberPos && !state.rod.hookedHumanId && !state.rod.hookedDog) {
        const dDog = Math.hypot(state.dog.x - state.rod.bobberPos.x, state.dog.y - state.rod.bobberPos.y);
        if (dDog < 32) {
          // If player has Legendary Dog Bait -> Trigger DOG IS COMING!
          if (state.upgrades.legendaryDogBait && state.upgrades.legendaryDogBait >= 1) {
            state.rod.bobberPos = null;
            state.rod.hookedDog = false;
            setPhase('dogAlert');
            return;
          }

          // Otherwise normal dog reel-in
          state.rod.hookedDog = true;
          state.dog.reelingFish = true;
          state.dog.struggleTimer = 0;
          sound.playDogBark();
          sound.playBite();
          addFloatingText('DOG HOOKED! DOG IS REELING YOU IN!', state.dog.x, state.dog.y - 25, '#ef4444');
          state.dog.speech = 'Ruff! Got one on the line!';
          state.dog.speechTimer = 2.5;
        }
      }

      // Normal Human Hooking
      if (state.rod.bobberPos && !state.rod.hookedDog) {
        if (!state.rod.hookedHumanId) {
          for (const human of state.humans) {
            if (human.state !== 'walking' && human.state !== 'curious') continue;
            const d = Math.hypot(human.x - state.rod.bobberPos.x, human.y - state.rod.bobberPos.y);

            if (d < 120 && human.state === 'walking') {
              human.state = 'curious';
              human.vx = Math.sign(state.rod.bobberPos.x - human.x) * 35;
            }

            if (d < 22) {
              state.rod.hookedHumanId = human.id;
              human.state = 'hooked';
              state.rod.tension = 45;
              sound.playBite();
              addFloatingText('FISH ON! REEL THEM IN!', human.x, human.y - 30, '#ef4444');
              state.fishSpeech =
                'Oh, my wife Brenda is going to love this! Hold on, land-dweller!';
              state.fishSpeechTimer = 3.5;
              break;
            }
          }
        } else {
          const hooked = state.humans.find((h) => h.id === state.rod.hookedHumanId);
          if (hooked) {
            hooked.thrashTimer += dt;
            if (hooked.thrashTimer > 2.0) {
              hooked.isThrashing = !hooked.isThrashing;
              hooked.thrashTimer = 0;
            }

            const isReeling = state.mouseDown || state.keys.has('Space');
            const lineRes = 1.0 - Math.min(0.5, state.upgrades.strongerLineLevel * 0.1);
            let tensionDelta = 0;
            let distDelta = 0;

            if (isReeling) {
              if (hooked.isThrashing) {
                tensionDelta = 70 * lineRes * dt;
                distDelta = 4 * dt;
              } else {
                tensionDelta = 25 * lineRes * dt;
                distDelta = 18 * dt;
              }
            } else {
              tensionDelta = -40 * dt;
              if (hooked.isThrashing) distDelta = -3 * dt;
            }

            state.rod.tension = Math.max(0, state.rod.tension + tensionDelta);
            if (state.rod.tension > 75 && Math.random() < 0.2) sound.playTensionCreak();

            if (state.rod.tension >= 100) {
              state.rod.hookedHumanId = null;
              state.rod.bobberPos = null;
              state.rod.tension = 0;
              hooked.state = 'escaped';
              hooked.vx = (Math.random() > 0.5 ? 1 : -1) * 70;
              sound.playLineSnap();
              state.shake = 10;
              addFloatingText(
                'LINE SNAPPED! TOO MUCH TENSION',
                state.playerPos.x,
                state.playerPos.y - 40,
                '#ef4444'
              );
            } else if (state.rod.tension <= 0 && hooked.isThrashing) {
              state.rod.hookedHumanId = null;
              state.rod.bobberPos = null;
              state.rod.tension = 0;
              hooked.state = 'escaped';
              addFloatingText('HUMAN SLIPPED OFF THE HOOK!', hooked.x, hooked.y - 20, '#fbbf24');
            } else {
              hooked.y += distDelta * 8;
              state.rod.bobberPos.y = hooked.y;
              state.rod.bobberPos.x = hooked.x;

              if (hooked.y >= 350) {
                hooked.state = 'towed';
                state.rod.hookedHumanId = null;
                state.rod.bobberPos = null;
                state.rod.tension = 0;

                sound.playHumanPlunge();
                addParticles(hooked.x, 350, '#38bdf8', 25, 200);

                if (!state.towedHumans.some((h) => h.id === hooked.id)) {
                  state.towedHumans.push(hooked);
                }

                hooked.quote =
                  WATER_ENTRY_QUOTES[Math.floor(Math.random() * WATER_ENTRY_QUOTES.length)];
                hooked.quoteTimer = 4.0;

                state.fishSpeech =
                  "Brenda's got the Swingline stapler warmed up! You're gonna look great with a Square Eel!";
                state.fishSpeechTimer = 3.5;

                addFloatingText(
                  `CAUGHT ${HUMAN_CONFIGS[hooked.type].name.toUpperCase()}!`,
                  hooked.x,
                  360,
                  '#4ade80'
                );
                updateUI();
              }
            }
          }
        }
      }

      // Beach Nets trapping
      for (const net of state.beachNets) {
        if (net.trappedHumanIds.length >= net.capacity) continue;
        for (const human of state.humans) {
          if (human.state !== 'walking' && human.state !== 'curious') continue;
          if (
            human.x >= net.x - net.width / 2 &&
            human.x <= net.x + net.width / 2 &&
            human.y >= net.y - net.height / 2 &&
            human.y <= net.y + net.height / 2
          ) {
            human.state = 'netted';
            net.trappedHumanIds.push(human.id);
            sound.playBite();
            addFloatingText('NET TRAPPED A HUMAN!', net.x, net.y - 20, '#38bdf8');

            setTimeout(() => {
              human.state = 'towed';
              human.y = 390;
              sound.playHumanPlunge();
              if (!state.towedHumans.some((h) => h.id === human.id)) {
                state.towedHumans.push(human);
              }
              human.quote = WATER_ENTRY_QUOTES[0];
              human.quoteTimer = 3.5;
              updateUI();
            }, 800);
          }
        }
      }

      for (const human of state.humans) {
        if (human.quoteTimer && human.quoteTimer > 0) human.quoteTimer -= dt;

        if (
          human.state === 'walking' ||
          human.state === 'curious' ||
          human.state === 'escaped'
        ) {
          human.x += human.vx * dt;
          if (human.x < 60 || human.x > state.width - 60) human.vx *= -1;
        } else if (human.state === 'towed') {
          const idx = state.towedHumans.findIndex((h) => h.id === human.id);
          const followTarget =
            idx <= 0 || !state.towedHumans[idx - 1]
              ? state.playerPos
              : state.towedHumans[idx - 1];

          const fdx = followTarget.x - human.x;
          const fdy = followTarget.y - human.y;
          const fdist = Math.hypot(fdx, fdy);
          if (fdist > 45) {
            human.x += (fdx / fdist) * 190 * dt;
            human.y += (fdy / fdist) * 190 * dt;
          }
        }
      }

      for (const h of state.hazards) {
        if (h.type === 'propeller' && h.angle !== undefined) {
          h.angle += dt * 8;
        }
      }
    }

    // ==========================================
    // 3. COMMUTE PHASE
    // ==========================================
    else if (state.phase === 'commute') {
      state.commuteProgress += dt * 0.25;
      state.playerPos.x = 200 + state.commuteProgress * 700;
      state.playerPos.y = state.height / 2 + Math.sin(state.commuteProgress * 6) * 30;

      state.towedHumans.forEach((human, i) => {
        human.x = state.playerPos.x - (i + 1) * 60;
        human.y = state.playerPos.y + Math.sin(state.commuteProgress * 6 + i) * 20;
        if (!human.quote) {
          human.quote = WATER_ENTRY_QUOTES[i % WATER_ENTRY_QUOTES.length];
        }
      });

      if (state.commuteProgress >= 1.0) {
        state.towedHumans.forEach((th, i) => {
          state.seatedHistory.push({
            id: th.id,
            humanType: th.type,
            tableIndex: Math.floor((state.seatedHistory.length + i) / 4),
            seatIndex: (state.seatedHistory.length + i) % 4,
            stapled: false,
            stapleProgress: 0,
            shirtColor: th.shirtColor,
            pantsColor: th.pantsColor,
            hairColor: th.hairColor,
            name: HUMAN_CONFIGS[th.type]?.name || 'Beachgoer'
          });
        });

        if (state.seatedHistory.length === 0) {
          state.seatedHistory.push(
            {
              id: 'start-1',
              humanType: 'drunkAngler',
              tableIndex: 0,
              seatIndex: 0,
              stapled: false,
              shirtColor: '#f87171',
              pantsColor: '#1e293b',
              hairColor: '#78350f',
              name: 'Drunk Angler'
            },
            {
              id: 'start-2',
              humanType: 'lostTourist',
              tableIndex: 0,
              seatIndex: 1,
              stapled: false,
              shirtColor: '#60a5fa',
              pantsColor: '#334155',
              hairColor: '#eab308',
              name: 'Lost Tourist'
            }
          );
        }

        state.towedHumans = [];
        setPhase('dining');
      }
    }

    // ==========================================
    // 4. DINING HALL
    // ==========================================
    else if (state.phase === 'dining') {
      if (state.stapleCooldown > 0) state.stapleCooldown -= dt;

      let foundHover = null;
      state.seatedHistory.forEach((diner, idx) => {
        const row = Math.floor(idx / 6);
        const col = idx % 6;
        const chairX = 180 + col * 150;
        const chairY = 320 + row * 130;
        if (Math.hypot(state.mousePos.x - chairX, state.mousePos.y - chairY) < 60) {
          foundHover = diner.id;
        }
        if (diner.speechTimer && diner.speechTimer > 0) diner.speechTimer -= dt;
      });
      state.hoveredDinerId = foundHover;
    }

    // ==========================================
    // 5. LIVE ANIMATED PARTY FINALE
    // ==========================================
    else if (state.phase === 'party') {
      state.party.partyTimer += dt;
      state.party.confettiTimer += dt;

      if (state.party.confettiTimer > 0.08) {
        state.party.confettiTimer = 0;
        const colors = ['#f59e0b', '#38bdf8', '#10b981', '#ec4899', '#a855f7', '#fbbf24'];
        state.particles.push({
          x: Math.random() * state.width,
          y: -10,
          vx: (Math.random() - 0.5) * 50,
          vy: 80 + Math.random() * 80,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 7.0,
          maxLife: 7.0,
          size: 4 + Math.random() * 4
        });
      }

      // Gerald dances
      state.playerPos.x = 640 + Math.sin(state.party.partyTimer * 4) * 40;
      state.playerPos.y = 360 + Math.cos(state.party.partyTimer * 8) * 15;

      // Wife Brenda dances (UPSIDE DOWN beside him!)
      state.party.wifePos.x = 480 + Math.sin(state.party.partyTimer * 4 + 1) * 40;
      state.party.wifePos.y = 360 - Math.cos(state.party.partyTimer * 8) * 15;

      // Boardwalk Dog Dancing in Party!
      state.party.partyDog.x = 340 + Math.sin(state.party.partyTimer * 3) * 35;
      state.party.partyDog.y = 540 + Math.cos(state.party.partyTimer * 6) * 10;

      // Disco Eels swim and swirl
      state.party.partyEels.forEach((eel, i) => {
        eel.angle += dt * 1.8;
        eel.x = 600 + Math.cos(eel.angle + i) * (340 + (i % 3) * 60);
        eel.y = 260 + Math.sin(eel.angle * 1.5 + i) * 140;
      });

      // Jumping Jack Humans with Boomerang Limbs & Red Confetti
      state.party.partyHumans.forEach((human) => {
        const prevTimer = human.jackTimer;
        human.jackTimer = (human.jackTimer + dt) % 1.6;

        if (prevTimer < 0.4 && human.jackTimer >= 0.4) {
          human.limbsDetached = true;
          sound.playLimbPop();

          const redTones = ['#ef4444', '#dc2626', '#b91c1c', '#f87171'];
          for (let k = 0; k < 18; k++) {
            const rx = human.x + (Math.random() - 0.5) * 30;
            const ry = human.y + (Math.random() - 0.5) * 30;
            addParticles(rx, ry, redTones[Math.floor(Math.random() * redTones.length)], 2, 180);
          }
        } else if (prevTimer < 1.2 && human.jackTimer >= 1.2) {
          human.limbsDetached = false;
        }
      });
    }
  }

  // --- RENDER FUNCTIONS ---
  function render() {
    ctx.save();

    if (state.shake > 0) {
      const ox = (Math.random() - 0.5) * state.shake;
      const oy = (Math.random() - 0.5) * state.shake;
      ctx.translate(ox, oy);
    }

    // 1. NIGHT RENDER
    if (state.phase === 'night') {
      const bgGrad = ctx.createLinearGradient(0, 0, 0, state.height);
      bgGrad.addColorStop(0, '#020617');
      bgGrad.addColorStop(0.5, '#082f49');
      bgGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, state.width, state.height);

      ctx.save();
      ctx.globalAlpha = 0.08;
      ctx.fillStyle = '#38bdf8';
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.moveTo(100 + i * 200, 0);
        ctx.lineTo(240 + i * 200, state.height);
        ctx.lineTo(190 + i * 200, state.height);
        ctx.lineTo(60 + i * 200, 0);
        ctx.fill();
      }
      ctx.restore();

      for (const h of state.hazards) {
        ctx.save();
        ctx.fillStyle = '#334155';
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(h.x, h.y, h.width / 2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fill();
        ctx.restore();
      }

      for (const note of state.paperNotes) {
        if (!note.collected) renderPaperNote(ctx, note);
      }

      for (const eel of state.eels) {
        if (!eel.alive) continue;
        ctx.save();
        ctx.translate(eel.x, eel.y);
        ctx.rotate(eel.angle);
        ctx.globalAlpha = eel.opacity;

        ctx.fillStyle = eel.color;
        ctx.shadowColor = eel.color;
        ctx.shadowBlur = eel.type === 'neon1x2' ? 14 : 6;
        ctx.fillRect(-eel.width / 2, -eel.height / 2, eel.width, eel.height);

        ctx.lineWidth = 2;
        ctx.strokeStyle = eel.armored ? '#fbbf24' : '#ffffff';
        ctx.strokeRect(-eel.width / 2, -eel.height / 2, eel.width, eel.height);

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(eel.width / 4, -eel.height / 4, 4, 4);
        ctx.fillStyle = '#000000';
        ctx.fillRect(eel.width / 4 + 1, -eel.height / 4 + 1, 2, 2);

        ctx.fillStyle = eel.color;
        ctx.fillRect(-eel.width / 2 - 6, -3, 6, 6);

        if (eel.value > 1) {
          ctx.fillStyle = '#f59e0b';
          ctx.font = 'bold 9px monospace';
          ctx.fillText(`+${eel.value}`, -8, -eel.height / 2 - 4);
        }
        ctx.restore();
      }

      if (state.harpoon.active || state.harpoon.reeling) {
        ctx.save();
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(state.playerPos.x, state.playerPos.y);
        ctx.lineTo(state.harpoon.pos.x, state.harpoon.pos.y);
        ctx.stroke();
        ctx.restore();
      }

      if (state.harpoon.active) {
        ctx.save();
        ctx.translate(state.harpoon.pos.x, state.harpoon.pos.y);
        const hAngle = Math.atan2(
          state.harpoon.targetPos.y - state.playerPos.y,
          state.harpoon.targetPos.x - state.playerPos.x
        );
        ctx.rotate(hAngle);
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(14, 0);
        ctx.lineTo(-6, -6);
        ctx.lineTo(-2, 0);
        ctx.lineTo(-6, 6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      renderFishHero(
        ctx,
        state.playerPos.x,
        state.playerPos.y,
        state.playerAngle,
        state.harpoon.reeling
      );

      if (state.harpoon.reeling && state.harpoon.speechText) {
        renderSpeechBubble(
          ctx,
          state.playerPos.x,
          state.playerPos.y - 50,
          state.harpoon.speechText,
          '#0ea5e9'
        );
      }

      if (state.harpoon.ready) {
        ctx.save();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(state.mousePos.x, state.mousePos.y, 10, 0, Math.PI * 2);
        ctx.moveTo(state.mousePos.x - 14, state.mousePos.y);
        ctx.lineTo(state.mousePos.x + 14, state.mousePos.y);
        ctx.moveTo(state.mousePos.x, state.mousePos.y - 14);
        ctx.lineTo(state.mousePos.x, state.mousePos.y + 14);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 2. DAY RENDER (Beach, Shoreline & Boardwalk Dog)
    else if (state.phase === 'day') {
      const sandGrad = ctx.createLinearGradient(0, 0, 0, 350);
      sandGrad.addColorStop(0, '#fef08a');
      sandGrad.addColorStop(0.7, '#fde047');
      sandGrad.addColorStop(1, '#eab308');
      ctx.fillStyle = sandGrad;
      ctx.fillRect(0, 0, state.width, 350);

      const oceanGrad = ctx.createLinearGradient(0, 350, 0, state.height);
      oceanGrad.addColorStop(0, '#0284c7');
      oceanGrad.addColorStop(0.3, '#0369a1');
      oceanGrad.addColorStop(1, '#0c4a6e');
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(0, 350, state.width, state.height - 350);

      ctx.save();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 6;
      ctx.beginPath();
      for (let x = 0; x <= state.width; x += 30) {
        const waveY = 350 + Math.sin(x * 0.05 + performance.now() * 0.003) * 5;
        if (x === 0) ctx.moveTo(x, waveY);
        else ctx.lineTo(x, waveY);
      }
      ctx.stroke();
      ctx.restore();

      for (const h of state.hazards) {
        ctx.save();
        if (h.type === 'dockPiling') {
          ctx.fillStyle = '#78350f';
          ctx.fillRect(h.x - h.width / 2, h.y - h.height / 2, h.width, h.height);
        } else if (h.type === 'umbrella') {
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(h.x, h.y, h.width / 2, 0, Math.PI, true);
          ctx.fill();
        } else if (h.type === 'propeller') {
          ctx.translate(h.x, h.y);
          ctx.rotate(h.angle || 0);
          ctx.fillStyle = '#94a3b8';
          ctx.fillRect(-4, -18, 8, 36);
          ctx.fillRect(-18, -4, 36, 8);
        }
        ctx.restore();
      }

      for (const net of state.beachNets) {
        ctx.save();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.strokeStyle = '#0284c7';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.strokeRect(net.x - net.width / 2, net.y - net.height / 2, net.width, net.height);
        ctx.fillRect(net.x - net.width / 2, net.y - net.height / 2, net.width, net.height);
        ctx.setLineDash([]);
        ctx.fillStyle = '#0f172a';
        ctx.font = '10px sans-serif';
        ctx.fillText(
          `NET (${net.trappedHumanIds.length}/${net.capacity})`,
          net.x - 22,
          net.y - 12
        );
        ctx.restore();
      }

      for (const note of state.paperNotes) {
        if (!note.collected) renderPaperNote(ctx, note);
      }

      if (state.isPlacingNet) {
        ctx.save();
        ctx.strokeStyle = state.mousePos.y <= 330 ? '#22c55e' : '#ef4444';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        const nw = 50 + state.upgrades.largerNetsLevel * 10;
        const nh = 40 + state.upgrades.largerNetsLevel * 8;
        ctx.strokeRect(state.mousePos.x - nw / 2, state.mousePos.y - nh / 2, nw, nh);
        ctx.fillStyle =
          state.mousePos.y <= 330 ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)';
        ctx.fillRect(state.mousePos.x - nw / 2, state.mousePos.y - nh / 2, nw, nh);
        ctx.restore();
      }

      for (const human of state.humans) {
        renderHumanFigure(ctx, human);
        if (human.quote && human.quoteTimer > 0) {
          renderSpeechBubble(ctx, human.x, human.y - 50, human.quote, '#38bdf8');
        }
      }

      renderBoardwalkDog(ctx, state.dog);
      if (state.dog.speech && state.dog.speechTimer > 0) {
        renderSpeechBubble(ctx, state.dog.x, state.dog.y - 35, state.dog.speech, '#fbbf24');
      }

      renderFishHero(ctx, state.playerPos.x, state.playerPos.y, -Math.PI / 2, false);

      if (state.fishSpeech && state.fishSpeechTimer > 0) {
        renderSpeechBubble(ctx, state.playerPos.x, state.playerPos.y - 50, state.fishSpeech, '#f59e0b');
      }

      if (state.dog.reelingFish) {
        ctx.save();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(state.dog.x + (state.dog.vx > 0 ? 12 : -12), state.dog.y);
        ctx.lineTo(state.playerPos.x, state.playerPos.y);
        ctx.stroke();

        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 12px monospace';
        ctx.fillText('RESIST! (PULL DOWN / S)', state.playerPos.x - 70, state.playerPos.y + 35);
        ctx.restore();
      }

      if (state.rod.bobberPos && !state.dog.reelingFish) {
        ctx.save();
        ctx.strokeStyle = state.rod.hookedHumanId
          ? state.rod.tension > 75
            ? '#ef4444'
            : '#22c55e'
          : '#e2e8f0';
        ctx.lineWidth = state.rod.hookedHumanId ? 3 : 1.5;
        ctx.beginPath();
        ctx.moveTo(state.playerPos.x, state.playerPos.y - 15);
        ctx.lineTo(state.rod.bobberPos.x, state.rod.bobberPos.y);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(state.rod.bobberPos.x, state.rod.bobberPos.y, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#ef4444';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(state.rod.bobberPos.x, state.rod.bobberPos.y, 7, 0, Math.PI, false);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.stroke();

        if (state.rod.hookedHumanId) {
          const bw = 70,
            bh = 8;
          const bx = state.rod.bobberPos.x - bw / 2;
          const by = state.rod.bobberPos.y - 25;
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(bx, by, bw, bh);
          ctx.fillStyle = 'rgba(34, 197, 94, 0.4)';
          ctx.fillRect(bx + bw * 0.35, by, bw * 0.4, bh);
          const fillW = (state.rod.tension / 100) * bw;
          ctx.fillStyle =
            state.rod.tension > 75
              ? '#ef4444'
              : state.rod.tension < 35
              ? '#eab308'
              : '#22c55e';
          ctx.fillRect(bx, by, fillW, bh);
          ctx.strokeStyle = '#ffffff';
          ctx.strokeRect(bx, by, bw, bh);
        }
        ctx.restore();
      }

      if (state.rod.aiming) {
        ctx.save();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(state.playerPos.x, state.playerPos.y - 15);
        const ty = Math.max(70, Math.min(300, state.playerPos.y - state.rod.castPower * 350));
        ctx.quadraticCurveTo((state.playerPos.x + state.mousePos.x) / 2, ty - 50, state.mousePos.x, ty);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 3. COMMUTE RENDER
    else if (state.phase === 'commute') {
      const comGrad = ctx.createLinearGradient(0, 0, state.width, state.height);
      comGrad.addColorStop(0, '#701a75');
      comGrad.addColorStop(0.5, '#0369a1');
      comGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = comGrad;
      ctx.fillRect(0, 0, state.width, state.height);

      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(state.playerPos.x, state.playerPos.y);
      state.towedHumans.forEach((h) => ctx.lineTo(h.x, h.y));
      ctx.stroke();
      ctx.restore();

      state.towedHumans.forEach((human) => {
        renderHumanFigure(ctx, human);
        if (human.quote) {
          renderSpeechBubble(ctx, human.x, human.y - 50, human.quote, '#fde047');
        }
      });

      renderFishHero(ctx, state.playerPos.x, state.playerPos.y, 0, false);
    }

    // 4. DINING HALL RENDER
    else if (state.phase === 'dining') {
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, state.width, state.height);

      for (let col = 0; col < 8; col++) {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(60 + col * 160, 0, 24, state.height);
      }

      const totalTables = Math.max(2, Math.ceil(state.seatedHistory.length / 6));
      for (let t = 0; t < totalTables; t++) {
        const ty = 320 + t * 130;
        ctx.fillStyle = '#78350f';
        ctx.fillRect(100, ty + 15, state.width - 200, 32);
        ctx.fillStyle = '#451a03';
        ctx.fillRect(100, ty + 47, state.width - 200, 8);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(110, ty + 20, state.width - 220, 4);
      }

      state.seatedHistory.forEach((diner, idx) => {
        const row = Math.floor(idx / 6);
        const col = idx % 6;
        const cx = 180 + col * 150;
        const cy = 320 + row * 130;

        ctx.fillStyle = '#b45309';
        ctx.fillRect(cx - 20, cy - 10, 40, 50);

        ctx.fillStyle = diner.shirtColor;
        ctx.fillRect(cx - 16, cy, 32, 34);
        ctx.fillStyle = '#fed7aa';
        ctx.beginPath();
        ctx.arc(cx, cy - 12, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = diner.hairColor;
        ctx.beginPath();
        ctx.arc(cx, cy - 16, 12, Math.PI, Math.PI * 2);
        ctx.fill();

        if (diner.stapled) {
          ctx.save();
          ctx.fillStyle = '#22d3ee';
          ctx.fillRect(cx - 10, cy + 8, 20, 20);
          ctx.strokeStyle = '#ffffff';
          ctx.strokeRect(cx - 10, cy + 8, 20, 20);
          ctx.fillStyle = '#f1f5f9';
          ctx.fillRect(cx - 8, cy + 12, 16, 3);
          ctx.fillRect(cx - 8, cy + 20, 16, 3);
          ctx.restore();
        }

        if (state.hoveredDinerId === diner.id && !diner.stapled) {
          ctx.strokeStyle = '#22c55e';
          ctx.lineWidth = 3;
          ctx.strokeRect(cx - 22, cy - 26, 44, 70);
        }

        if (diner.speech && diner.speechTimer > 0) {
          renderSpeechBubble(ctx, cx, cy - 45, diner.speech, '#a7f3d0');
        }
      });

      const fx = state.width / 2;
      const fy = 160;
      renderFishHero(ctx, fx, fy, Math.PI / 2, false);

      ctx.save();
      ctx.fillStyle = '#475569';
      ctx.fillRect(fx + 24, fy - 6, 22, 12);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(fx + 38, fy - 4, 10, 8);
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(fx - 36, fy - 6, 16, 16);
      ctx.strokeStyle = '#ffffff';
      ctx.strokeRect(fx - 36, fy - 6, 16, 16);
      ctx.restore();

      ctx.save();
      ctx.translate(state.mousePos.x, state.mousePos.y);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.strokeRect(-12, -8, 24, 16);
      ctx.fillStyle = 'rgba(245, 158, 11, 0.2)';
      ctx.fillRect(-12, -8, 24, 16);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-8, -2, 16, 4);
      ctx.restore();
    }

    // ==========================================
    // 5. LIVE ANIMATED PARTY RENDER (With Dog in Party!)
    // ==========================================
    else if (state.phase === 'party') {
      const pGrad = ctx.createLinearGradient(0, 0, 0, state.height);
      pGrad.addColorStop(0, '#1e1b4b');
      pGrad.addColorStop(0.5, '#0f172a');
      pGrad.addColorStop(1, '#020617');
      ctx.fillStyle = pGrad;
      ctx.fillRect(0, 0, state.width, state.height);

      ctx.save();
      const discoColors = [
        'rgba(244,63,94,0.18)',
        'rgba(56,189,248,0.18)',
        'rgba(245,158,11,0.18)',
        'rgba(168,85,247,0.18)',
        'rgba(34,197,94,0.18)'
      ];
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle =
          discoColors[(Math.floor(state.party.partyTimer * 3 + i)) % discoColors.length];
        ctx.beginPath();
        ctx.moveTo(150 + i * 220, 0);
        ctx.lineTo(80 + i * 240 + Math.sin(state.party.partyTimer * 3 + i) * 80, state.height);
        ctx.lineTo(220 + i * 240 + Math.sin(state.party.partyTimer * 3 + i) * 80, state.height);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      ctx.fillStyle = '#0b1329';
      ctx.fillRect(60, 520, state.width - 120, 200);
      for (let tx = 80; tx < state.width - 100; tx += 60) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
        ctx.strokeRect(tx, 520, 60, 200);
      }

      // 8 Disco Flashing Square Eels!
      const flashColors = [
        '#f43f5e',
        '#38bdf8',
        '#10b981',
        '#fbbf24',
        '#a855f7',
        '#ec4899',
        '#22d3ee'
      ];
      state.party.partyEels.forEach((eel, idx) => {
        ctx.save();
        ctx.translate(eel.x, eel.y);
        ctx.rotate(eel.angle);

        const color =
          flashColors[(Math.floor(state.party.partyTimer * 8 + idx)) % flashColors.length];
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 18;
        ctx.fillRect(-eel.size / 2, -eel.size / 2, eel.size, eel.size);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.strokeRect(-eel.size / 2, -eel.size / 2, eel.size, eel.size);

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(eel.size / 4, -eel.size / 4, 4, 4);
        ctx.fillStyle = '#000000';
        ctx.fillRect(eel.size / 4 + 1, -eel.size / 4 + 1, 2, 2);
        ctx.restore();
      });

      // Gerald the Fish (Dancing with Party Crown!)
      renderFishHero(
        ctx,
        state.playerPos.x,
        state.playerPos.y,
        Math.sin(state.party.partyTimer * 4) * 0.2,
        false
      );

      ctx.save();
      ctx.translate(state.playerPos.x, state.playerPos.y - 18);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.lineTo(-14, -14);
      ctx.lineTo(-5, -6);
      ctx.lineTo(0, -16);
      ctx.lineTo(5, -6);
      ctx.lineTo(14, -14);
      ctx.lineTo(10, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      renderSpeechBubble(ctx, state.playerPos.x, state.playerPos.y - 50, "Best anniversary ever, Brenda!", '#38bdf8');

      // Wife Brenda (SWIMMING COMPLETELY UPSIDE DOWN!)
      ctx.save();
      ctx.translate(state.party.wifePos.x, state.party.wifePos.y);
      ctx.scale(1, -1);
      renderFishHero(ctx, 0, 0, 0, false);

      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.arc(14, -18, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(14, -18, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      renderSpeechBubble(
        ctx,
        state.party.wifePos.x,
        state.party.wifePos.y - 50,
        "Gerald darling, look at me! I'm so happy I'm upside down!",
        '#ec4899'
      );

      // Boardwalk Dog in Party! (Dancing with a party hat!)
      renderBoardwalkDog(ctx, {
        x: state.party.partyDog.x,
        y: state.party.partyDog.y,
        vx: 1
      });
      // Party Hat on Dog
      ctx.save();
      ctx.translate(state.party.partyDog.x + 14, state.party.partyDog.y - 14);
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.moveTo(-5, 0);
      ctx.lineTo(0, -12);
      ctx.lineTo(5, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      renderSpeechBubble(
        ctx,
        state.party.partyDog.x,
        state.party.partyDog.y - 35,
        "Ruff! Best party ever! My HP is still 3999.6!",
        '#f59e0b'
      );

      // 5 Humans Doing Jumping Jacks with Boomerang Limbs & Red Confetti!
      state.party.partyHumans.forEach((human) => {
        renderJumpingJackHuman(ctx, human);
      });
    }

    // Floating texts
    for (const ft of state.floatingTexts) {
      ctx.save();
      ctx.font = 'bold 15px monospace';
      ctx.fillStyle = ft.color;
      ctx.shadowColor = '#000000';
      ctx.shadowBlur = 4;
      ctx.textAlign = 'center';
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }

    for (const p of state.particles) {
      ctx.save();
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      ctx.restore();
    }

    ctx.restore();
  }

  // --- HELPER RENDERERS ---
  function renderPaperNote(c, note) {
    const bob = Math.sin(performance.now() * 0.003 + note.bobOffset) * 6;
    c.save();
    c.translate(note.x, note.y + bob);

    c.fillStyle = '#fef08a';
    c.shadowColor = '#ca8a04';
    c.shadowBlur = 10;
    c.fillRect(-14, -10, 28, 20);

    c.strokeStyle = '#b45309';
    c.lineWidth = 1.5;
    c.strokeRect(-14, -10, 28, 20);
    c.beginPath();
    c.moveTo(-9, -4);
    c.lineTo(9, -4);
    c.moveTo(-9, 0);
    c.lineTo(7, 0);
    c.moveTo(-9, 4);
    c.lineTo(8, 4);
    c.stroke();

    c.fillStyle = '#ef4444';
    c.beginPath();
    c.arc(0, 0, 3.5, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#fef08a';
    c.font = 'bold 9px monospace';
    c.fillText('📜 NOTE', -16, -14);
    c.restore();
  }

  function renderBoardwalkDog(c, d) {
    c.save();
    c.translate(d.x, d.y);
    const facingRight = d.vx > 0;
    if (!facingRight) c.scale(-1, 1);

    const trotTime = performance.now() * 0.012;
    const leg1 = Math.sin(trotTime) * 6;
    const leg2 = -Math.sin(trotTime) * 6;
    const tailWag = Math.sin(performance.now() * 0.02) * 8;
    const earBounce = Math.sin(trotTime) * 2;

    c.strokeStyle = '#b45309';
    c.lineWidth = 3.5;
    c.beginPath();
    c.moveTo(-14, -4);
    c.quadraticCurveTo(-22, -14 + tailWag, -26, -12);
    c.stroke();

    c.fillStyle = '#92400e';
    c.fillRect(-12 + leg1, 8, 4, 10);
    c.fillRect(-6 + leg2, 8, 4, 10);

    c.fillStyle = '#d97706';
    c.beginPath();
    c.ellipse(0, 0, 16, 10, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#b45309';
    c.fillRect(6 + leg2, 8, 4, 10);
    c.fillRect(11 + leg1, 8, 4, 10);

    c.fillStyle = '#d97706';
    c.beginPath();
    c.arc(14, -8, 8, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#fed7aa';
    c.fillRect(16, -7, 8, 6);
    c.fillStyle = '#0f172a';
    c.fillRect(22, -8, 3, 3);

    c.fillStyle = '#92400e';
    c.beginPath();
    c.ellipse(10, -10 + earBounce, 4, 7, 0.3, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#0f172a';
    c.beginPath();
    c.arc(14, -10, 1.8, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#f472b6';
    c.fillRect(18, -1, 4, 4);

    c.restore();
  }

  function renderJumpingJackHuman(c, h) {
    c.save();
    c.translate(h.x, h.y);

    const t = h.jackTimer;
    let jumpY = 0;
    let limbDist = 0;
    let limbAngle = 0;

    if (t < 0.4) {
      jumpY = Math.sin((t / 0.4) * Math.PI) * 4;
      limbDist = 0;
    } else if (t < 1.2) {
      const p = (t - 0.4) / 0.8;
      jumpY = -Math.sin(p * Math.PI) * 28;
      limbDist = Math.sin(p * Math.PI) * 55;
      limbAngle = p * Math.PI * 4;
    } else {
      jumpY = 0;
      limbDist = 0;
    }

    c.fillStyle = '#fed7aa';
    c.beginPath();
    c.arc(0, jumpY - 32, 10, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = h.hairColor;
    c.beginPath();
    c.arc(0, jumpY - 36, 10, Math.PI, Math.PI * 2);
    c.fill();

    c.fillStyle = '#f43f5e';
    c.beginPath();
    c.moveTo(0, jumpY - 48);
    c.lineTo(-6, jumpY - 36);
    c.lineTo(6, jumpY - 36);
    c.closePath();
    c.fill();

    c.fillStyle = '#0f172a';
    c.beginPath();
    c.arc(-3, jumpY - 32, 1.5, 0, Math.PI * 2);
    c.arc(3, jumpY - 32, 1.5, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#0f172a';
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(0, jumpY - 30, 4, 0, Math.PI, false);
    c.stroke();

    c.fillStyle = h.shirtColor;
    c.fillRect(-12, jumpY - 22, 24, 26);

    const flashCol = ['#22d3ee', '#fbbf24', '#f43f5e', '#34d399'][
      Math.floor((performance.now() * 0.006) % 4)
    ];
    c.fillStyle = flashCol;
    c.fillRect(-7, jumpY - 16, 14, 14);
    c.strokeStyle = '#ffffff';
    c.strokeRect(-7, jumpY - 16, 14, 14);
    c.fillStyle = '#f8fafc';
    c.fillRect(-5, jumpY - 13, 10, 2);
    c.fillRect(-5, jumpY - 7, 10, 2);

    // Left Arm
    c.save();
    c.translate(-14 - limbDist * 0.8, jumpY - 18 - limbDist * 0.5);
    c.rotate(-limbAngle - 0.5);
    c.fillStyle = h.shirtColor;
    c.fillRect(-3, 0, 6, 16);
    c.fillStyle = '#fed7aa';
    c.fillRect(-3, 16, 6, 5);
    c.restore();

    // Right Arm
    c.save();
    c.translate(14 + limbDist * 0.8, jumpY - 18 - limbDist * 0.5);
    c.rotate(limbAngle + 0.5);
    c.fillStyle = h.shirtColor;
    c.fillRect(-3, 0, 6, 16);
    c.fillStyle = '#fed7aa';
    c.fillRect(-3, 16, 6, 5);
    c.restore();

    // Left Leg
    c.save();
    c.translate(-8 - limbDist * 0.5, jumpY + 4 + limbDist * 0.3);
    c.rotate(-limbAngle);
    c.fillStyle = '#1e293b';
    c.fillRect(-3, 0, 6, 18);
    c.fillStyle = '#475569';
    c.fillRect(-4, 18, 8, 4);
    c.restore();

    // Right Leg
    c.save();
    c.translate(8 + limbDist * 0.5, jumpY + 4 + limbDist * 0.3);
    c.rotate(limbAngle);
    c.fillStyle = '#1e293b';
    c.fillRect(-3, 0, 6, 18);
    c.fillStyle = '#475569';
    c.fillRect(-4, 18, 8, 4);
    c.restore();

    if (h.quote) {
      renderSpeechBubble(c, 0, jumpY - 60, h.quote, '#10b981');
    }

    c.restore();
  }

  function renderFishHero(c, x, y, angle, isReeling) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);

    const tailWiggle = Math.sin(performance.now() * 0.015) * 5;

    c.fillStyle = '#ea580c';
    c.beginPath();
    c.moveTo(-22, 0);
    c.lineTo(-38, -14 + tailWiggle);
    c.lineTo(-32, 0);
    c.lineTo(-38, 14 + tailWiggle);
    c.closePath();
    c.fill();

    c.fillStyle = '#f97316';
    c.beginPath();
    c.ellipse(0, 0, 26, 16, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#ffffff';
    c.beginPath();
    c.ellipse(-4, 0, 5, 15, 0, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = '#ea580c';
    c.beginPath();
    c.moveTo(-8, -16);
    c.lineTo(6, -24);
    c.lineTo(12, -15);
    c.closePath();
    c.fill();

    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(14, -5, 6, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#0f172a';
    c.beginPath();
    c.arc(16, -5, 3, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = isReeling ? '#ef4444' : '#64748b';
    c.fillRect(4, 6, 18, 6);
    c.fillStyle = '#334155';
    c.fillRect(8, 10, 8, 8);

    if (isReeling) {
      c.strokeStyle = '#fbbf24';
      c.lineWidth = 2;
      c.strokeRect(6, 8, 12, 10);
    }
    c.restore();
  }

  function renderHumanFigure(c, h) {
    c.save();
    c.translate(h.x, h.y);

    c.fillStyle = h.shirtColor;
    c.fillRect(-h.width / 2, -10, h.width, 22);

    c.fillStyle = h.pantsColor;
    c.fillRect(-h.width / 2 + 2, 12, 7, 16);
    c.fillRect(h.width / 2 - 9, 12, 7, 16);

    c.fillStyle = '#fed7aa';
    c.beginPath();
    c.arc(0, -18, 9, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = h.hairColor;
    c.beginPath();
    c.arc(0, -22, 9, Math.PI, Math.PI * 2);
    c.fill();

    if (h.state === 'hooked') {
      c.fillStyle = '#ef4444';
      c.font = 'bold 12px sans-serif';
      c.fillText('!', -3, -32);
    } else if (h.state === 'towed') {
      c.fillStyle = '#38bdf8';
      c.beginPath();
      c.arc(10, -20, 4, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  function renderSpeechBubble(c, x, y, text, accent = '#38bdf8') {
    c.save();
    c.font = '12px sans-serif';
    const tw = c.measureText(text).width;
    const bw = tw + 20;
    const bh = 26;

    c.fillStyle = '#0f172a';
    c.strokeStyle = accent;
    c.lineWidth = 2;
    c.beginPath();
    if (c.roundRect) {
      c.roundRect(x - bw / 2, y - bh, bw, bh, 6);
    } else {
      c.rect(x - bw / 2, y - bh, bw, bh);
    }
    c.fill();
    c.stroke();

    c.beginPath();
    c.moveTo(x - 5, y);
    c.lineTo(x, y + 6);
    c.lineTo(x + 5, y);
    c.fillStyle = '#0f172a';
    c.fill();
    c.strokeStyle = accent;
    c.stroke();

    c.fillStyle = '#f8fafc';
    c.textAlign = 'center';
    c.fillText(text, x, y - 9);
    c.restore();
  }

  // --- SUBPOPUP HELPER FOR BATTLE ---
  function showBattleSubMenu(title, items) {
    subPopupTitle.textContent = title;
    subPopupContent.innerHTML = '';
    items.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'sub-item-row';
      row.innerHTML = `<span style="font-size:13px; font-weight:bold;">${item.label}</span>`;
      row.addEventListener('click', () => {
        if (item.action) {
          item.action();
        } else {
          sound.playCast();
          battleDialogue.textContent = `[ ${item.note} ]`;
        }
      });
      subPopupContent.appendChild(row);
    });
    battleSubPopup.classList.remove('hidden');
  }

  function rollDiceInBattle() {
    state.battle.canAct = false;
    updateBattleUI();
    sound.playDiceRoll();

    // User requirement:
    // "when you pick them it says you roll some dice. It will give you total have it roll 1 to 6 dice at random and give you the total(which will be add to a dice high score at the end of the game(but only after you actually use the dice like this) it will then say "you pick up the dice because dice aren't consumables". Then have it just go to the dogs turn or end as usual."
    const numDice = Math.floor(Math.random() * 6) + 1; // 1 to 6 dice at random
    const rolls = [];
    for (let i = 0; i < numDice; i++) {
      rolls.push(Math.floor(Math.random() * 6) + 1);
    }
    const total = rolls.reduce((sum, v) => sum + v, 0);

    // Track dice high score (only after actually using dice like this)
    state.diceUsedInDogFight = true;
    state.diceHighScore = Math.max(state.diceHighScore || 0, total);
    savePersistentData();

    const nameUpper = (state.fishName || 'Gerald').toUpperCase();
    battleDialogue.innerHTML = `
      <span style="color:#38bdf8; font-weight:bold;">${nameUpper} rolled some dice! (${numDice}d6: [ ${rolls.join(', ')} ]) ➔ TOTAL: ${total}!</span><br/>
      <span style="color:#fde047; font-size:12px; margin-top:4px; display:inline-block;">"You pick up the dice because dice aren't consumables."</span>
    `;

    setTimeout(() => {
      if (state.battle.round < 3) {
        state.battle.round++;
        dogTurnBark();
      } else {
        battleDialogue.innerHTML = `
          <span style="color:#fbbf24;">Round 3 complete! The dog yawned, stretched, and trotted back to the boardwalk.</span><br/>
          <span style="color:#38bdf8;">Battle concluded! Gerald safely slips away into the waves.</span>
        `;
        sound.playReloadComplete();
        setTimeout(() => {
          setPhase('commute');
        }, 3600);
      }
    }, 3000);
  }

  btnSubClose.addEventListener('click', () => {
    battleSubPopup.classList.add('hidden');
  });

  // Battle Buttons Handlers
  btnBattleAttack.addEventListener('click', () => {
    battleSubPopup.classList.add('hidden');
    resolvePlayerAction('attack');
  });

  btnBattleDefend.addEventListener('click', () => {
    battleSubPopup.classList.add('hidden');
    resolvePlayerAction('defend');
  });

  btnBattleRun.addEventListener('click', () => {
    battleSubPopup.classList.add('hidden');
    resolvePlayerAction('run');
  });

  btnBattleMagic.addEventListener('click', () => {
    showBattleSubMenu('MAGIC', [
      { label: 'Hydro Pump', note: 'None - you are a fish' },
      { label: 'Bubble Beam', note: 'None - you are a fish' },
      { label: 'Ancient Power', note: 'None - you are a fish' }
    ]);
  });

  btnBattleSkills.addEventListener('click', () => {
    showBattleSubMenu('SKILLS', [
      { label: 'Fin Slap Deluxe', note: 'None - you are a fish' },
      { label: 'Flop Violently', note: 'None - you are a fish' },
      { label: 'Stapler Precision', note: 'None - you are a fish' }
    ]);
  });

  btnBattleItems.addEventListener('click', () => {
    showBattleSubMenu('ITEMS', [
      {
        label: '🎲 Dice',
        note: 'For dice stuff',
        action: () => {
          if (!state.battle.canAct) return;
          battleSubPopup.classList.add('hidden');
          rollDiceInBattle();
        }
      },
      { label: '💊 Health Potions', note: 'None - you are a fish' },
      { label: '⚡ Attack Buffs', note: 'None - you are a fish' },
      { label: '🔻 Defense Debuffs', note: 'None - you are a fish' },
      { label: '🛡️ Rebuffs?', note: 'Deez buffs! - you are a fish' }
    ]);
  });

  // --- MYSTERY CHEST ROULETTE ENGINE ---
  let selectedChestIndex = 0;
  let chestIsTransformed = false;

  function startChestRoulette() {
    if ((state.diamonds || 0) < 1) return;
    state.diamonds -= 1;
    savePersistentData();
    updateTitleScreenStats();

    if (chestModalDiamonds) chestModalDiamonds.textContent = state.diamonds;
    chestModalEl.classList.remove('hidden');

    // Reset UI state
    gotchaSplashEl.classList.add('hidden');
    chestRewardBox.classList.add('hidden');
    btnOpenSelectedChest.classList.add('hidden');
    btnChestClose.classList.add('hidden');
    chestShakeWarning.classList.add('hidden');
    chestBlockFrame.classList.remove('chest-shaking', 'fancy-gold-glow');
    chestStatusText.textContent = 'Cycling mystery chests...';

    // Odds calculations:
    // "One of the chests in the rolling will be gold and fancy the player cannot win that at all until at least the 6th play threw of the game and then it becomes a 30% chance of getting it"
    // "after this odds of getting that chest again drop to like 5% and the 30% shaky chest option will transform into the fancy chest as well the next time it shakes and it will say 'GOTCHA AGAIN'"
    let targetIndex = 0;
    if ((state.playthroughCount || 0) < 6) {
      targetIndex = Math.floor(Math.random() * 9); // Cannot win fancy gold chest (0%)
    } else {
      const fancyOdds = state.gotchaOpened ? 0.05 : 0.30;
      if (Math.random() < fancyOdds) {
        targetIndex = 9; // Fancy Gold Chest
      } else {
        targetIndex = Math.floor(Math.random() * 9);
      }
    }
    selectedChestIndex = targetIndex;

    let tick = 0;
    const maxTicks = 34;
    let currentIdx = Math.floor(Math.random() * 10);

    function stepRoulette() {
      tick++;
      currentIdx = (currentIdx + 1) % 10;
      const c = CHESTS[currentIdx];
      chestIconEl.textContent = c.icon;
      chestNameEl.textContent = c.name;
      chestTypeTagEl.textContent = c.tag;
      chestBlockFrame.style.borderColor = c.color;
      chestBlockFrame.classList.toggle('fancy-gold-glow', !!c.isFancy);
      sound.playRouletteTick();

      if (tick < maxTicks) {
        const delay = 40 + Math.pow(tick / maxTicks, 2.5) * 300;
        setTimeout(stepRoulette, delay);
      } else {
        // Lock in on final chosen chest
        const finalChest = CHESTS[targetIndex];
        chestIconEl.textContent = finalChest.icon;
        chestNameEl.textContent = finalChest.name;
        chestTypeTagEl.textContent = finalChest.tag;
        chestBlockFrame.style.borderColor = finalChest.color;
        chestBlockFrame.classList.toggle('fancy-gold-glow', !!finalChest.isFancy);
        sound.playLockInChime();

        handleLandedChest(targetIndex);
      }
    }

    stepRoulette();
  }

  function handleLandedChest(targetIndex) {
    const chest = CHESTS[targetIndex];
    chestIsTransformed = false;

    // Case 1: Landed directly on Fancy Gold Chest (index 9)
    // "and it won't shake ever but when you open it. . .it just says 'GOTCHA!!'"
    if (targetIndex === 9) {
      chestStatusText.innerHTML = `<span style="color:#fde047; font-weight:bold;">✨ LANDED ON THE FANCY GOLD CHEST! ✨</span><br/><span style="color:#94a3b8; font-size:12px;">No shaking needed here. What could be inside?!</span>`;
      btnOpenSelectedChest.textContent = 'OPEN FANCY GOLD CHEST 👑';
      btnOpenSelectedChest.classList.remove('hidden');
      return;
    }

    // Case 2: Regular Chests (index 0 to 8)
    // 30% chance to shake dramatically for a few seconds
    const willShake = Math.random() < 0.30;
    if (!willShake) {
      // 70% of the time: open right away
      chestStatusText.textContent = `Landed on ${chest.name}! Ready to open.`;
      btnOpenSelectedChest.textContent = 'OPEN CHEST 🔓';
      btnOpenSelectedChest.classList.remove('hidden');
    } else {
      // 30% of the time: shake dramatically for a few seconds
      chestStatusText.innerHTML = `<span style="color:#ef4444; font-weight:bold;">WAIT! THE CHEST IS SHAKING VIOLENTLY!</span><br/><span style="color:#fca5a5; font-size:12px;">Hold on tight... what's happening?!</span>`;
      chestShakeWarning.classList.remove('hidden');
      chestBlockFrame.classList.add('chest-shaking');
      sound.playChestRumble();

      setTimeout(() => {
        chestBlockFrame.classList.remove('chest-shaking');
        chestShakeWarning.classList.add('hidden');

        // "and the 30% shaky chest option will transform into the fancy chest as well the next time it shakes and it will say 'GOTCHA AGAIN'"
        if (state.gotchaOpened) {
          chestIsTransformed = true;
          chestIconEl.textContent = '👑';
          chestNameEl.textContent = '✨ FANCY GOLD CHEST ✨';
          chestTypeTagEl.textContent = 'TRANSMUTED GOLD';
          chestBlockFrame.classList.add('fancy-gold-glow');
          chestBlockFrame.style.borderColor = '#facc15';
          sound.playLockInChime();

          chestStatusText.innerHTML = `<span style="color:#facc15; font-weight:bold;">WHAT?! THE SHAKY CHEST TRANSMUTED INTO THE FANCY GOLD CHEST!</span>`;
          btnOpenSelectedChest.textContent = 'OPEN FANCY CHEST 👑';
          btnOpenSelectedChest.classList.remove('hidden');
        } else {
          chestStatusText.textContent = `Phew! The chest stopped shaking. Ready to open!`;
          btnOpenSelectedChest.textContent = 'OPEN CHEST 🔓';
          btnOpenSelectedChest.classList.remove('hidden');
        }
      }, 2500);
    }
  }

  if (btnOpenSelectedChest) {
    btnOpenSelectedChest.addEventListener('click', () => {
      btnOpenSelectedChest.classList.add('hidden');

      // Case A: Landed on Fancy Gold Chest directly
      if (selectedChestIndex === 9) {
        sound.playGotchaFanfare();
        gotchaSplashEl.classList.remove('hidden');
        gotchaTextEl.textContent = 'GOTCHA!!';
        gotchaSubtextEl.textContent = 'Empty box! You fell for the ancient golden bait!';
        state.gotchaOpened = true;
        savePersistentData();
        return;
      }

      // Case B: Transformed shaky chest
      if (chestIsTransformed) {
        sound.playGotchaFanfare();
        gotchaSplashEl.classList.remove('hidden');
        gotchaTextEl.textContent = 'GOTCHA AGAIN';
        gotchaSubtextEl.textContent = 'Did you really think the shaky chest was safe?! Gotcha twice!';
        state.gotchaAgainCount = (state.gotchaAgainCount || 0) + 1;
        savePersistentData();
        return;
      }

      // Case C: Regular Chest Rewards (5-10 Dice OR 5-10 Clout)
      const isDice = Math.random() < 0.5;
      const amount = Math.floor(Math.random() * 6) + 5; // 5 to 10
      sound.playChestReward();

      if (isDice) {
        state.dice = (state.dice || 0) + amount;
        chestRewardText.innerHTML = `+${amount} DICE! <span style="font-size:12px; color:#cbd5e1; display:block; font-weight:normal;">("For dice stuff")</span>`;
      } else {
        state.clout = (state.clout || 0) + amount;
        chestRewardText.textContent = `+${amount} CLOUT!`;
      }

      savePersistentData();
      updateTitleScreenStats();
      updateUI();

      chestRewardBox.classList.remove('hidden');
      btnChestClose.classList.remove('hidden');
      chestStatusText.textContent = 'Reward collected!';
    });
  }

  if (btnGotchaClose) {
    btnGotchaClose.addEventListener('click', () => {
      gotchaSplashEl.classList.add('hidden');
      chestModalEl.classList.add('hidden');
      updateTitleScreenStats();
    });
  }

  if (btnChestClose) {
    btnChestClose.addEventListener('click', () => {
      chestModalEl.classList.add('hidden');
      updateTitleScreenStats();
    });
  }

  if (btnPullChest) {
    btnPullChest.addEventListener('click', () => {
      startChestRoulette();
    });
  }

  // Reel-in HUD button listener
  if (hudReelInBtn) {
    hudReelInBtn.addEventListener('click', () => {
      reelInBobber();
    });
  }

  // --- REAL STORE (MICROTRANSACTIONS PARODY) ENGINE ---
  const RANDOM_FISH_NAMES = [
    'Finneas J. Gill',
    'Barnaby Codswallop',
    'Sir Scales-a-Lot',
    'Bubbles Von Flippers',
    'Lord Flounderstrike',
    'Staple McFin',
    'Admiral Anchovy',
    'Gilligan Tidepool',
    'Professor Gillsbury',
    'Poseidon\'s Roommate',
    'Tuna Turner',
    'Filet O\'Fishy',
    'Captain Hookbait',
    'Salmon Rushdie',
    'Guppy McGoo',
    'Gill Clinton',
    'The Codfather',
    'Marlin Monroe'
  ];

  function getRealStorePrice(count) {
    if (count === 0) return 10.00;
    if (count < 9) {
      return 10.00 * Math.pow(2, count);
    }
    // 10th purchase (count = 9): 10x the 9th ($2560) = $25,600.00
    // 11th+ (count >= 10): 10x from now on
    return 2560.00 * Math.pow(10, count - 8);
  }

  function renderRealStore() {
    const count = state.nameChangeCount || 0;
    const price = getRealStorePrice(count);
    const formattedPrice = '$' + price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const formattedDebt = '$' + (state.debtOwed || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    // User requirement: "For the name shop at first the name should show as ??? (It still is Gerald but they need to learn this from the dog fight."
    if (realStoreCurrentNameEl) {
      if ((state.nameChangeCount || 0) === 0) {
        realStoreCurrentNameEl.textContent = '???';
      } else {
        realStoreCurrentNameEl.textContent = state.fishName || 'Gerald';
      }
    }
    if (realStoreChangeCountEl) realStoreChangeCountEl.textContent = `Total Name Changes Executed: ${count}`;
    if (realStoreDebtDisplay) realStoreDebtDisplay.textContent = `you owe me ${formattedDebt}`;

    // User requirement: "I like the you own me banner that pops up at the bottom but I don't like that you can see the 'you owe me before a transaction"
    // Hide inside debt row if no debt has been incurred yet (before any transaction)
    if (realStoreDebtRow) {
      realStoreDebtRow.classList.toggle('hidden', (state.debtOwed || 0) <= 0);
    }

    // Sync bottom persistent debt bar (strictly hidden before any transaction)
    if (debtBannerEl && debtAmountText) {
      if ((state.debtOwed || 0) > 0) {
        debtBannerEl.classList.remove('hidden');
        debtAmountText.textContent = formattedDebt;
      } else {
        debtBannerEl.classList.add('hidden');
      }
    }

    if (realStorePriceTagEl) realStorePriceTagEl.textContent = formattedPrice;

    // Reset button styles
    btnAddToCart.classList.remove('sparkly-name-btn');
    btnAddToCart.style.background = '';
    btnAddToCart.style.border = '';
    btnAddToCart.style.color = '';

    if (count < 9) {
      // 1st to 9th purchases
      btnAddToCart.className = 'btn-primary';
      btnAddToCart.textContent = `ADD TO CART (${formattedPrice})`;
      if (count >= 2) {
        // "At this point it will tell the player. . .if you do Ten name changes you can pick your own name."
        realStoreHintEl.textContent = "Notice: If you do Ten name changes you can pick your own name.";
      } else {
        realStoreHintEl.textContent = "";
      }
    } else if (count === 9) {
      // 10th Purchase:
      // "until the 10th then the price will 10x the last amount and now become very sparkly and it will say pick your own name, again!!"
      btnAddToCart.className = 'btn-primary sparkly-name-btn';
      btnAddToCart.textContent = `✨ ADD TO CART (${formattedPrice}) - Pick your own name, again!! ✨`;
      realStoreHintEl.innerHTML = `<span style="color:#f472b6; font-weight:900;">✨ MILESTONE 10 REACHED! Pick your own name, again!! ✨</span>`;
    } else {
      // 11th Purchase and beyond:
      // "after that it will 10x from now on and it will not be sparkly it will just say Please, stop and the price."
      btnAddToCart.className = 'btn-hud';
      btnAddToCart.style.border = '1px solid #ef4444';
      btnAddToCart.style.color = '#fca5a5';
      btnAddToCart.style.width = '100%';
      btnAddToCart.style.padding = '14px';
      btnAddToCart.textContent = `Please, stop - ${formattedPrice}`;
      realStoreHintEl.textContent = `Please, stop.`;
    }
  }

  function openRealStore() {
    renderRealStore();
    realStoreQuizBox.classList.add('hidden');
    realStoreCustomPickerBox.classList.add('hidden');
    realStoreFeedback.classList.add('hidden');
    realStoreModalEl.classList.remove('hidden');
  }

  function closeRealStore() {
    realStoreModalEl.classList.add('hidden');
    updateTitleScreenStats();
    updateUI();
  }

  if (titleRealStoreBtn) titleRealStoreBtn.addEventListener('click', openRealStore);
  if (btnOpenRealStore) btnOpenRealStore.addEventListener('click', openRealStore);
  if (btnCloseRealStore) btnCloseRealStore.addEventListener('click', closeRealStore);

  if (btnAddToCart) {
    btnAddToCart.addEventListener('click', () => {
      realStoreFeedback.classList.add('hidden');
      realStoreCustomPickerBox.classList.add('hidden');
      realStoreQuizBox.classList.remove('hidden');
      realStoreNameInput.value = '';
      realStoreNameInput.focus();
    });
  }

  if (btnSubmitNameOrder) {
    btnSubmitNameOrder.addEventListener('click', () => {
      const typed = realStoreNameInput.value.trim();
      const current = (state.fishName || 'Gerald').trim();

      // Check if they got the fish's name right (case-insensitive)
      if (typed.toLowerCase() !== current.toLowerCase()) {
        sound.playTensionCreak();
        realStoreFeedback.classList.remove('hidden');
        realStoreFeedback.style.background = 'rgba(239, 68, 68, 0.2)';
        realStoreFeedback.style.border = '1px solid #ef4444';
        realStoreFeedback.style.color = '#fca5a5';
        realStoreFeedback.textContent = `INCORRECT! That is NOT the fish's name now. Order cancelled.`;
        return;
      }

      // Got it right!
      sound.playCash();
      const count = state.nameChangeCount || 0;
      const price = getRealStorePrice(count);
      state.debtOwed = (state.debtOwed || 0) + price;
      realStoreQuizBox.classList.add('hidden');
      realStoreFeedback.classList.remove('hidden');
      realStoreFeedback.style.background = 'rgba(34, 197, 94, 0.2)';
      realStoreFeedback.style.border = '1px solid #22c55e';
      realStoreFeedback.style.color = '#86efac';

      if (count < 9) {
        // Pick new random fish name
        const available = RANDOM_FISH_NAMES.filter((n) => n.toLowerCase() !== current.toLowerCase());
        const newFishName = available[Math.floor(Math.random() * available.length)] || 'Staple McFin';
        state.fishName = newFishName;
        state.nameChangeCount++;
        savePersistentData();

        realStoreFeedback.innerHTML = `Order received! A new fish name will show here: <strong style="color:#38bdf8; font-size:16px;">"${newFishName}"</strong>`;
        renderRealStore();
        updateUI();
      } else {
        // Milestone 10 (or 11+): lets player pick their own custom name!
        state.nameChangeCount++;
        savePersistentData();

        realStoreFeedback.innerHTML = `Order received! Milestone reached: Enter your chosen name below!`;
        realStoreCustomPickerBox.classList.remove('hidden');
        realStoreCustomInput.value = '';
        realStoreCustomInput.focus();
        renderRealStore();
        updateUI();
      }
    });
  }

  if (btnConfirmCustomName) {
    btnConfirmCustomName.addEventListener('click', () => {
      const customName = realStoreCustomInput.value.trim() || 'Gerald';
      state.fishName = customName;
      savePersistentData();

      realStoreCustomPickerBox.classList.add('hidden');
      realStoreFeedback.innerHTML = `Name officially updated to: <strong style="color:#f472b6; font-size:16px;">"${customName}"</strong>!`;
      renderRealStore();
      updateUI();
    });
  }

  // --- EVENT LISTENERS ---
  window.addEventListener('keydown', (e) => {
    state.keys.add(e.code);

    if (e.code === 'KeyM') {
      const isMuted = sound.toggleMute();
      hudMuteBtn.textContent = isMuted ? 'UNMUTE' : 'MUTE';
      titleMuteBtn.textContent = isMuted ? 'SOUND: OFF' : 'SOUND: ON';
    } else if (e.code === 'Escape' || e.code === 'KeyP') {
      if (state.phase === 'night' || state.phase === 'day' || state.phase === 'dining') {
        state.prePausePhase = state.phase;
        setPhase('paused');
      } else if (state.phase === 'paused') {
        setPhase(state.prePausePhase);
      }
    } else if (e.code === 'KeyN' && state.phase === 'day') {
      state.isPlacingNet = !state.isPlacingNet;
      updateUI();
    } else if (e.code === 'KeyR' && state.phase === 'day') {
      reelInBobber();
    } else if ((e.code === 'Enter' || e.code === 'Space') && state.phase === 'title') {
      setPhase('night');
    } else if (e.code === 'Space') {
      if (state.phase === 'night') {
        if (state.harpoon.ready && !state.harpoon.reeling && !state.harpoon.active) {
          fireHarpoon();
        }
      } else if (state.phase === 'day') {
        if (!state.rod.aiming && !state.rod.bobberPos) {
          state.rod.aiming = true;
          state.rod.castPower = 0;
        } else if (state.rod.bobberPos) {
          reelInBobber();
        }
      } else if (state.phase === 'dining') {
        handleStapleAction();
      }
    }
  });

  window.addEventListener('keyup', (e) => {
    state.keys.delete(e.code);
    if (e.code === 'Space' && state.phase === 'day' && state.rod.aiming) {
      releaseCast();
    }
  });

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    state.mousePos = {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  });

  canvas.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    state.mouseDown = true;

    if (state.phase === 'party') {
      const colors = ['#f59e0b', '#38bdf8', '#10b981', '#ec4899', '#a855f7'];
      addParticles(
        state.mousePos.x,
        state.mousePos.y,
        colors[Math.floor(Math.random() * colors.length)],
        25,
        220
      );
      sound.playCheer();
      return;
    }

    if (state.phase === 'night') {
      if (state.harpoon.ready && !state.harpoon.reeling && !state.harpoon.active) {
        fireHarpoon();
      }
    } else if (state.phase === 'day') {
      if (state.isPlacingNet) {
        if (state.mousePos.y <= 330) {
          state.beachNets.push({
            id: `net-${Date.now()}`,
            x: state.mousePos.x,
            y: state.mousePos.y,
            width: 50 + state.upgrades.largerNetsLevel * 10,
            height: 40 + state.upgrades.largerNetsLevel * 8,
            capacity: 2 + state.upgrades.largerNetsLevel,
            trappedHumanIds: []
          });
          sound.playCast();
          addFloatingText('NET DEPLOYED!', state.mousePos.x, state.mousePos.y, '#38bdf8');
          state.isPlacingNet = false;
          updateUI();
        }
        return;
      }

      if (!state.rod.aiming && !state.rod.bobberPos) {
        state.rod.aiming = true;
        state.rod.castPower = 0;
      } else if (state.rod.bobberPos) {
        reelInBobber();
      }
    } else if (state.phase === 'dining') {
      handleStapleAction();
    }
  });

  canvas.addEventListener('contextmenu', (e) => {
    if (state.phase === 'day' && state.rod.bobberPos) {
      e.preventDefault();
      reelInBobber();
    }
  });

  window.addEventListener('mouseup', (e) => {
    if (e.button !== 0) return;
    state.mouseDown = false;
    if (state.phase === 'day' && state.rod.aiming) {
      releaseCast();
    }
  });

  // --- MOBILE TOUCH CONTROLS ENGINE ---
  let touchControlsEnabled = ('ontouchstart' in window || navigator.maxTouchPoints > 0);

  function updateTouchVisibility() {
    if (touchControlsLayer) {
      const isPlaying = state.phase === 'night' || state.phase === 'day' || state.phase === 'dining';
      touchControlsLayer.classList.toggle('hidden', !touchControlsEnabled || !isPlaying);
    }
    if (hudTouchToggle) {
      hudTouchToggle.textContent = touchControlsEnabled ? '📱 TOUCH: ON' : '📱 TOUCH: OFF';
    }
    if (titleTouchBtn) {
      titleTouchBtn.textContent = touchControlsEnabled ? '📱 TOUCH: ON' : '📱 TOUCH: OFF';
    }
  }

  function toggleTouchControls() {
    touchControlsEnabled = !touchControlsEnabled;
    updateTouchVisibility();
  }

  if (hudTouchToggle) hudTouchToggle.addEventListener('click', toggleTouchControls);
  if (titleTouchBtn) titleTouchBtn.addEventListener('click', toggleTouchControls);

  function bindTouchKey(btn, key) {
    if (!btn) return;
    const press = (e) => {
      if (e.cancelable) e.preventDefault();
      state.keys.add(key);
    };
    const release = (e) => {
      if (e.cancelable) e.preventDefault();
      state.keys.delete(key);
    };
    btn.addEventListener('touchstart', press, { passive: false });
    btn.addEventListener('touchend', release, { passive: false });
    btn.addEventListener('touchcancel', release, { passive: false });
    btn.addEventListener('mousedown', press);
    btn.addEventListener('mouseup', release);
    btn.addEventListener('mouseleave', release);
  }

  bindTouchKey(touchBtnUp, 'KeyW');
  bindTouchKey(touchBtnDown, 'KeyS');
  bindTouchKey(touchBtnLeft, 'KeyA');
  bindTouchKey(touchBtnRight, 'KeyD');

  if (touchBtnFire) {
    touchBtnFire.addEventListener('touchstart', (e) => {
      if (e.cancelable) e.preventDefault();
      if (state.phase === 'title') {
        setPhase('night');
      } else if (state.phase === 'night') {
        if (state.harpoon.ready && !state.harpoon.reeling && !state.harpoon.active) {
          fireHarpoon();
        }
      } else if (state.phase === 'day') {
        if (!state.rod.aiming && !state.rod.bobberPos) {
          state.rod.aiming = true;
          state.rod.castPower = 0;
        } else if (state.rod.bobberPos) {
          reelInBobber();
        }
      } else if (state.phase === 'dining') {
        handleStapleAction();
      }
    }, { passive: false });

    touchBtnFire.addEventListener('touchend', (e) => {
      if (e.cancelable) e.preventDefault();
      if (state.phase === 'day' && state.rod.aiming) {
        releaseCast();
      }
    }, { passive: false });
  }

  if (touchBtnReel) {
    touchBtnReel.addEventListener('touchstart', (e) => {
      if (e.cancelable) e.preventDefault();
      reelInBobber();
    }, { passive: false });
    touchBtnReel.addEventListener('click', () => {
      reelInBobber();
    });
  }

  if (touchBtnNet) {
    touchBtnNet.addEventListener('touchstart', (e) => {
      if (e.cancelable) e.preventDefault();
      state.isPlacingNet = !state.isPlacingNet;
      updateUI();
    }, { passive: false });
    touchBtnNet.addEventListener('click', () => {
      state.isPlacingNet = !state.isPlacingNet;
      updateUI();
    });
  }

  // Touch aiming and interaction directly on Canvas
  function updateTouchAim(touch) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    state.mousePos = {
      x: (touch.clientX - rect.left) * scaleX,
      y: (touch.clientY - rect.top) * scaleY
    };
    if (state.phase === 'night' && state.playerPos) {
      const dx = state.mousePos.x - state.playerPos.x;
      const dy = state.mousePos.y - state.playerPos.y;
      state.playerAngle = Math.atan2(dy, dx);
    }
  }

  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length > 0) {
      updateTouchAim(e.touches[0]);
      state.mouseDown = true;

      if (state.phase === 'party') {
        const colors = ['#f59e0b', '#38bdf8', '#10b981', '#ec4899', '#a855f7'];
        addParticles(
          state.mousePos.x,
          state.mousePos.y,
          colors[Math.floor(Math.random() * colors.length)],
          25,
          220
        );
        sound.playCheer();
      } else if (state.phase === 'night') {
        if (state.harpoon.ready && !state.harpoon.reeling && !state.harpoon.active) {
          fireHarpoon();
        }
      } else if (state.phase === 'day') {
        if (state.isPlacingNet) {
          if (state.mousePos.y <= 330) {
            state.beachNets.push({
              id: `net-${Date.now()}`,
              x: state.mousePos.x,
              y: state.mousePos.y,
              width: 50 + state.upgrades.largerNetsLevel * 10,
              height: 40 + state.upgrades.largerNetsLevel * 8,
              capacity: 2 + state.upgrades.largerNetsLevel,
              trappedHumanIds: []
            });
            sound.playCast();
            addFloatingText('NET DEPLOYED!', state.mousePos.x, state.mousePos.y, '#38bdf8');
            state.isPlacingNet = false;
            updateUI();
          }
        } else if (!state.rod.aiming && !state.rod.bobberPos) {
          state.rod.aiming = true;
          state.rod.castPower = 0;
        } else if (state.rod.bobberPos) {
          reelInBobber();
        }
      } else if (state.phase === 'dining') {
        handleStapleAction();
      }
    }
  }, { passive: true });

  canvas.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      updateTouchAim(e.touches[0]);
    }
  }, { passive: true });

  canvas.addEventListener('touchend', () => {
    state.mouseDown = false;
    if (state.phase === 'day' && state.rod.aiming) {
      releaseCast();
    }
  }, { passive: true });

  // UI buttons
  hudPlaceNetBtn.addEventListener('click', () => {
    state.isPlacingNet = !state.isPlacingNet;
    updateUI();
  });

  hudSkipBtn.addEventListener('click', () => {
    if (state.phase === 'night') setPhase('day');
    else if (state.phase === 'day') setPhase('commute');
  });

  hudMuteBtn.addEventListener('click', () => {
    const isMuted = sound.toggleMute();
    hudMuteBtn.textContent = isMuted ? 'UNMUTE' : 'MUTE';
    titleMuteBtn.textContent = isMuted ? 'SOUND: OFF' : 'SOUND: ON';
  });

  titleMuteBtn.addEventListener('click', () => {
    const isMuted = sound.toggleMute();
    hudMuteBtn.textContent = isMuted ? 'UNMUTE' : 'MUTE';
    titleMuteBtn.textContent = isMuted ? 'SOUND: OFF' : 'SOUND: ON';
  });

  hudPauseBtn.addEventListener('click', () => {
    state.prePausePhase = state.phase;
    setPhase('paused');
  });

  btnResume.addEventListener('click', () => {
    setPhase(state.prePausePhase);
  });

  btnPauseTitle.addEventListener('click', () => {
    sound.stopMusic();
    setPhase('title');
  });

  btnStartGame.addEventListener('click', () => {
    setPhase('night');
  });

  noteCloseBtn.addEventListener('click', () => {
    state.activeNoteTimer = 0;
    noteBannerEl.classList.add('hidden');
  });

  stageBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      stageBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.stageId = parseInt(btn.dataset.stage, 10);
    });
  });

  btnOpenShop.addEventListener('click', () => {
    setPhase('shop');
  });

  btnNextDay.addEventListener('click', () => {
    if (state.stageId === 3 && state.dayNumber >= 3 && state.clout > 20) {
      triggerSpecialCutscene();
      return;
    }

    if (state.stageId === 1 && state.highestStageUnlocked < 2) {
      state.highestStageUnlocked = 2;
      state.stageId = 2;
    } else if (state.stageId === 2 && state.highestStageUnlocked < 3) {
      state.highestStageUnlocked = 3;
      state.stageId = 3;
    } else if (state.dayNumber >= 3) {
      setPhase('victory');
      return;
    }

    state.dayNumber++;
    setPhase('night');
  });

  btnGameoverRestart.addEventListener('click', () => {
    state.dayNumber = 1;
    state.eelAmmo = 2;
    state.totalEelsCaught = 2;
    state.clout = 0;
    state.totalCloutEarned = 0;
    state.towedHumans = [];
    state.seatedHistory = [];
    state.victoryAwardedThisRun = false;
    state.diceUsedInDogFight = false;
    sound.stopMusic();
    updateTitleScreenStats();
    setPhase('title');
  });

  btnPlayAgain.addEventListener('click', () => {
    state.dayNumber = 1;
    state.eelAmmo = 2;
    state.totalEelsCaught = 2;
    state.clout = 0;
    state.totalCloutEarned = 0;
    state.towedHumans = [];
    state.seatedHistory = [];
    state.victoryAwardedThisRun = false;
    state.diceUsedInDogFight = false;
    sound.stopMusic();
    updateTitleScreenStats();
    setPhase('title');
  });

  // --- MAIN ANIMATION LOOP ---
  let lastTime = performance.now();
  function gameLoop(time) {
    const dt = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;

    update(dt);
    render();

    requestAnimationFrame(gameLoop);
  }

  loadPersistentData();
  updateTitleScreenStats();
  renderRealStore();
  updateUI();
  requestAnimationFrame(gameLoop);
})();
