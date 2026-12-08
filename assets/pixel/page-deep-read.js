(() => {
  PixelShell.mount(null);
  const N = window.EA_NOTES || [];
  if (!N.length) return;
  const tabs = document.getElementById('noteTabs'), body = document.getElementById('noteBody'), cmp = document.getElementById('noteCompare');
  const wanted = new URLSearchParams(location.search).get('note');
  let cur = Math.max(0, N.findIndex((n) => n.id === wanted));
  const detailIds = new Set((window.EA_CONCEPT_DETAILS || []).map((d) => d.id));
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function drawTabs() {
    tabs.innerHTML = N.map((n, i) => `<button type="button" class="chip-pixel${i === cur ? ' on' : ''}" data-i="${i}">${esc(n.source.title.split(':')[0])}</button>`).join('');
    tabs.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { cur = Number(b.dataset.i); draw(); }));
  }
  function draw() {
    drawTabs();
    const n = N[cur];
    const claims = (n.claims || []).map((c, i) => `<article class="claim-card">
      <div class="claim-head"><b>CLAIM ${String(i + 1).padStart(2, '0')}</b><span class="stamp">${esc(c.confidence)}</span></div>
      <p class="claim-text">${esc(c.claim)}</p>
      <dl><dt>指标</dt><dd>${esc(c.metric)}</dd><dt>条件</dt><dd>${esc(c.setting)}</dd><dt>对照</dt><dd>${esc(c.baseline)}</dd>
      <dt>原话</dt><dd class="quote">“${esc(c.quote)}”</dd></dl>
      <a href="${esc(c.source)}" target="_blank" rel="noopener">来源 ↗</a></article>`).join('');
    body.innerHTML = `<article class="note-main">
      <p class="eyebrow">DEEP NOTE / ${esc(n.type)}</p>
      <h2>${esc(n.source.title)}</h2>
      <p class="note-meta">${esc(n.source.venue)} · <a href="${esc(n.source.url)}" target="_blank" rel="noopener">arXiv / 原文 ↗</a>${n.source.code ? ` · <a href="${esc(n.source.code)}" target="_blank" rel="noopener">代码 ↗</a>` : ''}</p>
      <h3>问题</h3><p>${esc(n.problem)}</p>
      <h3>前作默认了什么</h3><ul>${(n.priorAssumptions || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <h3>方法</h3><p>${esc(n.method.summary)}</p>
      <div class="note-modules">${(n.method.modules || []).map((x) => `<p>${esc(x)}</p>`).join('')}</div>
      <dl class="note-dl"><dt>训练目标</dt><dd>${esc(n.method.trainingObjective)}</dd><dt>动作表示</dt><dd>${esc(n.method.actionRepresentation)}</dd><dt>世界表示</dt><dd>${esc(n.method.worldRepresentation)}</dd></dl>
      <h3>局限</h3><ul>${(n.limitations || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    </article>
    <aside class="note-side">
      <section class="note-box"><h3>证据表</h3>${claims || '<p>—</p>'}</section>
      <section class="note-box"><h3>同族 / 差异</h3>
        <p><b>同族</b> ${(n.relations.sameFamily || []).map(esc).join(' · ')}</p>
        <p><b>差异</b> ${esc(n.relations.delta)}</p>
        <p><b>归因</b> ${esc(n.relations.cause)}</p>
        <p><b>可迁移</b> ${esc(n.relations.transferable)}</p></section>
      <section class="note-box"><h3>概念锚点</h3><p>${(n.anchors || []).map((a) => detailIds.has(a) ? `<a href="concept.html?id=${esc(a)}">${esc(a)} →</a>` : `<a href="concepts.html#c-${esc(a)}">${esc(a)}</a>`).join(' · ')}</p>
        <p><b>审查</b> <span class="stamp">${esc(n.review.status)}</span> ${esc(n.review.issues.join('；'))}</p></section>
    </aside>`;
    const rows = [
      ['动作表示', '连续流匹配', '高层离散 + 底层流匹配', '连续流匹配'],
      ['动作块', '50 步', '50 步', '16 步'],
      ['去噪/积分', '约 10 步', '约 10 步', 'K=4 步'],
      ['系统组织', 'VLM + action expert 双权重', '分层：离散高层 + 连续底层', '双系统：VLM + DiT'],
      ['跨本体', '零填充到 18 维 + 多本体数据', '多本体协同训练', '相对末端执行器 + 具身编码器'],
      ['开放程度', '代码 openpi；权重/数据未完全开源', '未开源', '权重/数据/仿真基准开放'],
      ['证据状态', '作者自评，待审', '作者自评，待审', '作者自评，待审']
    ];
    cmp.innerHTML = `<div class="p-table-wrap"><table class="p-table note-compare"><thead><tr><th>维度</th>${N.map((n) => `<th>${esc(n.source.title.split(':')[0])}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr><td><b>${r[0]}</b></td>${r.slice(1).map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  draw();
})();
