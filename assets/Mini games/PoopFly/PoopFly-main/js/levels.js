/**
 * ============================================================================
 * POOP FLY — Elite 2D Vector/Flat-Shaded 3-Layer Parallax Background Engine
 * & Seamless In-World Portal Manager (Levels 1 - 7)
 * ============================================================================
 *
 * Art Direction & Technical Architecture:
 * - Modern, crisp 2D digital cartoon vector flat-shading (clean lines, vibrant
 *   colors, warm interior glows, and soft ambient cast shadows).
 * - Strict 3-Layer Horizontal Strip Separation per Stage (1600px seamless loop):
 *   1. BACKGROUND LAYER (0.15x Parallax): Low-contrast sky/upper-wall atmosphere
 *      and distant upper wisps/details.
 *   2. MIDGROUND LAYER (0.45x Parallax, Isolated on Transparent Alpha):
 *      Seamless loopable row of detailed stage architecture (Colonial/Cottage
 *      houses with warm glowing windows & organic trees in Stage 1, and matching
 *      bespoke midground strips for Stages 2-7).
 *   3. FOREGROUND LAYER (0.82x Parallax, Behind Player Plane, Transparent Alpha):
 *      Clean white picket fence + rich layered grass lawn with soft cast shadows
 *      in Stage 1 (and matching foreground baseboard/rail/floor strips in Stages 2-7).
 * - Clutter-Free Central Horizontal Third (Y: 190px .. 390px):
 *   Kept 100% clear of clutter across all 7 stages so the Fly, Food Drops, and
 *   Predators remain maximally readable at all times.
 */

class LevelConfig {
  constructor(config) {
    this.id = config.id;
    this.name = config.name;
    this.subtitle = config.subtitle;
    this.lore = config.lore;
    this.scrollSpeed = config.scrollSpeed || 2.5;
    this.groundY = config.groundY || 522;
    this.ceilingY = config.ceilingY || 54;
    this.levelLength = config.levelLength || 2200;
    this.defaultEnemies = [...config.defaultEnemies];
    this.activeEnemies = [...config.defaultEnemies];
    this.palette = config.palette;
    this.portalAnchor = config.portalAnchor;
    this.entranceAnchor = config.entranceAnchor;
    this.sequentialNextId = config.sequentialNextId;
    this.thematicNextId = config.thematicNextId;
  }

  resetDefaults() {
    this.activeEnemies = [...this.defaultEnemies];
  }
}

const LEVEL_DEFINITIONS = [
  {
    id: 1,
    name: 'THE OUTDOORS',
    subtitle: 'Daytime Suburban Neighborhood',
    lore: 'Crisp daytime sky with wispy clouds, classic Colonial & cozy Cottage homes with warm glowing windows, organic green neighborhood trees, and a clean white picket fence casting soft shadows onto a rich lawn.',
    scrollSpeed: 12.5,
    groundY: 522,
    ceilingY: 54,
    levelLength: 10500,
    defaultEnemies: ['rat', 'dog', 'bird'],
    sequentialNextId: 2,
    thematicNextId: 3,
    portalAnchor: {
      type: 'basement_window',
      name: 'Open Basement Window & Manhole',
      yOffset: -36
    },
    entranceAnchor: {
      type: 'sky_swoop',
      name: 'Garden Fence Entry',
      spawnX: 160,
      spawnY: 220
    },
    palette: {
      skyTop: '#7EC8F8',
      skyBot: '#CBEBFF',
      trim: '#FFFFFF'
    }
  },
  {
    id: 2,
    name: 'THE BEDROOM',
    subtitle: 'Cozy Master Suite & Warm Lamps',
    lore: 'Soft pastel-cream walls, upper crown molding, low-profile cozy beds with warm glowing bedside lamps and indoor plants in the midground, and crisp white baseboards over honey-oak floorboards.',
    scrollSpeed: 12.75,
    groundY: 524,
    ceilingY: 56,
    levelLength: 11000,
    defaultEnemies: ['rat', 'human'],
    sequentialNextId: 3,
    thematicNextId: 6,
    portalAnchor: {
      type: 'open_doorway',
      name: 'Open Bedroom Doorway (To Hallway)',
      yOffset: -115
    },
    entranceAnchor: {
      type: 'window_sill',
      name: 'Cracked Bedroom Window',
      spawnX: 150,
      spawnY: 240
    },
    palette: {
      skyTop: '#F3EDE2',
      skyBot: '#E5DCCB',
      trim: '#FFFFFF'
    }
  },
  {
    id: 3,
    name: 'THE SEWER',
    subtitle: 'Subterranean Masonry Aqueduct',
    lore: 'Clean flat-shaded slate-teal masonry vaults, low-profile brick sluice arches with warm glowing pressure gauges and moss clusters, and a stone walkway curb with emerald water ripples.',
    scrollSpeed: 13.25,
    groundY: 520,
    ceilingY: 60,
    levelLength: 11250,
    defaultEnemies: ['rat', 'dog'],
    sequentialNextId: 4,
    thematicNextId: 4,
    portalAnchor: {
      type: 'sewer_pipe',
      name: 'Upward Ventilation Shaft Pipe',
      yOffset: -135
    },
    entranceAnchor: {
      type: 'ceiling_pipe',
      name: 'Dripping Ceiling Drain Pipe',
      spawnX: 170,
      spawnY: 115
    },
    palette: {
      skyTop: '#2B4249',
      skyBot: '#39565E',
      trim: '#628B78'
    }
  },
  {
    id: 4,
    name: 'THE ATTIC',
    subtitle: 'Sunlit Cedar Loft & Vintage Trunks',
    lore: 'Warm flat-shaded cedar loft with upper skylight beams, vintage brass steamer trunks and glowing Edison lanterns along the lower floor line, and wide-plank pine boards with soft cast shadows.',
    scrollSpeed: 13.5,
    groundY: 524,
    ceilingY: 58,
    levelLength: 11500,
    defaultEnemies: ['rat', 'bird'],
    sequentialNextId: 5,
    thematicNextId: 1,
    portalAnchor: {
      type: 'attic_vent',
      name: 'Open Ceiling Louver Vent / Window',
      yOffset: -330
    },
    entranceAnchor: {
      type: 'floor_hatch',
      name: 'Attic Trapdoor Hatch',
      spawnX: 165,
      spawnY: 360
    },
    palette: {
      skyTop: '#D9B894',
      skyBot: '#C8A27A',
      trim: '#8A5A36'
    }
  },
  {
    id: 5,
    name: 'THE BATHROOM',
    subtitle: 'Crisp Spa Porcelain & Aqua Tile',
    lore: 'Bright spa-aqua backdrop with an upper mosaic frieze, sleek clawfoot tubs and warm backlit vanity mirrors in the midground, and gleaming white subway-tile wainscoting over hex floor tiles.',
    scrollSpeed: 13.75,
    groundY: 526,
    ceilingY: 56,
    levelLength: 11500,
    defaultEnemies: ['child'],
    sequentialNextId: 6,
    thematicNextId: 3,
    portalAnchor: {
      type: 'shower_drain',
      name: 'Chrome Shower Drain on Tiled Floor',
      yOffset: -14
    },
    entranceAnchor: {
      type: 'vent_grate',
      name: 'Bathroom Exhaust Grate',
      spawnX: 160,
      spawnY: 165
    },
    palette: {
      skyTop: '#C4ECF7',
      skyBot: '#A8DFEE',
      trim: '#FFFFFF'
    }
  },
  {
    id: 6,
    name: 'THE HALLWAY',
    subtitle: 'Grand Manor Gallery Corridor',
    lore: 'Warm rose-terracotta gallery wall with upper cove molding, low mahogany console tables with glowing brass banker lamps and parlor palms, and crisp ivory wainscot paneling over herringbone parquet.',
    scrollSpeed: 14.25,
    groundY: 524,
    ceilingY: 56,
    levelLength: 12250,
    defaultEnemies: ['human', 'rat', 'dog'],
    sequentialNextId: 7,
    thematicNextId: 7,
    portalAnchor: {
      type: 'open_doorway',
      name: 'Swinging Kitchen Service Doorway',
      yOffset: -115
    },
    entranceAnchor: {
      type: 'door_transom',
      name: 'Bedroom Doorway Arch',
      spawnX: 165,
      spawnY: 250
    },
    palette: {
      skyTop: '#E8CFC8',
      skyBot: '#D8B7AE',
      trim: '#FDFBF7'
    }
  },
  {
    id: 7,
    name: 'THE KITCHEN (GAUNTLET)',
    subtitle: 'Gourmet Bistro & Marble Islands',
    lore: 'Crisp sage-slate bistro backdrop with upper copper pot racks, marble-topped chef islands and warm glowing retro ovens in the midground, and shaker toe-kick trim over checkered bistro tiles.',
    scrollSpeed: 15.0,
    groundY: 524,
    ceilingY: 56,
    levelLength: 13500,
    defaultEnemies: ['rat', 'dog', 'bird', 'human', 'child'],
    sequentialNextId: 1,
    thematicNextId: 1,
    portalAnchor: {
      type: 'basement_window',
      name: 'Open Kitchen Garden Window',
      yOffset: -230
    },
    entranceAnchor: {
      type: 'door_transom',
      name: 'Kitchen Swing Door',
      spawnX: 160,
      spawnY: 230
    },
    palette: {
      skyTop: '#DCE6E9',
      skyBot: '#C5D4D9',
      trim: '#FFFFFF'
    }
  }
];

/**
 * ============================================================================
 * PARALLAX ASSET PACK BUILDER (Vector Flat-Shaded 3-Layer Horizontal Strips)
 * ============================================================================
 * Generates and caches three 1600x600 seamless horizontal loop canvases per stage:
 * - layer1_bg:Opaque low-contrast sky/backdrop + upper atmospheric wisps
 * - layer2_mid: Transparent-alpha midground architecture & foliage (Y: 375..524)
 * - layer3_fg: Transparent-alpha foreground fence/baseboard & shadowed lawn/floor
 * Leaves the central horizontal third (Y: 190..375) 100% clutter-free!
 */
class ParallaxAssetPackBuilder {
  constructor() {
    this.tileWidth = 1600;
    this.tileHeight = 600;
    this.cache = new Map();
  }

  getStageLayers(levelConfig) {
    if (this.cache.has(levelConfig.id)) {
      return this.cache.get(levelConfig.id);
    }

    const bgCanvas = this.createOffscreenCanvas();
    const midCanvas = this.createOffscreenCanvas();
    const fgCanvas = this.createOffscreenCanvas();

    const bgCtx = bgCanvas.getContext('2d');
    const midCtx = midCanvas.getContext('2d');
    const fgCtx = fgCanvas.getContext('2d');

    switch (levelConfig.id) {
      case 1:
        this.buildStage1Outdoors(bgCtx, midCtx, fgCtx, levelConfig);
        break;
      case 2:
        this.buildStage2Bedroom(bgCtx, midCtx, fgCtx, levelConfig);
        break;
      case 3:
        this.buildStage3Sewer(bgCtx, midCtx, fgCtx, levelConfig);
        break;
      case 4:
        this.buildStage4Attic(bgCtx, midCtx, fgCtx, levelConfig);
        break;
      case 5:
        this.buildStage5Bathroom(bgCtx, midCtx, fgCtx, levelConfig);
        break;
      case 6:
        this.buildStage6Hallway(bgCtx, midCtx, fgCtx, levelConfig);
        break;
      case 7:
      default:
        this.buildStage7Kitchen(bgCtx, midCtx, fgCtx, levelConfig);
        break;
    }

    const pack = { bgCanvas, midCanvas, fgCanvas };
    this.cache.set(levelConfig.id, pack);
    return pack;
  }

  createOffscreenCanvas() {
    const c = document.createElement('canvas');
    c.width = this.tileWidth;
    c.height = this.tileHeight;
    return c;
  }

  // ==========================================================================
  // STAGE 1: THE OUTDOORS (Daytime Suburban Neighborhood)
  // ==========================================================================
  buildStage1Outdoors(bgCtx, midCtx, fgCtx, lvl) {
    const W = this.tileWidth;
    const groundY = lvl.groundY; // 522

    // ------------------------------------------------------------------------
    // 1. BACKGROUND LAYER (Clear day-sky blue + soft stylized wispy clouds)
    //    Central horizontal third (Y: 190..380) is 100% pure uncluttered sky!
    // ------------------------------------------------------------------------
    const skyGrad = bgCtx.createLinearGradient(0, 0, 0, groundY);
    skyGrad.addColorStop(0, '#74C0FC');
    skyGrad.addColorStop(0.55, '#A5D8FF');
    skyGrad.addColorStop(1, '#D0EBFF');
    bgCtx.fillStyle = skyGrad;
    bgCtx.fillRect(0, 0, W, this.tileHeight);

    // Subtle distant pastel horizon band at bottom of sky (below Y=410)
    bgCtx.fillStyle = '#B8E0D2';
    bgCtx.beginPath();
    bgCtx.moveTo(0, groundY);
    for (let x = 0; x <= W; x += 200) {
      const hillY = 428 + Math.sin((x / W) * Math.PI * 4) * 10;
      bgCtx.lineTo(x, hillY);
    }
    bgCtx.lineTo(W, groundY);
    bgCtx.closePath();
    bgCtx.fill();

    // Soft, stylized wispy vector clouds floating high in upper sky (Y: 72..172)
    const cloudSpecs = [
      { x: 140, y: 105, scale: 1.0 },
      { x: 480, y: 132, scale: 0.82 },
      { x: 860, y: 96, scale: 1.1 },
      { x: 1220, y: 126, scale: 0.9 },
      { x: 1510, y: 108, scale: 0.75 }
    ];
    for (const cl of cloudSpecs) {
      this.drawStylizedWispyCloud(bgCtx, cl.x, cl.y, cl.scale);
    }

    // Top ceiling border trim
    this.drawCleanCeilingTrim(bgCtx, lvl.ceilingY, '#4A90C2', '#FFFFFF');

    // ------------------------------------------------------------------------
    // 2. MIDGROUND LAYER (Transparent Alpha):
    //    Seamless, loopable row of Suburban Houses (Colonial & Cozy Cottages)
    //    interspersed with soft organic green neighborhood trees.
    //    Confined strictly below Y=372 so central third (190..372) is clear!
    // ------------------------------------------------------------------------
    // Continuous soft hedgerow base along the back lot line
    for (let hx = 0; hx <= W; hx += 80) {
      this.drawRoundedBush(midCtx, hx, groundY - 22, 52, 28, '#52B788', '#40916C');
    }

    // 4-module seamless repeating neighborhood block (each 400px wide => 1600px loop)
    for (let base = 0; base < W; base += 400) {
      const variant = (base / 400) % 2;

      // Left organic neighborhood tree
      this.drawOrganicTree(midCtx, base + 42, groundY - 24, 0.92, variant === 0 ? '#52B788' : '#74C69D', '#2D6A4F');

      if (variant === 0) {
        // Classic Colonial House (symmetrical facade, shutters, warm glowing windows)
        this.drawColonialHouse(midCtx, base + 88, groundY - 24, 152, 108, '#F8F9FA', '#457B9D', '#E63946');
      } else {
        // Cozy Craftsman Cottage (warm butter-yellow clapboard, stone chimney, gable porch)
        this.drawCozyCottage(midCtx, base + 86, groundY - 24, 156, 102, '#FFE8A3', '#BC6C25', '#6C757D');
      }

      // Mid-block organic shade tree
      this.drawOrganicTree(midCtx, base + 266, groundY - 24, 1.04, '#40916C', '#1B4332');

      // Secondary Charming Bungalow / Townhouse Cottage
      this.drawSuburbanBungalow(
        midCtx,
        base + 298,
        groundY - 24,
        92,
        88,
        variant === 0 ? '#E2ECE9' : '#FAD2E1',
        variant === 0 ? '#52796F' : '#9D4EDD'
      );
    }

    // ------------------------------------------------------------------------
    // 3. FOREGROUND LAYER (Behind Player Plane, Transparent Alpha):
    //    Clean white picket fence stretching across the bottom + rich green
    //    grass lawn texture underneath with soft ambient cast shadows.
    // ------------------------------------------------------------------------
    this.buildSuburbanPicketFenceAndLawn(fgCtx, W, groundY);
  }

  drawStylizedWispyCloud(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Subtle ambient underside shadow
    ctx.fillStyle = 'rgba(148, 210, 248, 0.55)';
    this.drawPill(ctx, -64, 8, 136, 18, 9);

    // Main crisp flat-shaded white cloud body
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    this.drawPill(ctx, -70, 0, 140, 22, 11);
    this.drawPill(ctx, -46, -14, 96, 22, 11);
    ctx.beginPath();
    ctx.arc(-18, -10, 20, 0, Math.PI * 2);
    ctx.arc(14, -14, 24, 0, Math.PI * 2);
    ctx.arc(42, -5, 16, 0, Math.PI * 2);
    ctx.fill();

    // Trailing wispy cloud tail
    this.drawPill(ctx, 56, 6, 38, 10, 5);
    this.drawPill(ctx, -94, 8, 32, 8, 4);
    ctx.restore();
  }

  drawOrganicTree(ctx, x, bottomY, scale, canopyLight, canopyShadow) {
    ctx.save();
    ctx.translate(x, bottomY);
    ctx.scale(scale, scale);

    // Ambient shadow on ground
    ctx.fillStyle = 'rgba(27, 67, 50, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 2, 34, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Smooth tapered vector tree trunk & branches
    ctx.fillStyle = '#6C4632';
    ctx.beginPath();
    ctx.moveTo(-7, 0);
    ctx.lineTo(-4, -58);
    ctx.lineTo(4, -58);
    ctx.lineTo(7, 0);
    ctx.closePath();
    ctx.fill();

    // Trunk shadow side
    ctx.fillStyle = '#4E3122';
    ctx.beginPath();
    ctx.moveTo(1, 0);
    ctx.lineTo(1, -58);
    ctx.lineTo(4, -58);
    ctx.lineTo(7, 0);
    ctx.closePath();
    ctx.fill();

    // Organic layered cartoon foliage puffs (shadow layer)
    ctx.fillStyle = canopyShadow;
    ctx.beginPath();
    ctx.arc(-20, -56, 24, 0, Math.PI * 2);
    ctx.arc(20, -54, 25, 0, Math.PI * 2);
    ctx.arc(0, -48, 26, 0, Math.PI * 2);
    ctx.arc(0, -82, 28, 0, Math.PI * 2);
    ctx.fill();

    // Main vibrant foliage puffs
    ctx.fillStyle = canopyLight;
    ctx.beginPath();
    ctx.arc(-18, -60, 22, 0, Math.PI * 2);
    ctx.arc(16, -60, 22, 0, Math.PI * 2);
    ctx.arc(-2, -84, 26, 0, Math.PI * 2);
    ctx.arc(-6, -54, 22, 0, Math.PI * 2);
    ctx.fill();

    // Sunlit top-left foliage highlight crescent
    ctx.fillStyle = '#95D5B2';
    ctx.beginPath();
    ctx.arc(-10, -90, 14, 0, Math.PI * 2);
    ctx.arc(-22, -68, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  drawColonialHouse(ctx, x, bottomY, w, h, wallColor, roofColor, doorColor) {
    ctx.save();
    ctx.translate(x, bottomY);

    // Chimney
    ctx.fillStyle = '#B55346';
    ctx.fillRect(w - 34, -h - 32, 18, 36);
    ctx.fillStyle = '#8F3D32';
    ctx.fillRect(w - 36, -h - 35, 22, 5);

    // Solid foundation base
    ctx.fillStyle = '#8D99AE';
    ctx.fillRect(-2, -12, w + 4, 12);

    // Main house body with subtle ambient drop shadow under roof eaves
    ctx.fillStyle = wallColor;
    ctx.fillRect(0, -h, w, h - 10);

    // Subtle horizontal clapboard vector lines
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.06)';
    ctx.lineWidth = 1.5;
    for (let ly = -22; ly > -h + 8; ly -= 10) {
      ctx.beginPath();
      ctx.moveTo(2, ly);
      ctx.lineTo(w - 2, ly);
      ctx.stroke();
    }

    // Eave ambient shadow strip
    ctx.fillStyle = 'rgba(20, 35, 60, 0.14)';
    ctx.fillRect(0, -h, w, 7);

    // Pitched Colonial Roof with clean white fascia trim
    ctx.fillStyle = roofColor;
    ctx.beginPath();
    ctx.moveTo(-10, -h + 2);
    ctx.lineTo(w * 0.5, -h - 34);
    ctx.lineTo(w + 10, -h + 2);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-10, -h + 2);
    ctx.lineTo(w * 0.5, -h - 34);
    ctx.lineTo(w + 10, -h + 2);
    ctx.closePath();
    ctx.stroke();

    // Warm Glowing Windows (Upper & Lower rows) with shutters
    const winCols = [22, w - 48];
    const winRows = [-h + 16, -54];
    for (const wx of winCols) {
      for (const wy of winRows) {
        this.drawWarmGlowingWindow(ctx, wx, wy, 26, 26, roofColor);
      }
    }

    // Center Colonial Pediment Entry Door
    const dx = w * 0.5 - 14;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(dx - 4, -48, 36, 38);
    ctx.fillStyle = doorColor;
    ctx.fillRect(dx, -44, 28, 34);
    // Warm transom fanlight above door
    ctx.fillStyle = '#FFE699';
    ctx.beginPath();
    ctx.arc(w * 0.5, -45, 11, Math.PI, 0);
    ctx.fill();

    ctx.restore();
  }

  drawCozyCottage(ctx, x, bottomY, w, h, wallColor, roofColor, stoneColor) {
    ctx.save();
    ctx.translate(x, bottomY);

    // Stone Chimney on left
    ctx.fillStyle = stoneColor;
    ctx.fillRect(14, -h - 30, 20, h + 30);

    // Main Cottage Wall
    ctx.fillStyle = wallColor;
    ctx.fillRect(0, -h, w, h);

    // Eave shadow
    ctx.fillStyle = 'rgba(60, 35, 10, 0.14)';
    ctx.fillRect(0, -h, w, 7);

    // Cozy Gabled Roof
    ctx.fillStyle = roofColor;
    ctx.beginPath();
    ctx.moveTo(-12, -h + 3);
    ctx.lineTo(w * 0.5, -h - 32);
    ctx.lineTo(w + 12, -h + 3);
    ctx.closePath();
    ctx.fill();

    // Front Gable Accent Peak
    ctx.fillStyle = '#F4D37E';
    ctx.beginPath();
    ctx.moveTo(w * 0.35, -h + 3);
    ctx.lineTo(w * 0.65, -h - 22);
    ctx.lineTo(w * 0.92, -h + 3);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Warm Glowing Cottage Windows
    this.drawWarmGlowingWindow(ctx, 22, -62, 34, 30, '#588157');
    this.drawWarmGlowingWindow(ctx, w - 52, -62, 32, 30, '#588157');

    // Arched Wooden Cottage Door
    ctx.fillStyle = '#7F4F24';
    this.drawRoundedRect(ctx, w * 0.5 - 12, -46, 24, 46, 10);
    ctx.fillStyle = '#FFE58F';
    ctx.beginPath();
    ctx.arc(w * 0.5, -32, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  drawSuburbanBungalow(ctx, x, bottomY, w, h, wallColor, roofColor) {
    ctx.save();
    ctx.translate(x, bottomY);

    ctx.fillStyle = wallColor;
    ctx.fillRect(0, -h, w, h);

    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.fillRect(0, -h, w, 6);

    ctx.fillStyle = roofColor;
    ctx.beginPath();
    ctx.moveTo(-8, -h + 2);
    ctx.lineTo(w * 0.5, -h - 26);
    ctx.lineTo(w + 8, -h + 2);
    ctx.closePath();
    ctx.fill();

    this.drawWarmGlowingWindow(ctx, 16, -56, 26, 26, roofColor);
    this.drawWarmGlowingWindow(ctx, w - 42, -56, 26, 26, roofColor);

    ctx.restore();
  }

  drawWarmGlowingWindow(ctx, x, y, w, h, shutterColor) {
    ctx.save();
    // Soft exterior warm bloom halo
    const glow = ctx.createRadialGradient(x + w * 0.5, y + h * 0.5, 2, x + w * 0.5, y + h * 0.5, w * 0.95);
    glow.addColorStop(0, 'rgba(255, 230, 128, 0.42)');
    glow.addColorStop(1, 'rgba(255, 230, 128, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 10, y - 10, w + 20, h + 20);

    // Side shutters
    ctx.fillStyle = shutterColor;
    ctx.fillRect(x - 6, y + 1, 5, h - 2);
    ctx.fillRect(x + w + 1, y + 1, 5, h - 2);

    // Crisp white window frame
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x - 2, y - 2, w + 4, h + 4);

    // Warm interior golden glow
    const winGrad = ctx.createLinearGradient(x, y, x, y + h);
    winGrad.addColorStop(0, '#FFF6CC');
    winGrad.addColorStop(1, '#FFD166');
    ctx.fillStyle = winGrad;
    ctx.fillRect(x, y, w, h);

    // Window muntin crossbars
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(x + w * 0.5 - 1, y, 2, h);
    ctx.fillRect(x, y + h * 0.5 - 1, w, 2);
    ctx.restore();
  }

  buildSuburbanPicketFenceAndLawn(fgCtx, W, groundY) {
    const fenceHeight = 56;
    const picketSpacing = 25; // Divides 1600px cleanly (1600 / 25 = 64 pickets)

    // 1. Soft Cast Shadow from fence onto the lawn
    fgCtx.fillStyle = 'rgba(20, 60, 35, 0.22)';
    fgCtx.fillRect(0, groundY - 4, W, 14);

    // 2. Horizontal Fence Rails (with subtle bottom shadow)
    fgCtx.fillStyle = '#D8E2EC';
    fgCtx.fillRect(0, groundY - fenceHeight + 16, W, 8);
    fgCtx.fillRect(0, groundY - 16, W, 8);
    fgCtx.fillStyle = '#FFFFFF';
    fgCtx.fillRect(0, groundY - fenceHeight + 14, W, 6);
    fgCtx.fillRect(0, groundY - 18, W, 6);

    // 3. Crisp White Pointed Pickets (Seamless 25px period)
    for (let px = 0; px < W; px += picketSpacing) {
      const pw = 15;
      const topY = groundY - fenceHeight;

      // Subtle right-edge ambient shadow on each picket
      fgCtx.fillStyle = '#CFDCE8';
      fgCtx.fillRect(px + 2, topY + 10, pw, fenceHeight - 10);

      // Main crisp white picket body & pointed tip
      fgCtx.fillStyle = '#FFFFFF';
      fgCtx.beginPath();
      fgCtx.moveTo(px, groundY);
      fgCtx.lineTo(px, topY + 10);
      fgCtx.lineTo(px + pw * 0.5, topY);
      fgCtx.lineTo(px + pw, topY + 10);
      fgCtx.lineTo(px + pw, groundY);
      fgCtx.closePath();
      fgCtx.fill();

      // Subtle clean outline
      fgCtx.strokeStyle = '#B8C7D6';
      fgCtx.lineWidth = 1;
      fgCtx.stroke();
    }

    // 4. Rich Multi-Layered Green Grass Lawn Underneath
    // Top vibrant emerald grass verge
    fgCtx.fillStyle = '#40916C';
    fgCtx.fillRect(0, groundY - 3, W, 14);

    // Individual crisp vector grass tufts overlapping the bottom of the pickets
    fgCtx.fillStyle = '#52B788';
    for (let gx = 0; gx < W; gx += 16) {
      fgCtx.beginPath();
      fgCtx.moveTo(gx, groundY + 4);
      fgCtx.lineTo(gx + 5, groundY - 7);
      fgCtx.lineTo(gx + 10, groundY + 4);
      fgCtx.lineTo(gx + 14, groundY - 5);
      fgCtx.lineTo(gx + 18, groundY + 4);
      fgCtx.closePath();
      fgCtx.fill();
    }

    // Sunlit lawn stripe & deeper shadowed foreground turf
    fgCtx.fillStyle = '#52B788';
    fgCtx.fillRect(0, groundY + 8, W, 22);
    fgCtx.fillStyle = '#2D6A4F';
    fgCtx.fillRect(0, groundY + 30, W, 24);
    fgCtx.fillStyle = '#1B4332';
    fgCtx.fillRect(0, groundY + 54, W, 600 - (groundY + 54));

    // Soft cast tree/house shadow ellipses across the lawn
    fgCtx.fillStyle = 'rgba(15, 45, 30, 0.24)';
    for (let sx = 80; sx < W; sx += 200) {
      fgCtx.beginPath();
      fgCtx.ellipse(sx, groundY + 26, 68, 12, 0, 0, Math.PI * 2);
      fgCtx.fill();
    }
  }

  // ==========================================================================
  // STAGE 2: THE BEDROOM (Cozy Master Suite — 3 Isolated Horizontal Strips)
  // ==========================================================================
  buildStage2Bedroom(bgCtx, midCtx, fgCtx, lvl) {
    const W = this.tileWidth;
    const groundY = lvl.groundY;

    // 1. BACKGROUND: Warm pastel-cream wall + upper crown molding frieze (Central third clear)
    const wallGrad = bgCtx.createLinearGradient(0, 0, 0, groundY);
    wallGrad.addColorStop(0, '#F4EFE6');
    wallGrad.addColorStop(1, '#E6DEC8');
    bgCtx.fillStyle = wallGrad;
    bgCtx.fillRect(0, 0, W, this.tileHeight);

    // Subtle low-contrast vertical wallpaper stripes
    bgCtx.fillStyle = 'rgba(210, 195, 170, 0.22)';
    for (let x = 0; x < W; x += 40) {
      bgCtx.fillRect(x, lvl.ceilingY, 18, groundY - lvl.ceilingY);
    }
    // Upper picture-rail trim at Y=155 (keeps Y: 185..390 100% clear)
    bgCtx.fillStyle = '#D8CCB8';
    bgCtx.fillRect(0, 152, W, 5);
    this.drawCleanCeilingTrim(bgCtx, lvl.ceilingY, '#8D6E63', '#FFFFFF');

    // 2. MIDGROUND (Transparent Alpha): Low-profile cozy beds, glowing nightstands, plants (Y: 392..524)
    for (let base = 0; base < W; base += 400) {
      // Cozy Bed with wooden headboard & pastel duvet (stays below Y=396)
      midCtx.fillStyle = '#6D4C41';
      this.drawRoundedRect(midCtx, base + 36, groundY - 118, 156, 118, 8);
      midCtx.fillStyle = '#F8F9FA';
      this.drawRoundedRect(midCtx, base + 48, groundY - 86, 60, 24, 6);
      this.drawRoundedRect(midCtx, base + 118, groundY - 86, 60, 24, 6);
      midCtx.fillStyle = '#E07A5F';
      this.drawRoundedRect(midCtx, base + 40, groundY - 68, 148, 56, 6);

      // Nightstand with Warm Glowing Bedside Lamp
      midCtx.fillStyle = '#5D4037';
      midCtx.fillRect(base + 218, groundY - 64, 54, 64);
      const glow = midCtx.createRadialGradient(base + 245, groundY - 96, 4, base + 245, groundY - 96, 54);
      glow.addColorStop(0, 'rgba(255, 225, 130, 0.55)');
      glow.addColorStop(1, 'rgba(255, 225, 130, 0)');
      midCtx.fillStyle = glow;
      midCtx.beginPath();
      midCtx.arc(base + 245, groundY - 96, 54, 0, Math.PI * 2);
      midCtx.fill();
      midCtx.fillStyle = '#FFE599';
      this.drawRoundedRect(midCtx, base + 227, groundY - 112, 36, 28, 5);
      midCtx.fillStyle = '#D4A373';
      midCtx.fillRect(base + 241, groundY - 84, 8, 20);

      // Low Bookshelf & Potted Monstera Plant
      midCtx.fillStyle = '#795548';
      midCtx.fillRect(base + 296, groundY - 84, 86, 84);
      midCtx.fillStyle = '#52B788';
      midCtx.beginPath();
      midCtx.arc(base + 338, groundY - 102, 20, 0, Math.PI * 2);
      midCtx.fill();
    }

    // 3. FOREGROUND (Transparent Alpha): White sculpted baseboard + honey-oak floor + soft rug shadows
    this.buildInteriorBaseboardAndFloor(fgCtx, W, groundY, '#FFFFFF', '#C68B59', '#9C6644', '#E07A5F');
  }

  // ==========================================================================
  // STAGE 3: THE SEWER (Subterranean Masonry Aqueduct — 3 Isolated Strips)
  // ==========================================================================
  buildStage3Sewer(bgCtx, midCtx, fgCtx, lvl) {
    const W = this.tileWidth;
    const groundY = lvl.groundY;

    // 1. BACKGROUND: Clean flat-shaded slate-teal masonry backdrop
    const bgGrad = bgCtx.createLinearGradient(0, 0, 0, groundY);
    bgGrad.addColorStop(0, '#263B40');
    bgGrad.addColorStop(1, '#354F52');
    bgCtx.fillStyle = bgGrad;
    bgCtx.fillRect(0, 0, W, this.tileHeight);

    // Subtle upper arch header band (Y: 60..165), keeping central third clear
    bgCtx.fillStyle = 'rgba(20, 32, 36, 0.35)';
    bgCtx.fillRect(0, lvl.ceilingY, W, 92);
    this.drawCleanCeilingTrim(bgCtx, lvl.ceilingY, '#1B2A2F', '#52B788');

    // 2. MIDGROUND (Transparent Alpha): Low brick aqueduct arches, pipes & glowing gauges (Y: 390..520)
    for (let base = 0; base < W; base += 400) {
      // Lower Masonry Arch Tunnel
      midCtx.fillStyle = '#1D2D30';
      this.drawRoundedRect(midCtx, base + 40, groundY - 115, 110, 115, 45);
      // Warm glowing pressure gauge on pipe junction
      midCtx.fillStyle = '#4A6B5D';
      midCtx.fillRect(base + 185, groundY - 78, 120, 32);
      midCtx.fillStyle = '#FFE169';
      midCtx.beginPath();
      midCtx.arc(base + 245, groundY - 96, 14, 0, Math.PI * 2);
      midCtx.fill();
      // Organic moss cluster
      this.drawRoundedBush(midCtx, base + 340, groundY - 18, 48, 26, '#52B788', '#2D6A4F');
    }

    // 3. FOREGROUND (Transparent Alpha): Stone curb, low safety rail & emerald canal ripples
    fgCtx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    fgCtx.fillRect(0, groundY - 4, W, 12);

    // Low iron pipe railing (Y: 480..520)
    fgCtx.fillStyle = '#748CAB';
    fgCtx.fillRect(0, groundY - 38, W, 6);
    for (let rx = 0; rx < W; rx += 80) {
      fgCtx.fillRect(rx + 12, groundY - 38, 6, 38);
    }

    // Stone walkway curb & emerald water channel
    fgCtx.fillStyle = '#8D99AE';
    fgCtx.fillRect(0, groundY - 4, W, 16);
    fgCtx.fillStyle = '#2A9D8F';
    fgCtx.fillRect(0, groundY + 12, W, 32);
    fgCtx.fillStyle = '#1D6B62';
    fgCtx.fillRect(0, groundY + 44, W, 600 - (groundY + 44));

    // Stylized vector water ripple highlights
    fgCtx.fillStyle = 'rgba(168, 240, 220, 0.5)';
    for (let wx = 20; wx < W; wx += 100) {
      this.drawPill(fgCtx, wx, groundY + 24, 48, 6, 3);
    }
  }

  // ==========================================================================
  // STAGE 4: THE ATTIC (Sunlit Cedar Loft — 3 Isolated Horizontal Strips)
  // ==========================================================================
  buildStage4Attic(bgCtx, midCtx, fgCtx, lvl) {
    const W = this.tileWidth;
    const groundY = lvl.groundY;

    // 1. BACKGROUND: Warm cedar wall + upper skylight sunbeams (Central third clear)
    const grad = bgCtx.createLinearGradient(0, 0, 0, groundY);
    grad.addColorStop(0, '#E6CCB2');
    grad.addColorStop(1, '#DDB892');
    bgCtx.fillStyle = grad;
    bgCtx.fillRect(0, 0, W, this.tileHeight);

    // Upper rafter beam & soft skylight glow in top band (Y: 58..175)
    bgCtx.fillStyle = 'rgba(255, 248, 220, 0.35)';
    for (let sx = 100; sx < W; sx += 400) {
      bgCtx.beginPath();
      bgCtx.moveTo(sx, lvl.ceilingY);
      bgCtx.lineTo(sx + 90, lvl.ceilingY);
      bgCtx.lineTo(sx + 140, 175);
      bgCtx.lineTo(sx - 20, 175);
      bgCtx.closePath();
      bgCtx.fill();
    }
    this.drawCleanCeilingTrim(bgCtx, lvl.ceilingY, '#7F5539', '#B08968');

    // 2. MIDGROUND (Transparent Alpha): Vintage trunks, boxes & warm lanterns (Y: 396..524)
    for (let base = 0; base < W; base += 400) {
      // Vintage Steamer Trunk with brass trim
      midCtx.fillStyle = '#7F5539';
      this.drawRoundedRect(midCtx, base + 45, groundY - 78, 112, 78, 6);
      midCtx.fillStyle = '#F4A261';
      midCtx.fillRect(base + 45, groundY - 46, 112, 6);

      // Stacked Archive Boxes
      midCtx.fillStyle = '#B08968';
      this.drawRoundedRect(midCtx, base + 185, groundY - 64, 74, 64, 4);
      midCtx.fillStyle = '#C89F7B';
      this.drawRoundedRect(midCtx, base + 195, groundY - 108, 54, 44, 4);

      // Warm Glowing Lantern on Low Stool
      midCtx.fillStyle = '#FFE169';
      midCtx.beginPath();
      midCtx.arc(base + 320, groundY - 68, 16, 0, Math.PI * 2);
      midCtx.fill();
      midCtx.fillStyle = '#6C4632';
      midCtx.fillRect(base + 302, groundY - 50, 36, 50);
    }

    // 3. FOREGROUND (Transparent Alpha): Pine baseboard & wide-plank attic floorboards
    this.buildInteriorBaseboardAndFloor(fgCtx, W, groundY, '#9C6644', '#B08968', '#7F5539', '#E76F51');
  }

  // ==========================================================================
  // STAGE 5: THE BATHROOM (Modern Spa Porcelain — 3 Isolated Horizontal Strips)
  // ==========================================================================
  buildStage5Bathroom(bgCtx, midCtx, fgCtx, lvl) {
    const W = this.tileWidth;
    const groundY = lvl.groundY;

    // 1. BACKGROUND: Clean powder-aqua spa backdrop + upper mosaic border (Central third clear)
    const grad = bgCtx.createLinearGradient(0, 0, 0, groundY);
    grad.addColorStop(0, '#CAF0F8');
    grad.addColorStop(1, '#ADE8F4');
    bgCtx.fillStyle = grad;
    bgCtx.fillRect(0, 0, W, this.tileHeight);

    bgCtx.fillStyle = '#48CAE4';
    bgCtx.fillRect(0, 142, W, 8);
    this.drawCleanCeilingTrim(bgCtx, lvl.ceilingY, '#0096C7', '#FFFFFF');

    // 2. MIDGROUND (Transparent Alpha): Clawfoot bathtubs, pedestal basins & warm sconces (Y: 392..526)
    for (let base = 0; base < W; base += 400) {
      // Sleek White Clawfoot Bathtub
      midCtx.fillStyle = '#FFFFFF';
      this.drawRoundedRect(midCtx, base + 40, groundY - 82, 168, 74, 18);
      midCtx.fillStyle = '#90E0EF';
      this.drawRoundedRect(midCtx, base + 34, groundY - 88, 180, 12, 6);
      midCtx.fillStyle = '#FFB703';
      midCtx.fillRect(base + 56, groundY - 10, 16, 10);
      midCtx.fillRect(base + 176, groundY - 10, 16, 10);

      // Porcelain Pedestal Sink & Warm Glowing Sconce
      midCtx.fillStyle = '#FFFFFF';
      this.drawRoundedRect(midCtx, base + 260, groundY - 96, 86, 24, 8);
      midCtx.fillRect(base + 288, groundY - 72, 30, 72);
      midCtx.fillStyle = '#FFE58F';
      midCtx.beginPath();
      midCtx.arc(base + 303, groundY - 114, 12, 0, Math.PI * 2);
      midCtx.fill();
    }

    // 3. FOREGROUND (Transparent Alpha): White subway-tile wainscoting & hex porcelain floor
    this.buildInteriorBaseboardAndFloor(fgCtx, W, groundY, '#FFFFFF', '#E0FBFC', '#98C1D9', '#48CAE4');
  }

  // ==========================================================================
  // STAGE 6: THE HALLWAY (Grand Manor Corridor — 3 Isolated Horizontal Strips)
  // ==========================================================================
  buildStage6Hallway(bgCtx, midCtx, fgCtx, lvl) {
    const W = this.tileWidth;
    const groundY = lvl.groundY;

    // 1. BACKGROUND: Warm rose-terracotta gallery wall (Central third clear)
    const grad = bgCtx.createLinearGradient(0, 0, 0, groundY);
    grad.addColorStop(0, '#F2D7EE');
    grad.addColorStop(1, '#E5C1CD');
    bgCtx.fillStyle = grad;
    bgCtx.fillRect(0, 0, W, this.tileHeight);
    this.drawCleanCeilingTrim(bgCtx, lvl.ceilingY, '#6D597A', '#FFFFFF');

    // 2. MIDGROUND (Transparent Alpha): Console tables, glowing banker lamps & benches (Y: 394..524)
    for (let base = 0; base < W; base += 400) {
      // Mahogany Console Table
      midCtx.fillStyle = '#6D4C41';
      midCtx.fillRect(base + 48, groundY - 78, 124, 14);
      midCtx.fillRect(base + 56, groundY - 64, 12, 64);
      midCtx.fillRect(base + 152, groundY - 64, 12, 64);

      // Warm Glowing Banker Lamp
      midCtx.fillStyle = '#FFE169';
      this.drawRoundedRect(midCtx, base + 92, groundY - 108, 36, 20, 6);
      midCtx.fillStyle = '#D4AF37';
      midCtx.fillRect(base + 106, groundY - 88, 8, 12);

      // Velvet Hall Bench & Potted Palm
      midCtx.fillStyle = '#B56576';
      this.drawRoundedRect(midCtx, base + 220, groundY - 56, 110, 32, 8);
      midCtx.fillStyle = '#4E342E';
      midCtx.fillRect(base + 230, groundY - 24, 10, 24);
      midCtx.fillRect(base + 310, groundY - 24, 10, 24);
      this.drawRoundedBush(midCtx, base + 365, groundY - 26, 42, 48, '#52B788', '#2D6A4F');
    }

    // 3. FOREGROUND (Transparent Alpha): Ivory wainscot baseboard & herringbone parquet + runner
    this.buildInteriorBaseboardAndFloor(fgCtx, W, groundY, '#FDFBF7', '#C68B59', '#8D5B4C', '#B56576');
  }

  // ==========================================================================
  // STAGE 7: THE KITCHEN (Gourmet Bistro Gauntlet — 3 Isolated Strips)
  // ==========================================================================
  buildStage7Kitchen(bgCtx, midCtx, fgCtx, lvl) {
    const W = this.tileWidth;
    const groundY = lvl.groundY;

    // 1. BACKGROUND: Clean warm-sage bistro wall (Central third clear)
    const grad = bgCtx.createLinearGradient(0, 0, 0, groundY);
    grad.addColorStop(0, '#E8F1F2');
    grad.addColorStop(1, '#CFE0E3');
    bgCtx.fillStyle = grad;
    bgCtx.fillRect(0, 0, W, this.tileHeight);
    this.drawCleanCeilingTrim(bgCtx, lvl.ceilingY, '#457B9D', '#FFFFFF');

    // 2. MIDGROUND (Transparent Alpha): Marble chef islands & warm glowing retro ovens (Y: 392..524)
    for (let base = 0; base < W; base += 400) {
      // Shaker Chef Island with Marble Countertop
      midCtx.fillStyle = '#457B9D';
      midCtx.fillRect(base + 36, groundY - 96, 176, 96);
      midCtx.fillStyle = '#FFFFFF';
      this.drawRoundedRect(midCtx, base + 28, groundY - 108, 192, 14, 4);

      // Retro Oven with Warm Glowing Window
      midCtx.fillStyle = '#E63946';
      this.drawRoundedRect(midCtx, base + 246, groundY - 104, 114, 104, 6);
      this.drawWarmGlowingWindow(midCtx, base + 266, groundY - 76, 74, 44, '#1D3557');
    }

    // 3. FOREGROUND (Transparent Alpha): Crisp toe-kick molding & bistro floor with cast shadows
    this.buildInteriorBaseboardAndFloor(fgCtx, W, groundY, '#FFFFFF', '#D8E2DC', '#9DB4C0', '#457B9D');
  }

  // ==========================================================================
  // SHARED VECTOR FLAT-SHADING HELPERS
  // ==========================================================================
  drawCleanCeilingTrim(ctx, ceilingY, upperColor, trimColor) {
    ctx.fillStyle = upperColor;
    ctx.fillRect(0, 0, this.tileWidth, ceilingY);
    ctx.fillStyle = trimColor;
    ctx.fillRect(0, ceilingY - 5, this.tileWidth, 5);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, ceilingY, this.tileWidth, 6);
  }

  buildInteriorBaseboardAndFloor(fgCtx, W, groundY, baseboardCol, floorLightCol, floorDarkCol, rugAccentCol) {
    // Crisp sculpted baseboard molding behind player plane
    fgCtx.fillStyle = 'rgba(0, 0, 0, 0.14)';
    fgCtx.fillRect(0, groundY - 26, W, 4);
    fgCtx.fillStyle = baseboardCol;
    fgCtx.fillRect(0, groundY - 22, W, 22);

    // Rich layered floor surface
    fgCtx.fillStyle = floorLightCol;
    fgCtx.fillRect(0, groundY, W, 28);
    fgCtx.fillStyle = floorDarkCol;
    fgCtx.fillRect(0, groundY + 28, W, 600 - (groundY + 28));

    // Seamless plank / tile joints (divides 1600px by 80px)
    fgCtx.fillStyle = 'rgba(0, 0, 0, 0.14)';
    for (let tx = 0; tx < W; tx += 80) {
      fgCtx.fillRect(tx, groundY, 3, 80);
    }

    // Woven runner rug & soft ambient cast shadows across the floor
    for (let rx = 60; rx < W; rx += 400) {
      fgCtx.fillStyle = 'rgba(0, 0, 0, 0.18)';
      fgCtx.beginPath();
      fgCtx.ellipse(rx + 120, groundY + 18, 135, 10, 0, 0, Math.PI * 2);
      fgCtx.fill();

      fgCtx.fillStyle = rugAccentCol;
      this.drawRoundedRect(fgCtx, rx + 20, groundY + 10, 200, 18, 5);
    }
  }

  drawRoundedBush(ctx, x, bottomY, rx, ry, lightCol, darkCol) {
    ctx.save();
    ctx.fillStyle = darkCol;
    ctx.beginPath();
    ctx.ellipse(x + 4, bottomY, rx, ry, 0, Math.PI, 0);
    ctx.fill();

    ctx.fillStyle = lightCol;
    ctx.beginPath();
    ctx.ellipse(x, bottomY, rx * 0.92, ry * 0.92, 0, Math.PI, 0);
    ctx.fill();
    ctx.restore();
  }

  drawPill(ctx, x, y, w, h, r) {
    this.drawRoundedRect(ctx, x, y, w, h, r);
  }

  drawRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
  }
}

class LevelManager {
  constructor() {
    this.levels = LEVEL_DEFINITIONS.map((def) => new LevelConfig(def));
    this.currentLevelIndex = 0;
    this.routingMode = 'sequential';

    this.assetPackBuilder = new ParallaxAssetPackBuilder();

    this.scrollOffset = 0;
    this.distanceTraveled = 0;
    this.portal = null;
    this.entranceEffectTimer = 0;

    this.transitionState = null;
    this.transitionTimer = 0;
    this.transitionMaxTimer = 46;
    this.portalScreenPos = { x: 640, y: 360 };
    this.pendingNextLevelIndex = 0;
  }

  get currentLevel() {
    return this.levels[this.currentLevelIndex];
  }

  getLevelById(id) {
    return this.levels.find((l) => l.id === id) || this.levels[0];
  }

  loadLevel(index, triggerEntranceAnim = true) {
    this.currentLevelIndex = ((index % this.levels.length) + this.levels.length) % this.levels.length;
    this.scrollOffset = 0;
    this.distanceTraveled = 0;
    this.portal = null;
    this.entranceEffectTimer = triggerEntranceAnim ? 55 : 0;
    // Pre-warm the 3 parallax layer strips for the loaded stage
    this.assetPackBuilder.getStageLayers(this.currentLevel);
  }

  spawnPortalIfNeeded() {
    const lvl = this.currentLevel;
    if (this.distanceTraveled >= lvl.levelLength && !this.portal) {
      const nextId = this.routingMode === 'thematic' ? lvl.thematicNextId : lvl.sequentialNextId;
      const nextLvl = this.getLevelById(nextId);
      const anchor = lvl.portalAnchor;

      this.portal = {
        x: 860,
        y: lvl.groundY + anchor.yOffset,
        radius: 42,
        type: anchor.type,
        name: anchor.name,
        targetLevelName: `LVL ${nextLvl.id}: ${nextLvl.name}`,
        targetLevelIndex: nextLvl.id - 1,
        animPhase: 0
      };
    }
  }

  update(dtFactor, fly, onLevelChangedCallback, scrollSpeedOverride = null) {
    const lvl = this.currentLevel;

    if (this.transitionState === 'SUCK_IN') {
      this.transitionTimer += dtFactor;
      const progress = Math.min(1, this.transitionTimer / this.transitionMaxTimer);

      const angle = progress * Math.PI * 5;
      const spiralRadius = (1 - progress) * 48;
      const targetX = this.portalScreenPos.x + Math.cos(angle) * spiralRadius;
      const targetY = this.portalScreenPos.y + Math.sin(angle) * spiralRadius;
      fly.x += (targetX - fly.x) * 0.28 * dtFactor;
      fly.y += (targetY - fly.y) * 0.28 * dtFactor;
      fly.tiltAngle += 0.25 * dtFactor;
      fly.wingPhase += 2.2 * dtFactor;

      if (this.transitionTimer >= this.transitionMaxTimer) {
        this.loadLevel(this.pendingNextLevelIndex, true);
        const newLvl = this.currentLevel;
        fly.x = newLvl.entranceAnchor.spawnX;
        fly.y = newLvl.entranceAnchor.spawnY;
        fly.vx = 2.5;
        fly.vy = newLvl.entranceAnchor.type === 'ceiling_pipe' ? 3.8 : -1.5;
        fly.tiltAngle = 0;
        fly.invincibleFrames = 65;
        fly.energy = Math.min(100, fly.energy + 20);

        this.transitionState = 'EMERGE';
        this.transitionTimer = 0;
        this.transitionMaxTimer = 38;
        if (window.soundEngine) window.soundEngine.playPortalEmerge();
        if (onLevelChangedCallback) onLevelChangedCallback(newLvl);
      }
      return true;
    }

    if (this.transitionState === 'EMERGE') {
      this.transitionTimer += dtFactor;
      if (this.transitionTimer >= this.transitionMaxTimer) {
        this.transitionState = null;
      }
    }

    const speed = scrollSpeedOverride !== null ? scrollSpeedOverride : lvl.scrollSpeed;
    this.scrollOffset += speed * dtFactor;
    this.distanceTraveled += speed * dtFactor;

    if (this.entranceEffectTimer > 0) {
      this.entranceEffectTimer = Math.max(0, this.entranceEffectTimer - dtFactor);
    }

    this.spawnPortalIfNeeded();

    if (this.portal) {
      this.portal.x -= speed * dtFactor;
      this.portal.animPhase += 0.12 * dtFactor;

      const distToPortal = Math.hypot(fly.x - this.portal.x, fly.y - this.portal.y);
      if (distToPortal < this.portal.radius + fly.radius + 14 && !fly.dead) {
        this.transitionState = 'SUCK_IN';
        this.transitionTimer = 0;
        this.transitionMaxTimer = 44;
        this.portalScreenPos = { x: this.portal.x, y: this.portal.y };
        this.pendingNextLevelIndex = this.portal.targetLevelIndex;
        if (window.soundEngine) window.soundEngine.playPortalEnter();
        return true;
      }

      if (this.portal.x < -90) {
        this.portal.x = 880;
      }
    }

    return false;
  }

  /**
   * Renders the 3 Seamless Horizontal Parallax Layers (Background, Midground, Foreground)
   * plus the physical in-world entrance & exit portals.
   */
  drawBackground(ctx) {
    const lvl = this.currentLevel;
    const layers = this.assetPackBuilder.getStageLayers(lvl);
    const tileW = this.assetPackBuilder.tileWidth;

    // 1. LAYER 1 — BACKGROUND LAYER (0.15x Parallax, Seamless Loop)
    const bgX = -((this.scrollOffset * 0.15) % tileW);
    ctx.drawImage(layers.bgCanvas, bgX, 0);
    if (bgX + tileW < 800) {
      ctx.drawImage(layers.bgCanvas, bgX + tileW, 0);
    }

    // 2. LAYER 2 — MIDGROUND LAYER (0.45x Parallax, Isolated on Transparent Alpha)
    const midX = -((this.scrollOffset * 0.45) % tileW);
    ctx.drawImage(layers.midCanvas, midX, 0);
    if (midX + tileW < 800) {
      ctx.drawImage(layers.midCanvas, midX + tileW, 0);
    }

    // 3. LAYER 3 — FOREGROUND LAYER (0.82x Parallax, Behind Player Plane, Transparent Alpha)
    const fgX = -((this.scrollOffset * 0.82) % tileW);
    ctx.drawImage(layers.fgCanvas, fgX, 0);
    if (fgX + tileW < 800) {
      ctx.drawImage(layers.fgCanvas, fgX + tileW, 0);
    }

    // 4. Entrance Anchor
    if (this.entranceEffectTimer > 0) {
      this.drawEntranceAnchor(ctx, lvl);
    }

    // 5. Physical In-World Exit Portal
    if (this.portal) {
      this.drawPortal(ctx, this.portal, lvl);
    }
  }

  drawEntranceAnchor(ctx, lvl) {
    const anchor = lvl.entranceAnchor;
    ctx.save();
    if (anchor.type === 'ceiling_pipe') {
      ctx.fillStyle = '#2E6F40';
      ctx.fillRect(anchor.spawnX - 28, lvl.ceilingY - 4, 56, 42);
      ctx.fillStyle = '#52D669';
      ctx.fillRect(anchor.spawnX - 34, lvl.ceilingY + 30, 68, 10);
    } else {
      const alpha = this.entranceEffectTimer / 55;
      ctx.strokeStyle = `rgba(56, 214, 255, ${alpha * 0.75})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(anchor.spawnX, anchor.spawnY, 28 + (1 - alpha) * 20, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawPortal(ctx, portal) {
    const px = Math.round(portal.x);
    const py = Math.round(portal.y);

    ctx.save();
    ctx.translate(px, py);

    if (portal.type === 'shower_drain') {
      ctx.fillStyle = '#78909C';
      ctx.fillRect(-46, -6, 92, 18);
      ctx.fillStyle = '#ECEFF1';
      ctx.fillRect(-42, -4, 84, 12);
      ctx.fillStyle = '#0D1B24';
      ctx.fillRect(-34, -2, 68, 8);
      ctx.fillStyle = '#B0BEC5';
      for (let gx = -26; gx <= 26; gx += 10) {
        ctx.fillRect(gx, -2, 4, 8);
      }
    } else if (portal.type === 'open_doorway') {
      ctx.fillStyle = '#4A2C14';
      ctx.fillRect(-44, -95, 88, 210);
      ctx.fillStyle = '#0B0F1A';
      ctx.fillRect(-36, -87, 72, 202);
    } else if (portal.type === 'attic_vent') {
      ctx.fillStyle = '#5C4028';
      ctx.fillRect(-44, -44, 88, 88);
      ctx.fillStyle = '#68B5FF';
      ctx.fillRect(-36, -36, 72, 72);
    } else if (portal.type === 'sewer_pipe') {
      ctx.fillStyle = '#264D34';
      ctx.fillRect(-46, -46, 92, 92);
      ctx.fillStyle = '#0A140F';
      ctx.fillRect(-36, -36, 72, 72);
    } else {
      ctx.fillStyle = '#37474F';
      ctx.fillRect(-46, -38, 92, 76);
      ctx.fillStyle = '#0B1017';
      ctx.fillRect(-38, -30, 76, 60);
    }

    for (let r = 3; r >= 1; r--) {
      const rad = r * 11 + Math.sin(portal.animPhase + r) * 3;
      ctx.strokeStyle = r % 2 === 0 ? 'rgba(56, 214, 255, 0.85)' : 'rgba(107, 255, 142, 0.85)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, rad, portal.animPhase * (r % 2 === 0 ? 1 : -1), portal.animPhase + Math.PI * 1.45);
      ctx.stroke();
    }

    const signY = portal.type === 'shower_drain' ? -58 : -64;
    ctx.fillStyle = 'rgba(10, 15, 28, 0.88)';
    ctx.fillRect(-85, signY - 24, 170, 32);
    ctx.strokeStyle = '#38D6FF';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-85, signY - 24, 170, 32);

    ctx.font = 'bold 10px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFCC33';
    ctx.fillText('▶ FLY HERE TO ENTER ◀', 0, signY - 12);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(portal.targetLevelName, 0, signY + 1);

    ctx.restore();
  }

  drawTransitionOverlay(ctx) {
    if (!this.transitionState) return;

    const progress = Math.min(1, this.transitionTimer / this.transitionMaxTimer);
    const center = this.transitionState === 'SUCK_IN'
      ? this.portalScreenPos
      : { x: this.currentLevel.entranceAnchor.spawnX, y: this.currentLevel.entranceAnchor.spawnY };

    const maxRadius = 920;
    const irisRadius = this.transitionState === 'SUCK_IN'
      ? Math.max(18, (1 - Math.pow(progress, 1.4)) * maxRadius)
      : Math.max(18, Math.pow(progress, 1.3) * maxRadius);

    ctx.save();

    ctx.strokeStyle = 'rgba(255, 40, 80, 0.55)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(center.x - 4, center.y, irisRadius + 6, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(56, 214, 255, 0.55)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(center.x + 4, center.y, Math.max(4, irisRadius - 6), 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 2;
    const numLines = 24;
    for (let i = 0; i < numLines; i++) {
      const angle = (i / numLines) * Math.PI * 2 + this.transitionTimer * 0.06;
      const rInner = Math.max(12, irisRadius * 0.55);
      const rOuter = irisRadius * 1.15 + 60;
      ctx.beginPath();
      ctx.moveTo(center.x + Math.cos(angle) * rInner, center.y + Math.sin(angle) * rInner);
      ctx.lineTo(center.x + Math.cos(angle) * rOuter, center.y + Math.sin(angle) * rOuter);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(8, 12, 22, 0.92)';
    ctx.beginPath();
    ctx.rect(0, 0, 800, 600);
    ctx.arc(center.x, center.y, irisRadius, 0, Math.PI * 2, true);
    ctx.fill();

    ctx.font = 'bold 16px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFCC33';
    const bannerText = this.transitionState === 'SUCK_IN'
      ? `DIVING INTO ${this.portal ? this.portal.name.toUpperCase() : 'PORTAL'}...`
      : `ARRIVING: LEVEL ${this.currentLevel.id} — ${this.currentLevel.name}`;
    ctx.fillText(bannerText, 400, 565);

    ctx.restore();
  }
}

window.ParallaxAssetPackBuilder = ParallaxAssetPackBuilder;
window.LevelConfig = LevelConfig;
window.LevelManager = LevelManager;
