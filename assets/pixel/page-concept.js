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
  const b = d.beginner || {};
  const terms = (b.terms || []).map((t) => `<div class="term"><b>${esc(t.term)}</b><p>${esc(t.plain)}</p></div>`).join('');
  const timeline = (b.timeline || []).map((t) => `<div class="tl-step"><span>${esc(t.t)}</span><b>${esc(t.label)}</b><p>${esc(t.desc)}</p></div>`).join('');
  const stuck = (b.stuck || []).map((x) => `<details><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p></details>`).join('');
  const tasks = (b.tasks || []).map((t, i) => `<article class="task-card"><p class="ev-meta">TASK ${String(i + 1).padStart(2, '0')} · ${esc(t.level)} · ${esc(t.ai)}</p><h3>${esc(t.title)}</h3><p>${esc(t.desc)}</p></article>`).join('');
  const check = (b.checklist || []).map((x) => `<li><input type="checkbox"> ${esc(x)}</li>`).join('');
  const ex = b.exercises ? `<div class="ex-row"><b>基础</b><p>${esc(b.exercises['基础'])}</p></div><div class="ex-row"><b>进阶</b><p>${esc(b.exercises['进阶'])}</p></div><div class="ex-row"><b>挑战</b><p>${esc(b.exercises['挑战'])}</p></div>` : '';
  const beginnerHtml = b.scene ? `<section class="beginner-layer">
    <div class="beginner-head"><p class="eyebrow">START HERE / 零基础入口</p><h2>先看一个场景</h2></div>
    <p class="beginner-scene">${esc(b.scene)}</p>
    <div class="term-grid">${terms}</div>
    <div class="timeline">${timeline}</div>
    ${b.figure ? `<figure class="concept-figure"><img src="${esc(b.figure.src)}" alt="${esc(b.figure.caption)}"><figcaption><b>${esc(b.figure.caption)}</b><span>${esc(b.figure.credit)}</span></figcaption></figure>` : ''}
  </section>` : '';
  const practiceHtml = (b.stuck && b.stuck.length) ? `<section class="practice-layer">
    <div class="practice-head"><p class="eyebrow">PRACTICE / 先做再懂</p><h2>你可能卡在这里</h2></div>
    <div class="stuck-list">${stuck}</div>
    <h2 class="practice-title">任务卡</h2><div class="task-grid">${tasks}</div>
    <h2 class="practice-title">检查清单</h2><ul class="check-list">${check}</ul>
    <h2 class="practice-title">分层练习</h2><div class="ex-list">${ex}</div>
  </section>` : '';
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
    <section class="page-head"><div><p class="eyebrow">CONCEPT / ${esc(d.layer)}</p><h1>${esc(d.name)}</h1><p class="d-en">${esc(d.en)}</p><p>${esc((d.beginner || {}).oneLine || d.definition)}</p></div>
      <div class="page-stats"><div><b>${(d.evidence || []).length}</b>证据</div><div><b>${(d.contrasts || []).length}</b>对照</div><div><b>${(d.revisions || []).length}</b>修订</div></div></section>
    ${beginnerHtml}
    <div class="concept-grid">
      <article class="concept-main">
        <h2>技术定义</h2><p>${esc(d.definition)}</p>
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
    ${practiceHtml}
    <section class="recall-box concept-recall"><h2>3 分钟自测</h2><p class="section-lead">不是复述定义。先选一题，用朴素的话回答，再展开对照。</p>
      ${((d.questions || (d.beginner || {}).questions) || []).map((q) => `<details><summary><span class="qtype">${esc(q.type)}</span> ${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join('')}
      <p class="paper-meta"><a href="today.html">→ 今天 6 分钟</a></p></section>`;
})();
