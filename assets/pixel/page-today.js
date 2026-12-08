(() => {
  PixelShell.mount(null);
  const C = window.EA_CONCEPTS || [], D = window.EA_CONCEPT_DETAILS || [], N = window.EA_NOTES || [];
  const pool = ['flow-matching', 'action-chunk', 'dual-system'];
  const qid = new URLSearchParams(location.search).get('id');
  const day = Math.floor(Date.now() / 86400000);
  const c = D.find((x) => x.id === (qid || pool[day % pool.length])) || D.find((x) => x.id === 'flow-matching') || D[0];
  const n = N.find((x) => x.id === (c && c.evidence && c.evidence[0] && c.evidence[0].note)) || N[0];
  if (!c || !n) return;
  const claim = n.claims[0];
  const qs = c.questions || (c.beginner || {}).questions || [];
  const ev = c.evidence[0];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]));
  const b = c.beginner || {};
  document.getElementById('beginnerLayer').innerHTML = b.scene ? `<section class="beginner-layer">
    <div class="beginner-head"><p class="eyebrow">START HERE / 零基础入口</p><h2>先看一个场景</h2></div>
    <p class="beginner-scene">${esc(b.scene)}</p>
    <div class="term-grid">${(b.terms || []).slice(0, 4).map((t) => `<div class="term"><b>${esc(t.term)}</b><p>${esc(t.plain)}</p></div>`).join('')}</div>
    ${b.figure ? `<figure class="concept-figure"><img src="${esc(b.figure.src)}" alt="${esc(b.figure.caption)}"><figcaption><b>${esc(b.figure.caption)}</b><span>${esc(b.figure.credit)}</span></figcaption></figure>` : ''}
  </section>` : '';
  document.getElementById('todayBody').innerHTML = `
    <div class="today-grid">
      <article class="today-card"><span class="tag">CONCEPT / 01</span><h2>${esc(c.name)}</h2><p class="en">${esc(c.en)}</p><p>${esc(c.definition)}</p><a href="concept.html?id=${esc(c.id)}">看完整概念页 →</a></article>
      <article class="today-card"><span class="tag">EVIDENCE / 01</span><blockquote>“${esc(claim.quote)}”</blockquote><p class="ev-meta">${esc(n.source.venue)} · ${esc(claim.metric)}</p><a href="deep-read.html?note=${encodeURIComponent(n.id)}">看 Deep Note →</a></article>
      <article class="today-card question"><span class="tag">QUESTION / ${String(qs.length).padStart(2, '0')}</span><h3>先选一题，用朴素的话回答</h3>
        <ol class="question-list">${qs.slice(0, 4).map((q) => `<li><b>${esc(q.type)}</b> ${esc(q.q)}</li>`).join('')}</ol><p>先自己回答，再看下面的对照。不要直接搜答案。</p></article>
    </div>`;
  document.getElementById('todayHint').textContent = `${c.name} · ${n.source.title.split(':')[0]} · 6 分钟`;
  document.getElementById('recallAnswer').innerHTML = `
    ${qs.map((q) => `<p><b>${esc(q.type)}</b> ${esc(q.a)}</p>`).join('')}
    <p class="paper-meta">这是推理要点，不是论文原话；证据见 ${esc(n.source.title.split(':')[0])} 的 claim 01。</p>`;
  // timer
  const clock = document.getElementById('clock'), start = document.getElementById('startTimer'), reset = document.getElementById('resetTimer');
  let left = 360, timer = null, running = false;
  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  const paint = () => { clock.textContent = fmt(left); };
  const stop = () => { running = false; if (timer) clearInterval(timer); timer = null; start.textContent = '继续 6 分钟'; };
  start.addEventListener('click', () => {
    if (running) { stop(); return; }
    running = true; start.textContent = '暂停';
    timer = setInterval(() => {
      left -= 1; paint();
      if (left <= 0) { stop(); clock.textContent = '00:00'; start.textContent = '已完成'; }
    }, 1000);
  });
  reset.addEventListener('click', () => { stop(); left = 360; paint(); start.textContent = '开始 6 分钟'; });
  paint();
  // local output / streak
  const ta = document.getElementById('recallText'), reveal = document.getElementById('revealBtn'), answer = document.getElementById('recallAnswer');
  try { ta.value = localStorage.getItem('ea.today.recall') || ''; } catch (e) {}
  ta.addEventListener('input', () => { try { localStorage.setItem('ea.today.recall', ta.value); } catch (e) {} });
  reveal.addEventListener('click', () => { answer.hidden = false; reveal.textContent = '已对照'; });
  const done = document.getElementById('doneBtn'), streakEl = document.getElementById('streak');
  const today = new Date().toISOString().slice(0, 10);
  const yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  function paintStreak() {
    try {
      const last = localStorage.getItem('ea.today.last'), n = Number(localStorage.getItem('ea.today.streak') || 0);
      streakEl.textContent = last === today ? `连续 ${n} 天 · 今天已完成` : `连续 ${n} 天`;
      done.disabled = last === today;
      done.textContent = last === today ? '今天已完成 ✓' : '我读完了，记一天';
    } catch (e) { streakEl.textContent = '连续 0 天'; }
  }
  done.addEventListener('click', () => {
    try {
      const last = localStorage.getItem('ea.today.last'), n = Number(localStorage.getItem('ea.today.streak') || 0);
      if (last !== today) {
        const next = last === yest ? n + 1 : 1;
        localStorage.setItem('ea.today.last', today); localStorage.setItem('ea.today.streak', String(next));
      }
    } catch (e) {}
    paintStreak(); done.textContent = '已记一天 ✓'; done.disabled = true;
  });
  paintStreak();
})();
