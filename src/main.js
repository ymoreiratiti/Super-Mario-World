import Phaser from 'phaser';

class HelloScene extends Phaser.Scene {
  constructor() {
    super('hello');
  }

  create() {
    const { width, height } = this.scale;

    this.add
      .text(width / 2, height / 2 - 20, 'Hello World!', {
        fontFamily: 'sans-serif',
        fontSize: '48px',
        color: '#ffffff',
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, height / 2 + 30, `Phaser ${Phaser.VERSION}`, {
        fontFamily: 'sans-serif',
        fontSize: '20px',
        color: '#9be7ff',
      })
      .setOrigin(0.5);

    // Um quadrado quicando, só para provar que o loop do jogo está rodando
    const box = this.add.rectangle(width / 2, 80, 32, 32, 0xffb347);
    this.tweens.add({
      targets: box,
      y: 140,
      duration: 500,
      ease: 'Sine.inOut',
      yoyo: true,
      repeat: -1,
    });
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: 800,
  height: 450,
  backgroundColor: '#1d2b53',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [HelloScene],
});
