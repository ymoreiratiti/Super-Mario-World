// Arte gerada por código: nada de imagens externas.
export const TILE = 32;

export function makeTextures(scene) {
  const g = scene.make.graphics({ x: 0, y: 0 }, false);

  // Tileset: 0 grama, 1 terra, 2 bloco de pedra, 3 bloco de régua (marcado)
  g.fillStyle(0x6b4a2f).fillRect(0, 0, 32, 32);
  g.fillStyle(0x7d5839).fillRect(4, 14, 6, 4).fillRect(18, 22, 8, 4);
  g.fillStyle(0x4fbf5a).fillRect(0, 0, 32, 9);
  g.fillStyle(0x3a9945).fillRect(0, 9, 32, 3);
  g.fillStyle(0x7fe08a).fillRect(0, 0, 32, 2);

  g.fillStyle(0x6b4a2f).fillRect(32, 0, 32, 32);
  g.fillStyle(0x7d5839).fillRect(36, 6, 6, 4).fillRect(50, 18, 8, 4).fillRect(40, 24, 4, 4);

  g.fillStyle(0x8a8fa8).fillRect(64, 0, 32, 32);
  g.fillStyle(0xb4b9d0).fillRect(64, 0, 32, 3).fillRect(64, 0, 3, 32);
  g.fillStyle(0x5e627a).fillRect(64, 29, 32, 3).fillRect(93, 0, 3, 32);
  g.fillStyle(0x5e627a).fillRect(72, 12, 16, 2).fillRect(79, 14, 2, 8);

  g.fillStyle(0xe8b04a).fillRect(96, 0, 32, 32);
  g.fillStyle(0xffd98a).fillRect(96, 0, 32, 3).fillRect(96, 0, 3, 32);
  g.fillStyle(0xa8742a).fillRect(96, 29, 32, 3).fillRect(125, 0, 3, 32);
  g.generateTexture('tiles', 128, 32);
  g.clear();

  // Herói original "Bolota": bolinha verde-água com cachecol laranja (24x28)
  g.fillStyle(0x2c8f96).fillEllipse(12, 16, 24, 24);
  g.fillStyle(0x3fc1c9).fillEllipse(12, 15, 21, 21);
  g.fillStyle(0xffffff).fillEllipse(16, 12, 7, 9);
  g.fillStyle(0x1b1d2b).fillEllipse(17, 12, 3, 5);
  g.fillStyle(0xff8a3d).fillRect(3, 19, 18, 4);
  g.fillStyle(0xff8a3d).fillRect(2, 21, 5, 6);
  g.fillStyle(0x1b1d2b).fillRect(6, 26, 5, 2).fillRect(14, 26, 5, 2);
  g.generateTexture('hero', 24, 28);
  g.clear();

  // Partícula
  g.fillStyle(0xffffff).fillRect(0, 0, 4, 4);
  g.generateTexture('px', 4, 4);
  g.clear();

  // Nuvem
  g.fillStyle(0xffffff, 0.9).fillEllipse(30, 22, 44, 26).fillEllipse(58, 18, 50, 32).fillEllipse(86, 24, 40, 22);
  g.generateTexture('cloud', 112, 44);
  g.destroy();
}
