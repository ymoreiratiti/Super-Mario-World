import { TUNING, TUNING_RANGES, DEFAULT_TUNING } from './tuning.js';

const STORAGE_KEY = 'hero-tuning-v1';

// Carrega ajustes salvos no navegador (se houver)
export function loadSavedTuning() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    for (const k of Object.keys(TUNING)) if (typeof saved[k] === 'number') TUNING[k] = saved[k];
  } catch { /* ignora */ }
}

// Painel HTML com um controle deslizante por parâmetro. Abre/fecha com T.
export function createTuningPanel() {
  const panel = document.createElement('div');
  panel.id = 'tuning-panel';
  panel.hidden = true;
  panel.innerHTML = `
    <div class="tp-head">
      <strong>Ajuste da física</strong>
      <span>T fecha</span>
    </div>
    <div class="tp-rows"></div>
    <div class="tp-actions">
      <button data-act="copy">Copiar JSON</button>
      <button data-act="reset">Restaurar padrão</button>
    </div>`;
  document.body.appendChild(panel);

  const rows = panel.querySelector('.tp-rows');
  const inputs = {};
  for (const key of Object.keys(TUNING)) {
    const [min, max, step] = TUNING_RANGES[key];
    const row = document.createElement('label');
    row.innerHTML = `<span>${key}</span><input type="range" min="${min}" max="${max}" step="${step}"><output></output>`;
    const input = row.querySelector('input');
    const out = row.querySelector('output');
    input.addEventListener('input', () => {
      TUNING[key] = Number(input.value);
      out.textContent = input.value;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(TUNING)); } catch { /* ignora */ }
    });
    // Não deixar as setas/espaço mexerem no slider enquanto se joga
    input.addEventListener('keydown', (e) => e.preventDefault());
    input.addEventListener('pointerup', () => input.blur());
    inputs[key] = { input, out };
    rows.appendChild(row);
  }

  const sync = () => {
    for (const [key, { input, out }] of Object.entries(inputs)) {
      input.value = TUNING[key];
      out.textContent = TUNING[key];
    }
  };
  sync();

  panel.addEventListener('click', (e) => {
    const act = e.target.dataset?.act;
    if (act === 'copy') {
      navigator.clipboard?.writeText(JSON.stringify(TUNING, null, 2)).catch(() => {});
      e.target.textContent = 'Copiado!';
      setTimeout(() => (e.target.textContent = 'Copiar JSON'), 1200);
    } else if (act === 'reset') {
      Object.assign(TUNING, DEFAULT_TUNING);
      try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignora */ }
      sync();
    }
    e.target.blur?.();
  });

  return {
    toggle() {
      panel.hidden = !panel.hidden;
      sync();
    },
  };
}
