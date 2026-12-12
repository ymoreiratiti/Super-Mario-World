import Phaser from 'phaser';
import { TestLevelScene } from './TestLevelScene.js';
import { loadSavedTuning } from './tuningPanel.js';
import './style.css';

loadSavedTuning();

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: 800,
  height: 450,
  backgroundColor: '#a8dcff',
  pixelArt: true,
  physics: {
    default: 'arcade',
    arcade: { gravity: { x: 0, y: 0 }, debug: false },
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [TestLevelScene],
});
