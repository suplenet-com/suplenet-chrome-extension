let selectedSupp = null;

document.addEventListener('DOMContentLoaded', () => {
  renderGrid();
  restoreState();
  document.getElementById('calcBtn').addEventListener('click', handleCalc);
  ['weight','gender','goal'].forEach(id => {
    document.getElementById(id).addEventListener('change', saveState);
    document.getElementById(id).addEventListener('input', saveState);
  });
});

function renderGrid() {
  const grid = document.getElementById('suppGrid');
  Object.entries(SUPPLEMENTS).forEach(([key, s]) => {
    const btn = document.createElement('button');
    btn.className = 'supp-btn';
    btn.dataset.key = key;
    const shortName = s.name.replace('Monohidratada','').replace('(EPA+DHA)','').trim();
    const parts = shortName.split(' ');
    const line1 = parts[0];
    const line2 = parts.slice(1).join(' ');
    btn.innerHTML = `<span class="supp-icon">${s.icon}</span><span class="supp-name">${line1}${line2 ? '<br>'+line2 : ''}</span>`;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.supp-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSupp = key;
      hideError();
      saveState();
    });
    grid.appendChild(btn);
  });
}

function handleCalc() {
  const weight = parseFloat(document.getElementById('weight').value);
  const gender = document.getElementById('gender').value;
  const goal   = document.getElementById('goal').value;
  if (!weight || weight < 30 || !selectedSupp) { showError(); return; }
  hideError();
  const s = SUPPLEMENTS[selectedSupp];
  renderResult(s, s.calculate(weight, gender, goal));
  saveState();
}

function renderResult(s, r) {
  const sec = r.secondary
    ? `<div class="dose-box">
         <div class="dose-tag">${r.secondary.label}</div>
         <div class="dose-num">${r.secondary.value}</div>
         <div class="dose-unit">${r.secondary.unit}</div>
       </div>`
    : `<div class="dose-box">
         <div class="dose-tag">Categoría</div>
         <div class="dose-num" style="font-size:13px;font-family:var(--font);color:var(--text-secondary)">${s.category}</div>
       </div>`;

  const ref = r.refs[0]
    ? `<a href="${r.refs[0].url}" target="_blank" class="ref-link">
         <svg viewBox="0 0 12 12" fill="none"><path d="M2 2h8v8M10 2L2 10" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
         ${r.refs[0].text}
       </a>`
    : '';

  document.getElementById('resultArea').innerHTML = `
    <div class="result-card">
      <div class="result-head">
        <div class="result-icon">${s.icon}</div>
        <div>
          <div class="result-name">${s.name}</div>
          <div class="result-cat">${s.category}</div>
        </div>
      </div>
      <div class="result-body">
        <div class="doses">
          <div class="dose-box primary">
            <div class="dose-tag">${r.primary.label}</div>
            <div class="dose-num">${r.primary.value}</div>
            <div class="dose-unit">${r.primary.unit}</div>
          </div>
          ${sec}
        </div>
        <div class="timing">
          <span class="timing-ico">⏱</span>
          <span class="timing-txt">${r.timing}</span>
        </div>
        <ul class="notes">${r.notes.map(n=>`<li>${n}</li>`).join('')}</ul>
        ${ref}
        <a href="${s.url}" target="_blank" class="buy-cta">
          <div>
            <div class="buy-cta-sub">Disponible en Colombia</div>
            <div class="buy-cta-text">Comprar en Suplenet</div>
          </div>
          <span class="buy-cta-arr">→</span>
        </a>
      </div>
    </div>`;
}

function saveState() {
  try {
    chrome.storage.local.set({ calcState: {
      weight: document.getElementById('weight').value,
      gender: document.getElementById('gender').value,
      goal:   document.getElementById('goal').value,
      supp:   selectedSupp
    }});
  } catch(e) {}
}

function restoreState() {
  try {
    chrome.storage.local.get('calcState', d => {
      if (!d.calcState) return;
      const s = d.calcState;
      if (s.weight) document.getElementById('weight').value = s.weight;
      if (s.gender) document.getElementById('gender').value = s.gender;
      if (s.goal)   document.getElementById('goal').value   = s.goal;
      if (s.supp) {
        selectedSupp = s.supp;
        const btn = document.querySelector(`[data-key="${s.supp}"]`);
        if (btn) btn.classList.add('active');
      }
    });
  } catch(e) {}
}

function showError() { document.getElementById('errorMsg').classList.add('visible'); }
function hideError() { document.getElementById('errorMsg').classList.remove('visible'); }
