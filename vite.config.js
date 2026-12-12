import { defineConfig } from 'vite';

export default defineConfig({
  // base relativo para funcionar em https://<usuario>.github.io/<repo>/
  base: './',
  build: {
    // o Phaser sozinho já passa de 1 MB; evita o aviso de chunk grande
    chunkSizeWarningLimit: 2000,
  },
});
