# Super-Mario-World

Jogo de plataforma 2D original feito com [Phaser 4](https://phaser.io). Por enquanto é só um Hello World.

## Rodando local

```bash
npm install
npm run dev
```

## Publicação

Todo push na `main` roda o workflow `.github/workflows/deploy.yml`, que faz o build com Vite e publica a pasta `dist` no GitHub Pages.
Em **Settings > Pages**, a fonte precisa estar como **GitHub Actions**.
