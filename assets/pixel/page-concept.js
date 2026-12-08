(() => {
  const C = window.EA_CONCEPTS || [], D = window.EA_CONCEPT_DETAILS || [], N = window.EA_NOTES || [];
  const id = new URLSearchParams(location.search).get('id') || 'flow-matching';
  const c = C.find((x) => x.id === id), d = D.find((x) => x.id === id);
  const box = document.getElementById('conceptPage');
  const nameOf = (cid) => (C.find((x) => x.id === cid) || {}).name || cid;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x])); }
  if (!c || !d) {
    box.innerHTML = `<section class="page-head"><div><p class="eyebrow">CONCEPT / NOT FOUND</p><h1>还没有完整页</h1><p>这个概念尚未建立 Deep Note 概念页；先看概念库里的卡片与解读。</p><p><a href="concepts.html">← 回概念库</a></p></div></section>`;
    return;
  }
  document.title = `${c.name} · 具身智能全景台`;
  const notesById = Object.fromEntries(N.map((n) => [n.id, n]));
  const evidence = (d.evidence || []).map((e) => {
    const n = notesById[e.note], cl = n && n.claims ? n.claims[e.claim] : null;
    if (!n || !cl) return '';
    return `<article class="evidence-card">
      <p class="ev-meta">${esc(n.source.venue)} · CLAIM ${String(e.claim + 1).padStart(2, '0')}</p>
      <h3>${esc(cl.claim)}</h3>
      <p class="ev-quote">“${esc(cl.quote)}”</p>
      <dl><dt>指标</dt><dd>${esc(cl.metric)}</dd><dt>条件</dt><dd>${esc(cl.setting)}</dd><dt>对照</dt><dd>${esc(cl.baseline)}</dd></dl>
      <p class="ev-take">${esc(e.takeaway)}</p>
      <a href="deep-read.html?note=${encodeURIComponent(n.id)}">在深读中查看 →</a></article>`;
  }).join('');
  box.innerHTML = `
    <section class="page-head"><div><p class="eyebrow">CONCEPT / ${esc(d.layer)}</p><h1>${esc(d.name)}</h1><p class="d-en">${esc(d.en)}</p><p>${esc(d.definition)}</p></div>
      <div class="page-stats"><div><b>${(d.evidence || []).length}</b>证据</div><div><b>${(d.contrasts || []).length}</b>对照</div><div><b>${(d.revisions || []).length}</b>修订</div></div></section>
    <div class="concept-grid">
      <article class="concept-main">
        <h2>根本问题</h2><p>${esc(d.problem)}</p>
        <h2>边界</h2><ul>${(d.boundary || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        <h2>对照</h2>${(d.contrasts || []).map((x) => `<div class="contrast-row"><b><a href="concept.html?id=${esc(x.id)}">${esc(nameOf(x.id))}</a></b><p>${esc(x.why)}</p></div>`).join('')}
      </article>
      <aside class="concept-side">
        <section class="concept-box"><h3>证据 / EVIDENCE</h3>${evidence || '<p>还没有挂接证据。</p>'}</section>
        <section class="concept-box"><h3>开放问题</h3><ul>${(d.openQuestions || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
        <section class="concept-box"><h3>修订</h3>${(d.revisions || []).map((r) => `<p><b>${esc(r.version)}</b> · ${esc(r.date)}<br>${esc(r.change)}</p>`).join('')}</section>
        <section class="concept-box"><h3>审查</h3><p><span class="stamp">${esc(d.review.status)}</span> ${esc(d.review.reviewer)} · ${esc(d.review.auditedAt)}</p><ul>${(d.review.issues || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
      </aside>
    </div>
    <section class="recall-box concept-recall"><h2>3 分钟自测</h2><p class="section-lead">先不看上面的定义，点开问题，用自己的话回答，再对照。</p>
      <details><summary>它要解决什么问题？</summary><p>${esc(d.problem)}</p></details>
      <details><summary>它和 ${esc(nameOf(d.contrasts[0]?.id || ''))} 的关键差别？</summary><p>${esc(d.contrasts[0]?.why || '')}</p></details>
      <details><summary>它的代价是什么？</summary><p>${esc(d.boundary[2] || '')}</p></details>
      <p class="paper-meta"><a href="today.html">→ 今天 6 分钟</a></p></section>`;
})();
