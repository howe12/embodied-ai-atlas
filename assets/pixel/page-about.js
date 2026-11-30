(() => {
  const D = window.EA_DATA; if (!D) return;
  PixelShell.mount(null);
  const M = D.meta || {};
  document.getElementById('stVersion').textContent = M.version || '—';
  document.getElementById('stChangelog').textContent = (D.changelog || []).length;
  document.getElementById('stSources').textContent = (D.sources || []).length;
  document.getElementById('statusList').innerHTML = [
    ['当前版本', M.version], ['快照日期', M.updatedAt], ['维护者', M.curator],
    ['下次复核', M.nextReview], ['失效阈值', M.staleAfterDays + ' 天'], ['覆盖范围', M.scope]
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v || '—'}</dd></div>`).join('');
  const logs = (D.changelog || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  let shown = 12;
  const box = document.getElementById('changelogList'), more = document.getElementById('moreLog');
  function draw() {
    box.innerHTML = logs.slice(0, shown).map((l) => `<article class="tl-item"><b>${l.date}</b><div><h3>${l.v || ''} · ${l.tag || ''}</h3><ul>${(l.items || []).map((i) => `<li>${i}</li>`).join('')}</ul></div></article>`).join('');
    more.hidden = shown >= logs.length;
  }
  more.addEventListener('click', () => { shown += 12; draw(); });
  draw();
  document.getElementById('sourceList').innerHTML = (D.sources || []).map((s) => `<li><a href="${s.u}" target="_blank" rel="noopener">${s.t}</a></li>`).join('');
  document.getElementById('caveat').textContent = M.caveat || '';
})();
