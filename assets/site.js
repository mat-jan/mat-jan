// Anty-clickjacking: GitHub Pages nie pozwala ustawić X-Frame-Options ani frame-ancestors.
if (window.top === window.self) {
  document.getElementById('framebust').remove();
} else {
  try { window.top.location = window.self.location; } catch (e) {}
}

// Filtr projektów po kategorii. Bez JS wszystkie projekty są widoczne.
(function () {
  const rows = Array.from(document.querySelectorAll('#index .row'));
  const box = document.getElementById('filters');
  const status = document.getElementById('filter-status');
  if (!rows.length || !box) return;

  const cats = ['Wszystkie'];
  rows.forEach(r => { if (!cats.includes(r.dataset.cat)) cats.push(r.dataset.cat); });

  const count = c => c === 'Wszystkie' ? rows.length : rows.filter(r => r.dataset.cat === c).length;

  cats.forEach((c, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
    b.dataset.cat = c;
    b.append(c);
      const n = document.createElement('span');
      n.className = 'n';
      n.textContent = count(c);
      b.append(n);
    box.appendChild(b);
  });

  box.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const c = b.dataset.cat;
    box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    rows.forEach(r => { r.hidden = !(c === 'Wszystkie' || r.dataset.cat === c); });
    status.textContent = 'Pokazano ' + count(c) + ' z ' + rows.length + ' projektów: ' + c + '.';
  });
})();
