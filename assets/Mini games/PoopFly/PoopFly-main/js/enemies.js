/**
 * ============================================================================
 * POOP FLY — Enemy Base Class & 5 Tactical Predator AI Subclasses
 * (Rat, Dog, Bird, Adult Human, Hyperactive Child)
 * ============================================================================
 */

class Enemy {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.type = type;
    this.facing = -1; // 1 = right, -1 = left
    this.health = 100;
    this.damage = 20;
    this.points = 150;
    this.width = 48;
    this.height = 48;
    this.state = 'IDLE';
    this.stateTimer = 0;
    this.animTime = Math.random() * 100;
    this.stunnedTimer = 0;
    this.active = true;
    this.isLockedOn = false;
  }

  stun(frames = 95) {
    this.stunnedTimer = frames;
    this.vx *= 0.2;
  }

  updateBase(dtFactor, scrollSpeed) {
    this.animTime += dtFactor;
    this.x -= scrollSpeed * 0.55 * dtFactor;

    if (this.stunnedTimer > 0) {
      this.stunnedTimer = Math.max(0, this.stunnedTimer - dtFactor);
    }

    if (this.x < -220 || this.x > 1150) {
      this.active = false;
    }
  }

  getBodyHitbox() {
    return {
      x: this.x - this.width * 0.4,
      y: this.y - this.height * 0.85,
      w: this.width * 0.8,
      h: this.height * 0.85
    };
  }

  checkPlayerCollision(fly, particles, floatingTexts) {
    if (this.stunnedTimer > 0 || fly.dead) return;
    const hb = this.getBodyHitbox();
    if (this.circleRectIntersect(fly.x, fly.y, fly.radius * 0.85, hb.x, hb.y, hb.w, hb.h)) {
      const knockDir = fly.x < this.x ? -1 : 1;
      fly.takeDamage(this.damage, knockDir * 5.5, -4.5, this.getDeathReason());
    }
  }

  circleRectIntersect(cx, cy, cr, rx, ry, rw, rh) {
    const closestX = Math.max(rx, Math.min(cx, rx + rw));
    const closestY = Math.max(ry, Math.min(cy, ry + rh));
    const dx = cx - closestX;
    const dy = cy - closestY;
    return (dx * dx + dy * dy) <= (cr * cr);
  }

  drawStunEffect(ctx, topOffset = -60) {
    if (this.stunnedTimer <= 0) return;
    ctx.save();
    const t = this.animTime * 0.2;
    for (let i = 0; i < 3; i++) {
      const angle = t + (i * Math.PI * 2) / 3;
      const sx = Math.cos(angle) * 16;
      const sy = topOffset + Math.sin(angle * 2) * 4;
      ctx.fillStyle = i % 2 === 0 ? '#FFE63B' : '#7BFF6B';
      ctx.fillRect(Math.round(sx - 2), Math.round(sy - 2), 4, 4);
    }
    ctx.restore();
  }

  getDeathReason() {
    return 'KILLED BY PREDATOR';
  }
}

/**
 * ============================================================================
 * A. THE RAT (The Ambush Scurrier & Spring Pouncer)
 * ============================================================================
 */
class Rat extends Enemy {
  constructor(x, groundY) {
    super(x, groundY, 'rat');
    this.groundY = groundY;
    this.width = 48;
    this.height = 28;
    this.damage = 22;
    this.points = 200;
    this.state = 'STALK'; // STALK -> COIL -> POUNCE -> RECOVER
    this.pounceCooldown = 25;
  }

  getDeathReason() {
    return 'SNAPPED MID-AIR BY AMBUSH RAT';
  }

  update(dtFactor, fly, scrollSpeed, bounds, particles) {
    this.groundY = bounds.groundY;
    this.updateBase(dtFactor, scrollSpeed);
    if (this.stunnedTimer > 0) {
      this.y = Math.min(this.groundY, this.y + 5 * dtFactor);
      return;
    }

    const dx = fly.x - this.x;
    const dy = fly.y - this.y;
    const absDx = Math.abs(dx);

    if (this.pounceCooldown > 0) {
      this.pounceCooldown -= dtFactor;
    }

    this.isLockedOn = false;

    if (this.state === 'STALK') {
      this.y = this.groundY;
      this.vy = 0;
      if (absDx > 8) {
        this.facing = dx >= 0 ? 1 : -1;
      }
      // If the fly hovers low, rat accelerates into a sprint
      const isFlyLow = fly.y > this.groundY - 220;
      const speed = isFlyLow ? 3.5 : 2.15;
      this.vx = this.facing * speed;
      this.x += this.vx * dtFactor;

      // COIL (Telegraph): When directly under the fly in jumping range (<160px X, within vertical leap reach)
      if (absDx < 160 && dy < -20 && dy > -290 && this.pounceCooldown <= 0) {
        this.state = 'COIL';
        this.stateTimer = 16; // Exact spec: halts for 16 frames
        this.vx = 0;
        this.isLockedOn = true;
        if (window.soundEngine) window.soundEngine.playRatTelegraph();
      }
    } else if (this.state === 'COIL') {
      // Halts for 16 frames, hunkers down low (visual squash), twitches whiskers, eyes flash bright red
      this.vx = 0;
      this.y = this.groundY;
      this.facing = dx >= 0 ? 1 : -1;
      this.isLockedOn = true;
      this.stateTimer -= dtFactor;

      if (this.stateTimer <= 0) {
        this.state = 'POUNCE';
        // Explodes upward into a leaping arc (vy = -12..-14, vx leading the fly)
        this.vy = -12.6 - Math.min(1.4, Math.abs(dy) * 0.005);
        const leadX = (fly.x + fly.vx * 12) - this.x;
        this.vx = Math.max(-6.5, Math.min(6.5, leadX * 0.065));
        this.facing = this.vx >= 0 ? 1 : -1;
        if (window.soundEngine) window.soundEngine.playRatPounce();
      }
    } else if (this.state === 'POUNCE') {
      this.isLockedOn = true;
      this.x += this.vx * dtFactor;
      this.y += this.vy * dtFactor;
      this.vy += 0.48 * dtFactor;

      if (this.y >= this.groundY) {
        this.y = this.groundY;
        this.vy = 0;
        this.vx = 0;
        this.state = 'RECOVER';
        this.stateTimer = 24; // Brief landing shake-off pause
        this.pounceCooldown = 55;
      }
    } else if (this.state === 'RECOVER') {
      this.y = this.groundY;
      this.stateTimer -= dtFactor;
      if (this.stateTimer <= 0) {
        this.state = 'STALK';
      }
    }
  }

  checkPlayerCollision(fly) {
    if (this.stunnedTimer > 0 || fly.dead) return;
    // Active mid-air jaw snap hitbox during POUNCE
    if (this.state === 'POUNCE') {
      const jawX = this.x + this.facing * 20;
      const jawY = this.y - 16;
      const dist = Math.hypot(fly.x - jawX, fly.y - jawY);
      if (dist < fly.radius + 15) {
        fly.takeDamage(25, this.facing * 6.5, -5.0, this.getDeathReason());
        return;
      }
    }
    super.checkPlayerCollision(fly);
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(Math.round(this.x), Math.round(this.y));
    this.drawStunEffect(ctx, -38);

    // Directional sprite flipping: scale(facing, 1)
    ctx.scale(this.facing, 1);

    // Squash & stretch for COIL and POUNCE
    if (this.state === 'COIL') {
      const twitch = Math.sin(this.animTime * 1.8) * 1;
      ctx.translate(twitch, 0);
      ctx.scale(1.22, 0.68);
    } else if (this.state === 'POUNCE') {
      const pitch = Math.max(-0.55, Math.min(0.45, this.vy * 0.04));
      ctx.rotate(pitch);
      ctx.scale(1.12, 0.92);
    }

    // Sinuous segmented pink tail with wavy animation
    const tailWave = Math.sin(this.animTime * 0.35) * 4;
    ctx.fillStyle = '#C96D82';
    ctx.fillRect(-36, -10 + tailWave * 0.3, 8, 3);
    ctx.fillRect(-43, -12 + tailWave * 0.7, 8, 3);
    ctx.fillStyle = '#E68A9E';
    ctx.fillRect(-29, -9, 8, 4);
    ctx.fillRect(-35, -10 + tailWave * 0.3, 7, 2);
    ctx.fillRect(-48, -13 + tailWave, 6, 2);

    // Four clawed running paws
    const legRun = this.state === 'STALK' ? Math.sin(this.animTime * 0.65) * 4 : 0;
    ctx.fillStyle = '#332825';
    ctx.fillRect(-16 + legRun, -5, 6, 5);
    ctx.fillRect(8 - legRun, -5, 6, 5);
    ctx.fillStyle = '#E69FB0'; // Pink claws
    ctx.fillRect(-14 + legRun, -2, 5, 2);
    ctx.fillRect(-20 - legRun, -2, 5, 2);
    ctx.fillRect(10 - legRun, -2, 5, 2);
    ctx.fillRect(5 + legRun, -2, 5, 2);

    // Dusky slate-brown fur (#4A3C38) arched body
    ctx.fillStyle = '#362B28';
    ctx.fillRect(-22, -20, 36, 16);
    ctx.fillStyle = '#4A3C38';
    ctx.fillRect(-20, -19, 33, 14);
    ctx.fillRect(-14, -22, 22, 4);

    // Lighter beige underbelly
    ctx.fillStyle = '#C8B5A6';
    ctx.fillRect(-15, -7, 24, 3);

    // Head & pointed snout
    ctx.fillStyle = '#4A3C38';
    ctx.fillRect(10, -19, 14, 11);
    ctx.fillRect(21, -15, 6, 6);

    // Mid-air snapping lower jaw when pouncing
    if (this.state === 'POUNCE') {
      ctx.fillStyle = '#362B28';
      ctx.fillRect(14, -8, 11, 4);
      // Sharp white incisors
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(22, -9, 2, 3);
      ctx.fillRect(23, -11, 2, 3);
    }

    // Pink nose tip
    ctx.fillStyle = '#FF7A95';
    ctx.fillRect(25, -15, 3, 3);

    // Rounded ears with pink cartilage
    ctx.fillStyle = '#362B28';
    ctx.fillRect(7, -25, 7, 7);
    ctx.fillStyle = '#E68A9E';
    ctx.fillRect(9, -23, 4, 4);

    // Beady eyes that flare bright red when locked onto prey (COIL / POUNCE)
    if (this.state === 'COIL' || this.state === 'POUNCE') {
      ctx.fillStyle = '#FF1E27';
      ctx.fillRect(16, -17, 4, 4);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(17, -17, 2, 2);
      // Red telegraph glint cross
      if (this.state === 'COIL') {
        ctx.fillStyle = 'rgba(255, 30, 39, 0.85)';
        ctx.fillRect(14, -16, 8, 2);
        ctx.fillRect(17, -19, 2, 8);
      }
    } else {
      ctx.fillStyle = '#111111';
      ctx.fillRect(16, -16, 3, 3);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(17, -16, 1, 1);
    }

    // Delicate whiskers (twitching rapidly during COIL)
    const whiskerTwitch = this.state === 'COIL' ? Math.sin(this.animTime * 2.4) * 2 : 0;
    ctx.fillStyle = '#D8CFC8';
    ctx.fillRect(20, -12 + whiskerTwitch, 9, 1);
    ctx.fillRect(20, -10 - whiskerTwitch, 8, 1);

    ctx.restore();
  }
}

/**
 * ============================================================================
 * B. THE DOG (The Relentless Backyard Hound & Sonic Bark)
 * ============================================================================
 */
class Dog extends Enemy {
  constructor(x, groundY) {
    super(x, groundY, 'dog');
    this.groundY = groundY;
    this.width = 74;
    this.height = 56;
    this.damage = 25;
    this.points = 300;
    this.state = 'TROT'; // TROT -> SPRINT -> LEAP_SNAP -> FRUSTRATED_BARK
    this.teaseTimer = 0; // Counts frames fly hovers teasingly out of reach (>60 frames = 1 sec)
    this.jumpCooldown = 30;
    this.shockwaves = []; // Active sonic bark rings
  }

  getDeathReason() {
    return 'CHOMPED BY BACKYARD HOUND';
  }

  update(dtFactor, fly, scrollSpeed, bounds) {
    this.groundY = bounds.groundY;
    this.updateBase(dtFactor, scrollSpeed);

    // Update active sonic shockwaves
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.x += sw.vx * dtFactor;
      sw.y += sw.vy * dtFactor;
      sw.radius += 4.2 * dtFactor;
      sw.life -= dtFactor;
      if (sw.life <= 0) {
        this.shockwaves.splice(i, 1);
      }
    }

    if (this.stunnedTimer > 0) {
      this.y = Math.min(this.groundY, this.y + 6 * dtFactor);
      return;
    }

    const dx = fly.x - this.x;
    const dy = fly.y - this.y;
    const absDx = Math.abs(dx);

    if (this.jumpCooldown > 0) this.jumpCooldown -= dtFactor;
    this.isLockedOn = false;

    // Check if fly is hovering teasingly out of vertical reach above the dog
    const isFlyOutOfReachAbove = absDx < 220 && fly.y < this.groundY - 210;
    if (isFlyOutOfReachAbove && (this.state === 'TROT' || this.state === 'SPRINT')) {
      this.teaseTimer += dtFactor;
    } else {
      this.teaseTimer = Math.max(0, this.teaseTimer - dtFactor * 0.5);
    }

    if (this.state === 'TROT' || this.state === 'SPRINT') {
      this.y = this.groundY;
      this.vy = 0;
      if (absDx > 10) {
        this.facing = dx >= 0 ? 1 : -1;
      }

      // Beyond 340px trots steadily; within 340px shifts into an aggressive sprint
      if (absDx <= 340) {
        this.state = 'SPRINT';
        this.vx = this.facing * 3.25;
      } else {
        this.state = 'TROT';
        this.vx = this.facing * 1.75;
      }
      this.x += this.vx * dtFactor;

      // FRUSTRATED BARK (Sonic Shockwave): if fly hovers teasingly out of reach above dog for >1 sec (60 frames)
      if (this.teaseTimer >= 60) {
        this.state = 'FRUSTRATED_BARK';
        this.stateTimer = 38;
        this.teaseTimer = 0;
        this.vx = 0;
        this.isLockedOn = true;
        if (window.soundEngine) window.soundEngine.playDogBark();

        // Spawn expanding concentric sonic shockwave aimed at the fly
        const angle = Math.atan2(fly.y - (this.y - 44), fly.x - (this.x + this.facing * 24));
        this.shockwaves.push({
          x: this.x + this.facing * 26,
          y: this.y - 46,
          vx: Math.cos(angle) * 4.2,
          vy: Math.sin(angle) * 4.2,
          radius: 14,
          life: 48,
          maxLife: 48,
          hitPlayer: false
        });
      }
      // LEAP_SNAP: When fly is within vertical jump reach (<180px X)
      else if (absDx < 180 && fly.y >= this.groundY - 235 && this.jumpCooldown <= 0) {
        this.state = 'LEAP_SNAP';
        this.vy = -12.0;
        this.vx = this.facing * 3.8;
        this.isLockedOn = true;
        if (window.soundEngine) window.soundEngine.playRatPounce();
      }
    } else if (this.state === 'LEAP_SNAP') {
      this.isLockedOn = true;
      this.x += this.vx * dtFactor;
      this.y += this.vy * dtFactor;
      this.vy += 0.46 * dtFactor;

      if (this.y >= this.groundY) {
        this.y = this.groundY;
        this.vy = 0;
        this.state = 'TROT';
        this.jumpCooldown = 48;
      }
    } else if (this.state === 'FRUSTRATED_BARK') {
      this.y = this.groundY;
      this.vx = 0;
      this.isLockedOn = true;
      this.stateTimer -= dtFactor;
      if (this.stateTimer <= 0) {
        this.state = 'SPRINT';
      }
    }
  }

  checkPlayerCollision(fly) {
    if (this.stunnedTimer > 0 || fly.dead) return;

    // Check Sonic Shockwaves ("WOOF!" expanding concentric ring)
    // Touching the shockwave deals damage and violently knocks the fly downward into snapping reach
    for (const sw of this.shockwaves) {
      if (!sw.hitPlayer) {
        const dist = Math.hypot(fly.x - sw.x, fly.y - sw.y);
        if (dist <= sw.radius + fly.radius * 0.7 && dist >= sw.radius - 18) {
          sw.hitPlayer = true;
          fly.takeDamage(16, (fly.x < this.x ? -1 : 1) * 3.0, 7.8, 'STUNNED BY SONIC HOUND BARK');
          // Force strong downward knockback into snapping reach!
          fly.vy = 7.8;
        }
      }
    }

    // Check LEAP_SNAP jaw hitbox
    if (this.state === 'LEAP_SNAP') {
      const jawX = this.x + this.facing * 26;
      const jawY = this.y - 42;
      if (Math.hypot(fly.x - jawX, fly.y - jawY) < fly.radius + 20) {
        fly.takeDamage(28, this.facing * 6.5, -4.5, this.getDeathReason());
        return;
      }
    }

    super.checkPlayerCollision(fly);
  }

  draw(ctx) {
    // Draw Sonic Shockwaves first
    for (const sw of this.shockwaves) {
      const alpha = Math.max(0, sw.life / sw.maxLife);
      ctx.save();
      ctx.strokeStyle = `rgba(255, 230, 110, ${alpha * 0.9})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(56, 214, 255, ${alpha * 0.7})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, Math.max(2, sw.radius - 8), 0, Math.PI * 2);
      ctx.stroke();

      ctx.font = 'bold 12px "Courier New", monospace';
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.textAlign = 'center';
      ctx.fillText('WOOF!', Math.round(sw.x), Math.round(sw.y - sw.radius - 4));
      ctx.restore();
    }

    ctx.save();
    ctx.translate(Math.round(this.x), Math.round(this.y));
    this.drawStunEffect(ctx, -62);
    ctx.scale(this.facing, 1);

    if (this.state === 'FRUSTRATED_BARK') {
      // Rears back slightly to bark upward
      ctx.rotate(-0.22);
    } else if (this.state === 'LEAP_SNAP') {
      ctx.rotate(Math.max(-0.4, Math.min(0.3, this.vy * 0.03)));
    }

    const strideSpeed = this.state === 'SPRINT' ? 0.55 : 0.3;
    const legSwing = (this.state === 'TROT' || this.state === 'SPRINT')
      ? Math.sin(this.animTime * strideSpeed) * 7
      : 4;

    // Perky tufted wagging tail
    const tailWag = Math.sin(this.animTime * 0.6) * 5;
    ctx.fillStyle = '#8C4E1B';
    ctx.fillRect(-34, -40 + tailWag * 0.4, 10, 6);
    ctx.fillStyle = '#AA6428';
    ctx.fillRect(-39, -46 + tailWag, 8, 7);
    ctx.fillStyle = '#F2DEC4'; // Cream tail tuft
    ctx.fillRect(-42, -49 + tailWag, 5, 5);

    // Back legs
    ctx.fillStyle = '#7D4518';
    ctx.fillRect(-22 - legSwing, -18, 8, 18);
    ctx.fillRect(10 + legSwing, -18, 8, 18);

    // Caramel chestnut hound body (#AA6428) with darker saddle fur (#6E3B14)
    ctx.fillStyle = '#AA6428';
    ctx.fillRect(-26, -38, 46, 22);
    ctx.fillStyle = '#6E3B14'; // Darker saddle fur
    ctx.fillRect(-18, -38, 26, 10);

    // Cream chest bib (#F2DEC4)
    ctx.fillStyle = '#F2DEC4';
    ctx.fillRect(12, -34, 10, 16);

    // Foreground animated trotting legs with cream paws
    ctx.fillStyle = '#AA6428';
    ctx.fillRect(-20 + legSwing, -18, 9, 18);
    ctx.fillRect(12 - legSwing, -18, 9, 18);
    ctx.fillStyle = '#F2DEC4';
    ctx.fillRect(-19 + legSwing, -4, 10, 4);
    ctx.fillRect(13 - legSwing, -4, 10, 4);

    // Bright red collar with shiny golden brass tag
    ctx.fillStyle = '#D92626';
    ctx.fillRect(14, -40, 12, 5);
    ctx.fillStyle = '#FFD438'; // Golden brass tag
    ctx.fillRect(23, -36, 5, 5);

    // Head & Cream Muzzle
    ctx.fillStyle = '#AA6428';
    ctx.fillRect(13, -54, 18, 16);
    ctx.fillStyle = '#F2DEC4'; // Cream muzzle
    ctx.fillRect(27, -50, 12, 8);
    ctx.fillStyle = '#1E1612'; // Black wet nose
    ctx.fillRect(36, -51, 4, 4);

    // Open panting jaw with pink tongue (or flashing white teeth during LEAP_SNAP / BARK)
    ctx.fillStyle = '#7D4518';
    ctx.fillRect(24, -41, 13, 4);
    if (this.state === 'LEAP_SNAP' || this.state === 'FRUSTRATED_BARK') {
      ctx.fillStyle = '#FFFFFF'; // Flashing white teeth
      ctx.fillRect(28, -43, 3, 3);
      ctx.fillRect(33, -43, 3, 3);
    } else {
      // Pink panting tongue
      const tongueBob = Math.sin(this.animTime * 0.4) * 1.5;
      ctx.fillStyle = '#FF7896';
      ctx.fillRect(29, Math.round(-41 + tongueBob), 5, 6);
    }

    // Eye
    ctx.fillStyle = '#1A110B';
    ctx.fillRect(23, -51, 3, 4);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(24, -51, 1, 2);

    // Floppy hound ear with bounce physics
    const earBounce = Math.abs(Math.sin(this.animTime * strideSpeed)) * 3;
    ctx.fillStyle = '#592E0E';
    ctx.fillRect(12, Math.round(-52 - earBounce), 8, 15);

    ctx.restore();
  }
}

/**
 * ============================================================================
 * C. THE BIRD (The Apex Aerial Hunter: High Stalk & Dive-Bomb)
 * ============================================================================
 */
class Bird extends Enemy {
  constructor(x, y) {
    super(x, y, 'bird');
    this.width = 56;
    this.height = 36;
    this.damage = 28;
    this.points = 350;
    this.state = 'HIGH_ALTITUDE_PATROL'; // HIGH_ALTITUDE_PATROL -> TARGET_LEAD_DIVE_BOMB -> AERODYNAMIC_PULL_UP
    this.patrolTargetY = 85 + Math.random() * 55; // Y: 50-160px
    this.alignTimer = 0;
    this.diveAngle = 0;
    this.windTrails = [];
  }

  getDeathReason() {
    return 'IMPALED BY APEX DIVE-BOMBING BIRD';
  }

  update(dtFactor, fly, scrollSpeed, bounds) {
    this.updateBase(dtFactor, scrollSpeed * 0.35);

    // Update white aerodynamic wind streak trails
    for (let i = this.windTrails.length - 1; i >= 0; i--) {
      const wt = this.windTrails[i];
      wt.x -= scrollSpeed * 0.4 * dtFactor;
      wt.life -= dtFactor;
      if (wt.life <= 0) this.windTrails.splice(i, 1);
    }

    if (this.stunnedTimer > 0) {
      this.y = Math.min(bounds.groundY - 20, this.y + 3.5 * dtFactor);
      return;
    }

    const dx = fly.x - this.x;
    const dy = fly.y - this.y;
    this.isLockedOn = false;

    if (this.state === 'HIGH_ALTITUDE_PATROL') {
      // Maintains altitude advantage above the fly (Y: 50-160px), circling and pacing to line up an attack run
      const desiredY = Math.max(bounds.ceilingY + 35, Math.min(155, this.patrolTargetY));
      this.y += (desiredY - this.y) * 0.06 * dtFactor;

      // Circle / pace around an attack offset above the player
      const desiredX = fly.x + Math.sin(this.animTime * 0.045) * 170;
      const diffX = desiredX - this.x;
      this.vx = Math.max(-3.6, Math.min(3.6, diffX * 0.05));
      this.x += this.vx * dtFactor;
      this.facing = dx >= 0 ? 1 : -1;
      this.diveAngle = 0;

      // Once aligned above the fly, lock on and initiate dive bomb
      if (Math.abs(dx) < 230 && fly.y > this.y + 45) {
        this.alignTimer += dtFactor;
        if (this.alignTimer > 38) {
          this.isLockedOn = true;
        }
        if (this.alignTimer >= 56) {
          this.state = 'TARGET_LEAD_DIVE_BOMB';
          this.alignTimer = 0;
          // Target-Lead Dive Bomb: accelerates into a high-speed dive (5.8 px/frame)
          // directly leading the player's velocity vector
          const leadX = fly.x + fly.vx * 16;
          const leadY = Math.min(bounds.groundY - 35, fly.y + fly.vy * 14);
          const angle = Math.atan2(leadY - this.y, leadX - this.x);
          const diveSpeed = 5.8; // Exact spec: 5.8 px/frame
          this.vx = Math.cos(angle) * diveSpeed;
          this.vy = Math.sin(angle) * diveSpeed;
          if (this.vy < 2.2) this.vy = 2.8;
          this.facing = this.vx >= 0 ? 1 : -1;
          this.diveAngle = Math.atan2(this.vy, Math.abs(this.vx));
          if (window.soundEngine) window.soundEngine.playBirdDive();
        }
      } else {
        this.alignTimer = Math.max(0, this.alignTimer - dtFactor * 0.5);
      }
    } else if (this.state === 'TARGET_LEAD_DIVE_BOMB') {
      this.isLockedOn = true;
      this.x += this.vx * dtFactor;
      this.y += this.vy * dtFactor;

      // Leaves white aerodynamic wind streak trails behind its wingtips
      if (Math.random() < 0.75) {
        this.windTrails.push({
          x1: this.x - this.facing * 14,
          y1: this.y - 8 + (Math.random() * 8 - 4),
          vx: -this.vx * 2.4,
          vy: -this.vy * 2.4,
          life: 14,
          maxLife: 14
        });
      }

      // AERODYNAMIC PULL-UP: Upon nearing ground level or passing the fly, curves upward
      if (this.y >= bounds.groundY - 55 || this.y > fly.y + 75) {
        this.state = 'AERODYNAMIC_PULL_UP';
      }
    } else if (this.state === 'AERODYNAMIC_PULL_UP') {
      // Smooth pull-up arc back to ceiling/skies to re-engage
      this.vy -= 0.36 * dtFactor;
      this.vy = Math.max(-4.8, this.vy);
      this.vx = this.facing * 3.4;
      this.x += this.vx * dtFactor;
      this.y += this.vy * dtFactor;
      this.diveAngle = Math.atan2(this.vy, Math.abs(this.vx));

      if (this.y <= this.patrolTargetY) {
        this.y = this.patrolTargetY;
        this.vy = 0;
        this.state = 'HIGH_ALTITUDE_PATROL';
        this.patrolTargetY = 60 + Math.random() * 85;
      }
    }
  }

  checkPlayerCollision(fly) {
    if (this.stunnedTimer > 0 || fly.dead) return;

    // STRIKE ZONE: Extended beak and talons deal heavy damage during dive
    if (this.state === 'TARGET_LEAD_DIVE_BOMB') {
      const strikeX = this.x + this.facing * 18;
      const strikeY = this.y + 6;
      if (Math.hypot(fly.x - strikeX, fly.y - strikeY) < fly.radius + 18) {
        fly.takeDamage(28, this.facing * 7.0, 5.5, this.getDeathReason());
        return;
      }
    }
    super.checkPlayerCollision(fly);
  }

  draw(ctx) {
    // Draw aerodynamic white wind streak trails behind wingtips
    for (const wt of this.windTrails) {
      const alpha = Math.max(0, wt.life / wt.maxLife);
      ctx.save();
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.8})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(wt.x1, wt.y1);
      ctx.lineTo(wt.x1 + wt.vx, wt.y1 + wt.vy);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(Math.round(this.x), Math.round(this.y));
    this.drawStunEffect(ctx, -32);
    ctx.scale(this.facing, 1);

    if (this.state === 'TARGET_LEAD_DIVE_BOMB' || this.state === 'AERODYNAMIC_PULL_UP') {
      ctx.rotate(this.diveAngle);
    }

    // Splayed 3-feather rudder tail
    ctx.fillStyle = '#283038';
    ctx.fillRect(-30, -6, 12, 3);
    ctx.fillRect(-32, -2, 13, 3);
    ctx.fillRect(-30, 2, 12, 3);
    ctx.fillStyle = '#556473';
    ctx.fillRect(-26, -5, 9, 8);

    // Tucked or Extended Ochre Talons (#E09F3E)
    ctx.fillStyle = '#E09F3E';
    if (this.state === 'TARGET_LEAD_DIVE_BOMB') {
      // Extended strike talons!
      ctx.fillRect(2, 8, 8, 4);
      ctx.fillRect(8, 10, 4, 4);
    } else {
      // Tucked ochre talons
      ctx.fillRect(-6, 7, 7, 4);
    }

    // Slate-blue and pigeon-gray plumage (#556473 and #8898A6)
    ctx.fillStyle = '#556473';
    ctx.fillRect(-18, -8, 32, 16);
    ctx.fillStyle = '#8898A6';
    ctx.fillRect(-14, -4, 24, 11);

    // Iridescent emerald teal neck sheen
    ctx.fillStyle = '#1F8A70';
    ctx.fillRect(8, -7, 8, 9);
    ctx.fillStyle = '#38C9A3';
    ctx.fillRect(10, -5, 4, 5);

    // Head, Amber Predator Eye, & Sharp Curved Golden Horn Beak
    ctx.fillStyle = '#556473';
    ctx.fillRect(11, -13, 12, 11);
    // Amber predator eye
    ctx.fillStyle = '#FFA822';
    ctx.fillRect(16, -11, 4, 4);
    ctx.fillStyle = '#111111';
    ctx.fillRect(18, -10, 2, 2);
    // Sharp curved golden horn beak
    ctx.fillStyle = '#F2B705';
    ctx.fillRect(23, -10, 7, 4);
    ctx.fillRect(28, -8, 3, 4);

    // Wings (Tucked swept-back in dive vs flapping in patrol)
    if (this.state === 'TARGET_LEAD_DIVE_BOMB') {
      // Swept-back tucked dive wings with deep charcoal wingtip flight feathers
      ctx.fillStyle = '#556473';
      ctx.fillRect(-16, -12, 22, 8);
      ctx.fillStyle = '#283038';
      ctx.fillRect(-24, -13, 12, 6);
    } else {
      const wingFlap = Math.sin(this.animTime * 0.45) * 12;
      ctx.fillStyle = '#8898A6';
      ctx.fillRect(-10, Math.round(-8 - wingFlap), 18, 10);
      // Deep charcoal wingtip flight feathers
      ctx.fillStyle = '#283038';
      ctx.fillRect(-14, Math.round(-12 - wingFlap * 1.2), 14, 6);
    }

    ctx.restore();
  }
}

/**
 * ============================================================================
 * D. THE ADULT HUMAN (The Annoyed Homeowner — Lethal Power Swat)
 * ============================================================================
 */
class Human extends Enemy {
  constructor(x, groundY) {
    super(x, groundY, 'human');
    this.groundY = groundY;
    this.width = 58;
    this.height = 128;
    this.damage = 100; // Instant kill on swatter hit
    this.points = 500;
    this.state = 'MEASURED_STALK'; // MEASURED_STALK -> WIND_UP_TELEGRAPH -> LETHAL_POWER_SWAT -> RECOVER
    this.swatCooldown = 25;
    this.targetSwatY = groundY - 90;
  }

  getDeathReason() {
    return 'OBLITERATED BY ADULT HUMAN\'S LETHAL FLYSWATTER';
  }

  update(dtFactor, fly, scrollSpeed, bounds) {
    this.groundY = bounds.groundY;
    this.y = this.groundY;
    this.updateBase(dtFactor, scrollSpeed);
    if (this.stunnedTimer > 0) return;

    const dx = fly.x - this.x;
    const absDx = Math.abs(dx);
    if (this.swatCooldown > 0) this.swatCooldown -= dtFactor;
    this.isLockedOn = false;

    if (this.state === 'MEASURED_STALK') {
      // Paces deliberately with heavy footsteps, pivoting quickly if the fly buzzes behind him
      if (absDx > 12) {
        this.facing = dx >= 0 ? 1 : -1;
      }
      this.vx = this.facing * 1.45;
      this.x += this.vx * dtFactor;

      // WIND-UP TELEGRAPH: When the fly enters striking distance (<185px)
      if (absDx < 185 && this.swatCooldown <= 0) {
        this.state = 'WIND_UP_TELEGRAPH';
        this.stateTimer = 26; // Exact spec: 26 frames of trembling anticipation
        this.vx = 0;
        this.targetSwatY = Math.max(this.groundY - 195, Math.min(this.groundY - 40, fly.y));
        this.isLockedOn = true;
        if (window.soundEngine) window.soundEngine.playSwatWindup();
      }
    } else if (this.state === 'WIND_UP_TELEGRAPH') {
      // Halts, raises classic green mesh flyswatter high over shoulder with trembling anticipation for 26 frames
      this.vx = 0;
      this.facing = dx >= 0 ? 1 : -1;
      this.targetSwatY = Math.max(this.groundY - 195, Math.min(this.groundY - 40, fly.y));
      this.isLockedOn = true;
      this.stateTimer -= dtFactor;

      if (this.stateTimer <= 0) {
        this.state = 'LETHAL_POWER_SWAT';
        this.stateTimer = 12; // Active lightning-fast power swat arc
        if (window.soundEngine) window.soundEngine.playSwatStrike();
      }
    } else if (this.state === 'LETHAL_POWER_SWAT') {
      this.isLockedOn = true;
      this.stateTimer -= dtFactor;
      if (this.stateTimer <= 0) {
        this.state = 'RECOVER';
        this.stateTimer = 32; // Brief follow-through delay
        this.swatCooldown = 45;
      }
    } else if (this.state === 'RECOVER') {
      this.stateTimer -= dtFactor;
      if (this.stateTimer <= 0) {
        this.state = 'MEASURED_STALK';
      }
    }
  }

  checkPlayerCollision(fly) {
    if (this.stunnedTimer > 0 || fly.dead) return;

    // LETHAL POWER SWAT: Swatter paddle creates a large lethal hitbox (instant kill on direct hit)
    if (this.state === 'LETHAL_POWER_SWAT') {
      const swatX = this.x + this.facing * 72;
      const swatY = this.targetSwatY;
      if (this.circleRectIntersect(fly.x, fly.y, fly.radius, swatX - 42, swatY - 52, 84, 104)) {
        fly.takeDamage(100, this.facing * 9, 6, this.getDeathReason(), true);
        return;
      }
    }

    // Body bump (non-lethal knockback)
    const hb = this.getBodyHitbox();
    if (this.circleRectIntersect(fly.x, fly.y, fly.radius * 0.8, hb.x, hb.y, hb.w, hb.h)) {
      fly.takeDamage(18, (fly.x < this.x ? -1 : 1) * 5, -4, 'BUMPED INTO ANGRY HOMEOWNER');
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(Math.round(this.x), Math.round(this.y));
    this.drawStunEffect(ctx, -138);
    ctx.scale(this.facing, 1);

    const step = this.state === 'MEASURED_STALK' ? Math.sin(this.animTime * 0.25) * 6 : 0;

    // Leather work boots
    ctx.fillStyle = '#3B2212';
    ctx.fillRect(-16 + step, -10, 14, 10);
    ctx.fillRect(4 - step, -10, 14, 10);

    // Blue denim jeans with seams
    ctx.fillStyle = '#264573';
    ctx.fillRect(-14 + step * 0.6, -52, 11, 42);
    ctx.fillStyle = '#2E5288';
    ctx.fillRect(3 - step * 0.6, -52, 11, 42);
    // Denim seam lines
    ctx.fillStyle = '#4B75B3';
    ctx.fillRect(7 - step * 0.6, -50, 1, 38);

    // Belt with brass buckle
    ctx.fillStyle = '#24170E';
    ctx.fillRect(-15, -56, 30, 5);
    ctx.fillStyle = '#F2C12E';
    ctx.fillRect(8, -56, 6, 5);

    // Red collared flannel shirt with fabric creases
    ctx.fillStyle = '#BA2525';
    ctx.fillRect(-16, -98, 32, 42);
    // Flannel plaid / fabric creases
    ctx.fillStyle = '#7A1515';
    ctx.fillRect(-16, -86, 32, 3);
    ctx.fillRect(-16, -72, 32, 3);
    ctx.fillRect(-5, -98, 3, 42);
    ctx.fillRect(7, -98, 3, 42);
    // Collar
    ctx.fillStyle = '#8F1919';
    ctx.fillRect(-8, -101, 18, 5);

    // Head, side-parted brown hair with sideburns, furrowed dark angry eyebrows
    ctx.fillStyle = '#F0B892'; // Skin
    ctx.fillRect(-10, -124, 22, 24);
    // Side-parted brown hair with sideburns
    ctx.fillStyle = '#4A3222';
    ctx.fillRect(-12, -128, 25, 8);
    ctx.fillRect(-12, -124, 5, 14); // Sideburn
    // Furrowed dark angry eyebrows glaring at the fly
    ctx.fillStyle = '#261810';
    ctx.fillRect(2, -118, 9, 3);
    ctx.fillRect(5, -116, 6, 2);
    // Glaring eyes
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(4, -114, 5, 3);
    ctx.fillStyle = '#111111';
    ctx.fillRect(7, -114, 2, 3);
    // Grimacing mouth
    ctx.fillStyle = '#6E2B2B';
    ctx.fillRect(3, -106, 7, 3);

    // Arm & Classic Green Mesh Flyswatter
    if (this.state === 'WIND_UP_TELEGRAPH') {
      // Raised high over shoulder with trembling anticipation
      const trembleX = (Math.random() - 0.5) * 3;
      const trembleY = (Math.random() - 0.5) * 3;
      ctx.save();
      ctx.translate(trembleX, trembleY);
      // Raised flannel arm
      ctx.fillStyle = '#BA2525';
      ctx.fillRect(-6, -116, 10, 24);
      // Wire handle
      ctx.fillStyle = '#C8D6E5';
      ctx.fillRect(-4, -152, 3, 38);
      // Green mesh flyswatter paddle
      ctx.fillStyle = '#1E824C';
      ctx.fillRect(-16, -178, 26, 28);
      ctx.fillStyle = '#2ECC71';
      ctx.fillRect(-14, -176, 22, 24);
      // Mesh grid pattern
      ctx.fillStyle = '#145A32';
      for (let gx = -12; gx <= 4; gx += 5) ctx.fillRect(gx, -174, 2, 20);
      for (let gy = -172; gy <= -156; gy += 5) ctx.fillRect(-12, gy, 18, 2);

      // Warning exclamation above swatter
      ctx.fillStyle = '#FF384C';
      ctx.font = 'bold 16px "Courier New", monospace';
      ctx.fillText('!', 16, -162);
      ctx.restore();
    } else if (this.state === 'LETHAL_POWER_SWAT') {
      // Sweeping translucent motion swoosh arc + extended lethal paddle
      const localSwatY = this.targetSwatY - this.y;
      ctx.save();
      // Motion swoosh arc
      ctx.fillStyle = 'rgba(180, 255, 210, 0.38)';
      ctx.beginPath();
      ctx.arc(10, -90, 88, -Math.PI * 0.45, Math.PI * 0.25);
      ctx.lineTo(10, -90);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(10, -90, 84, -Math.PI * 0.4, Math.PI * 0.2);
      ctx.stroke();

      // Extended arm & green mesh paddle at target height
      ctx.fillStyle = '#BA2525';
      ctx.fillRect(8, -94, 24, 10);
      ctx.fillStyle = '#C8D6E5';
      ctx.fillRect(30, localSwatY - 3, 34, 4);
      ctx.fillStyle = '#2ECC71';
      ctx.fillRect(58, localSwatY - 18, 30, 34);
      ctx.fillStyle = '#145A32';
      ctx.fillRect(62, localSwatY - 14, 22, 26);
      ctx.restore();
    } else {
      // Idle/stalking arm holding swatter ready
      ctx.fillStyle = '#BA2525';
      ctx.fillRect(4, -92, 16, 9);
      ctx.fillStyle = '#C8D6E5';
      ctx.fillRect(18, -118, 3, 30);
      ctx.fillStyle = '#2ECC71';
      ctx.fillRect(10, -140, 20, 22);
      ctx.fillStyle = '#145A32';
      ctx.fillRect(13, -137, 14, 16);
    }

    ctx.restore();
  }
}

/**
 * ============================================================================
 * E. THE CHILD (The Hyperactive Swatter)
 * ============================================================================
 */
class Child extends Enemy {
  constructor(x, groundY) {
    super(x, groundY, 'child');
    this.groundY = groundY;
    this.width = 46;
    this.height = 84;
    this.damage = 24;
    this.points = 350;
    this.state = 'RUNNING_SWAT'; // RUNNING_SWAT -> ANTI_AIR_JUMP_SWAT
    this.jumpCooldown = 25;
  }

  getDeathReason() {
    return 'SWATTED MID-AIR BY HYPERACTIVE CHILD';
  }

  update(dtFactor, fly, scrollSpeed, bounds) {
    this.groundY = bounds.groundY;
    this.updateBase(dtFactor, scrollSpeed);
    if (this.stunnedTimer > 0) {
      this.y = Math.min(this.groundY, this.y + 5 * dtFactor);
      return;
    }

    const dx = fly.x - this.x;
    const absDx = Math.abs(dx);
    if (this.jumpCooldown > 0) this.jumpCooldown -= dtFactor;
    this.isLockedOn = false;

    if (this.state === 'RUNNING_SWAT') {
      this.y = this.groundY;
      this.vy = 0;
      if (absDx > 10) {
        this.facing = dx >= 0 ? 1 : -1;
      }
      // Runs at high speed (2.4 px/frame) swinging an orange plastic flyswatter
      this.vx = this.facing * 2.4;
      this.x += this.vx * dtFactor;

      // ANTI-AIR JUMP SWAT: If fly is buzzing above child's head, leaps off the floor
      if (absDx < 135 && fly.y < this.y - 78 && this.jumpCooldown <= 0) {
        this.state = 'ANTI_AIR_JUMP_SWAT';
        this.vy = -12.4;
        this.vx = this.facing * 2.6;
        this.isLockedOn = true;
        if (window.soundEngine) window.soundEngine.playRatPounce();
      }
    } else if (this.state === 'ANTI_AIR_JUMP_SWAT') {
      this.isLockedOn = true;
      this.x += this.vx * dtFactor;
      this.y += this.vy * dtFactor;
      this.vy += 0.44 * dtFactor;

      if (this.y >= this.groundY) {
        this.y = this.groundY;
        this.vy = 0;
        this.state = 'RUNNING_SWAT';
        this.jumpCooldown = 40;
      }
    }
  }

  checkPlayerCollision(fly) {
    if (this.stunnedTimer > 0 || fly.dead) return;

    // Overhead or forward swinging orange plastic flyswatter hitbox
    const swatX = this.state === 'ANTI_AIR_JUMP_SWAT'
      ? this.x + this.facing * 12
      : this.x + this.facing * 32;
    const swatY = this.state === 'ANTI_AIR_JUMP_SWAT'
      ? this.y - 106
      : this.y - 68 + Math.sin(this.animTime * 0.55) * 18;

    if (Math.hypot(fly.x - swatX, fly.y - swatY) < fly.radius + 22) {
      fly.takeDamage(26, this.facing * 6.5, -5.0, this.getDeathReason());
      return;
    }

    super.checkPlayerCollision(fly);
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(Math.round(this.x), Math.round(this.y));
    this.drawStunEffect(ctx, -95);
    ctx.scale(this.facing, 1);

    const runCycle = this.state === 'RUNNING_SWAT'
      ? Math.sin(this.animTime * 0.55) * 7
      : 6; // Sneakers kicking in air

    // Bare lower legs & knee bandage
    ctx.fillStyle = '#F5C19B';
    ctx.fillRect(-11 + runCycle, -22, 7, 14);
    ctx.fillRect(4 - runCycle, -22, 7, 14);
    // Knee bandage
    ctx.fillStyle = '#F7DEC8';
    ctx.fillRect(4 - runCycle, -18, 7, 4);

    // Red high-top canvas sneakers with white toe caps
    ctx.fillStyle = '#D92B2B';
    ctx.fillRect(-12 + runCycle, -10, 11, 10);
    ctx.fillRect(3 - runCycle, -10, 11, 10);
    ctx.fillStyle = '#FFFFFF'; // White toe caps & soles
    ctx.fillRect(-4 + runCycle, -5, 5, 5);
    ctx.fillRect(11 - runCycle, -5, 5, 5);
    ctx.fillRect(-12 + runCycle, -2, 13, 2);
    ctx.fillRect(3 - runCycle, -2, 13, 2);

    // Olive play shorts (#5E6B38)
    ctx.fillStyle = '#5E6B38';
    ctx.fillRect(-12, -36, 24, 15);

    // Striped royal blue (#2255CC) and sunshine yellow (#FFD12A) t-shirt
    for (let sy = -64; sy < -36; sy += 4) {
      ctx.fillStyle = ((sy / 4) % 2 === 0) ? '#2255CC' : '#FFD12A';
      ctx.fillRect(-13, sy, 26, 4);
    }

    // Head, tousled spiky hair, freckles, and excited open grin
    ctx.fillStyle = '#F5C19B';
    ctx.fillRect(-10, -84, 21, 20);
    // Tousled spiky hair
    ctx.fillStyle = '#6E411E';
    ctx.fillRect(-12, -89, 23, 7);
    ctx.fillRect(-10, -93, 6, 5);
    ctx.fillRect(-1, -94, 6, 6);
    ctx.fillRect(7, -92, 6, 5);
    // Eyes
    ctx.fillStyle = '#111111';
    ctx.fillRect(4, -78, 3, 4);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(5, -78, 1, 2);
    // Freckles
    ctx.fillStyle = '#B86B43';
    ctx.fillRect(1, -73, 1, 1);
    ctx.fillRect(4, -72, 1, 1);
    ctx.fillRect(7, -73, 1, 1);
    // Excited open grin
    ctx.fillStyle = '#8C2222';
    ctx.fillRect(3, -70, 6, 4);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(4, -70, 4, 1);

    // Swinging Orange Plastic Flyswatter (#FF7F11)
    ctx.save();
    if (this.state === 'ANTI_AIR_JUMP_SWAT') {
      // Swinging vertically overhead
      const overheadWave = Math.sin(this.animTime * 0.9) * 0.35;
      ctx.translate(4, -60);
      ctx.rotate(-1.35 + overheadWave);
    } else {
      // Running swat swing
      const swingAngle = Math.sin(this.animTime * 0.55) * 0.55;
      ctx.translate(6, -56);
      ctx.rotate(-0.25 + swingAngle);
    }

    // Arm
    ctx.fillStyle = '#F5C19B';
    ctx.fillRect(0, -4, 14, 6);
    // Orange plastic handle & mesh paddle
    ctx.fillStyle = '#FF7F11';
    ctx.fillRect(12, -3, 20, 3);
    ctx.fillRect(30, -12, 18, 20);
    ctx.fillStyle = '#CC5800';
    ctx.fillRect(33, -9, 12, 14);
    ctx.restore();

    ctx.restore();
  }
}

window.Enemy = Enemy;
window.Rat = Rat;
window.Dog = Dog;
window.Bird = Bird;
window.Human = Human;
window.Child = Child;
