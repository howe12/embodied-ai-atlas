(() => {
  const R = window.EA_ROUTES; if (!R) return;
  PixelShell.mount(null);
  document.getElementById('routeGrid').innerHTML = R.questions.map((q) => `<a class="route-card" href="${q.href}">
    <span class="num">${q.num} / ${q.id.toUpperCase()}</span><h3>${q.title}</h3><p class="q">${q.q}</p>
    <div class="branches">${(q.branches || []).map((b) => `<span>${b}</span>`).join('')}</div>
    <div class="take">${q.take} · ${(q.domains || []).join(' / ')}</div></a>`).join('');
})();
