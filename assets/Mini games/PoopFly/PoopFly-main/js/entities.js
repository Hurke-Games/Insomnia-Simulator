/**
 * ============================================================================
 * POOP FLY — Player (Fly), Collectible Food Drops, Poop Projectiles & FX
 * ============================================================================
 */

class Particle {
  constructor(x, y, vx, vy, color, size = 3, life = 25, gravity = 0) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.size = size;
    this.life = life;
    this.maxLife = life;
    this.gravity = gravity;
  }

  update(dtFactor, scrollSpeed = 0) {
    this.x += (this.vx - scrollSpeed * 0.35) * dtFactor;
    this.y += this.vy * dtFactor;
    this.vy += this.gravity * dtFactor;
    this.life -= dtFactor;
  }

  draw(ctx) {
    if (this.life <= 0) return;
    const alpha = Math.max(0, this.life / this.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.color;
    const s = Math.max(1, Math.round(this.size));
    ctx.fillRect(Math.round(this.x - s / 2), Math.round(this.y - s / 2), s, s);
    ctx.restore();
  }
}

class FloatingText {
  constructor(x, y, text, color = '#6BFF8E', subText = '') {
    this.x = x;
    this.y = y;
    this.text = text;
    this.subText = subText;
    this.color = color;
    this.life = 48;
    this.maxLife = 48;
  }

  update(dtFactor) {
    this.y -= 0.9 * dtFactor;
    this.life -= dtFactor;
  }

  draw(ctx) {
    if (this.life <= 0) return;
    const alpha = Math.min(1, (this.life / this.maxLife) * 1.4);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = 'bold 13px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#000';
    ctx.fillText(this.text, Math.round(this.x) + 1, Math.round(this.y) + 1);
    ctx.fillStyle = this.color;
    ctx.fillText(this.text, Math.round(this.x), Math.round(this.y));

    if (this.subText) {
      ctx.font = 'bold 10px "Courier New", monospace';
      ctx.fillStyle = '#000';
      ctx.fillText(this.subText, Math.round(this.x) + 1, Math.round(this.y) + 14);
      ctx.fillStyle = '#FFF';
      ctx.fillText(this.subText, Math.round(this.x), Math.round(this.y) + 13);
    }
    ctx.restore();
  }
}

class Poop {
  constructor(x, y, vx, vy) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.radius = 8;
    this.gravity = 0.36;
    this.active = true;
    this.splatted = false;
    this.splatTimer = 180;
    this.animFrame = 0;
  }

  update(dtFactor, scrollSpeed, groundY) {
    this.animFrame += dtFactor;
    if (!this.splatted) {
      this.x += (this.vx - scrollSpeed * 0.4) * dtFactor;
      this.y += this.vy * dtFactor;
      this.vy += this.gravity * dtFactor;

      if (this.y >= groundY - 4) {
        this.y = groundY - 4;
        this.splatted = true;
        if (window.soundEngine) window.soundEngine.playPoopSplat();
      }
    } else {
      this.x -= scrollSpeed * dtFactor;
      this.splatTimer -= dtFactor;
      if (this.splatTimer <= 0 || this.x < -40) {
        this.active = false;
      }
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(Math.round(this.x), Math.round(this.y));
    if (!this.splatted) {
      // Falling 64-bit Pixel-Art Poop Swirl
      ctx.fillStyle = '#4A2C11';
      ctx.fillRect(-7, 1, 14, 5);
      ctx.fillRect(-5, -3, 10, 4);
      ctx.fillRect(-3, -6, 6, 3);
      ctx.fillRect(-1, -8, 3, 2);
      // Mid-tone brown shading
      ctx.fillStyle = '#6E4219';
      ctx.fillRect(-5, 2, 10, 3);
      ctx.fillRect(-4, -2, 7, 3);
      ctx.fillRect(-2, -5, 4, 2);
      // Specular highlight
      ctx.fillStyle = '#9E6834';
      ctx.fillRect(-3, -1, 2, 2);
      ctx.fillRect(-4, 2, 3, 1);
    } else {
      // Splat Puddle on Floor
      const alpha = Math.min(1, this.splatTimer / 40);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#4A2C11';
      ctx.fillRect(-11, 0, 22, 4);
      ctx.fillStyle = '#6E4219';
      ctx.fillRect(-8, -2, 16, 4);
      ctx.fillStyle = '#8B572A';
      ctx.fillRect(-4, -3, 7, 2);
      // Stink wave lines
      const wave = Math.sin(this.animFrame * 0.2) * 2;
      ctx.fillStyle = 'rgba(130, 210, 90, 0.55)';
      ctx.fillRect(-4 + wave, -10, 2, 5);
      ctx.fillRect(3 - wave, -13, 2, 6);
    }
    ctx.restore();
  }
}

/**
 * ============================================================================
 * COLLECTIBLE FOOD DROPS (Ruby Apple, Artisanal Deli Sandwich, Pixel Burger)
 * ============================================================================
 */
class Food {
  constructor(x, y, type = 'apple') {
    this.x = x;
    this.baseY = y;
    this.y = y;
    this.type = type; // 'apple' | 'sandwich' | 'burger'
    this.time = Math.random() * Math.PI * 2;
    this.collected = false;

    if (type === 'apple') {
      this.energy = 10;
      this.score = 100;
      this.label = 'RUBY APPLE +10%';
      this.glowColor = 'rgba(212, 48, 48, 0.28)';
      this.accentColor = '#FF6B6B';
      this.radius = 15;
    } else if (type === 'sandwich') {
      this.energy = 30;
      this.score = 250;
      this.label = 'DELI SANDWICH +30%';
      this.glowColor = 'rgba(251, 197, 49, 0.30)';
      this.accentColor = '#FFD447';
      this.radius = 18;
    } else {
      this.energy = 50;
      this.score = 500;
      this.label = 'PIXEL BURGER +50%';
      this.glowColor = 'rgba(68, 227, 108, 0.32)';
      this.accentColor = '#6BFF8E';
      this.radius = 20;
    }
  }

  update(dtFactor, scrollSpeed) {
    this.x -= scrollSpeed * dtFactor;
    this.time += 0.08 * dtFactor;
    // Gentle bobbing sine wave: y += sin(time) * 2.5
    this.y = this.baseY + Math.sin(this.time) * 2.5;
  }

  draw(ctx) {
    const px = Math.round(this.x);
    const py = Math.round(this.y);

    ctx.save();
    ctx.translate(px, py);

    // Subtle ambient collector glow pulsing
    const pulse = 1 + Math.sin(this.time * 1.5) * 0.12;
    const grad = ctx.createRadialGradient(0, 0, 3, 0, 0, this.radius * 1.45 * pulse);
    grad.addColorStop(0, this.glowColor);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius * 1.45 * pulse, 0, Math.PI * 2);
    ctx.fill();

    if (this.type === 'apple') {
      this.drawRubyApple(ctx);
    } else if (this.type === 'sandwich') {
      this.drawDeliSandwich(ctx);
    } else {
      this.drawPixelCheeseburger(ctx);
    }

    ctx.restore();
  }

  drawRubyApple(ctx) {
    // 1. Ruby Apple (+10 Energy):
    // Dual-curved shaded apple body (crimson #D43030 with dark red shadow #981E1E and specular highlight sheen)
    // Indented top dimple with a curved wooden twig stem and an emerald green leaf.

    // Dark outline / shadow base
    ctx.fillStyle = '#5E0E0E';
    ctx.fillRect(-10, -7, 8, 16);
    ctx.fillRect(2, -7, 8, 16);
    ctx.fillRect(-8, -9, 7, 19);
    ctx.fillRect(1, -9, 7, 19);
    ctx.fillRect(-5, -6, 10, 15);

    // Dark red right/bottom shadow (#981E1E)
    ctx.fillStyle = '#981E1E';
    ctx.fillRect(-9, -6, 18, 14);
    ctx.fillRect(-7, -8, 6, 17);
    ctx.fillRect(1, -8, 6, 17);

    // Main Crimson Apple Body (#D43030) - dual lobes
    ctx.fillStyle = '#D43030';
    ctx.fillRect(-8, -7, 7, 14);
    ctx.fillRect(1, -7, 6, 13);
    ctx.fillRect(-6, -5, 11, 12);

    // Indented top dimple shadow
    ctx.fillStyle = '#751414';
    ctx.fillRect(-2, -7, 4, 3);

    // Curved wooden twig stem
    ctx.fillStyle = '#5C3818';
    ctx.fillRect(-1, -13, 2, 6);
    ctx.fillRect(1, -14, 2, 2);

    // Emerald green leaf
    ctx.fillStyle = '#1E824C';
    ctx.fillRect(2, -12, 6, 4);
    ctx.fillStyle = '#2ECC71';
    ctx.fillRect(2, -12, 5, 3);
    ctx.fillRect(5, -13, 3, 2);

    // Specular highlight sheen on upper-left lobe
    ctx.fillStyle = '#FF7878';
    ctx.fillRect(-7, -5, 3, 5);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-6, -4, 2, 3);
    ctx.fillRect(-5, 2, 1, 1);
  }

  drawDeliSandwich(ctx) {
    // 2. Artisanal Deli Sandwich (+30 Energy):
    // Golden toasted triangle bread with crisp crust lines and toasted grill specks.
    // Visible multi-layered fillings: ruffled fresh green lettuce, sliced red tomato,
    // melted sharp cheddar cheese corners drooping outward, and smoked pink deli ham.

    // Bottom toasted bread slice & crust
    ctx.fillStyle = '#8F5319';
    ctx.fillRect(-14, 5, 28, 5);
    ctx.fillStyle = '#E5AA55';
    ctx.fillRect(-12, 5, 24, 3);

    // Smoked pink deli ham layer (folded waves)
    ctx.fillStyle = '#D96B8A';
    ctx.fillRect(-13, 2, 26, 4);
    ctx.fillStyle = '#FF9EBB';
    ctx.fillRect(-12, 2, 7, 2);
    ctx.fillRect(-2, 3, 8, 2);
    ctx.fillRect(7, 2, 5, 2);

    // Melted sharp cheddar cheese corners drooping outward
    ctx.fillStyle = '#FBC531';
    ctx.fillRect(-14, 0, 28, 3);
    // Drooping melted corners
    ctx.fillRect(-11, 2, 4, 4);
    ctx.fillRect(4, 2, 5, 4);
    ctx.fillStyle = '#E19B0F';
    ctx.fillRect(-10, 4, 2, 2);
    ctx.fillRect(5, 4, 3, 2);

    // Sliced red tomato with seed highlights
    ctx.fillStyle = '#C22515';
    ctx.fillRect(-12, -3, 11, 3);
    ctx.fillRect(1, -3, 11, 3);
    ctx.fillStyle = '#FF5240';
    ctx.fillRect(-10, -2, 7, 2);
    ctx.fillRect(3, -2, 7, 2);

    // Ruffled fresh green lettuce frills
    ctx.fillStyle = '#27AE60';
    ctx.fillRect(-15, -5, 30, 3);
    ctx.fillStyle = '#55E673';
    for (let lx = -14; lx <= 10; lx += 4) {
      ctx.fillRect(lx, -6, 3, 2);
    }

    // Golden toasted triangle top bread wedge
    ctx.fillStyle = '#8F5319'; // Crust outline
    ctx.beginPath();
    ctx.moveTo(-14, -5);
    ctx.lineTo(0, -14);
    ctx.lineTo(14, -5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#E6AD5C'; // Golden toasted interior
    ctx.beginPath();
    ctx.moveTo(-11, -6);
    ctx.lineTo(0, -12);
    ctx.lineTo(11, -6);
    ctx.closePath();
    ctx.fill();

    // Toasted grill specks
    ctx.fillStyle = '#A66624';
    ctx.fillRect(-5, -8, 2, 1);
    ctx.fillRect(1, -10, 2, 1);
    ctx.fillRect(4, -8, 2, 1);
    ctx.fillRect(-2, -7, 3, 1);
  }

  drawPixelCheeseburger(ctx) {
    // 3. Pixel Cheeseburger (+50 Energy):
    // Rounded golden brioche top bun sprinkled with white sesame seeds.
    // Wavy green lettuce leaf, tomato slice, melted cheddar draped over the patty,
    // thick char-grilled beef patty with grill marks, and toasted bottom bun.

    // Toasted bottom bun
    ctx.fillStyle = '#8C521A';
    ctx.fillRect(-13, 7, 26, 5);
    ctx.fillStyle = '#D99343';
    ctx.fillRect(-12, 7, 24, 4);
    ctx.fillStyle = '#F0B66E';
    ctx.fillRect(-10, 7, 20, 2);

    // Thick char-grilled beef patty with grill marks
    ctx.fillStyle = '#3B1E0E';
    ctx.fillRect(-15, 2, 30, 6);
    ctx.fillStyle = '#5C321A';
    ctx.fillRect(-14, 3, 28, 4);
    // Char grill marks
    ctx.fillStyle = '#241006';
    for (let gx = -10; gx <= 10; gx += 5) {
      ctx.fillRect(gx, 2, 2, 5);
    }

    // Melted cheddar draped over the patty
    ctx.fillStyle = '#FBC531';
    ctx.fillRect(-14, 0, 28, 3);
    // Melted cheese triangles hanging over beef patty
    ctx.fillRect(-9, 2, 5, 3);
    ctx.fillRect(-8, 5, 3, 2);
    ctx.fillRect(3, 2, 5, 3);
    ctx.fillRect(4, 5, 3, 2);

    // Juicy tomato slice
    ctx.fillStyle = '#D62818';
    ctx.fillRect(-12, -2, 24, 3);
    ctx.fillStyle = '#FF6352';
    ctx.fillRect(-9, -2, 6, 2);
    ctx.fillRect(3, -2, 6, 2);

    // Wavy green lettuce leaf
    ctx.fillStyle = '#269943';
    ctx.fillRect(-15, -5, 30, 3);
    ctx.fillStyle = '#4EE86F';
    for (let wx = -14; wx <= 12; wx += 4) {
      ctx.fillRect(wx, -5 + ((wx / 4) % 2 === 0 ? -1 : 0), 3, 2);
    }

    // Rounded golden brioche top bun
    ctx.fillStyle = '#8C521A';
    ctx.fillRect(-14, -9, 28, 5);
    ctx.fillRect(-12, -12, 24, 4);
    ctx.fillRect(-8, -14, 16, 3);

    ctx.fillStyle = '#DF953A';
    ctx.fillRect(-13, -9, 26, 4);
    ctx.fillRect(-11, -11, 22, 3);
    ctx.fillRect(-7, -13, 14, 2);

    // Brioche glossy highlight
    ctx.fillStyle = '#F7B963';
    ctx.fillRect(-9, -11, 8, 2);
    ctx.fillRect(-11, -9, 6, 2);

    // White sesame seeds sprinkled on top
    ctx.fillStyle = '#FFF7DE';
    ctx.fillRect(-8, -10, 2, 1);
    ctx.fillRect(-3, -12, 2, 1);
    ctx.fillRect(3, -11, 2, 1);
    ctx.fillRect(7, -9, 2, 1);
    ctx.fillRect(-1, -8, 2, 1);
    ctx.fillRect(-5, -7, 2, 1);
    ctx.fillRect(4, -7, 2, 1);
  }
}

/**
 * ============================================================================
 * WACKY P-P-POWER-UP PICKUPS & PROJECTILE / SHOCKWAVE ENTITIES
 * ============================================================================
 */
const POWERUP_DEFINITIONS = {
  apex_overdrive: {
    type: 'apex_overdrive',
    name: 'APEX OVERDRIVE',
    pickupName: 'NITRO ESPRESSO ROCKET CAN',
    hudTitle: '⚡ APEX OVERDRIVE (SPEED & SMASH BLITZ)',
    hudHint: 'TAP FOR MICRO-DASH BURSTS! KINETIC BARRIER SHREDS ALL ENEMIES!',
    color: '#00F5D4',
    glowColor: 'rgba(0, 245, 212, 0.45)',
    durationFrames: 360 // 6 seconds of high-speed carnage
  },
  sonic_screech: {
    type: 'sonic_screech',
    name: 'SONIC SCREECH',
    pickupName: 'GOLDEN SUBWOOFER MEGAPHONE',
    hudTitle: '📢 SONIC SCREECH (RADIAL BOOM WIPE)',
    hudHint: 'EVERY TAP PULSES A RADIAL SONIC BOOM & CHAIN-REACTION BLAST!',
    color: '#FF4DFF',
    glowColor: 'rgba(255, 77, 255, 0.42)',
    durationFrames: 390
  },
  kinetic_vortex: {
    type: 'kinetic_vortex',
    name: 'KINETIC VORTEX',
    pickupName: 'SINGULARITY TOILET PLUNGER',
    hudTitle: '🪠 KINETIC VORTEX (BLACK HOLE ORBIT)',
    hudHint: 'VACUUMS FOOD & ORBITS ENEMIES! RIGHT-CLICK / E TO FLING THEM OUT!',
    color: '#B5179E',
    glowColor: 'rgba(181, 23, 158, 0.48)',
    durationFrames: 400
  },
  phoenix_barrage: {
    type: 'phoenix_barrage',
    name: 'PHOENIX BARRAGE',
    pickupName: 'GHOST PEPPER HOT SAUCE',
    hudTitle: '🌶️ PHOENIX BARRAGE (5-WAY FIRE TURRET)',
    hudHint: 'AUTO-FIRES 5-WAY SPREAD + TAPS LEAVE BLAZING FIRE BREATH TRAIL!',
    color: '#FF5400',
    glowColor: 'rgba(255, 84, 0, 0.45)',
    durationFrames: 390
  },
  chrono_shift: {
    type: 'chrono_shift',
    name: 'CHRONO-SHIFT',
    pickupName: 'MELTING QUANTUM POCKET-WATCH',
    hudTitle: '⏱️ CHRONO-SHIFT (QUANTUM BULLET TIME)',
    hudHint: 'PHASE THROUGH EVERYTHING IN SLOW-MO! OVERLAP ENEMIES TO VAPORIZE!',
    color: '#38D6FF',
    glowColor: 'rgba(56, 214, 255, 0.48)',
    durationFrames: 360
  }
};

const POWERUP_ORDER = [
  'apex_overdrive',
  'sonic_screech',
  'kinetic_vortex',
  'phoenix_barrage',
  'chrono_shift'
];

class PowerUp {
  constructor(x, y, type = 'apex_overdrive') {
    this.x = x;
    this.baseY = y;
    this.y = y;
    this.type = type;
    this.meta = POWERUP_DEFINITIONS[type] || POWERUP_DEFINITIONS.apex_overdrive;
    this.radius = 22;
    this.time = Math.random() * Math.PI * 2;
  }

  update(dtFactor, scrollSpeed) {
    this.x -= scrollSpeed * 0.85 * dtFactor;
    this.time += 0.1 * dtFactor;
    this.y = this.baseY + Math.sin(this.time * 1.2) * 6;
  }

  draw(ctx) {
    const px = Math.round(this.x);
    const py = Math.round(this.y);

    ctx.save();
    ctx.translate(px, py);

    // Prismatic pulsing aura ring
    const pulse = 1 + Math.sin(this.time * 2.2) * 0.15;
    const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, this.radius * 1.65 * pulse);
    grad.addColorStop(0, this.meta.glowColor);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius * 1.65 * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Rotating dashed halo
    ctx.save();
    ctx.rotate(this.time * 0.6);
    ctx.strokeStyle = this.meta.color;
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, this.radius + 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Draw the specific wacky trigger object
    switch (this.type) {
      case 'apex_overdrive':
        this.drawNitroEspressoCan(ctx);
        break;
      case 'sonic_screech':
        this.drawGoldenMegaphone(ctx);
        break;
      case 'kinetic_vortex':
        this.drawSingularityPlunger(ctx);
        break;
      case 'phoenix_barrage':
        this.drawGhostPepperBottle(ctx);
        break;
      case 'chrono_shift':
      default:
        this.drawQuantumPocketWatch(ctx);
        break;
    }

    // Floating badge label above pickup
    ctx.font = 'bold 9px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#000';
    ctx.fillText(this.meta.name, 1, -this.radius - 7);
    ctx.fillStyle = this.meta.color;
    ctx.fillText(this.meta.name, 0, -this.radius - 8);

    ctx.restore();
  }

  drawNitroEspressoCan(ctx) {
    // Vibrating jitter
    const jx = Math.sin(this.time * 8) * 1.2;
    ctx.translate(jx, 0);
    // Twin thruster flames at bottom
    ctx.fillStyle = '#FF5400';
    ctx.fillRect(-8, 11, 5, 6);
    ctx.fillRect(3, 11, 5, 6);
    ctx.fillStyle = '#00F5D4';
    ctx.fillRect(-7, 11, 3, 4);
    ctx.fillRect(4, 11, 3, 4);
    // Chrome & Neon Cyan Espresso Can
    ctx.fillStyle = '#1D3557';
    ctx.fillRect(-10, -12, 20, 24);
    ctx.fillStyle = '#00BBF9';
    ctx.fillRect(-8, -10, 16, 20);
    // Chrome top & bottom rims
    ctx.fillStyle = '#E0FBFC';
    ctx.fillRect(-10, -13, 20, 3);
    ctx.fillRect(-10, 10, 20, 3);
    // Electric lightning bolt icon
    ctx.fillStyle = '#FEE440';
    ctx.beginPath();
    ctx.moveTo(2, -8);
    ctx.lineTo(-5, 0);
    ctx.lineTo(0, 0);
    ctx.lineTo(-3, 8);
    ctx.lineTo(6, -1);
    ctx.lineTo(1, -1);
    ctx.closePath();
    ctx.fill();
  }

  drawGoldenMegaphone(ctx) {
    // Golden Megaphone Cone + Throbbing Purple Subwoofer
    ctx.fillStyle = '#B5651D';
    ctx.fillRect(-12, 4, 5, 8); // Handle
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.moveTo(-14, -4);
    ctx.lineTo(10, -13);
    ctx.lineTo(10, 11);
    ctx.lineTo(-14, 4);
    ctx.closePath();
    ctx.fill();
    // Throbbing Subwoofer Rim
    const bass = Math.sin(this.time * 5) * 2;
    ctx.fillStyle = '#7209B7';
    ctx.fillRect(9, -14 - bass * 0.5, 5, 26 + bass);
    ctx.fillStyle = '#F72585';
    ctx.fillRect(11, -10, 4, 18);
  }

  drawSingularityPlunger(ctx) {
    ctx.rotate(-0.35);
    // Wooden plunger stick
    ctx.fillStyle = '#C68B59';
    ctx.fillRect(-2, -16, 4, 20);
    // Cosmic Black-Hole Rubber Plunger Cup
    ctx.fillStyle = '#7209B7';
    ctx.beginPath();
    ctx.arc(0, 8, 12, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#10002B';
    ctx.fillRect(-13, 6, 26, 4);
    // Orbiting mini star specks
    ctx.fillStyle = '#00F5D4';
    ctx.fillRect(Math.cos(this.time * 3) * 14, 4 + Math.sin(this.time * 3) * 5, 3, 3);
  }

  drawGhostPepperBottle(ctx) {
    // Flaming Hot Sauce Bottle
    ctx.fillStyle = '#2B9348'; // Green chili cap
    ctx.fillRect(-4, -16, 8, 5);
    ctx.fillStyle = '#9D0208';
    ctx.fillRect(-6, -11, 12, 6);
    ctx.fillStyle = '#D00000';
    ctx.fillRect(-10, -5, 20, 18);
    // Flame label
    ctx.fillStyle = '#FFBA08';
    ctx.fillRect(-7, -1, 14, 10);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-3, 1, 6, 6);
  }

  drawQuantumPocketWatch(ctx) {
    // Warped Salvador-Dali Melting Golden-Cyan Watch
    const warp = Math.sin(this.time * 3) * 2.5;
    ctx.fillStyle = '#FFD166';
    ctx.fillRect(-3, -17, 6, 4);
    ctx.beginPath();
    ctx.ellipse(0, 1 + warp * 0.4, 13 + warp * 0.5, 13 - warp * 0.4, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#00F5D4';
    ctx.beginPath();
    ctx.ellipse(0, 1 + warp * 0.4, 9, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    // Spinning clock hands
    ctx.strokeStyle = '#1D3557';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 1);
    ctx.lineTo(Math.cos(this.time * 4) * 6, 1 + Math.sin(this.time * 4) * 6);
    ctx.moveTo(0, 1);
    ctx.lineTo(Math.cos(-this.time * 2) * 5, 1 + Math.sin(-this.time * 2) * 5);
    ctx.stroke();
  }
}

class SonicBoomWave {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.radius = 18;
    this.maxRadius = 290;
    this.expansionSpeed = 11.5;
    this.life = 26;
    this.maxLife = 26;
    this.hitEnemies = new Set();
  }

  update(dtFactor) {
    this.radius += this.expansionSpeed * dtFactor;
    this.life -= dtFactor;
  }

  draw(ctx) {
    if (this.life <= 0) return;
    const alpha = Math.max(0, this.life / this.maxLife);
    ctx.save();
    ctx.strokeStyle = `rgba(255, 77, 255, ${alpha * 0.95})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = `rgba(56, 214, 255, ${alpha * 0.8})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(this.x, this.y, Math.max(4, this.radius - 12), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

class PhoenixFireball {
  constructor(x, y, vx, vy, isBreathTrail = false) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.isBreathTrail = isBreathTrail;
    this.radius = isBreathTrail ? 22 : 10;
    this.life = isBreathTrail ? 58 : 65;
    this.maxLife = this.life;
  }

  update(dtFactor, scrollSpeed) {
    if (this.isBreathTrail) {
      this.x += (this.vx - scrollSpeed * 0.65) * dtFactor;
      this.y += this.vy * dtFactor;
      this.radius = Math.min(30, this.radius + 0.15 * dtFactor);
    } else {
      this.x += this.vx * dtFactor;
      this.y += this.vy * dtFactor;
    }
    this.life -= dtFactor;
  }

  draw(ctx) {
    if (this.life <= 0) return;
    const alpha = Math.min(1, (this.life / this.maxLife) * 1.3);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(Math.round(this.x), Math.round(this.y));

    const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, this.radius);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(0.35, '#FFD166');
    grad.addColorStop(0.75, '#FF5400');
    grad.addColorStop(1, 'rgba(208, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * ============================================================================
 * THE PLAYER (THE FLY)
 * ============================================================================
 */
class Fly {
  constructor(x, y) {
    this.reset(x, y);
  }

  reset(x = 180, y = 240) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.radius = 13;

    // Physics parameters
    this.gravity = 0.27;
    this.flapImpulse = -5.4;
    this.holdThrust = -0.62;
    this.maxFallSpeed = 6.8;
    this.maxRiseSpeed = -6.5;

    // Energy Meter (0 - 100%)
    this.energy = 100;
    this.maxEnergy = 100;
    this.passiveDrainPerFrame = 0.08; // Exact spec: -0.08% per frame

    // Damage & Invincibility (60 frames with high-frequency sprite blinking)
    this.invincibleFrames = 0;
    this.dead = false;
    this.deathCause = '';

    // Micro-animation state
    this.animTime = 0;
    this.wingPhase = 0;
    this.tiltAngle = 0;
    this.facing = 1;
    this.isBoosting = false;

    // Poop Bomb Cooldown
    this.poopCooldown = 0;

    // Active P-P-Power-Up State
    this.activePowerUp = null;
    this.powerUpTimer = 0;
    this.powerUpMaxTimer = 360;
    this.smashCombo = 0;
    this.dashCycleToggle = 1;
    this.phoenixFireTimer = 0;
    this.afterimages = [];
    if (window.soundEngine && window.soundEngine.stopPowerUpMusic) {
      window.soundEngine.stopPowerUpMusic();
    }
  }

  activatePowerUp(type) {
    const meta = POWERUP_DEFINITIONS[type];
    if (!meta) return;
    this.activePowerUp = type;
    this.powerUpMaxTimer = meta.durationFrames;
    this.powerUpTimer = meta.durationFrames;
    this.smashCombo = 0;
    this.phoenixFireTimer = 0;
    this.energy = Math.min(this.maxEnergy, this.energy + 25);
    this.invincibleFrames = Math.max(this.invincibleFrames, 45);
    if (window.soundEngine) {
      if (type === 'chrono_shift') window.soundEngine.playChronoShift(true);
      else window.soundEngine.playPowerUpPickup();
      if (window.soundEngine.startPowerUpMusic) {
        window.soundEngine.startPowerUpMusic(type);
      }
    }
  }

  flap(isInitialClick = false, input = null, powerUpCallbacks = null) {
    if (this.dead) return;

    // 1. APEX OVERDRIVE: Tapping executes micro-dashes forward, backward, or in sudden vertical bursts!
    if (this.activePowerUp === 'apex_overdrive') {
      if (isInitialClick) {
        this.dashCycleToggle *= -1;
        if (input && input.left) {
          this.vx = -8.5;
          this.vy = this.dashCycleToggle * 4.5;
        } else if (input && input.right) {
          this.vx = 10.5;
          this.vy = this.dashCycleToggle * 4.5;
        } else {
          this.vx = 8.2;
          this.vy = this.dashCycleToggle * 7.2;
        }
        if (window.soundEngine) window.soundEngine.playApexDash();
      } else {
        this.vx += 0.35;
      }
      this.isBoosting = true;
      return;
    }

    // Standard flight flap impulse / thrust
    if (isInitialClick) {
      this.vy = Math.max(this.maxRiseSpeed, Math.min(this.vy - 3.6, this.flapImpulse));
      this.energy = Math.max(0, this.energy - 0.12);

      // 2. SONIC SCREECH: Every tap pulses a radial sonic boom outwards!
      if (this.activePowerUp === 'sonic_screech' && powerUpCallbacks && powerUpCallbacks.onSonicTap) {
        powerUpCallbacks.onSonicTap(this.x, this.y);
      }

      // 4. PHOENIX BARRAGE: Standard taps leave behind a blazing trail of fire breath!
      if (this.activePowerUp === 'phoenix_barrage' && powerUpCallbacks && powerUpCallbacks.onPhoenixTap) {
        powerUpCallbacks.onPhoenixTap(this.x - 16, this.y);
      }
    } else {
      this.vy = Math.max(this.maxRiseSpeed, this.vy + this.holdThrust);
      this.energy = Math.max(0, this.energy - 0.03);
    }
    this.isBoosting = true;
    if (window.soundEngine) window.soundEngine.playFlap();
  }

  eatFood(food) {
    this.energy = Math.min(this.maxEnergy, this.energy + food.energy);
    if (window.soundEngine) window.soundEngine.playEat(food.energy);
  }

  takeDamage(energyLoss, knockbackVx, knockbackVy, causeLabel, isInstantKill = false) {
    if (this.dead) return false;

    // Complete Invincibility during Apex Overdrive & Chrono-Shift Quantum Phasing
    // Also protected inside Kinetic Vortex core & Sonic Screech pulse
    if (
      this.activePowerUp === 'apex_overdrive' ||
      this.activePowerUp === 'chrono_shift' ||
      this.activePowerUp === 'kinetic_vortex'
    ) {
      return false;
    }

    if (isInstantKill) {
      this.energy = 0;
      this.dead = true;
      this.deathCause = causeLabel || 'CRUSHED BY LETHAL FLYSWATTER';
      if (window.soundEngine) window.soundEngine.playHurt();
      return true;
    }

    if (this.invincibleFrames > 0) return false;

    this.energy = Math.max(0, this.energy - energyLoss);
    this.vx = knockbackVx;
    this.vy = knockbackVy;
    this.invincibleFrames = 60; // Exact spec: 60 frames of invincibility
    if (window.soundEngine) window.soundEngine.playHurt();

    if (this.energy <= 0) {
      this.energy = 0;
      this.dead = true;
      this.deathCause = causeLabel || 'MAULED BY PREDATOR';
    }
    return true;
  }

  update(dtFactor, input, bounds, particles, powerUpCallbacks = null) {
    if (this.dead) return;

    this.animTime += dtFactor;
    this.isBoosting = false;

    // Update active P-P-Power-Up Timer
    if (this.activePowerUp) {
      this.powerUpTimer -= dtFactor;
      if (this.activePowerUp === 'phoenix_barrage') {
        this.phoenixFireTimer -= dtFactor;
        if (this.phoenixFireTimer <= 0 && powerUpCallbacks && powerUpCallbacks.onPhoenixAutoFire) {
          this.phoenixFireTimer = 13;
          powerUpCallbacks.onPhoenixAutoFire(this.x + 16, this.y);
        }
      }
      if (this.powerUpTimer <= 0) {
        const expiredType = this.activePowerUp;
        this.activePowerUp = null;
        this.powerUpTimer = 0;
        this.invincibleFrames = Math.max(this.invincibleFrames, 65);
        if (window.soundEngine && window.soundEngine.stopPowerUpMusic) {
          window.soundEngine.stopPowerUpMusic();
        }
        if (powerUpCallbacks && powerUpCallbacks.onPowerUpExpired) {
          powerUpCallbacks.onPowerUpExpired(expiredType);
        }
      }
    }

    // Record quantum / dash afterimages
    if (this.activePowerUp === 'apex_overdrive' || this.activePowerUp === 'chrono_shift') {
      if (Math.floor(this.animTime) % 2 === 0) {
        this.afterimages.push({
          x: this.x,
          y: this.y,
          tilt: this.tiltAngle,
          life: 12,
          maxLife: 12,
          color: this.activePowerUp === 'apex_overdrive' ? '#00F5D4' : '#FF4DFF'
        });
      }
    }
    for (let i = this.afterimages.length - 1; i >= 0; i--) {
      this.afterimages[i].x -= 11.0 * dtFactor;
      this.afterimages[i].life -= dtFactor;
      if (this.afterimages[i].life <= 0) this.afterimages.splice(i, 1);
    }

    // Constant energy drain (-0.08% per frame; paused while power-up is active!)
    const drainMult = this.activePowerUp ? 0.25 : 1.0;
    this.energy -= this.passiveDrainPerFrame * drainMult * dtFactor;
    if (this.energy <= 0) {
      this.energy = 0;
      this.dead = true;
      this.deathCause = 'STARVATION & FLIGHT FATIGUE (0% ENERGY)';
      return;
    }

    if (this.invincibleFrames > 0) {
      this.invincibleFrames = Math.max(0, this.invincibleFrames - dtFactor);
    }
    if (this.poopCooldown > 0) {
      this.poopCooldown = Math.max(0, this.poopCooldown - dtFactor);
    }

    // Flight input (Click / Hold / Space / Up / W)
    if (input.justFlapped) {
      this.flap(true, input, powerUpCallbacks);
      input.justFlapped = false;
    } else if (input.holdingFlap) {
      this.flap(false, input, powerUpCallbacks);
    }

    // Horizontal maneuvering
    const targetCruiseX = this.activePowerUp === 'apex_overdrive' ? 280 : 210;
    if (input.left) {
      this.vx -= 0.52 * dtFactor;
    } else if (input.right) {
      this.vx += 0.55 * dtFactor;
    } else {
      this.vx += (targetCruiseX - this.x) * 0.008 * dtFactor;
    }

    // Gravity (drastically reduced during Apex Overdrive!)
    const effectiveGravity = this.activePowerUp === 'apex_overdrive'
      ? this.gravity * 0.14
      : this.gravity;

    this.vy += effectiveGravity * dtFactor;
    this.vy = Math.max(this.maxRiseSpeed, Math.min(this.maxFallSpeed, this.vy));
    this.vx *= Math.pow(0.88, dtFactor);

    const bobOffset = Math.sin(this.animTime * 0.14) * 0.35;
    this.x += this.vx * dtFactor;
    this.y += (this.vy + bobOffset) * dtFactor;

    const minX = 65;
    const maxX = 680;
    const minY = bounds.ceilingY + this.radius + 4;
    const maxY = bounds.groundY - this.radius - 2;

    if (this.x < minX) { this.x = minX; this.vx = 0; }
    if (this.x > maxX) { this.x = maxX; this.vx = 0; }
    if (this.y < minY) {
      this.y = minY;
      this.vy = Math.max(0, this.vy * -0.3);
    }
    if (this.y > maxY) {
      this.y = maxY;
      this.vy = -2.2;
    }

    const targetTilt = this.activePowerUp === 'apex_overdrive'
      ? 0.18 + this.vy * 0.03
      : Math.max(-0.48, Math.min(0.52, this.vy * 0.068 + this.vx * 0.025));
    this.tiltAngle += (targetTilt - this.tiltAngle) * 0.25 * dtFactor;

    const wingSpeed = (this.isBoosting || this.activePowerUp) ? 2.1 : 1.15;
    this.wingPhase += wingSpeed * dtFactor;

    if ((this.isBoosting || this.activePowerUp) && particles && Math.random() < 0.7) {
      const pCol = this.activePowerUp
        ? POWERUP_DEFINITIONS[this.activePowerUp].color
        : (Math.random() < 0.5 ? 'rgba(200, 240, 255, 0.75)' : 'rgba(130, 255, 180, 0.65)');
      particles.push(
        new Particle(
          this.x - 14 + (Math.random() * 4 - 2),
          this.y + 3 + (Math.random() * 6 - 3),
          -2.2 - Math.random() * 1.8,
          (Math.random() - 0.5) * 1.6,
          pCol,
          3,
          16
        )
      );
    }
  }

  draw(ctx) {
    // Draw afterimage ghost trails for Apex Overdrive & Chrono-Shift
    for (const ghost of this.afterimages) {
      ctx.save();
      ctx.globalAlpha = (ghost.life / ghost.maxLife) * 0.45;
      ctx.translate(Math.round(ghost.x), Math.round(ghost.y));
      ctx.rotate(ghost.tilt);
      ctx.fillStyle = ghost.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, 18, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Draw Active Power-Up Auras around the Fly
    if (this.activePowerUp) {
      this.drawPowerUpAura(ctx);
    }

    if (
      !this.activePowerUp &&
      this.invincibleFrames > 0 &&
      Math.floor(this.invincibleFrames * 1.5) % 2 === 1
    ) {
      return;
    }

    ctx.save();
    // Chrono-Shift glitchy translucent quantum state
    if (this.activePowerUp === 'chrono_shift') {
      ctx.globalAlpha = 0.62 + Math.sin(this.animTime * 1.8) * 0.2;
      const glitchX = (Math.random() - 0.5) * 3;
      ctx.translate(Math.round(this.x + glitchX), Math.round(this.y));
    } else {
      ctx.translate(Math.round(this.x), Math.round(this.y));
    }
    ctx.rotate(this.tiltAngle);

    // 1. Dangling segmented insect legs (3 pairs)
    const legSwing = Math.sin(this.animTime * 0.35) * 1.5;
    ctx.fillStyle = '#111622';
    ctx.fillRect(-8, 6, 2, 5);
    ctx.fillRect(-10 + legSwing * 0.5, 10, 3, 2);
    ctx.fillRect(-1, 7, 2, 5);
    ctx.fillRect(-2 - legSwing * 0.5, 11, 3, 2);
    ctx.fillRect(5, 6, 2, 5);
    ctx.fillRect(6 + legSwing * 0.5, 10, 3, 2);

    // 2. Faceted Abdomen
    ctx.fillStyle = this.activePowerUp === 'phoenix_barrage' ? '#9D0208' : '#141D29';
    ctx.fillRect(-16, -4, 13, 11);
    ctx.fillStyle = this.activePowerUp === 'phoenix_barrage' ? '#FF5400' : '#23364C';
    ctx.fillRect(-15, -3, 11, 9);
    ctx.fillStyle = this.activePowerUp === 'phoenix_barrage' ? '#FFBA08' : '#2F5C66';
    ctx.fillRect(-14, -2, 3, 7);
    ctx.fillRect(-9, -2, 3, 7);
    ctx.fillStyle = '#579E9E';
    ctx.fillRect(-13, -2, 7, 2);

    // 3. Faceted Thorax
    ctx.fillStyle = '#182232';
    ctx.fillRect(-5, -6, 12, 13);
    ctx.fillStyle = '#2A3D56';
    ctx.fillRect(-4, -5, 10, 10);
    ctx.fillStyle = '#4B6B94';
    ctx.fillRect(-2, -4, 6, 3);

    // 4. Head & Compound Ruby-Red Eyes with Specular Shine
    ctx.fillStyle = '#1B2536';
    ctx.fillRect(5, -5, 9, 10);
    ctx.fillStyle = '#9E111E';
    ctx.fillRect(7, -6, 8, 9);
    ctx.fillStyle = '#E02438';
    ctx.fillRect(8, -5, 6, 7);
    ctx.fillStyle = '#FF5266';
    ctx.fillRect(9, -4, 4, 4);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(11, -4, 2, 2);
    ctx.fillRect(9, -1, 1, 1);

    ctx.fillStyle = '#111622';
    ctx.fillRect(14, 1, 3, 2);
    ctx.fillRect(13, -7, 3, 2);

    // 5. Translucent Wings Fluttering at High Frequency
    const wingY1 = Math.sin(this.wingPhase) * 9;
    const wingY2 = Math.cos(this.wingPhase * 1.1) * 7;

    ctx.save();
    ctx.fillStyle = this.activePowerUp === 'phoenix_barrage'
      ? 'rgba(255, 186, 8, 0.7)'
      : 'rgba(185, 230, 255, 0.45)';
    ctx.beginPath();
    ctx.ellipse(-4, -7 + wingY2 * 0.45, 11, Math.max(3, Math.abs(wingY2) + 3), -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.fillStyle = this.activePowerUp === 'phoenix_barrage'
      ? 'rgba(255, 84, 0, 0.85)'
      : 'rgba(225, 248, 255, 0.72)';
    ctx.strokeStyle = 'rgba(120, 190, 235, 0.85)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(-2, -8 + wingY1 * 0.5, 13, Math.max(3.5, Math.abs(wingY1) + 3.5), -0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fillRect(-7, Math.round(-10 + wingY1 * 0.4), 5, 2);
    ctx.restore();

    ctx.restore();
  }

  drawPowerUpAura(ctx) {
    ctx.save();
    ctx.translate(Math.round(this.x), Math.round(this.y));

    if (this.activePowerUp === 'apex_overdrive') {
      // Destructive Kinetic Barrier Nose-Cone & Plasma Shield
      ctx.fillStyle = 'rgba(0, 245, 212, 0.28)';
      ctx.strokeStyle = '#00F5D4';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(46, 0);
      ctx.lineTo(-26, -34);
      ctx.lineTo(-16, 0);
      ctx.lineTo(-26, 34);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (this.activePowerUp === 'sonic_screech') {
      // Pulsing vocal equalizer ring
      const r = 28 + Math.sin(this.animTime * 0.9) * 8;
      ctx.strokeStyle = 'rgba(255, 77, 255, 0.8)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    } else if (this.activePowerUp === 'kinetic_vortex') {
      // Swirling Dark-Matter Black Hole Event Horizon & Orbit Track
      const grad = ctx.createRadialGradient(0, 0, 8, 0, 0, 86);
      grad.addColorStop(0, 'rgba(16, 0, 43, 0.75)');
      grad.addColorStop(0.55, 'rgba(114, 9, 183, 0.35)');
      grad.addColorStop(1, 'rgba(181, 23, 158, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, 86, 0, Math.PI * 2);
      ctx.fill();

      ctx.rotate(this.animTime * 0.14);
      ctx.strokeStyle = 'rgba(247, 37, 133, 0.75)';
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, 68, 0, Math.PI * 2);
      ctx.stroke();
    } else if (this.activePowerUp === 'phoenix_barrage') {
      // Blazing Flame Crown
      const g = ctx.createRadialGradient(0, 0, 6, 0, 0, 38);
      g.addColorStop(0, 'rgba(255, 209, 102, 0.5)');
      g.addColorStop(1, 'rgba(255, 84, 0, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.activePowerUp === 'chrono_shift') {
      // Quantum Phase RGB Glitch Rings
      ctx.strokeStyle = 'rgba(56, 214, 255, 0.75)';
      ctx.lineWidth = 2;
      ctx.strokeRect(-22, -18, 44, 36);
      ctx.strokeStyle = 'rgba(255, 77, 255, 0.75)';
      ctx.strokeRect(-20, -16, 44, 36);
    }

    ctx.restore();
  }
}

window.POWERUP_DEFINITIONS = POWERUP_DEFINITIONS;
window.POWERUP_ORDER = POWERUP_ORDER;
window.PowerUp = PowerUp;
window.SonicBoomWave = SonicBoomWave;
window.PhoenixFireball = PhoenixFireball;
window.Particle = Particle;
window.FloatingText = FloatingText;
window.Poop = Poop;
window.Food = Food;
window.Fly = Fly;
