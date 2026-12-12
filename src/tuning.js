// Todos os números que definem o "feel" do herói ficam aqui.
// Unidades: pixels, segundos. 1 tile = 32 px.
// O painel de ajuste (tecla T) altera este objeto em tempo real.
export const TUNING = {
  // --- Movimento horizontal ---
  walkSpeed: 170,        // velocidade máxima andando
  runSpeed: 260,         // velocidade máxima segurando o botão de correr
  sprintSpeed: 330,      // velocidade máxima depois de carregar a corrida
  sprintChargeTime: 0.9, // segundos correndo no máximo, no chão, até virar sprint
  groundAccel: 700,      // aceleração no chão
  groundDecel: 900,      // freio ao soltar o direcional no chão
  skidDecel: 2200,       // freio ao inverter a direção (derrapagem)
  airAccel: 600,         // controle no ar
  airDecel: 120,         // perda de velocidade no ar sem direcional
  airTurnAccel: 1100,    // inverter a direção no ar

  // --- Pulo ---
  jumpSpeed: 580,        // velocidade inicial do pulo parado
  jumpSpeedBonus: 70,    // bônus somado proporcional à velocidade horizontal
  gravityHold: 1150,     // gravidade subindo com o pulo apertado
  gravityRelease: 2900,  // gravidade subindo depois de soltar o pulo (altura variável)
  gravityFall: 1900,     // gravidade caindo (queda mais pesada que a subida)
  apexThreshold: 70,     // |vy| abaixo disso conta como "topo do pulo"
  apexGravityScale: 0.55,// gravidade no topo com o pulo apertado (flutua um pouco)
  maxFallSpeed: 620,     // velocidade terminal
  coyoteTime: 0.09,      // ainda dá para pular logo depois de sair da beirada
  jumpBuffer: 0.12,      // aperto de pulo um pouco antes de tocar o chão conta
};

// Faixas para os controles deslizantes do painel: [mín, máx, passo]
export const TUNING_RANGES = {
  walkSpeed: [60, 400, 5],
  runSpeed: [60, 500, 5],
  sprintSpeed: [60, 600, 5],
  sprintChargeTime: [0, 3, 0.05],
  groundAccel: [100, 4000, 50],
  groundDecel: [100, 4000, 50],
  skidDecel: [100, 6000, 50],
  airAccel: [0, 4000, 50],
  airDecel: [0, 2000, 10],
  airTurnAccel: [0, 6000, 50],
  jumpSpeed: [200, 1000, 10],
  jumpSpeedBonus: [0, 400, 5],
  gravityHold: [200, 4000, 50],
  gravityRelease: [200, 8000, 50],
  gravityFall: [200, 6000, 50],
  apexThreshold: [0, 300, 5],
  apexGravityScale: [0.1, 1, 0.05],
  maxFallSpeed: [100, 1500, 10],
  coyoteTime: [0, 0.3, 0.01],
  jumpBuffer: [0, 0.3, 0.01],
};

export const DEFAULT_TUNING = { ...TUNING };
