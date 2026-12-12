import Phaser from 'phaser';
import { TILE, makeTextures } from './textures.js';
import { HeroController } from './HeroController.js';
import { TUNING } from './tuning.js';
import { createTuningPanel } from './tuningPanel.js';

const GROUND = 13; // linha do topo do chão (em tiles)
const ROWS = 16;

// Fase de teste: cada trecho mede uma coisa da física.
function buildLevel() {
  const W = 190;
  const grid = Array.from({ length: ROWS }, () => Array(W).fill(-1));
  const signs = [];

  const ground = (x0, x1, top = GROUND) => {
    for (let x = x0; x <= x1; x++) for (let y = top; y < ROWS; y++) grid[y][x] = y === top ? 0 : 1;
  };
  const block = (x0, x1, y0, y1 = y0, t = 2) => {
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) grid[y][x] = t;
  };
  const pillar = (x, height) => block(x, x + 1, GROUND - height, GROUND - 1);
  const sign = (x, y, text) => signs.push({ x, y, text });

  // 1) Início + régua de altura (x 0–14)
  ground(0, 40);
  sign(8, 4, 'Régua de altura (em blocos)');

  // 2) Pilares de 2, 3 e 4 blocos (x 16–30)
  pillar(17, 2);
  pillar(22, 3);
  pillar(27, 4);
  sign(17, 5, 'Pilares de 2, 3 e 4 blocos');

  // 3) Buracos de 2, 3, 4, 5 e 7 blocos (x 41–80)
  let x = 41;
  for (const gap of [2, 3, 4, 5, 7]) {
    sign(x - 2, 9, `${gap}`);
    x += gap;
    ground(x, x + 4);
    x += 5;
  }
  sign(41, 6, 'Buracos: 2, 3, 4, 5 e 7 blocos');
  const runwayStart = x;

  // 4) Pista longa para carregar o sprint, muro de 5 e vão de 9 (x ~76–140)
  ground(runwayStart, runwayStart + 44);
  block(runwayStart + 45, runwayStart + 46, GROUND - 5, ROWS - 1);
  sign(runwayStart + 2, 6, 'Pista: segure correr até a barra encher (sprint)');
  sign(runwayStart + 36, 6, 'Muro de 5 blocos: pule com embalo');
  const after = runwayStart + 47;
  ground(after, after + 3, GROUND - 5);
  for (let yy = GROUND - 4; yy < ROWS; yy++) for (let xx = after; xx <= after + 3; xx++) grid[yy][xx] = 1;
  sign(after + 4, 4, 'Vão de 9 blocos');
  const corridor = after + 4 + 9;

  // 5) Corredor de teto baixo (bater a cabeça) e plataformas flutuantes
  ground(corridor, W - 1);
  block(corridor + 4, corridor + 14, GROUND - 4, GROUND - 3);
  sign(corridor + 4, 6, 'Teto baixo: bata a cabeça');
  block(corridor + 19, corridor + 21, GROUND - 3, GROUND - 3, 3);
  block(corridor + 24, corridor + 26, GROUND - 6, GROUND - 6, 3);
  block(corridor + 29, corridor + 31, GROUND - 9, GROUND - 9, 3);
  sign(corridor + 19, 2, 'Escada de plataformas (toque curto x pulo longo)');

  // Bordas
  for (let y = 0; y < GROUND; y++) { grid[y][0] = 2; grid[y][W - 1] = 2; }

  return { grid, signs, W };
}

export class TestLevelScene extends Phaser.Scene {
  constructor() {
    super('test-level');
  }

  create() {
    if (!this.textures.exists('hero')) makeTextures(this);
    const { width: viewW, height: viewH } = this.scale;

    const { grid, signs, W } = buildLevel();
    const worldW = W * TILE;
    const worldH = ROWS * TILE;
    this.physics.world.setBounds(0, 0, worldW, worldH + 400);
    this.physics.world.setBoundsCollision(true, true, false, false);

    // Fundo
    this.add.rectangle(0, 0, viewW, viewH, 0xa8dcff).setOrigin(0).setScrollFactor(0);
    for (let i = 0; i < 20; i++) this.add.image(i * 300 + 60, 40 + (i % 3) * 40, 'cloud').setScrollFactor(0.25);

    // Régua de altura (só visual)
    const ruler = this.add.graphics();
    for (let h = 1; h <= 7; h++) {
      const y = (GROUND - h) * TILE;
      ruler.lineStyle(1, 0x1b1d2b, 0.35).lineBetween(8 * TILE, y, 15 * TILE, y);
      this.add.text(8 * TILE + 2, y + 2, `${h}`, { fontFamily: 'monospace', fontSize: '12px', color: '#1b1d2b' });
    }

    // Tilemap
    const map = this.make.tilemap({ data: grid, tileWidth: TILE, tileHeight: TILE });
    const tileset = map.addTilesetImage('tiles', 'tiles', TILE, TILE, 0, 0);
    this.layer = map.createLayer(0, tileset, 0, 0);
    this.layer.setCollision([0, 1, 2, 3]);

    for (const s of signs) {
      this.add.text(s.x * TILE, s.y * TILE, s.text, {
        fontFamily: 'monospace', fontSize: '13px', color: '#1b1d2b',
        backgroundColor: '#ffffffb0', padding: { x: 4, y: 2 },
      });
    }

    // Herói
    this.spawn = { x: 4 * TILE, y: (GROUND - 1) * TILE };
    this.hero = this.physics.add.sprite(this.spawn.x, this.spawn.y, 'hero');
    this.hero.body.setSize(18, 24).setOffset(3, 4);
    this.hero.setCollideWorldBounds(true);
    this.physics.add.collider(this.hero, this.layer);
    this.controller = new HeroController(this.hero);
    this.safeSpot = { ...this.spawn };

    // Partículas
    this.dust = this.add.particles(0, 0, 'px', {
      speed: { min: 20, max: 80 }, angle: { min: 200, max: 340 }, lifespan: 300,
      scale: { start: 1, end: 0 }, tint: 0xd9c7a0, emitting: false,
    });

    // Câmera
    const cam = this.cameras.main;
    cam.setBounds(0, 0, worldW, worldH);
    cam.startFollow(this.hero, true, 0.15, 0.1);
    cam.setDeadzone(80, 90);
    cam.setRoundPixels(true);

    // Controles
    const K = Phaser.Input.Keyboard.KeyCodes;
    this.keys = this.input.keyboard.addKeys({
      left: K.LEFT, right: K.RIGHT, up: K.UP, a: K.A, d: K.D, w: K.W,
      space: K.SPACE, z: K.Z, k: K.K, shift: K.SHIFT, x: K.X, j: K.J,
      r: K.R, t: K.T, h: K.H,
    });
    this.jumpKeys = [this.keys.space, this.keys.z, this.keys.up, this.keys.w, this.keys.k];

    this.panel = this.registry.get('tuningPanel') || createTuningPanel();
    this.registry.set('tuningPanel', this.panel);

    // HUD de medição
    const hudStyle = { fontFamily: 'monospace', fontSize: '13px', color: '#ffffff', backgroundColor: '#1b1d2bcc', padding: { x: 6, y: 4 } };
    this.hud = this.add.text(8, 8, '', hudStyle).setScrollFactor(0).setDepth(10);
    this.sprintBarBg = this.add.rectangle(0, 0, 120, 8, 0x555a78).setOrigin(0).setScrollFactor(0).setDepth(11);
    this.sprintBar = this.add.rectangle(0, 0, 0, 8, 0xff8a3d).setOrigin(0).setScrollFactor(0).setDepth(12);
    this.add.text(viewW - 8, 8,
      '← → mover · Shift/X correr · Espaço/Z/↑ pular\nT painel de ajuste · H hitbox · R reiniciar',
      { ...hudStyle, align: 'right' }).setOrigin(1, 0).setScrollFactor(0).setDepth(10);

    this.lastJump = null;
    this.jumpTrack = null;
    this.physics.world.drawDebug = false;

    // Gancho para testes automatizados
    window.__scene = this;
  }

  readInput() {
    const k = this.keys;
    const JustDown = Phaser.Input.Keyboard.JustDown;
    return {
      left: k.left.isDown || k.a.isDown,
      right: k.right.isDown || k.d.isDown,
      run: k.shift.isDown || k.x.isDown || k.j.isDown,
      jumpDown: this.jumpKeys.some((key) => key.isDown),
      jumpPressed: this.jumpKeys.map((key) => JustDown(key)).some(Boolean),
    };
  }

  update(_time, delta) {
    const JustDown = Phaser.Input.Keyboard.JustDown;
    if (JustDown(this.keys.r)) return this.scene.restart();
    if (JustDown(this.keys.t)) this.panel.toggle();
    if (JustDown(this.keys.h)) this.toggleHitbox();

    const dt = Math.min(delta, 50) / 1000;
    const hero = this.hero;
    const c = this.controller;
    c.update(this.readInput(), dt);
    const body = hero.body;

    // ---- Efeitos visuais (não mexem na física) ----
    if (c.justJumped) {
      this.dust.explode(5, hero.x, body.bottom);
      this.squash(0.8, 1.2);
      this.jumpTrack = { x: hero.x, bottom: body.bottom, top: body.bottom };
    }
    if (c.justLanded) {
      this.dust.explode(6, hero.x, body.bottom);
      this.squash(1.2, 0.85);
      if (this.jumpTrack) {
        this.lastJump = {
          height: (this.jumpTrack.bottom - this.jumpTrack.top) / TILE,
          distance: Math.abs(hero.x - this.jumpTrack.x) / TILE,
        };
        this.jumpTrack = null;
      }
    }
    if (this.jumpTrack) this.jumpTrack.top = Math.min(this.jumpTrack.top, body.bottom);
    if (c.skidding && Math.random() < 0.5) this.dust.explode(1, hero.x, body.bottom);

    if (body.velocity.x > 1) hero.setFlipX(false);
    else if (body.velocity.x < -1) hero.setFlipX(true);
    hero.setAngle(c.grounded ? 0 : Phaser.Math.Clamp(body.velocity.x / 45, -8, 8));
    hero.setTint(c.sprinting ? 0xffe2c4 : 0xffffff);

    if (c.grounded && Math.abs(body.velocity.x) > 5 && !this.squashing) {
      const bob = Math.sin(this.time.now / (c.sprinting ? 45 : 70)) * 0.06;
      hero.setScale(1 - bob * 0.5, 1 + bob);
    } else if (!this.squashing) {
      hero.setScale(1);
    }

    // Ponto seguro para voltar se cair num buraco
    if (c.grounded) this.safeSpot = { x: hero.x, y: hero.y };
    if (hero.y > ROWS * TILE + 60) {
      hero.setPosition(this.safeSpot.x - (hero.flipX ? -40 : 40), this.safeSpot.y - 8);
      body.setVelocity(0, 0);
      this.cameras.main.flash(120, 255, 255, 255);
    }

    // ---- HUD ----
    const j = this.lastJump;
    this.hud.setText([
      `vx ${body.velocity.x.toFixed(0).padStart(5)}   vy ${(c.grounded ? 0 : body.velocity.y).toFixed(0).padStart(5)}`,
      `estado: ${c.grounded ? (c.skidding ? 'derrapando' : 'no chão') : body.velocity.y < 0 ? 'subindo' : 'caindo'}`,
      `velocidade: ${c.sprinting ? 'SPRINT' : Math.abs(body.velocity.x) > TUNING.walkSpeed + 1 ? 'correndo' : 'andando'}`,
      `último pulo: ${j ? `${j.height.toFixed(2)} de altura, ${j.distance.toFixed(1)} de distância` : '-'}`,
      '(medidas em blocos)',
      'sprint:',
    ]);
    const barY = this.hud.y + this.hud.height - 18;
    this.sprintBarBg.setPosition(76, barY);
    this.sprintBar.setPosition(76, barY);
    this.sprintBar.width = 120 * (c.sprintCharge / Math.max(TUNING.sprintChargeTime, 0.001));
  }

  squash(sx, sy) {
    this.squashing = true;
    this.tweens.killTweensOf(this.hero);
    this.hero.setScale(sx, sy);
    this.tweens.add({
      targets: this.hero, scaleX: 1, scaleY: 1, duration: 160, ease: 'Quad.out',
      onComplete: () => (this.squashing = false),
    });
  }

  toggleHitbox() {
    const world = this.physics.world;
    if (!world.debugGraphic) world.createDebugGraphic();
    world.drawDebug = !world.drawDebug;
    world.debugGraphic.clear();
  }
}
