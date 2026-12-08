(() => {
  const O = window.EA_OBS || [], A = window.EA_ABSORB || {}, C = window.EA_CONCEPTS || [];
  const $ = (s) => document.querySelector(s);
  const absOf = (o) => A[o.url];
  const nameOf = (id) => (C.find((c) => c.id === id) || {}).name || id;
  const channels = [...new Set(O.map((o) => o.channel).filter(Boolean))];
  let filter = '全部', onlyAbs = false, q = '';
  const conceptParam = new URLSearchParams(location.search).get('concept');
  const filters = $('#filters');

  ['全部', ...channels].forEach((t) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip-pixel' + (t === '全部' ? ' on' : '');
    b.textContent = t === '全部' ? '全部 · ALL' : t;
    b.addEventListener('click', () => {
      filter = t; [...filters.children].forEach((x) => x.classList.toggle('on', x === b)); draw();
    });
    filters.appendChild(b);
  });
  const absBtn = document.createElement('button');
  absBtn.type = 'button'; absBtn.className = 'chip-pixel'; absBtn.textContent = '有吸收';
  absBtn.addEventListener('click', () => { onlyAbs = !onlyAbs; absBtn.classList.toggle('on', onlyAbs); draw(); });
  filters.appendChild(absBtn);
  const search = document.createElement('label');
  search.className = 'search-pixel';
  search.innerHTML = `<input id="q" type="search" placeholder="搜索标题 / 问题 / 概念" aria-label="搜索解读"><kbd>/</kbd>`;
  filters.appendChild(search);
  search.querySelector('input').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); draw(); });
  document.addEventListener('keydown', (e) => { if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); search.querySelector('input').focus(); } });

  function draw() {
    const rows = O.filter((o) => {
      const a = absOf(o);
      if (filter !== '全部' && o.channel !== filter) return false;
      if (onlyAbs && !a) return false;
      if (conceptParam && !(a && (a.anchor || []).includes(conceptParam))) return false;
      const text = [o.title, o.problem, o.idea, o.innovation, o.layer, ...(o.knowledge || []), ...((a && a.anchor) || []).map(nameOf)].join(' ').toLowerCase();
      return !q || text.includes(q);
    });
    $('#statO').textContent = O.length;
    $('#statA').textContent = Object.keys(A).length;
    $('#statC').textContent = C.length;
    $('#countLine').textContent = `显示 ${rows.length} / ${O.length}` + (conceptParam ? ` · 概念：${nameOf(conceptParam)}` : '');
    const box = $('#ledger'); box.innerHTML = '';
    if (!rows.length) { box.innerHTML = '<p class="empty-pixel">没有匹配的条目。清掉筛选，或换一个词。</p>'; return; }
    rows.forEach((o) => {
      const a = absOf(o);
      const el = document.createElement('article');
      el.className = 'p-card obs-card'; el.id = 'o-' + o.id;
      const abs = a ? `<div class="abs-inline"><h4>吸收卡 · ANCHORED</h4>
        <dl><dt>同族</dt><dd>${a.same || '—'}</dd><dt>差异</dt><dd>${a.delta || '—'}</dd>
        <dt>归因</dt><dd>${a.cause || '—'}</dd><dt>迁移</dt><dd>${a.transferable || '—'}</dd><dt>证据</dt><dd>${a.evidence || '—'}</dd></dl>
        <p class="know">${(a.anchor || []).map((id) => `<a href="concepts.html#c-${id}">${nameOf(id)}</a>`).join(' · ')}</p></div>` : '';
      el.innerHTML = `<div class="obs-head"><span><b>${o.channel || '素材'}</b> · ${o.basis || ''} · ${o.date || ''}</span><span>${o.layer || ''} <span class="stamp">${o.confidence || '—'}</span></span></div>
        <h3>${o.title}</h3>
        <div class="four">
          <div><b>问题</b><p>${o.problem || '—'}</p></div>
          <div><b>主张</b><p>${o.idea || '—'}</p></div>
          <div><b>新意</b><p>${o.innovation || '—'}</p></div>
          <div><b>知识</b><p>${(o.knowledge || []).join('；') || '—'}</p></div>
        </div>
        <div class="know">${(o.knowledge || []).map((k) => `<span>${k}</span>`).join('')}${a ? '<span style="border-color:var(--orange);color:var(--orange)">已吸收</span>' : '<span style="color:var(--muted)">待吸收</span>'}</div>
        ${abs}
        <div class="meta"><a href="${o.url}" target="_blank" rel="noopener">原文 ↗</a><span>${a ? '锚定 ' + (a.anchor || []).length + ' 个概念' : ''}</span></div>`;
      box.appendChild(el);
    });
    if (location.hash) {
      const t = document.getElementById(location.hash.slice(1));
      if (t) t.classList.add('is-target');
    }
  }
  draw();
})();
