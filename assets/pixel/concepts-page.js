(() => {
  const C = window.EA_CONCEPTS || [], O = window.EA_OBS || [], A = window.EA_ABSORB || {};
  const LAYERS = ['感知与定位', '动作与控制', '模型组织', '数据', '评测', '系统与部署'];
  const $ = (s) => document.querySelector(s);
  const obsByUrl = Object.fromEntries(O.map((o) => [o.url, o]));
  const absCount = (id) => Object.values(A).filter((x) => (x.anchor || []).includes(id)).length;
  const nameOf = (id) => (C.find((c) => c.id === id) || {}).name || id;
  const layerParam = new URLSearchParams(location.search).get('layer');
  let filter = LAYERS.includes(layerParam) ? layerParam : '全部', q = '';
  const filters = $('#filters');

  ['全部', ...LAYERS].forEach((t) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip-pixel' + (t === filter ? ' on' : '');
    b.textContent = t === '全部' ? '全部 · ALL' : t;
    b.addEventListener('click', () => {
      filter = t;
      [...filters.children].forEach((x) => x.classList.toggle('on', x === b));
      draw();
      $('#ledger').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    filters.appendChild(b);
  });
  const search = document.createElement('label');
  search.className = 'search-pixel';
  search.innerHTML = `<input id="q" type="search" placeholder="搜索概念 / 英文 / 定义" aria-label="搜索概念"><kbd>/</kbd>`;
  filters.appendChild(search);
  search.querySelector('input').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); draw(); });
  document.addEventListener('keydown', (e) => { if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); search.querySelector('input').focus(); } });

  function draw() {
    const rows = C.filter((c) => (filter === '全部' || c.layer === filter)
      && (!q || (c.name + ' ' + c.en + ' ' + c.def + ' ' + c.problem).toLowerCase().includes(q)));
    $('#countLine').textContent = `显示 ${rows.length} / ${C.length}`;
    const box = $('#ledger'); box.innerHTML = '';
    if (!rows.length) { box.innerHTML = '<p class="empty-pixel">没有匹配的概念。换个词，或点「全部」。</p>'; return; }
    rows.forEach((c) => {
      const n = absCount(c.id);
      const el = document.createElement('article');
      el.className = 'p-card'; el.id = 'c-' + c.id; el.tabIndex = 0; el.setAttribute('role', 'button');
      el.innerHTML = `<span class="tag">${c.layer}</span>
        <h3>${c.name}</h3><span class="en">${c.en || ''}</span>
        <p class="def">${c.def}</p>
        <p class="prob"><b>根本问题</b> ${c.problem}</p>
        <div class="meta"><span>${(c.contrast || []).map(nameOf).join(' · ') || '—'}</span><span>${n ? n + ' 张吸收卡' : '待吸收'}</span></div>`;
      el.addEventListener('click', () => open(c));
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(c); } });
      box.appendChild(el);
    });
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) { target.classList.add('is-target'); target.scrollIntoView({ block: 'center' }); }
    }
  }

  function open(c) {
    const n = absCount(c.id);
    const entries = Object.entries(A).filter(([, x]) => (x.anchor || []).includes(c.id));
    const absHtml = entries.map(([url, x]) => {
      const o = obsByUrl[url] || {};
      return `<article><h5>${o.title || url}</h5>
        <dl><dt>同族</dt><dd>${x.same || '—'}</dd><dt>差异</dt><dd>${x.delta || '—'}</dd>
        <dt>归因</dt><dd>${x.cause || '—'}</dd><dt>迁移</dt><dd>${x.transferable || '—'}</dd>
        <dt>证据</dt><dd>${x.evidence || '—'}</dd></dl></article>`;
    }).join('');
    const contrasts = (c.contrast || []).map((id) => `<a href="#c-${id}" data-c="${id}">${nameOf(id)}</a>`).join(' · ');
    const examples = (c.examples || []).map((x) => `<a href="${x.u}" target="_blank" rel="noopener">${x.t} ↗</a>`).join('');
    const full = (window.EA_CONCEPT_DETAILS || []).find((d) => d.id === c.id);
    const fullLink = full ? `<a href="concept.html?id=${c.id}">完整概念页 →</a>` : '';
    $('#detailBody').innerHTML = `
      <div>
        <p class="eyebrow">CONCEPT / ${c.layer}</p>
        <h1 id="cTitle">${c.name}</h1>
        <p class="en">${c.en || ''}</p>
        <h4>定义</h4><p>${c.def}</p>
        <h4>根本问题</h4><p>${c.problem}</p>
        <h4>对照概念</h4><p>${contrasts || '—'}</p>
        <div class="pager-line"><span>${n ? n + ' 张吸收卡' : '还没有吸收卡'}</span><span>${fullLink}${fullLink ? ' · ' : ''}<a href="interpretations.html?concept=${c.id}">在解读库中查看 →</a></span></div>
      </div>
      <div>
        <h4>代表工作</h4><div class="c-examples">${examples || '<p>—</p>'}</div>
        <div class="c-abs"><h4>吸收卡</h4>${absHtml || '<p>还没有把新素材锚定到这个概念。</p>'}</div>
      </div>`;
    $('#detail').hidden = false; document.body.style.overflow = 'hidden';
    $('#detailBody').scrollTop = 0;
    $('#close').focus();
    $('#detailBody').querySelectorAll('a[data-c]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault(); close(); const t = C.find((x) => x.id === a.dataset.c); if (t) setTimeout(() => open(t), 120);
    }));
  }
  function close() { $('#detail').hidden = true; document.body.style.overflow = ''; }
  $('#close').addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  const conceptParam = new URLSearchParams(location.search).get('concept');
  if (conceptParam) filter = '全部';
  draw();
  if (conceptParam) { const c = C.find((x) => x.id === conceptParam); if (c) setTimeout(() => open(c), 200); }
})();
