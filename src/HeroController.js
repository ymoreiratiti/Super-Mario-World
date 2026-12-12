import { TUNING } from './tuning.js';

const approach = (value, target, amount) =>
  value < target ? Math.min(value + amount, target) : Math.max(value - amount, target);

// Física de plataforma própria. O Arcade Physics do Phaser só resolve colisões:
// gravidade, aceleração e pulo são integrados aqui a cada quadro.
export class HeroController {
  constructor(sprite) {
    this.sprite = sprite;
    this.body = sprite.body;
    this.body.setAllowGravity(false);

    this.coyoteTimer = 0;
    this.bufferTimer = 0;
    this.sprintCharge = 0;
    this.holdingJump = false; // ainda no pulo "sustentado"
    this.skidding = false;
    this.grounded = false;
    this.justLanded = false;
    this.justJumped = false;
  }

  get sprinting() {
    return this.sprintCharge >= TUNING.sprintChargeTime;
  }

  // input: { left, right, run, jumpDown, jumpPressed }
  update(input, dt) {
    const T = TUNING;
    const body = this.body;
    let vx = body.velocity.x;
    let vy = body.velocity.y;

    const wasGrounded = this.grounded;
    this.grounded = body.blocked.down && vy >= 0;
    this.justLanded = this.grounded && !wasGrounded;
    this.justJumped = false;

    // ---------------- Horizontal ----------------
    const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    const speed = Math.abs(vx);
    const moving = Math.sign(vx);

    // Carga do sprint: só no chão, correndo no máximo na mesma direção
    if (this.grounded) {
      if (input.run && dir !== 0 && dir === moving && speed >= T.runSpeed - 1) {
        this.sprintCharge = Math.min(this.sprintCharge + dt, T.sprintChargeTime);
      } else if (!(input.run && dir === moving && this.sprinting)) {
        this.sprintCharge = Math.max(this.sprintCharge - dt * 2, 0);
      }
    }

    const maxSpeed = input.run ? (this.sprinting ? T.sprintSpeed : T.runSpeed) : T.walkSpeed;
    this.skidding = false;

    if (dir !== 0 && moving === -dir) {
      // Invertendo a direção: derrapa no chão, vira mais lento no ar
      const decel = this.grounded ? T.skidDecel : T.airTurnAccel;
      vx = approach(vx, 0, decel * dt);
      this.skidding = this.grounded && speed > 60;
      if (this.grounded) this.sprintCharge = 0;
    } else if (dir !== 0) {
      if (speed < maxSpeed) {
        const accel = this.grounded ? T.groundAccel : T.airAccel;
        vx = dir * Math.min(speed + accel * dt, maxSpeed);
      } else if (this.grounded) {
        // Acima do máximo (soltou o correr): reduz até o novo limite
        vx = dir * approach(speed, maxSpeed, T.groundDecel * dt);
      }
      // No ar o herói mantém o embalo acima do máximo
    } else {
      vx = approach(vx, 0, (this.grounded ? T.groundDecel : T.airDecel) * dt);
    }

    if ((body.blocked.left && vx < 0) || (body.blocked.right && vx > 0)) {
      vx = 0;
      this.sprintCharge = 0;
    }

    // ---------------- Pulo ----------------
    this.coyoteTimer = this.grounded ? T.coyoteTime : this.coyoteTimer - dt;
    this.bufferTimer = input.jumpPressed ? T.jumpBuffer : this.bufferTimer - dt;

    if (this.bufferTimer > 0 && this.coyoteTimer > 0) {
      const speedRatio = Math.min(Math.abs(vx) / T.sprintSpeed, 1);
      vy = -(T.jumpSpeed + T.jumpSpeedBonus * speedRatio);
      this.holdingJump = true;
      this.bufferTimer = 0;
      this.coyoteTimer = 0;
      this.grounded = false;
      this.justJumped = true;
    }

    // ---------------- Gravidade ----------------
    if (body.blocked.up && vy < 0) {
      vy = 0; // bateu a cabeça
      this.holdingJump = false;
    }
    if (!input.jumpDown) this.holdingJump = false;

    let g;
    if (vy < 0) {
      g = this.holdingJump ? T.gravityHold : T.gravityRelease;
    } else {
      g = T.gravityFall;
    }
    if (input.jumpDown && Math.abs(vy) < T.apexThreshold && !this.grounded) {
      g *= T.apexGravityScale;
    }
    vy = Math.min(vy + g * dt, T.maxFallSpeed);

    body.setVelocity(vx, vy);
  }
}
