window.PaperIndex = (() => {
  function init(cfg) {
    const P = window.EA_PAPERS; if (!P || !P[cfg.track]) return;
    PixelShell.mount(null);
    const items = P[cfg.track];
    const groups = [...new Set(items.map((x) => x.group).filter(Boolean))];
    let group = '全部', q = '';
    const box = document.getElementById('paperGrid');
    const filters = document.getElementById('paperFilters');
    const count = document.getElementById('paperCount');
    filters.innerHTML = ['全部', ...groups].map((g, i) => `<button type="button" class="chip-pixel${i === 0 ? ' on' : ''}" data-g="${g}">${g.replace('细读 · ', '')}</button>`).join('')
      + `<label class="search-pixel"><input id="paperQ" type="search" placeholder="搜索论文 / 路线" aria-label="搜索论文"><kbd>/</kbd></label>`;
    filters.querySelectorAll('.chip-pixel').forEach((b) => b.addEventListener('click', () => {
      filters.querySelectorAll('.chip-pixel').forEach((x) => x.classList.toggle('on', x === b));
      group = b.dataset.g; draw();
    }));
    const input = filters.querySelector('#paperQ');
    input.addEventListener('input', () => { q = input.value.trim().toLowerCase(); draw(); });
    document.addEventListener('keydown', (e) => { if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); input.focus(); } });
    function draw() {
      const rows = items.filter((x) => (group === '全部' || x.group === group) && (!q || (x.title + ' ' + x.group).toLowerCase().includes(q)));
      count.textContent = `显示 ${rows.length} / ${items.length}`;
      box.innerHTML = rows.length ? rows.map((x) => `<a class="paper-card" href="${x.url}">
        <span class="tag">${x.group.replace('细读 · ', '')}</span><h3>${x.title}</h3>
        <div class="meta"><span>站内精读 →</span><span>${x.slug}</span></div></a>`).join('') : '<p class="empty-pixel">没有匹配的论文。</p>';
    }
    draw();
  }
  return { init };
})();
