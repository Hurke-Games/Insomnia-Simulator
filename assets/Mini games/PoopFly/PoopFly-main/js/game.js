/**
 * ============================================================================
 * POOP FLY — Main Game Engine, Spawner, HUD & Level Customizer Controller
 * ============================================================================
 */

const ENEMY_METADATA = [
  {
    type: 'rat',
    name: 'The Rat',
    role: 'Ambush Scurrier & Spring Pouncer (STALK → 16f COIL → POUNCE)'
  },
  {
    type: 'dog',
    name: 'The Dog',
    role: 'Backyard Hound & Sonic Bark Shockwave ("WOOF!" Downward Knock)'
  },
  {
    type: 'bird',
    name: 'The Bird',
    role: 'Apex Aerial Hunter (High Patrol → 5.8px/f Target-Lead Dive Bomb)'
  },
  {
    type: 'human',
    name: 'Adult Human',
    role: 'Annoyed Homeowner (26f Wind-Up → INSTANT-KILL Lethal Power Swat)'
  },
  {
    type: 'child',
    name: 'The Child',
    role: 'Hyperactive Swatter (2.4px/f Running Swat & Anti-Air Jump Swat)'
  }
];

class Game {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');

    this.levelManager = new LevelManager();
    this.fly = new Fly(180, 240);

    this.foods = [];
    this.enemies = [];
    this.poops = [];
    this.powerUps = [];
    this.sonicWaves = [];
    this.fireballs = [];
    this.particles = [];
    this.floatingTexts = [];

    this.state = 'MENU'; // 'MENU' | 'PLAYING' | 'PAUSED' | 'GAMEOVER'
    this.previousStateBeforeSettings = 'MENU';
    this.selectedCustomizerLevelIndex = 0;

    // Power-Up Spawn Mode ('normal' | 'dev')
    this.powerUpMode = 'normal';
    this.devPowerUpCycleIndex = 0;
    this.powerUpSpawnTimer = 240;

    this.score = 0;
    this.highScore = Number(localStorage.getItem('poopfly_highscore') || 0);
    this.foodEatenCount = 0;

    this.foodSpawnTimer = 45;
    this.enemySpawnTimer = 80;
    this.screenShake = 0;

    this.input = {
      holdingFlap: false,
      justFlapped: false,
      left: false,
      right: false
    };

    this.lastFrameTime = performance.now();

    this.bindEvents();
    this.initCustomizerUI();
    this.updateHUD();

    // Seed attract-mode entities for main menu backdrop
    this.seedMenuBackdrop();

    requestAnimationFrame((ts) => this.loop(ts));
  }

  seedMenuBackdrop() {
    this.foods = [
      new Food(320, 210, 'apple'),
      new Food(520, 280, 'sandwich'),
      new Food(680, 180, 'burger')
    ];
    this.powerUps = [
      new PowerUp(430, 160, 'apex_overdrive'),
      new PowerUp(610, 230, 'kinetic_vortex')
    ];
    this.enemies = [
      new Rat(580, this.levelManager.currentLevel.groundY),
      new Bird(620, 110)
    ];
  }

  bindEvents() {
    // Mouse & Touch Flight + Poop Bomb / Vortex Trigger Controls on Canvas
    this.canvas.addEventListener('mousedown', (e) => {
      if (this.state !== 'PLAYING') return;
      if (e.button === 2) {
        if (this.fly.activePowerUp === 'kinetic_vortex') {
          this.triggerVortexImplosion();
        } else {
          this.dropPoopBomb();
        }
      } else if (e.button === 0) {
        this.input.holdingFlap = true;
        this.input.justFlapped = true;
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        this.input.holdingFlap = false;
      }
    });

    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    this.canvas.addEventListener('touchstart', (e) => {
      if (this.state !== 'PLAYING') return;
      e.preventDefault();
      this.input.holdingFlap = true;
      this.input.justFlapped = true;
    }, { passive: false });

    window.addEventListener('touchend', () => {
      this.input.holdingFlap = false;
    });

    // Keyboard Controls
    window.addEventListener('keydown', (e) => {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        if (this.state === 'PLAYING') e.preventDefault();
      }

      if (e.code === 'Space' || e.code === 'KeyW' || e.code === 'ArrowUp') {
        if (!this.input.holdingFlap) {
          this.input.justFlapped = true;
        }
        this.input.holdingFlap = true;
      }
      if (e.code === 'KeyA' || e.code === 'ArrowLeft') this.input.left = true;
      if (e.code === 'KeyD' || e.code === 'ArrowRight') this.input.right = true;

      if ((e.code === 'KeyE' || e.code === 'KeyX' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') && this.state === 'PLAYING') {
        if (this.fly.activePowerUp === 'kinetic_vortex') {
          this.triggerVortexImplosion();
        } else {
          this.dropPoopBomb();
        }
      }

      // Dev / Quick Test Hotkeys (1-5) to trigger any P-P-Power-Up on demand while playing in Dev Mode
      if (this.state === 'PLAYING' && this.powerUpMode === 'dev') {
        const hotkeyMap = {
          Digit1: 'apex_overdrive',
          Digit2: 'sonic_screech',
          Digit3: 'kinetic_vortex',
          Digit4: 'phoenix_barrage',
          Digit5: 'chrono_shift'
        };
        if (hotkeyMap[e.code]) {
          this.collectPowerUpType(hotkeyMap[e.code], this.fly.x, this.fly.y - 20);
        }
      }

      if (e.code === 'KeyP' || e.code === 'Escape') {
        if (this.state === 'PLAYING') {
          this.pauseGame();
        } else if (this.state === 'PAUSED') {
          this.resumeGame();
        }
      }

      if (e.code === 'KeyM') {
        this.toggleMute();
      }

      if (e.code === 'KeyC' && (this.state === 'PLAYING' || this.state === 'PAUSED' || this.state === 'MENU')) {
        this.openSettings();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'Space' || e.code === 'KeyW' || e.code === 'ArrowUp') {
        this.input.holdingFlap = false;
      }
      if (e.code === 'KeyA' || e.code === 'ArrowLeft') this.input.left = false;
      if (e.code === 'KeyD' || e.code === 'ArrowRight') this.input.right = false;
    });

    // Power-Up Mode Selector Buttons in Start Menu
    const btnModeNormal = document.getElementById('btn-mode-normal');
    const btnModeDev = document.getElementById('btn-mode-dev');
    if (btnModeNormal && btnModeDev) {
      btnModeNormal.addEventListener('click', () => {
        this.powerUpMode = 'normal';
        btnModeNormal.classList.add('active');
        btnModeDev.classList.remove('active');
      });
      btnModeDev.addEventListener('click', () => {
        this.powerUpMode = 'dev';
        btnModeDev.classList.add('active');
        btnModeNormal.classList.remove('active');
      });
    }

    // UI Button Bindings
    document.getElementById('btn-start-game').addEventListener('click', () => {
      this.startNewRun(0);
    });

    document.getElementById('btn-open-settings').addEventListener('click', () => {
      this.openSettings();
    });

    document.getElementById('btn-hud-settings').addEventListener('click', () => {
      this.openSettings();
    });

    document.getElementById('btn-hud-mute').addEventListener('click', () => {
      this.toggleMute();
    });

    document.getElementById('btn-hud-pause').addEventListener('click', () => {
      if (this.state === 'PLAYING') this.pauseGame();
      else if (this.state === 'PAUSED') this.resumeGame();
    });

    document.getElementById('btn-close-settings').addEventListener('click', () => {
      this.closeSettings();
    });

    document.getElementById('btn-save-settings').addEventListener('click', () => {
      this.closeSettings();
    });

    document.getElementById('btn-play-selected-level').addEventListener('click', () => {
      document.getElementById('settings-screen').classList.add('hidden');
      this.startNewRun(this.selectedCustomizerLevelIndex);
    });

    document.getElementById('btn-reset-level-defaults').addEventListener('click', () => {
      const lvl = this.levelManager.levels[this.selectedCustomizerLevelIndex];
      lvl.resetDefaults();
      this.renderCustomizerDetails();
    });

    document.getElementById('btn-reset-all-defaults').addEventListener('click', () => {
      this.levelManager.levels.forEach((l) => l.resetDefaults());
      this.renderCustomizerDetails();
    });

    document.getElementById('select-portal-routing').addEventListener('change', (e) => {
      this.levelManager.routingMode = e.target.value;
    });

    // Pause Screen Buttons
    document.getElementById('btn-resume-game').addEventListener('click', () => this.resumeGame());
    document.getElementById('btn-pause-settings').addEventListener('click', () => this.openSettings());
    document.getElementById('btn-pause-restart').addEventListener('click', () => {
      document.getElementById('pause-screen').classList.add('hidden');
      this.startNewRun(this.levelManager.currentLevelIndex);
    });
    document.getElementById('btn-pause-menu').addEventListener('click', () => this.returnToMainMenu());

    // Game Over Screen Buttons
    document.getElementById('btn-restart-run').addEventListener('click', () => {
      this.startNewRun(this.levelManager.currentLevelIndex);
    });
    document.getElementById('btn-restart-from-lvl1').addEventListener('click', () => {
      this.startNewRun(0);
    });
    document.getElementById('btn-gameover-settings').addEventListener('click', () => {
      this.openSettings();
    });
    document.getElementById('btn-gameover-menu').addEventListener('click', () => {
      this.returnToMainMenu();
    });
  }

  toggleMute() {
    if (!window.soundEngine) return;
    const muted = window.soundEngine.toggleMute();
    document.getElementById('btn-hud-mute').textContent = muted ? '🔇' : '🔊';
  }

  /**
   * ==========================================================================
   * LEVEL SETTINGS & PREDATOR CUSTOMIZER ENGINE
   * ==========================================================================
   */
  initCustomizerUI() {
    const tabsContainer = document.getElementById('level-selector-tabs');
    tabsContainer.innerHTML = '';

    this.levelManager.levels.forEach((lvl, idx) => {
      const btn = document.createElement('button');
      btn.className = `level-tab-btn ${idx === this.selectedCustomizerLevelIndex ? 'active' : ''}`;
      btn.innerHTML = `<span class="tab-num">LVL ${lvl.id}</span>${lvl.name.replace('THE ', '').split(' ')[0]}`;
      btn.addEventListener('click', () => {
        this.selectedCustomizerLevelIndex = idx;
        if (this.state === 'MENU') {
          this.levelManager.loadLevel(idx, false);
        }
        this.renderCustomizerDetails();
      });
      tabsContainer.appendChild(btn);
    });

    this.renderCustomizerDetails();
  }

  renderCustomizerDetails() {
    const tabs = document.querySelectorAll('.level-tab-btn');
    tabs.forEach((tab, idx) => {
      tab.classList.toggle('active', idx === this.selectedCustomizerLevelIndex);
    });

    const lvl = this.levelManager.levels[this.selectedCustomizerLevelIndex];
    document.getElementById('customizer-level-badge').textContent = `LEVEL ${lvl.id}`;
    document.getElementById('customizer-level-title').textContent = lvl.name;
    document.getElementById('customizer-level-lore').textContent = lvl.lore;
    document.getElementById('customizer-portal-desc').textContent = lvl.portalAnchor.name;

    const listEl = document.getElementById('enemy-toggle-list');
    listEl.innerHTML = '';

    ENEMY_METADATA.forEach((meta) => {
      const isEnabled = lvl.activeEnemies.includes(meta.type);
      const row = document.createElement('div');
      row.className = 'enemy-toggle-row';
      row.innerHTML = `
        <div class="enemy-toggle-info">
          <span class="enemy-toggle-name">${meta.name}</span>
          <span class="enemy-toggle-role">${meta.role}</span>
        </div>
        <label class="switch">
          <input type="checkbox" data-enemy="${meta.type}" ${isEnabled ? 'checked' : ''} />
          <span class="slider"></span>
        </label>
      `;

      const checkbox = row.querySelector('input');
      checkbox.addEventListener('change', (e) => {
        if (e.target.checked) {
          if (!lvl.activeEnemies.includes(meta.type)) {
            lvl.activeEnemies.push(meta.type);
          }
        } else {
          lvl.activeEnemies = lvl.activeEnemies.filter((t) => t !== meta.type);
        }
      });

      listEl.appendChild(row);
    });
  }

  openSettings() {
    if (this.state === 'PLAYING') {
      this.state = 'PAUSED';
    }
    this.previousStateBeforeSettings = this.state;
    this.selectedCustomizerLevelIndex = this.levelManager.currentLevelIndex;
    this.renderCustomizerDetails();

    document.getElementById('menu-screen').classList.add('hidden');
    document.getElementById('pause-screen').classList.add('hidden');
    document.getElementById('gameover-screen').classList.add('hidden');
    document.getElementById('settings-screen').classList.remove('hidden');
  }

  closeSettings() {
    document.getElementById('settings-screen').classList.add('hidden');
    if (this.previousStateBeforeSettings === 'PAUSED') {
      document.getElementById('pause-screen').classList.remove('hidden');
    } else if (this.previousStateBeforeSettings === 'GAMEOVER') {
      document.getElementById('gameover-screen').classList.remove('hidden');
    } else {
      document.getElementById('menu-screen').classList.remove('hidden');
    }
  }

  /**
   * ==========================================================================
   * GAME STATE FLOW (START, PAUSE, RESUME, GAME OVER)
   * ==========================================================================
   */
  startNewRun(startLevelIndex = 0) {
    if (window.soundEngine) window.soundEngine.init();

    this.levelManager.transitionState = null;
    this.levelManager.loadLevel(startLevelIndex, true);

    const lvl = this.levelManager.currentLevel;
    this.fly.reset(lvl.entranceAnchor.spawnX, lvl.entranceAnchor.spawnY);

    this.foods = [];
    this.enemies = [];
    this.poops = [];
    this.powerUps = [];
    this.sonicWaves = [];
    this.fireballs = [];
    this.particles = [];
    this.floatingTexts = [];

    this.score = 0;
    this.foodEatenCount = 0;
    this.foodSpawnTimer = 30;
    this.enemySpawnTimer = 50;
    this.screenShake = 0;
    this.devPowerUpCycleIndex = 0;

    // Spawn an initial welcoming food item ahead
    this.spawnFoodItem(460);
    this.spawnFoodItem(680);

    // In Dev Mode, spawn the first power-up right away and cycle all 5 within ~30 seconds!
    if (this.powerUpMode === 'dev') {
      this.spawnPowerUpItem(520);
      this.powerUpSpawnTimer = 340; // ~5.6 seconds per pickup -> all 5 in ~28 seconds!
    } else {
      this.powerUpSpawnTimer = 420; // First normal pickup around ~7s, then every ~14-18s
    }

    this.state = 'PLAYING';
    document.getElementById('menu-screen').classList.add('hidden');
    document.getElementById('settings-screen').classList.add('hidden');
    document.getElementById('pause-screen').classList.add('hidden');
    document.getElementById('gameover-screen').classList.add('hidden');
    document.getElementById('hud').classList.remove('hidden');

    this.floatingTexts.push(
      new FloatingText(
        this.fly.x + 40,
        this.fly.y - 24,
        `LVL ${lvl.id}: ${lvl.name}`,
        '#FFCC33',
        this.powerUpMode === 'dev'
          ? 'DEV POWER-UP BLITZ: ALL 5 EVERY 30s (OR KEYS 1-5)!'
          : lvl.subtitle
      )
    );

    this.updateHUD();
  }

  pauseGame() {
    if (this.state !== 'PLAYING') return;
    this.state = 'PAUSED';
    this.input.holdingFlap = false;
    if (window.soundEngine) window.soundEngine.stopPowerUpMusic();
    document.getElementById('pause-screen').classList.remove('hidden');
  }

  resumeGame() {
    if (this.state !== 'PAUSED') return;
    this.state = 'PLAYING';
    if (this.fly.activePowerUp && window.soundEngine) {
      window.soundEngine.startPowerUpMusic(this.fly.activePowerUp);
    }
    document.getElementById('pause-screen').classList.add('hidden');
    this.lastFrameTime = performance.now();
  }

  returnToMainMenu() {
    this.state = 'MENU';
    if (window.soundEngine) window.soundEngine.stopPowerUpMusic();
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('pause-screen').classList.add('hidden');
    document.getElementById('gameover-screen').classList.add('hidden');
    document.getElementById('settings-screen').classList.add('hidden');
    document.getElementById('menu-screen').classList.remove('hidden');
    this.seedMenuBackdrop();
  }

  triggerGameOver() {
    this.state = 'GAMEOVER';
    this.input.holdingFlap = false;
    if (window.soundEngine) window.soundEngine.playGameOver();

    if (this.score > this.highScore) {
      this.highScore = Math.floor(this.score);
      localStorage.setItem('poopfly_highscore', String(this.highScore));
    }

    const lvl = this.levelManager.currentLevel;
    document.getElementById('gameover-cause').textContent =
      `CAUSE OF DEATH: ${this.fly.deathCause || 'DEFEATED'}`;
    document.getElementById('go-final-score').textContent = Math.floor(this.score).toLocaleString();
    document.getElementById('go-high-score').textContent = Math.floor(this.highScore).toLocaleString();
    document.getElementById('go-level-reached').textContent = `Lvl ${lvl.id} (${lvl.name})`;
    document.getElementById('go-food-eaten').textContent = String(this.foodEatenCount);

    document.getElementById('gameover-screen').classList.remove('hidden');
    this.updateHUD();
  }

  /**
   * ==========================================================================
   * POOP DROP, WACKY P-P-POWER-UP SPAWNERS & COMBAT TRIGGERS
   * ==========================================================================
   */
  dropPoopBomb() {
    if (this.fly.dead || this.fly.poopCooldown > 0 || this.fly.energy <= 4) return;
    this.fly.poopCooldown = 22;
    this.fly.energy = Math.max(1, this.fly.energy - 1.2); // Tiny energy cost

    this.poops.push(
      new Poop(
        this.fly.x - 4,
        this.fly.y + 10,
        this.fly.vx * 0.5 + 1.2,
        Math.max(1.5, this.fly.vy + 2.2)
      )
    );
    if (window.soundEngine) window.soundEngine.playPoopDrop();
  }

  spawnFoodItem(customX = 850) {
    const lvl = this.levelManager.currentLevel;
    const roll = Math.random();
    let type = 'apple';
    if (this.fly.energy < 28) {
      type = roll < 0.35 ? 'burger' : roll < 0.78 ? 'sandwich' : 'apple';
    } else {
      type = roll < 0.17 ? 'burger' : roll < 0.50 ? 'sandwich' : 'apple';
    }

    const yMin = lvl.ceilingY + 52;
    const yMax = lvl.groundY - 75;
    const y = yMin + Math.random() * (yMax - yMin);
    this.foods.push(new Food(customX, y, type));
  }

  spawnPowerUpItem(customX = 850) {
    const lvl = this.levelManager.currentLevel;
    let chosenType;
    if (this.powerUpMode === 'dev') {
      chosenType = POWERUP_ORDER[this.devPowerUpCycleIndex % POWERUP_ORDER.length];
      this.devPowerUpCycleIndex++;
    } else {
      chosenType = POWERUP_ORDER[Math.floor(Math.random() * POWERUP_ORDER.length)];
    }

    const yMin = lvl.ceilingY + 80;
    const yMax = lvl.groundY - 105;
    const y = yMin + Math.random() * (yMax - yMin);
    this.powerUps.push(new PowerUp(customX, y, chosenType));
  }

  collectPowerUpType(type, fx, fy) {
    // If transitioning out of Kinetic Vortex or Chrono-Shift, resolve their payoffs first!
    if (this.fly.activePowerUp === 'kinetic_vortex' && type !== 'kinetic_vortex') {
      this.triggerVortexImplosion(false);
    } else if (this.fly.activePowerUp === 'chrono_shift' && type !== 'chrono_shift') {
      this.vaporizeChronoEnemies();
    }

    this.fly.activatePowerUp(type);
    const meta = POWERUP_DEFINITIONS[type];
    this.score += 350;
    this.screenShake = 10;

    for (let p = 0; p < 22; p++) {
      const ang = (p / 22) * Math.PI * 2;
      const spd = 2.2 + Math.random() * 4.2;
      this.particles.push(
        new Particle(
          fx,
          fy,
          Math.cos(ang) * spd,
          Math.sin(ang) * spd,
          meta.color,
          4,
          28
        )
      );
    }

    this.floatingTexts.push(
      new FloatingText(
        fx,
        fy - 18,
        `${meta.pickupName}!`,
        meta.color,
        `P-P-POWER-UP: ${meta.name}!`
      )
    );
  }

  destroyEnemyWithSpectacle(enemy, label, color, bonusPoints) {
    if (!enemy.active) return;
    enemy.active = false;
    this.score += bonusPoints;
    this.screenShake = Math.max(this.screenShake, 9);

    const hb = enemy.getBodyHitbox();
    const cx = hb.x + hb.w * 0.5;
    const cy = hb.y + hb.h * 0.5;

    for (let k = 0; k < 18; k++) {
      const ang = (k / 18) * Math.PI * 2 + Math.random() * 0.3;
      const spd = 2.5 + Math.random() * 5.5;
      this.particles.push(
        new Particle(
          cx,
          cy,
          Math.cos(ang) * spd,
          Math.sin(ang) * spd,
          k % 2 === 0 ? color : '#FFFFFF',
          4,
          26,
          0.12
        )
      );
    }

    this.floatingTexts.push(
      new FloatingText(cx, cy - 14, label, color, `+${bonusPoints} PTS`)
    );
  }

  triggerVortexImplosion(endPowerUp = false) {
    if (window.soundEngine) window.soundEngine.playVortexImplode();
    this.screenShake = 16;

    // Fling all trapped or nearby enemies outward like high-velocity projectiles!
    let flungCount = 0;
    for (const enemy of this.enemies) {
      const dist = Math.hypot(enemy.x - this.fly.x, enemy.y - 24 - this.fly.y);
      if (enemy.inVortexOrbit || dist < 260) {
        const ang = Math.atan2(enemy.y - 24 - this.fly.y, enemy.x - this.fly.x);
        enemy.inVortexOrbit = false;
        enemy.vortexFlung = true;
        enemy.flungVx = Math.cos(ang) * 15.5 + 4.0;
        enemy.flungVy = Math.sin(ang) * 14.5 - 2.0;
        enemy.stun(120);
        flungCount++;
      }
    }

    // Ring of implosion particles
    for (let i = 0; i < 28; i++) {
      const ang = (i / 28) * Math.PI * 2;
      this.particles.push(
        new Particle(
          this.fly.x,
          this.fly.y,
          Math.cos(ang) * 7.5,
          Math.sin(ang) * 7.5,
          i % 2 === 0 ? '#F72585' : '#00F5D4',
          4,
          26
        )
      );
    }

    this.floatingTexts.push(
      new FloatingText(
        this.fly.x + 20,
        this.fly.y - 28,
        flungCount > 0 ? `VORTEX IMPLOSION! (${flungCount} FLUNG!)` : 'SINGULARITY PULSE!',
        '#F72585',
        '+400 VORTEX BONUS'
      )
    );
    this.score += 400;

    if (endPowerUp && this.fly.activePowerUp === 'kinetic_vortex') {
      this.fly.activePowerUp = null;
      this.fly.powerUpTimer = 0;
      if (window.soundEngine) window.soundEngine.stopPowerUpMusic();
    }
  }

  vaporizeChronoEnemies() {
    if (window.soundEngine) window.soundEngine.playChronoShift(false);
    this.screenShake = 15;
    let vaporized = 0;

    for (const enemy of this.enemies) {
      const hb = enemy.getBodyHitbox();
      const cx = hb.x + hb.w * 0.5;
      const cy = hb.y + hb.h * 0.5;
      const dist = Math.hypot(cx - this.fly.x, cy - this.fly.y);
      if (enemy.chronoMarked || dist < 210) {
        vaporized++;
        this.destroyEnemyWithSpectacle(
          enemy,
          `QUANTUM VAPORIZED x${vaporized}!`,
          '#38D6FF',
          550 * vaporized
        );
      }
    }

    if (vaporized === 0) {
      this.floatingTexts.push(
        new FloatingText(this.fly.x, this.fly.y - 24, 'TIME RESUMED!', '#38D6FF', 'QUANTUM PHASE COMPLETE')
      );
    }
  }

  spawnPredator() {
    const lvl = this.levelManager.currentLevel;
    const allowed = lvl.activeEnemies;
    if (!allowed || allowed.length === 0) return;

    // Allow more concurrent enemies during active power-ups or Dev Mode so you have swarms to shred!
    const maxConcurrent = (this.fly.activePowerUp || this.powerUpMode === 'dev')
      ? 6
      : (lvl.id === 7 ? 4 : 3);
    if (this.enemies.length >= maxConcurrent) return;

    const chosenType = allowed[Math.floor(Math.random() * allowed.length)];
    const spawnX = 850 + Math.random() * 60;

    let enemy = null;
    switch (chosenType) {
      case 'rat':
        enemy = new Rat(spawnX, lvl.groundY);
        break;
      case 'dog':
        enemy = new Dog(spawnX, lvl.groundY);
        break;
      case 'bird':
        enemy = new Bird(spawnX, 70 + Math.random() * 75);
        break;
      case 'human':
        enemy = new Human(spawnX, lvl.groundY);
        break;
      case 'child':
        enemy = new Child(spawnX, lvl.groundY);
        break;
    }

    if (enemy) {
      this.enemies.push(enemy);
    }
  }

  /**
   * ==========================================================================
   * MAIN UPDATE & RENDER LOOP
   * ==========================================================================
   */
  loop(timestamp) {
    const rawDt = timestamp - this.lastFrameTime;
    this.lastFrameTime = timestamp;
    // Normalize dtFactor to 60fps (1.0 = 16.666ms frame)
    const dtFactor = Math.min(2.2, Math.max(0.1, rawDt / 16.6667));

    this.update(dtFactor);
    this.draw();

    requestAnimationFrame((ts) => this.loop(ts));
  }

  update(dtFactor) {
    const lvl = this.levelManager.currentLevel;

    // Menu backdrop animation (5x Scroll Speed!)
    if (this.state === 'MENU') {
      this.levelManager.scrollOffset += 7.0 * dtFactor;
      this.fly.animTime += dtFactor;
      this.fly.wingPhase += 1.2 * dtFactor;
      this.fly.y = 220 + Math.sin(this.fly.animTime * 0.08) * 14;
      for (const f of this.foods) {
        f.update(dtFactor, 7.0);
        if (f.x < -30) f.x = 830;
      }
      for (const p of this.powerUps) {
        p.update(dtFactor, 7.0);
        if (p.x < -40) p.x = 840;
      }
      for (const e of this.enemies) {
        e.update(dtFactor, this.fly, 7.0, { ceilingY: lvl.ceilingY, groundY: lvl.groundY }, this.particles);
        if (e.x < -80) e.x = 850;
      }
      return;
    }

    if (this.state !== 'PLAYING') return;

    if (this.screenShake > 0) {
      this.screenShake = Math.max(0, this.screenShake - dtFactor);
    }

    // Effective world speed & bullet-time factor (lvl.scrollSpeed is 5x base, and Apex Overdrive boosts it 2.35x further!)
    const isApex = this.fly.activePowerUp === 'apex_overdrive';
    const isChrono = this.fly.activePowerUp === 'chrono_shift';
    const isVortex = this.fly.activePowerUp === 'kinetic_vortex';

    const worldDt = isChrono ? dtFactor * 0.22 : dtFactor;
    const effectiveScrollSpeed = isApex
      ? lvl.scrollSpeed * 2.35
      : (isChrono ? lvl.scrollSpeed * 0.35 : lvl.scrollSpeed);

    // 1. Update Level & Seamless Portal Transitions
    const inVortexLock = this.levelManager.update(worldDt, this.fly, (newLvl) => {
      this.enemies = [];
      this.poops = [];
      this.foods = [];
      this.sonicWaves = [];
      this.fireballs = [];
      this.spawnFoodItem(420);
      this.spawnFoodItem(660);
      this.score += 500;
      this.floatingTexts.push(
        new FloatingText(
          this.fly.x + 30,
          this.fly.y - 25,
          `ENTERED ${newLvl.name}!`,
          '#38D6FF',
          '+500 ROOM BONUS & +20% ENERGY'
        )
      );
    }, effectiveScrollSpeed);

    if (inVortexLock) {
      this.updateHUD();
      return;
    }

    // Extra speed scroll during Apex Overdrive (5x turbo overdrive!)
    if (isApex) {
      this.levelManager.scrollOffset += lvl.scrollSpeed * 1.15 * dtFactor;
      this.levelManager.distanceTraveled += lvl.scrollSpeed * 0.65 * dtFactor;
    }

    // 2. Update Player Fly & Power-Up Callbacks
    const prevInvincible = this.fly.invincibleFrames;
    this.fly.update(
      dtFactor,
      this.input,
      { ceilingY: lvl.ceilingY, groundY: lvl.groundY },
      this.particles,
      {
        onSonicTap: (fx, fy) => {
          this.sonicWaves.push(new SonicBoomWave(fx, fy));
          this.screenShake = Math.max(this.screenShake, 7);
          if (window.soundEngine) window.soundEngine.playSonicScreech();
        },
        onPhoenixTap: (fx, fy) => {
          this.fireballs.push(
            new PhoenixFireball(fx, fy, -1.6, (Math.random() - 0.5) * 1.4, true)
          );
        },
        onPhoenixAutoFire: (fx, fy) => {
          const angles = [-0.36, -0.18, 0, 0.18, 0.36];
          for (const ang of angles) {
            this.fireballs.push(
              new PhoenixFireball(fx, fy, Math.cos(ang) * 11.2, Math.sin(ang) * 11.2, false)
            );
          }
          if (window.soundEngine) window.soundEngine.playPhoenixFire();
        },
        onPowerUpExpired: (expiredType) => {
          if (expiredType === 'kinetic_vortex') {
            this.triggerVortexImplosion(false);
          } else if (expiredType === 'chrono_shift') {
            this.vaporizeChronoEnemies();
          }
        }
      }
    );

    // Passive survival score increment
    this.score += (isApex ? 0.85 : 0.25) * dtFactor;

    // 3. Procedural Food Spawning & Collection (with Kinetic Vortex Vacuum!)
    this.foodSpawnTimer -= dtFactor;
    if (this.foodSpawnTimer <= 0) {
      this.spawnFoodItem(840);
      this.foodSpawnTimer = 34 + Math.random() * 24;
    }

    for (let i = this.foods.length - 1; i >= 0; i--) {
      const food = this.foods[i];
      food.update(worldDt, effectiveScrollSpeed);

      // KINETIC VORTEX: Aggressively vacuums in all nearby food pickups!
      if (isVortex) {
        const dx = this.fly.x - food.x;
        const dy = this.fly.y - food.y;
        const d = Math.hypot(dx, dy);
        if (d < 360 && d > 1) {
          food.x += (dx / d) * 9.5 * dtFactor;
          food.baseY += (dy / d) * 9.5 * dtFactor;
          food.y = food.baseY;
        }
      }

      const dist = Math.hypot(this.fly.x - food.x, this.fly.y - food.y);
      if (dist < this.fly.radius + food.radius + (isApex ? 18 : 0)) {
        this.fly.eatFood(food);
        this.score += food.score;
        this.foodEatenCount++;

        for (let p = 0; p < 12; p++) {
          const ang = (p / 12) * Math.PI * 2;
          const spd = 1.5 + Math.random() * 2.5;
          this.particles.push(
            new Particle(
              food.x,
              food.y,
              Math.cos(ang) * spd,
              Math.sin(ang) * spd,
              food.accentColor,
              3,
              22
            )
          );
        }

        this.floatingTexts.push(
          new FloatingText(food.x, food.y - 12, food.label, food.accentColor, `+${food.score} PTS`)
        );

        this.foods.splice(i, 1);
        continue;
      }

      if (food.x < -50) {
        this.foods.splice(i, 1);
      }
    }

    // 3B. Procedural P-P-Power-Up Spawning & Collection
    this.powerUpSpawnTimer -= dtFactor;
    if (this.powerUpSpawnTimer <= 0) {
      this.spawnPowerUpItem(850);
      if (this.powerUpMode === 'dev') {
        // Dev Mode: All 5 power-ups spawn once every ~30 seconds (1 every ~350 frames / ~5.8s)
        this.powerUpSpawnTimer = 350;
      } else {
        // Normal Mode: Wacky power-up every ~14-18 seconds
        this.powerUpSpawnTimer = 860 + Math.random() * 240;
      }
    }

    for (let i = this.powerUps.length - 1; i >= 0; i--) {
      const pUp = this.powerUps[i];
      pUp.update(dtFactor, effectiveScrollSpeed);

      if (isVortex) {
        const dx = this.fly.x - pUp.x;
        const dy = this.fly.y - pUp.y;
        const d = Math.hypot(dx, dy);
        if (d < 260 && d > 1) {
          pUp.x += (dx / d) * 6.5 * dtFactor;
          pUp.baseY += (dy / d) * 6.5 * dtFactor;
        }
      }

      const dist = Math.hypot(this.fly.x - pUp.x, this.fly.y - pUp.y);
      if (dist < this.fly.radius + pUp.radius + 6) {
        this.collectPowerUpType(pUp.type, pUp.x, pUp.y);
        this.powerUps.splice(i, 1);
        continue;
      }

      if (pUp.x < -60) {
        this.powerUps.splice(i, 1);
      }
    }

    // 4. Update Sonic Boom Waves (SONIC SCREECH)
    for (let w = this.sonicWaves.length - 1; w >= 0; w--) {
      const wave = this.sonicWaves[w];
      wave.update(dtFactor);

      for (const enemy of this.enemies) {
        if (!enemy.active || wave.hitEnemies.has(enemy)) continue;
        const hb = enemy.getBodyHitbox();
        const cx = hb.x + hb.w * 0.5;
        const cy = hb.y + hb.h * 0.5;
        const dist = Math.hypot(cx - wave.x, cy - wave.y);

        if (dist <= wave.radius + 22) {
          wave.hitEnemies.add(enemy);
          // Weak enemies (Rat, Bird) disintegrate immediately; heavier enemies blast violently into terrain/others!
          if (enemy.type === 'rat' || enemy.type === 'bird') {
            this.destroyEnemyWithSpectacle(enemy, 'SONIC DISINTEGRATION!', '#FF4DFF', 350);
          } else {
            const ang = Math.atan2(cy - wave.y, cx - wave.x);
            enemy.sonicBlasted = true;
            enemy.blastVx = Math.cos(ang) * 13.5 + 4.5;
            enemy.blastVy = Math.sin(ang) * 11.5 - 4.5;
            enemy.stun(90);
            this.floatingTexts.push(
              new FloatingText(cx, cy - 18, 'SONIC LAUNCH!', '#FF4DFF', 'CHAIN HAZARD!')
            );
          }
        }
      }

      if (wave.life <= 0) {
        this.sonicWaves.splice(w, 1);
      }
    }

    // 4B. Update Phoenix Barrage Fireballs & Fire Breath Trail
    for (let f = this.fireballs.length - 1; f >= 0; f--) {
      const fb = this.fireballs[f];
      fb.update(dtFactor, effectiveScrollSpeed);

      for (const enemy of this.enemies) {
        if (!enemy.active) continue;
        const hb = enemy.getBodyHitbox();
        if (enemy.circleRectIntersect(fb.x, fb.y, fb.radius, hb.x, hb.y, hb.w, hb.h)) {
          this.destroyEnemyWithSpectacle(
            enemy,
            fb.isBreathTrail ? 'ROASTED BY FIRE TRAIL!' : 'PHOENIX INCINERATION!',
            '#FF5400',
            375
          );
          if (!fb.isBreathTrail) {
            fb.life = 0;
            break;
          }
        }
      }

      if (fb.life <= 0 || fb.x > 860 || fb.x < -60) {
        this.fireballs.splice(f, 1);
      }
    }

    // 5. Procedural Predator Spawning & Tactical AI Updates
    this.enemySpawnTimer -= dtFactor;
    if (this.enemySpawnTimer <= 0) {
      this.spawnPredator();
      const baseInterval = (this.fly.activePowerUp || this.powerUpMode === 'dev')
        ? 58
        : (lvl.id === 7 ? 95 : 125);
      this.enemySpawnTimer = baseInterval + Math.random() * 42;
    }

    let anyLockedOn = false;
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const enemy = this.enemies[i];

      // Handle enemies flung by Kinetic Vortex Implosion or Sonic Screech Blast
      if (enemy.vortexFlung || enemy.sonicBlasted) {
        const vx = enemy.vortexFlung ? enemy.flungVx : enemy.blastVx;
        const vy = enemy.vortexFlung ? enemy.flungVy : enemy.blastVy;
        enemy.x += vx * dtFactor;
        enemy.y += vy * dtFactor;

        // Check collision with other enemies for Chain Reaction Explosions!
        for (const other of this.enemies) {
          if (other === enemy || !other.active) continue;
          const d = Math.hypot(enemy.x - other.x, enemy.y - other.y);
          if (d < 64) {
            this.destroyEnemyWithSpectacle(other, 'CHAIN REACTION!', '#FFCC33', 500);
            this.destroyEnemyWithSpectacle(enemy, 'COLLISION DETONATION!', '#FF4DFF', 450);
            break;
          }
        }

        // Check terrain slam (ceiling, floor, or screen edge)
        if (
          enemy.active &&
          (enemy.y <= lvl.ceilingY + 45 ||
            enemy.y >= lvl.groundY + 18 ||
            enemy.x > 815 ||
            enemy.x < -30)
        ) {
          this.destroyEnemyWithSpectacle(
            enemy,
            enemy.vortexFlung ? 'VORTEX SLINGSHOT KILL!' : 'TERRAIN SLAM DETONATION!',
            enemy.vortexFlung ? '#F72585' : '#FF4DFF',
            450
          );
        }
      } else if (isVortex) {
        // KINETIC VORTEX: Pull nearby enemies into a swirling orbital ring just outside the fly's hitbox!
        const hb = enemy.getBodyHitbox();
        const cx = hb.x + hb.w * 0.5;
        const cy = hb.y + hb.h * 0.5;
        const dist = Math.hypot(cx - this.fly.x, cy - this.fly.y);

        if (enemy.inVortexOrbit || dist < 275) {
          if (!enemy.inVortexOrbit) {
            enemy.inVortexOrbit = true;
            enemy.orbitAngle = Math.atan2(cy - this.fly.y, cx - this.fly.x);
            this.floatingTexts.push(
              new FloatingText(enemy.x, hb.y - 10, 'ORBIT TRAPPED!', '#B5179E', 'RIGHT-CLICK / E TO FLING!')
            );
          }
          enemy.orbitAngle += 0.13 * dtFactor;
          const orbitRadius = 68;
          enemy.x = this.fly.x + Math.cos(enemy.orbitAngle) * orbitRadius;
          enemy.y = this.fly.y + Math.sin(enemy.orbitAngle) * orbitRadius + enemy.height * 0.42;
          enemy.stun(20);
        } else {
          enemy.update(
            worldDt,
            this.fly,
            effectiveScrollSpeed,
            { ceilingY: lvl.ceilingY, groundY: lvl.groundY },
            this.particles
          );
        }
      } else {
        enemy.inVortexOrbit = false;
        enemy.update(
          worldDt,
          this.fly,
          effectiveScrollSpeed,
          { ceilingY: lvl.ceilingY, groundY: lvl.groundY },
          this.particles
        );
      }

      if (!enemy.active) {
        this.enemies.splice(i, 1);
        continue;
      }

      const hb = enemy.getBodyHitbox();

      // 1. APEX OVERDRIVE: Kinetic Barrier shreds right through enemies on contact for combo points!
      if (isApex) {
        if (enemy.circleRectIntersect(this.fly.x + 10, this.fly.y, 44, hb.x, hb.y, hb.w, hb.h)) {
          this.fly.smashCombo++;
          const comboPts = 300 * this.fly.smashCombo;
          this.destroyEnemyWithSpectacle(
            enemy,
            `APEX SMASH x${this.fly.smashCombo}!`,
            '#00F5D4',
            comboPts
          );
          this.enemies.splice(i, 1);
          continue;
        }
      }

      // 5. CHRONO-SHIFT: Phase harmlessly through enemies & mark them for instant vaporization!
      if (isChrono) {
        if (
          !enemy.chronoMarked &&
          enemy.circleRectIntersect(this.fly.x, this.fly.y, this.fly.radius + 20, hb.x, hb.y, hb.w, hb.h)
        ) {
          enemy.chronoMarked = true;
          this.floatingTexts.push(
            new FloatingText(enemy.x, hb.y - 12, 'QUANTUM LOCKED!', '#38D6FF', 'WILL VAPORIZE ON SNAP!')
          );
        }
      } else if (!isApex && !isVortex) {
        enemy.checkPlayerCollision(this.fly, this.particles, this.floatingTexts);
      }

      if (enemy.isLockedOn) anyLockedOn = true;

      if (!enemy.active) {
        this.enemies.splice(i, 1);
      }
    }

    // Trigger screen shake & damage particles if player just got hit
    if (this.fly.invincibleFrames > prevInvincible || this.fly.dead) {
      this.screenShake = 14;
      for (let k = 0; k < 16; k++) {
        this.particles.push(
          new Particle(
            this.fly.x,
            this.fly.y,
            (Math.random() - 0.5) * 7,
            (Math.random() - 0.5) * 7,
            k % 2 === 0 ? '#FF384C' : '#FFCC33',
            3,
            24
          )
        );
      }
    }

    // Show HUD Predator Lock-On Alert
    const alertEl = document.getElementById('hud-threat-alert');
    if (alertEl) {
      alertEl.classList.toggle('hidden', !anyLockedOn);
    }

    // 6. Update Poop Projectiles & Check Enemy Splats
    for (let i = this.poops.length - 1; i >= 0; i--) {
      const poop = this.poops[i];
      poop.update(worldDt, effectiveScrollSpeed, lvl.groundY);

      if (!poop.splatted) {
        for (const enemy of this.enemies) {
          const hb = enemy.getBodyHitbox();
          if (
            poop.x >= hb.x - 10 &&
            poop.x <= hb.x + hb.w + 10 &&
            poop.y >= hb.y - 10 &&
            poop.y <= hb.y + hb.h + 10
          ) {
            poop.splatted = true;
            poop.active = false;
            enemy.stun(95);
            this.score += 125;
            if (window.soundEngine) window.soundEngine.playPoopSplat();

            for (let s = 0; s < 10; s++) {
              this.particles.push(
                new Particle(
                  poop.x,
                  poop.y,
                  (Math.random() - 0.5) * 5,
                  -Math.random() * 4,
                  '#8B572A',
                  3,
                  20,
                  0.2
                )
              );
            }

            this.floatingTexts.push(
              new FloatingText(enemy.x, hb.y - 10, 'POOP SPLAT! STUNNED!', '#FFD447', '+125 PTS')
            );
            break;
          }
        }
      }

      if (!poop.active) {
        this.poops.splice(i, 1);
      }
    }

    // 7. Update Particles & Floating Texts
    for (let i = this.particles.length - 1; i >= 0; i--) {
      this.particles[i].update(dtFactor, effectiveScrollSpeed);
      if (this.particles[i].life <= 0) this.particles.splice(i, 1);
    }

    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      this.floatingTexts[i].update(dtFactor);
      if (this.floatingTexts[i].life <= 0) this.floatingTexts.splice(i, 1);
    }

    // 8. Check Player Death
    if (this.fly.dead) {
      this.triggerGameOver();
    }

    this.updateHUD();
  }

  /**
   * Updates the Retro Arcade HUD:
   * - Energy bar width & dynamic color thresholds
   * - Active P-P-Power-Up Banner & Timer Bar
   * - Score, High Score, Level Name & Portal Progress
   */
  updateHUD() {
    const energyPct = Math.max(0, Math.min(100, this.fly.energy));
    const energyFill = document.getElementById('hud-energy-fill');
    const energyText = document.getElementById('hud-energy-text');

    if (energyFill && energyText) {
      energyFill.style.width = `${energyPct.toFixed(1)}%`;
      energyText.textContent = `${Math.ceil(energyPct)}%`;

      energyFill.classList.remove('energy-green', 'energy-amber', 'energy-red');
      if (energyPct > 50) {
        energyFill.classList.add('energy-green');
      } else if (energyPct >= 25) {
        energyFill.classList.add('energy-amber');
      } else {
        energyFill.classList.add('energy-red');
      }
    }

    // Update Active P-P-Power-Up Banner
    const pBanner = document.getElementById('hud-powerup-banner');
    const pTitle = document.getElementById('hud-powerup-title');
    const pHint = document.getElementById('hud-powerup-hint');
    const pFill = document.getElementById('hud-powerup-fill');

    if (pBanner && pTitle && pHint && pFill) {
      if (this.fly.activePowerUp && POWERUP_DEFINITIONS[this.fly.activePowerUp]) {
        const meta = POWERUP_DEFINITIONS[this.fly.activePowerUp];
        pBanner.classList.remove('hidden');
        pBanner.style.borderColor = meta.color;
        pTitle.textContent = meta.hudTitle;
        pTitle.style.color = meta.color;
        pHint.textContent = meta.hudHint;
        const pct = Math.max(0, Math.min(100, (this.fly.powerUpTimer / this.fly.powerUpMaxTimer) * 100));
        pFill.style.width = `${pct.toFixed(1)}%`;
        pFill.style.background = meta.color;
      } else {
        pBanner.classList.add('hidden');
      }
    }

    const lvl = this.levelManager.currentLevel;
    const lvlNameEl = document.getElementById('hud-level-name');
    if (lvlNameEl) {
      lvlNameEl.textContent = `LVL ${lvl.id}: ${lvl.name}`;
    }

    const portalPct = Math.min(100, (this.levelManager.distanceTraveled / lvl.levelLength) * 100);
    const portalFill = document.getElementById('hud-portal-fill');
    const portalStatus = document.getElementById('hud-portal-status');
    if (portalFill && portalStatus) {
      portalFill.style.width = `${portalPct.toFixed(1)}%`;
      const remainingMeters = Math.max(0, Math.ceil((lvl.levelLength - this.levelManager.distanceTraveled) / 35));
      portalStatus.textContent = remainingMeters === 0 ? 'OPEN!' : `${remainingMeters}m`;
    }

    const scoreEl = document.getElementById('hud-score');
    const highEl = document.getElementById('hud-high-score');
    if (scoreEl) {
      scoreEl.textContent = String(Math.floor(this.score)).padStart(6, '0');
    }
    if (highEl) {
      const best = Math.max(Math.floor(this.score), this.highScore);
      highEl.textContent = String(best).padStart(6, '0');
    }
  }

  draw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, 800, 600);

    ctx.save();

    // Camera Shake on Damage, Smash, or Sonic Boom
    if (this.screenShake > 0) {
      const sx = (Math.random() - 0.5) * this.screenShake;
      const sy = (Math.random() - 0.5) * this.screenShake;
      ctx.translate(sx, sy);
    }

    // 1. APEX OVERDRIVE: Forward Screen Tilt & Hyper-Velocity Warp!
    if (this.fly.activePowerUp === 'apex_overdrive') {
      ctx.translate(400, 300);
      ctx.rotate(0.032);
      ctx.scale(1.03, 1.03);
      ctx.translate(-400, -300);
    }

    // Subtle motion zoom during portal transition
    if (this.levelManager.transitionState) {
      const prog = Math.min(1, this.levelManager.transitionTimer / this.levelManager.transitionMaxTimer);
      const zoom = this.levelManager.transitionState === 'SUCK_IN'
        ? 1 + prog * 0.14
        : 1 + (1 - prog) * 0.12;
      const pivot = this.levelManager.transitionState === 'SUCK_IN'
        ? this.levelManager.portalScreenPos
        : { x: this.fly.x, y: this.fly.y };
      ctx.translate(pivot.x, pivot.y);
      ctx.scale(zoom, zoom);
      ctx.translate(-pivot.x, -pivot.y);
    }

    // 1. Draw Level Scenery, Parallax Props & Physical In-World Portals
    this.levelManager.drawBackground(ctx);

    // 2. Draw Collectible Food Drops & Wacky P-P-Power-Up Pickups
    for (const food of this.foods) {
      food.draw(ctx);
    }
    for (const pUp of this.powerUps) {
      pUp.draw(ctx);
    }

    // 3. Draw Poop Projectiles, Sonic Boom Waves & Phoenix Fireballs
    for (const poop of this.poops) {
      poop.draw(ctx);
    }
    for (const wave of this.sonicWaves) {
      wave.draw(ctx);
    }
    for (const fb of this.fireballs) {
      fb.draw(ctx);
    }

    // 4. Draw Tactical Predators (+ Quantum Lock Reticles if marked during Chrono-Shift)
    for (const enemy of this.enemies) {
      enemy.draw(ctx);
      if (enemy.chronoMarked) {
        const hb = enemy.getBodyHitbox();
        const cx = hb.x + hb.w * 0.5;
        const cy = hb.y + hb.h * 0.5;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(this.fly.animTime * 0.15);
        ctx.strokeStyle = '#38D6FF';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(-22, -22, 44, 44);
        ctx.strokeStyle = '#FF4DFF';
        ctx.beginPath();
        ctx.arc(0, 0, 26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 5. Draw Player Fly
    this.fly.draw(ctx);

    // 6. Draw Particles & Floating Score/Energy Popups
    for (const p of this.particles) {
      p.draw(ctx);
    }
    for (const ft of this.floatingTexts) {
      ft.draw(ctx);
    }

    // Full-screen atmospheric overlays for Chrono-Shift & Apex Overdrive
    if (this.fly.activePowerUp === 'chrono_shift') {
      ctx.fillStyle = 'rgba(20, 10, 55, 0.22)';
      ctx.fillRect(0, 0, 800, 600);
      ctx.strokeStyle = 'rgba(56, 214, 255, 0.45)';
      ctx.lineWidth = 6;
      ctx.strokeRect(3, 3, 794, 594);
    } else if (this.fly.activePowerUp === 'apex_overdrive') {
      // High-velocity horizontal speed lines at screen edges
      ctx.strokeStyle = 'rgba(0, 245, 212, 0.35)';
      ctx.lineWidth = 2;
      for (let s = 0; s < 8; s++) {
        const ly = ((s * 77 + this.fly.animTime * 19) % 560) + 20;
        const lx = ((s * 173 - this.fly.animTime * 38) % 800 + 800) % 800;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + 95, ly);
        ctx.stroke();
      }
    }

    ctx.restore();

    // 7. Draw Seamless Portal Vortex / Iris Wipe / Chromatic Aberration Overlay
    this.levelManager.drawTransitionOverlay(ctx);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.game = new Game();
});
