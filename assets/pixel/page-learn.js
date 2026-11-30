(() => {
  const D = window.EA_DATA; if (!D) return;
  PixelShell.mount(null);
  const items = D.courses || [];
  const kinds = [...new Set(items.map((x) => x.kind).filter(Boolean))];
  const sel = document.getElementById('kindSel');
  const q = document.getElementById('learnQ');
  const grid = document.getElementById('courseGrid');
  const count = document.getElementById('courseCount');
  kinds.forEach((k) => { const o = document.createElement('option'); o.textContent = k; sel.appendChild(o); });
  function draw() {
    const kw = q.value.trim().toLowerCase(), kind = sel.value;
    const rows = items.filter((x) => (!kind || x.kind === kind) && (!kw || [x.name, x.org, x.note, x.kind, x.lang].join(' ').toLowerCase().includes(kw)));
    count.textContent = `显示 ${rows.length} / ${items.length}`;
    grid.innerHTML = rows.length ? rows.map((x) => `<a class="course-card" href="${x.url}" target="_blank" rel="noopener">
      <span class="tag">${x.kind} · ${x.lang}</span><h3>${x.name}</h3><div class="org">${x.org}</div><p>${x.note || ''}</p></a>`).join('') : '<p class="empty-pixel">没有匹配的资源。</p>';
  }
  sel.addEventListener('change', draw); q.addEventListener('input', draw);
  document.addEventListener('keydown', (e) => { if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') { e.preventDefault(); q.focus(); } });
  draw();
})();
