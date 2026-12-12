# Super-Mario-World

Jogo de plataforma 2D original feito com [Phaser 4](https://phaser.io). Por enquanto tem o herói original **Bolota** e uma fase de teste da física de plataforma.

## Controles

| Tecla | Ação |
| --- | --- |
| ← → (ou A D) | mover |
| Shift / X / J | correr (segure no máximo até a barra encher para o sprint) |
| Espaço / Z / ↑ / W / K | pular (segure para ir mais alto) |
| T | painel de ajuste da física |
| H | mostrar hitbox |
| R | reiniciar |

## Física

Toda a sensação do pulo e da corrida está no objeto `TUNING` em `src/tuning.js`
(aceleração, derrapagem, sprint, pulo com altura variável, gravidade mais forte na queda,
coyote time e jump buffer). O painel (tecla T) mexe nesses valores ao vivo, salva no navegador
e tem um botão "Copiar JSON" para colar os valores de volta no arquivo.

## Rodando local

```bash
npm install
npm run dev
```

## Publicação

Todo push na `main` roda o workflow `.github/workflows/deploy.yml`, que faz o build com Vite e publica a pasta `dist` no GitHub Pages.
Em **Settings > Pages**, a fonte precisa estar como **GitHub Actions**.
