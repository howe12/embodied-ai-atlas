/* ==========================================================================
   页面内容渲染 / app
   每个页面只渲染自己需要的内容；所有渲染函数都会先判断容器是否存在。
   ========================================================================== */
(function () {
  'use strict';

  const EA = window.EA;
  if (!EA) return;
  const { $, $$, esc, toast, reduced } = EA;

  let DATA = window.EA_DATA;
  if (!DATA) return;
  const baseMeta = DATA.meta;

  /* 在线数据源覆盖（版本更高才生效） */
  if (location.protocol.startsWith('http')) {
    let ov = null;
    try { ov = JSON.parse(localStorage.getItem('ea:dataOverride')); } catch (e) {}
    if (ov && ov.meta && semverGt(ov.meta.version, baseMeta.version)) {
      DATA = ov;
      DATA.__origin = '本地缓存版本';
    }
  }
  window.EA_DATA = DATA;

  const meta = DATA.meta;
  const state = { region: '全部', companyQuery: '', expanded: false, benchGroup: '全部', courseKind: '全部', form: '' };

  function semverGt(a, b) {
    const pa = String(a).split(/[.\-+]/).map(Number);
    const pb = String(b).split(/[.\-+]/).map(Number);
    for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
      const x = pa[i] || 0, y = pb[i] || 0;
      if (x > y) return true;
      if (x < y) return false;
    }
    return false;
  }
  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const daysSince = (s) => Math.round((startOfDay(new Date()) - new Date(s + 'T00:00:00')) / 86400000);
  const daysUntil = (s) => Math.round((new Date(s + 'T00:00:00') - startOfDay(new Date())) / 86400000);
  const fmtDate = (s) => {
    const d = new Date(s + 'T00:00:00');
    if (isNaN(d)) return s;
    return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  };

  /* ------------------------------------------------------------ home */
  function renderKpis() {
    const host = $('#kpiGrid');
    if (!host) return;
    const counts = {
      firms: DATA.companies.length,
      forms: DATA.forms.length,
      benches: DATA.benchmarks.length,
      days: Math.max(0, daysUntil(meta.nextReview))
    };
    host.innerHTML = DATA.kpis
      .map(
        (k) => `
      <div class="kpi" data-spot>
        <div class="kpi-val"><span data-count="${counts[k.k] != null ? counts[k.k] : 0}">0</span>${
          k.suffix ? `<small>${esc(k.suffix)}</small>` : ''
        }</div>
        <div class="kpi-label">${esc(k.label)}</div>
        <div class="kpi-hint">${esc(k.hint)}</div>
      </div>`
      )
      .join('');
    $$('[data-count]', host).forEach(countUp);
  }

  function countUp(el) {
    const target = Number(el.dataset.count) || 0;
    if (reduced || target === 0) { el.textContent = target; return; }
    const dur = 900 + Math.min(target * 12, 500);
    const t0 = performance.now();
    function tick(t) {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------------- relations graph (derived edges) ---------------- */
  const MODEL_REL = [
    ['π0 / π0.5 / π0.6', 'pi0', 'route-action.html'],
    ['GR00T N1.5 / N2', 'groot-n1', 'route-architecture.html'],
    ['GO-1 / GO-2', 'go-1', 'route-architecture.html'],
    ['G0 / G0 Plus', 'galaxea-g0', 'route-architecture.html'],
    ['Gemini Robotics', 'gemini-robotics', 'route-architecture.html'],
    ['Helix', 'helix', 'route-architecture.html'],
    ['WALL-A / WALL-OSS', 'wall-oss', 'route-action.html'],
    ['RDT-1B / OpenVLA / Octo', 'openvla', 'route-action.html'],
    ['Cosmos', 'cosmos3', 'wam.html'],
    ['GigaWorld', 'gigaworld-policy', 'wam.html'],
    ['Fast-WAM', null, 'wam.html']
  ];
  function buildRelations() {
    const nodes = new Map(), edges = [];
    const add = (id, type, label, href) => { if (!nodes.has(id)) nodes.set(id, { id, type, label, href }); return id; };
    const link = (a, b, rel) => edges.push({ a, b, rel });
    DATA.companies.forEach((c) => add('c:' + c.name, 'company', c.name, 'companies.html?q=' + encodeURIComponent(c.name)));
    DATA.forms.forEach((f) => add('f:' + f.name, 'form', f.name, 'capability.html#forms'));
    DATA.models.families.forEach((m) => add('m:' + m.name, 'model', m.name, 'models.html'));
    (DATA.openModels || []).forEach((m) => add('o:' + m.name, 'model', m.name, 'models.html#openModelGrid'));
    DATA.benchmarks.forEach((b) => add('b:' + b.name, 'bench', b.name, 'benchmarks.html'));
    const P = window.EA_PAPERS || { vla: [], wam: [] };
    [...P.vla, ...P.wam].forEach((x) => add('p:' + x.slug, 'paper', x.title, x.url));
    (window.EA_ROUTES ? window.EA_ROUTES.questions : []).forEach((q) => { if (q.href) add('r:' + q.id, 'route', q.title, q.href); });
    // company - form
    DATA.companies.forEach((c) => (c.forms || []).forEach((cf) => {
      DATA.forms.forEach((f) => { if (cf.includes(f.name) || f.name.includes(cf)) link('c:' + c.name, 'f:' + f.name, '形态'); });
    }));
    // model - paper / route
    MODEL_REL.forEach(([fam, slug, route]) => {
      const mid = 'm:' + fam;
      if (slug && nodes.has('p:' + slug)) link(mid, 'p:' + slug, '论文');
      const rid = route.startsWith('route-') ? 'r:' + route.replace('route-', '').replace('.html', '') : null;
      if (rid && nodes.has(rid)) link(mid, rid, '路线');
    });
    // scores -> model/paper - bench
    (DATA.scores || []).forEach((sc) => {
      const bid = 'b:' + sc.bench;
      const mid = nodes.has('m:' + sc.model) ? 'm:' + sc.model : (nodes.has('o:' + sc.model) ? 'o:' + sc.model : null);
      if (mid) link(mid, bid, '评测');
      const slug = (sc.src || '').split('/').pop().replace('.html', '');
      if (nodes.has('p:' + slug)) link('p:' + slug, bid, '评测');
    });
    return { nodes: [...nodes.values()], edges };
  }

  function renderGraph() {
    const cv = $('#graphCanvas');
    if (!cv) return;
    const { nodes, edges } = buildRelations();
    const types = { company: '#f472b6', model: '#22d3ee', paper: '#a78bfa', bench: '#fbbf24', form: '#34d399', route: '#60a5fa' };
    const names = { company: '公司', model: '模型', paper: '论文', bench: '基准', form: '形态', route: '路线' };
    let active = new Set(['model', 'paper', 'bench', 'route']);
    const ctx = cv.getContext('2d');
    let W, H, dpr;
    const sim = nodes.map((n) => ({ ...n, x: Math.random() * 800, y: Math.random() * 600, vx: 0, vy: 0 }));
    const byId = new Map(sim.map((n) => [n.id, n]));
    const es = edges.map((e) => ({ ...e, s: byId.get(e.a), t: byId.get(e.b) })).filter((e) => e.s && e.t);
    function resize() { dpr = window.devicePixelRatio || 1; W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    resize(); window.addEventListener('resize', resize);
    let hover = null, drag = null;
    const visible = (n) => active.has(n.type);
    function tick() {
      const vs = sim.filter(visible);
      for (let i = 0; i < vs.length; i++) for (let j = i + 1; j < vs.length; j++) {
        const a = vs[i], b = vs[j]; let dx = a.x - b.x, dy = a.y - b.y; let d2 = dx * dx + dy * dy || 1;
        if (d2 < 260 * 260) { const f = 900 / d2; dx *= f; dy *= f; a.vx += dx; a.vy += dy; b.vx -= dx; b.vy -= dy; }
      }
      es.forEach((e) => { if (!visible(e.s) || !visible(e.t)) return; const dx = e.t.x - e.s.x, dy = e.t.y - e.s.y; const d = Math.sqrt(dx * dx + dy * dy) || 1; const f = (d - 110) * 0.004; const fx = dx / d * f, fy = dy / d * f; e.s.vx += fx; e.s.vy += fy; e.t.vx -= fx; e.t.vy -= fy; });
      vs.forEach((n) => { n.vx += (W / 2 - n.x) * 0.002; n.vy += (H / 2 - n.y) * 0.002; n.vx *= 0.85; n.vy *= 0.85; if (n !== drag) { n.x += n.vx; n.y += n.vy; } n.x = Math.max(20, Math.min(W - 20, n.x)); n.y = Math.max(20, Math.min(H - 20, n.y)); });
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      es.forEach((e) => { if (!visible(e.s) || !visible(e.t)) return; ctx.strokeStyle = 'rgba(34,211,238,.14)'; ctx.beginPath(); ctx.moveTo(e.s.x, e.s.y); ctx.lineTo(e.t.x, e.t.y); ctx.stroke(); });
      sim.forEach((n) => { if (!visible(n)) return; const r = n.type === 'company' ? 4 : n.type === 'paper' ? 3 : 5; ctx.fillStyle = types[n.type]; ctx.shadowColor = types[n.type]; ctx.shadowBlur = n === hover ? 16 : 6; ctx.beginPath(); ctx.arc(n.x, n.y, n === hover ? r + 2 : r, 0, 7); ctx.fill(); ctx.shadowBlur = 0; if (n === hover) { ctx.fillStyle = '#e9edf7'; ctx.font = '11px sans-serif'; ctx.fillText(n.label, n.x + 8, n.y - 8); } });
    }
    function loop() { tick(); draw(); requestAnimationFrame(loop); }
    loop();
    const pick = (e) => { const r = cv.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top; let best = null, bd = 144; sim.forEach((n) => { if (!visible(n)) return; const d = (n.x - x) ** 2 + (n.y - y) ** 2; if (d < bd) { bd = d; best = n; } }); return best; };
    cv.addEventListener('mousemove', (e) => { hover = pick(e); if (drag) { drag.x = e.clientX - cv.getBoundingClientRect().left; drag.y = e.clientY - cv.getBoundingClientRect().top; } cv.style.cursor = hover ? 'pointer' : 'default'; });
    cv.addEventListener('mousedown', (e) => { drag = pick(e); });
    window.addEventListener('mouseup', () => { drag = null; });
    cv.addEventListener('click', (e) => { const n = pick(e); if (n && n.href) location.href = (window.EA_PAPER_HREF ? window.EA_PAPER_HREF(n.href) : n.href); });
    const legend = $('#graphLegend');
    if (legend) legend.innerHTML = Object.keys(types).map((t) => `<button class="chip ${active.has(t) ? 'is-active' : ''}" data-t="${t}" type="button"><i style="background:${types[t]}"></i>${names[t]}</button>`).join('');
    legend.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (!b) return; const t = b.dataset.t; active.has(t) ? active.delete(t) : active.add(t); b.classList.toggle('is-active'); });
    const stat = $('#graphStat'); if (stat) stat.textContent = nodes.length + ' 节点 · ' + edges.length + ' 边';
  }

  function renderBenchModels() {
    const host = $('#benchModels');
    if (!host || !DATA.scores) return;
    const m = {};
    DATA.scores.forEach((sc) => { (m[sc.bench] = m[sc.bench] || []).push(sc.model); });
    host.innerHTML = Object.entries(m).map(([b, ms]) => `<div class="hp-row"><span>${esc(b)}</span><b>${esc([...new Set(ms)].join(' / '))}</b></div>`).join('');
  }

  function renderScores() {
    const body = $('#scoreBody');
    if (!body || !DATA.scores) return;
    const chips = $('#scoreChips');
    const benches = ['全部', ...new Set(DATA.scores.map((x) => x.bench))];
    let cur = '全部';
    const draw = () => {
      const rows = DATA.scores.filter((x) => cur === '全部' || x.bench === cur);
      body.innerHTML = rows.map((x) => `
        <tr>
          <td><a href="${x.src}">${esc(x.model)}</a></td>
          <td><a href="benchmarks.html">${esc(x.bench)}</a></td>
          <td>${x.value != null ? `<b>${x.value}${esc(x.unit || '')}</b>` : (x.raw ? `<b>${esc(x.raw)}</b>` : '<span class="todo">待核</span>')}</td>
          <td>${esc(x.setting)}</td>
          <td><a href="${x.src}">论文</a></td>
          <td>${esc(x.date)}</td>
          <td><i class="conf ${x.conf}"></i></td>
        </tr>`).join('');
      if (chips) chips.innerHTML = benches.map((b) => `<button class="chip ${b === cur ? 'is-active' : ''}" data-b="${esc(b)}" type="button">${esc(b)}</button>`).join('');
    };
    draw();
    if (chips) chips.addEventListener('click', (e) => {
      const b = e.target.closest('.chip'); if (!b) return;
      cur = b.dataset.b; draw();
    });
    const panel = $('#pagePanel');
    if (panel) panel.innerHTML = `<div class="hp-head"><span class="hp-live">SCORES</span><b>${DATA.scores.length} 条</b></div>`
      + `<div class="hp-rows"><div class="hp-row"><span>已核验</span><b>${DATA.scores.filter((x) => x.value != null).length}</b></div><div class="hp-row"><span>待核</span><b>${DATA.scores.filter((x) => x.value == null).length}</b></div></div>`;
  }

  function renderModelRelations() {
    const host = $('#modelRelBody');
    if (!host) return;
    const rows = [
      ['π0 / π0.5 / π0.6', 'pi0', '动作表示 · 流匹配', 'route-action.html', 'VLA'],
      ['GR00T N1.5 / N2', 'groot-n1', '模型组织 · 双系统', 'route-architecture.html', 'VLA/WAM'],
      ['GO-1 / GO-2', 'go-1', '模型组织 · 分层', 'route-architecture.html', 'VLA'],
      ['G0 / G0 Plus', 'galaxea-g0', '模型组织 · 分层', 'route-architecture.html', 'VLA'],
      ['Gemini Robotics', 'gemini-robotics', '模型组织 · 双系统', 'route-architecture.html', 'VLA'],
      ['Helix', 'helix', '模型组织 · 双系统', 'route-architecture.html', 'VLA'],
      ['WALL-A / WALL-OSS', 'wall-oss', '动作表示 · 混合', 'route-action.html', 'VLA'],
      ['RDT / OpenVLA / Octo', 'openvla', '动作表示 · 离散/扩散', 'route-action.html', 'VLA'],
      ['Cosmos', 'cosmos3', 'WAM · 跨范式基座', 'wam.html', 'WAM'],
      ['GigaWorld', 'gigaworld-policy', 'WAM · 联合扩散', 'wam.html', 'WAM'],
      ['Fast-WAM', null, 'WAM · 实时全身', 'wam.html', 'WAM']
    ];
    host.innerHTML = rows.map(([fam, slug, route, href, track]) => `
      <tr>
        <td>${esc(fam)}</td>
        <td>${slug ? `<a href="library/${slug.includes('cosmos') || slug.includes('giga') ? 'wam' : 'vla'}/${slug}.html">${esc(slug)}</a>` : '—'}</td>
        <td><a href="${href}">${esc(route)}</a></td>
        <td>${esc(track)}</td>
      </tr>`).join('');
  }

  function renderPaperLoc() {
    const P = window.EA_PAPER;
    if (!P) return;
    const note = document.querySelector('.source-note');
    if (!note || document.querySelector('.paper-loc')) return;
    const area = EA.AREAS.find((a) => a.id === P.track);
    const hub = area ? area.file : (P.track === 'wam' ? 'wam.html' : 'vla.html');
    const el = document.createElement('nav');
    el.className = 'paper-loc';
    el.setAttribute('aria-label', '本文定位');
    el.innerHTML = `
      <a href="../../${hub}">${esc(area ? area.title : P.track)}</a><span>/</span>
      <a href="../../${hub}#${EA.gid(P.group)}">${esc(P.group.replace(/^细读 · /, ''))}</a><span>/</span>
      <b>${esc(P.title)}</b>
      <a class="pl-framework" href="../../${P.track === 'wam' ? 'wam.html#wam-framework' : 'vla.html#vla-framework'}">框架演进 ↗</a>`;
    note.after(el);
    const slug = (P.file || '').split('/').pop().replace('.html', '');
    const benches = [...new Set((DATA.scores || []).filter((x) => (x.src || '').endsWith(slug + '.html')).map((x) => x.bench))];
    if (benches.length) {
      const ev = document.createElement('div');
      ev.className = 'paper-eval';
      ev.innerHTML = '评测于 ' + benches.map((b) => `<a href="../../leaderboard.html">${esc(b)}</a>`).join(' · ');
      el.after(ev);
    }
  }

  function renderPagePanel() {
    const host = $('#pagePanel');
    if (!host) return;
    const id = document.body.dataset.page;
    const P = window.EA_PAPERS || { vla: [], wam: [] };
    const fam = DATA.models.families;
    const tally = (arr, key) => {
      const m = {};
      arr.forEach((x) => { const k = x[key]; m[k] = (m[k] || 0) + 1; });
      return Object.entries(m).sort((a, b) => b[1] - a[1]);
    };
    const rows = (pairs) => `<div class="hp-rows">${pairs.map(([k, v]) => `<div class="hp-row"><span>${esc(k)}</span><b>${esc(String(v))}</b></div>`).join('')}</div>`;
    const bars = (title, entries) => `<div class="hp-sub">${esc(title)}</div><div class="hp-bars">${entries.map(([k, v]) => `<div class="hp-bar"><span>${esc(k)}</span><div class="hp-track"><i style="width:${Math.round((v / entries[0][1]) * 100)}%"></i></div><b>${v}</b></div>`).join('')}</div>`;
    const tags = (title, list) => `<div class="hp-sub">${esc(title)}</div><div class="hp-tags">${list.map((t) => `<span>${esc(t)}</span>`).join('')}</div>`;
    const head = (label, val) => `<div class="hp-head"><span class="hp-live">${esc(label)}</span><b>${esc(val)}</b></div>`;
    let html = '';
    if (id === 'companies') {
      html = head('INDUSTRY', DATA.companies.length + ' 家')
        + rows([['官网直链', DATA.companies.filter((c) => c.url).length]])
        + bars('区域分布', tally(DATA.companies, 'region'));
    } else if (id === 'capability') {
      html = head('CAPABILITY', DATA.forms.length + ' 类形态')
        + rows([['任务类别', DATA.taskCategories.length], ['验收层', DATA.acceptance.groups.length]])
        + tags('形态', DATA.forms.map((f) => f.name));
    } else if (id === 'models') {
      html = head('STACK', DATA.models.tiers.length + ' 层部署')
        + rows([['端到端', DATA.models.budget.reduce((n, b) => n + b.ms, 0) + ' ms'], ['模型家族', fam.length], ['开源权重', DATA.openModels.length]])
        + bars('轨道分布', tally(fam, 'track'));
    } else if (id === 'playbook') {
      html = head('PLAYBOOK', '90 天')
        + rows([['场景清单', DATA.roadmap.scenario.length], ['运行时问题', DATA.roadmap.issues.length], ['排期阶段', DATA.roadmap.plan.length]]);
    } else if (id === 'vla') {
      html = head('VLA', P.vla.length + ' 篇')
        + rows([['路线', new Set(P.vla.map((x) => x.group)).size], ['模型', fam.filter((f) => f.track === 'vla' || f.track === 'both').length]])
        + bars('论文分组', tally(P.vla, 'group').map(([k, v]) => [k.replace(/^细读 · /, ''), v]));
    } else if (id === 'wam') {
      html = head('WAM', P.wam.length + ' 篇')
        + rows([['路线', new Set(P.wam.map((x) => x.group)).size], ['模型', fam.filter((f) => f.track === 'wam' || f.track === 'both').length]])
        + bars('论文分组', tally(P.wam, 'group').map(([k, v]) => [k.replace(/^细读 · /, ''), v]));
    } else if (id === 'data') {
      html = head('DATA', DATA.dataMethods.length + ' 种采法')
        + rows([['评测基准', DATA.benchmarks.length], ['数据集图鉴', '20 · 计划'], ['训练流水线', DATA.training.steps.length + ' 步']]);
    } else if (id === 'benchmarks') {
      html = head('EVAL', DATA.benchmarks.length + ' 个基准')
        + rows([['口径类别', new Set(DATA.benchmarks.map((b) => b.group)).size]])
        + bars('基准分布', tally(DATA.benchmarks, 'group'));
    } else if (id === 'learn') {
      html = head('LEARN', DATA.courses.length + ' 条资源')
        + bars('资源类型', tally(DATA.courses, 'kind').slice(0, 6));
    } else {
      return;
    }
    host.innerHTML = html;
  }

  const OBS_RULES = [
    ['数据', ['数据']], ['评测', ['评测', '基准']], ['感知', ['感知', '视觉', '定位', '检测']],
    ['表征', ['表征', '表示']], ['控制', ['控制', '动作', '运动']], ['交互', ['交互', '对话', '人机']],
    ['系统', ['系统', '规划', '导航', '智能体', '基础设施', '平台']],
    ['基础模型', ['基础模型', '生成', '语音', '推理', '对齐', '大模型', '模型']],
    ['应用', ['应用', '生态', '商业', '工具', '产品']], ['安全', ['安全', '治理', '隐私', '合规']]
  ];
  function obsGroup(o) {
    const raw = String(o.layer || '');
    for (const [g, words] of OBS_RULES) if (words.some((w) => raw.includes(w))) return g;
    return '其他';
  }

  function conceptName(id) {
    const c = (window.EA_CONCEPTS || []).find((x) => x.id === id);
    return c ? c.name : id;
  }
  function absBlock(o) {
    const A = window.EA_ABSORB || {};
    const a = A[o.url] || Object.entries(A).find(([k]) => o.url && o.url.includes(k))?.[1];
    if (!a) return '';
    const anchors = (a.anchor || []).map((id) => `<a href="concepts.html#c-${esc(id)}">${esc(conceptName(id))}</a>`).join(' · ');
    return `<div class="abs-block">
      <div class="abs-row"><b>锚点</b><span>${anchors || '—'}</span></div>
      <div class="abs-row"><b>相同</b><span>${esc(a.same || '')}</span></div>
      <div class="abs-row"><b>差异</b><span>${esc(a.delta || '')}</span></div>
      <div class="abs-row"><b>归因</b><span>${esc(a.cause || '')}</span></div>
      <div class="abs-row"><b>可迁移</b><span>${esc(a.transferable || '')}</span></div>
      <div class="abs-row"><b>证据</b><span>${esc(a.evidence || '')}</span></div>
    </div>`;
  }

  function scrollToHash() {
    const h = location.hash.slice(1);
    if (!h) return;
    const el = document.getElementById(h) || document.getElementById(decodeURIComponent(h));
    if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 60);
  }

  function renderConcepts() {
    const host = $('#conceptList');
    const C = window.EA_CONCEPTS;
    if (!host || !C) return;
    const layers = [...new Set(C.map((x) => x.layer))];
    const A = window.EA_ABSORB || {};
    const anchored = {};
    Object.values(A).forEach((x) => (x.anchor || []).forEach((id) => { anchored[id] = (anchored[id] || 0) + 1; }));
    let cur = '全部';
    const card = (c) => `
      <article class="concept reveal" id="c-${esc(c.id)}">
        <div class="concept-top"><span class="ph-tag">${esc(c.layer)}</span><span class="dg-date">${esc(c.en || '')}</span></div>
        <h3>${esc(c.name)}</h3>
        <p class="concept-def">${esc(c.def)}</p>
        <p class="concept-problem"><b>根本问题</b>${esc(c.problem)}</p>
        <div class="concept-links">
          ${(c.contrast || []).length ? `<span>对照：${c.contrast.map((id) => { const t = C.find((x) => x.id === id); return t ? `<a href="#c-${esc(id)}">${esc(t.name)}</a>` : esc(id); }).join(' · ')}</span>` : ''}
          ${(c.examples || []).length ? `<span>代表：${c.examples.map((e) => `<a href="${esc(e.u)}">${esc(e.t)}</a>`).join(' · ')}</span>` : ''}
          ${anchored[c.id] ? `<a class="concept-count" href="interpretations.html?concept=${esc(c.id)}">${anchored[c.id]} 张吸收卡 →</a>` : ''}
        </div>
      </article>`;
    const countEl = $('#conceptCount');
    const draw = () => {
      const rows = C.filter((c) => cur === '全部' || c.layer === cur);
      host.innerHTML = rows.map(card).join('');
      if (countEl) countEl.textContent = `显示 ${rows.length} / ${C.length}`;
      renderConceptMap(rows);
    };
    const f = $('#conceptFilters');
    if (f) {
      f.innerHTML = ['全部', ...layers].map((l) => `<button class="chip ${l === cur ? 'is-active' : ''}" data-l="${esc(l)}" type="button">${esc(l)}</button>`).join('');
      f.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (!b) return; cur = b.dataset.l; f.querySelectorAll('.chip').forEach((x) => x.classList.toggle('is-active', x === b)); draw(); host.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
    }
    const listWrap = $('#conceptList'), mapWrap = $('#conceptMap');
    const setView = (v) => {
      if (listWrap) listWrap.style.display = v === 'map' ? 'none' : '';
      if (mapWrap) { mapWrap.hidden = v !== 'map'; mapWrap.style.display = v === 'map' ? 'block' : 'none'; }
      document.querySelectorAll('#conceptView .chip').forEach((b) => b.classList.toggle('is-active', b.dataset.v === v));
    };
    const viewBar = $('#conceptView');
    if (viewBar) viewBar.addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) setView(b.dataset.v); });
    const qsView = new URLSearchParams(location.search).get('view');
    setView(qsView === 'map' || location.hash === '#map' ? 'map' : 'list');
    const st = $('#conceptStats');
    if (st) st.innerHTML = [['概念', C.length], ['层级', layers.length], ['吸收卡', Object.keys(A).length]].map(([k, v]) => `<div class="hp-row"><span>${k}</span><b>${v}</b></div>`).join('');
    draw();
  }

  function renderConceptMap(rows) {
    const host = $('#conceptMap');
    if (!host) return;
    const W = 1040, H = 820, cx = W / 2, cy = H / 2;
    const colors = ['#22d3ee', '#f472b6', '#a78bfa', '#fbbf24', '#34d399', '#60a5fa'];
    const layers = [...new Set(rows.map((c) => c.layer))];
    const pos = {};
    layers.forEach((layer, i) => {
      const a = (-90 + i * (360 / layers.length)) * Math.PI / 180;
      const lx = cx + Math.cos(a) * 165, ly = cy + Math.sin(a) * 165;
      const list = rows.filter((c) => c.layer === layer);
      list.forEach((c, j) => {
        const spread = list.length > 6 ? 1.0 : Math.min(0.66, 0.18 * list.length);
        const aa = a + (list.length === 1 ? 0 : (j / (list.length - 1) - 0.5) * spread);
        const r = list.length > 6 ? 300 + (j % 2) * 85 : 330;
        pos[c.id] = { x: cx + Math.cos(aa) * r, y: cy + Math.sin(aa) * r, layer };
      });
      pos['layer:' + layer] = { x: lx, y: ly, layer };
    });
    const edges = [];
    rows.forEach((c) => (c.contrast || []).forEach((id) => {
      if (pos[c.id] && pos[id] && c.id < id) edges.push([pos[c.id], pos[id]]);
    }));
    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="概念思维导图">`;
    svg += `<circle cx="${cx}" cy="${cy}" r="52" fill="rgba(34,211,238,.10)" stroke="rgba(34,211,238,.5)"/>`;
    svg += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#e9edf7" font-size="13">具身智能</text>`;
    layers.forEach((layer, i) => {
      const lp = pos['layer:' + layer];
      svg += `<line x1="${cx}" y1="${cy}" x2="${lp.x}" y2="${lp.y}" stroke="${colors[i % colors.length]}" stroke-opacity=".5"/>`;
      svg += `<circle cx="${lp.x}" cy="${lp.y}" r="26" fill="rgba(8,12,24,.9)" stroke="${colors[i % colors.length]}"/>`;
      svg += `<text x="${lp.x}" y="${lp.y + 4}" text-anchor="middle" fill="${colors[i % colors.length]}" font-size="9">${esc(layer.slice(0, 4))}</text>`;
    });
    edges.forEach(([a, b]) => {
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      svg += `<path d="M${a.x},${a.y} Q${mx},${my - 40} ${b.x},${b.y}" fill="none" stroke="rgba(167,139,250,.22)" stroke-dasharray="3 4"/>`;
    });
    rows.forEach((c) => {
      const p = pos[c.id]; if (!p) return;
      const col = colors[layers.indexOf(p.layer) % colors.length];
      svg += `<g class="map-node"><line x1="${pos['layer:' + p.layer].x}" y1="${pos['layer:' + p.layer].y}" x2="${p.x}" y2="${p.y}" stroke="${col}" stroke-opacity=".25"/>`;
      svg += `<a href="#c-${esc(c.id)}"><circle cx="${p.x}" cy="${p.y}" r="6" fill="${col}"/><text x="${p.x + 9}" y="${p.y + 3}" fill="#b9c2d4" font-size="10">${esc(c.name)}</text></a></g>`;
    });
    svg += `</svg>`;
    host.innerHTML = svg;
  }

  function renderObservations() {
    const host = $('#obsList');
    const O = window.EA_OBS;
    if (!host || !O) return;
    const isPage = document.body.dataset.page === 'interpretations';
    const conceptParam = new URLSearchParams(location.search).get('concept');
    const A = window.EA_ABSORB || {};
    const absOf = (o) => A[o.url] || Object.entries(A).find(([k]) => o.url && o.url.includes(k))?.[1];
    const filters = $('#obsFilters');
    const layers = [...new Set(O.map(obsGroup))];
    let cur = '全部';
    const card = (o) => `
      <article class="obs reveal" id="o-${esc(encodeURIComponent(o.url || o.id))}">
        <div class="obs-top"><span class="ph-tag">${esc(o.layer)}</span><span class="dg-date">${esc(o.date)}</span></div>
        <h3><a href="${esc(o.url)}"${o.url && o.url.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(o.title)}</a></h3>
        <dl class="obs-dl">
          <dt>属于哪一层</dt><dd>${esc(o.layer)}</dd>
          <dt>根本问题</dt><dd>${esc(o.problem)}</dd>
          <dt>提出了什么</dt><dd>${esc(o.idea)}</dd>
          <dt>相对谁改了什么假设</dt><dd>${esc(o.innovation)}</dd>
        </dl>
        <div class="obs-k"><b>知识点</b>${(o.knowledge || []).map((k) => `<span>${esc(k)}</span>`).join('')}</div>
        ${absBlock(o)}
        <div class="obs-foot"><span>依据：${esc(o.basis || '—')}</span><span>置信：${esc(o.confidence || '—')}</span></div>
      </article>`;
    const draw = () => {
      const rows = O.filter((o) => (cur === '全部' || obsGroup(o) === cur)
        && (!conceptParam || (absOf(o) && (absOf(o).anchor || []).includes(conceptParam))));
      host.innerHTML = (isPage ? rows : rows.slice(0, 4)).map(card).join('');
    };
    if (isPage && filters) {
      filters.innerHTML = ['全部', ...layers].map((l) => `<button class="chip ${l === cur ? 'is-active' : ''}" data-l="${esc(l)}" type="button">${esc(l)}</button>`).join('');
      filters.addEventListener('click', (e) => {
        const b = e.target.closest('.chip'); if (!b) return;
        cur = b.dataset.l; filters.querySelectorAll('.chip').forEach((x) => x.classList.toggle('is-active', x === b)); draw();
      });
      const st = $('#obsStats');
      if (st) st.innerHTML = [['解读', O.length], ['层级', layers.length], ['高置信', O.filter((o) => o.confidence === 'high').length]].map(([k, v]) => `<div class="hp-row"><span>${k}</span><b>${v}</b></div>`).join('');
      const ol = $('#obsLayers'); if (ol) ol.textContent = layers.length + ' 个层级';
      const ob = $('#obsBasis'); if (ob) ob.textContent = [...new Set(O.map((o) => o.basis))].join(' / ');
    }
    draw();
  }

  function obsBadge(url) {
    const O = window.EA_OBS || [];
    if (!O.some((o) => o.url === url)) return '';
    return ` <a class="obs-badge" href="interpretations.html#o-${encodeURIComponent(url)}">四问</a>`;
  }

  function renderFeedInsights() {
    const host = $('#insightList');
    const F = window.EA_FEED;
    if (!host || !F) return;
    const themes = [
      { name: '具身本体', words: ['具身', '人形', '机器人', '灵巧手', '机械臂', '四足'] },
      { name: '模型与训练', words: ['VLA', 'WAM', '大模型', '模型', '训练', '数据', '算法', '推理'] },
      { name: '产业与资本', words: ['融资', '投资', '估值', 'IPO', '收购', '量产', '订单'] },
      { name: '算力与硬件', words: ['芯片', '算力', 'GPU', '英伟达', '传感器', '激光雷达'] },
      { name: '政策与标准', words: ['政策', '监管', '标准', '法规', '备案'] },
      { name: '开源与工具', words: ['开源', 'GitHub', '框架', '工具', '代码'] }
    ];
    host.innerHTML = themes.map((t) => {
      const rows = (F.items || []).filter((x) => t.words.some((w) => (x.title || '').includes(w)));
      const top = rows.slice(0, 3);
      return `<article class="insight reveal">
        <div class="ins-head"><b>${esc(t.name)}</b><span>${rows.length}</span></div>
        <p class="ins-note">${esc(t.words.slice(0, 4).join(' / '))}</p>
        ${top.map((x) => `<a class="ins-row" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a>`).join('') || '<p class="ins-empty">本期无</p>'}
      </article>`;
    }).join('');
  }

  function renderFeed() {
    const dl = $('#digestList');
    if (dl && window.EA_DIGEST) {
      dl.innerHTML = window.EA_DIGEST.map((d) => `
        <article class="digest reveal">
          <div class="dg-top"><span class="ph-tag">${esc(d.tag)}</span><span class="dg-date">${esc(d.date)}</span></div>
          <h3>${esc(d.title)}</h3>
          <p class="dg-tldr">${esc(d.tldr)}</p>
          <div class="dg-body"><b>设计</b><p>${esc(d.design)}</p></div>
          <div class="dg-body"><b>区别</b><p>${esc(d.diff)}</p></div>
          <div class="dg-src">${(d.sources || []).map((s) => `<a href="${s}">来源</a>`).join(' · ')}</div>
        </article>`).join('');
    }
    const F = window.EA_FEED;
    const fl = $('#feedList');
    if (fl && F) {
      const by = {};
      F.items.forEach((it) => { (by[it.channel] = by[it.channel] || []).push(it); });
      fl.innerHTML = Object.entries(by).map(([ch, items]) => `
        <div class="feed-group"><div class="hp-sub">${esc(ch)} · ${items.length}</div>
          ${items.slice(0, 10).map((it) => `<div class="dp-row feed-row"><a href="${it.url}" target="_blank" rel="noopener noreferrer">${esc(it.title)}</a>${obsBadge(it.url)}<i>${esc(it.source)}${it.date ? ' · ' + it.date : ''}</i></div>`).join('')}
        </div>`).join('');
      const st = $('#feedStat'); if (st) st.textContent = F.count + ' 条 · ' + Object.keys(by).length + ' 渠道';
      const fd = $('#feedDate'); if (fd) fd.textContent = F.updatedAt;
    }
    const fs = $('#feedSources');
    if (fs && window.EA_FEEDS) fs.innerHTML = window.EA_FEEDS.sources.map((s) => `<div class="hp-row"><span>${esc(s.name)}</span><b>${s.enabled ? '启用' : '待接入'}</b></div>`).join('');
  }

  function renderArchive() {
    const body = $('#arcBody');
    if (!body || !window.EA_ARCHIVE) return;
    const items = window.EA_ARCHIVE.items || [];
    const channels = [...new Set(items.map((x) => x.channel))];
    const sources = [...new Set(items.map((x) => x.source))].filter(Boolean).sort();
    const days = [...new Set(items.map((x) => x.firstSeen))].filter(Boolean).sort();
    const stats = $('#arcStats');
    if (stats) stats.innerHTML = [
      ['总条目', items.length], ['渠道', channels.length], ['来源', sources.length],
      ['首条', days[0] || '—'], ['最近', days[days.length - 1] || '—']
    ].map(([k, v]) => `<div class="hp-row"><span>${k}</span><b>${v}</b></div>`).join('');
    const chEl = $('#arcChannels'); if (chEl) chEl.textContent = channels.length + ' 渠道';
    const spanEl = $('#arcSpan'); if (spanEl && days.length) spanEl.textContent = days[0] + ' → ' + days[days.length - 1];
    const sel = $('#arcSource');
    if (sel && sel.options.length <= 1) sources.forEach((s) => { const o = document.createElement('option'); o.value = s; o.textContent = s; sel.appendChild(o); });
    const chips = $('#arcChips');
    const allDates = [...new Set(items.map((x) => x.firstSeen).filter(Boolean))].sort().reverse();
    const dateSel = $('#arcDateSelect');
    const prevBtn = $('#arcPrev'), nextBtn = $('#arcNext'), todayBtn = $('#arcToday');
    let cur = '全部', q = '', src = '', day = '';
    const hashDay = (location.hash.match(/^#d-(\d{4}-\d{2}-\d{2})$/) || [])[1] || '';
    if (hashDay && allDates.includes(hashDay)) day = hashDay;
    const draw = () => {
      const rows = items.filter((x) => (cur === '全部' || x.channel === cur)
        && (!day || x.firstSeen === day)
        && (!src || x.source === src)
        && (!q || (x.title + ' ' + (x.source || '')).toLowerCase().includes(q.toLowerCase())));
      const byDay = {};
      rows.forEach((x) => { (byDay[x.firstSeen || '未知'] = byDay[x.firstSeen || '未知'] || []).push(x); });
      body.innerHTML = Object.entries(byDay).sort((a, b) => b[0].localeCompare(a[0])).map(([d, list]) => `
        <tr class="date-row"><td colspan="4"><b id="d-${esc(d)}">${esc(d)}</b><span> · ${list.length} 条</span></td></tr>
        ${list.slice(0, 300).map((x) => `<tr>
          <td class="mono">${esc(x.firstSeen || '')}</td>
          <td>${esc(x.channel || '')}</td>
          <td class="dim">${esc(x.source || '')}</td>
          <td><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a></td>
        </tr>`).join('')}`).join('');
      const note = $('#arcNote'); if (note) note.textContent = `显示 ${Math.min(rows.length, 300)} / ${rows.length} 条（归档共 ${items.length}）`;
      if (dateSel && dateSel.dataset.ready !== '1') {
        dateSel.dataset.ready = '1';
        dateSel.innerHTML = `<option value="">全部日期（${items.length}）</option>` + allDates.map((d) => `<option value="${esc(d)}">${esc(d)}（${items.filter((x) => x.firstSeen === d).length}）</option>`).join('');
        dateSel.value = day;
      }
      if (prevBtn) prevBtn.disabled = !allDates.length;
      if (nextBtn) nextBtn.disabled = !allDates.length;
    };
    const gotoDay = (d) => {
      day = d; if (dateSel) dateSel.value = d;
      if (d) history.replaceState(null, '', '#d-' + d); else history.replaceState(null, '', location.pathname);
      draw();
      if (d) { const el = document.getElementById('d-' + d); if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    };
    if (dateSel) dateSel.addEventListener('change', () => gotoDay(dateSel.value));
    const stepDay = (delta) => {
      const idx = allDates.indexOf(day);
      const next = idx === -1 ? (delta < 0 ? 0 : allDates.length - 1) : idx + delta;
      if (next >= 0 && next < allDates.length) gotoDay(allDates[next]);
    };
    if (prevBtn) prevBtn.addEventListener('click', () => stepDay(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepDay(1));
    if (todayBtn) todayBtn.addEventListener('click', () => { const t = new Date().toISOString().slice(0, 10); if (allDates.includes(t)) gotoDay(t); });
    const search = $('#arcSearch');
    if (search) search.addEventListener('input', () => { q = search.value; draw(); });
    if (sel) sel.addEventListener('change', () => { src = sel.value; draw(); });
    draw();
  }

  function renderCatalog() {
    const host = $('#catalogList');
    if (!host) return;
    const blurbs = {
      companies: '按区域与形态筛选的企业卡片，直达官网。', capability: '9 类本体、10 类任务、4 层验收口径。',
      models: '部署分层、延迟预算、模型家族与开源清单。', playbook: '场景、训练、模型优化与运行时问题。',
      routes: '8 个研究问题、41 条路线与取舍。', 'route-action': '动作怎么表示：离散 / 连续 / 流匹配。',
      'route-architecture': '模型怎么组织：单体 / 分层 / 双系统。', 'route-training': '新任务怎么训：数据、配方、评测。',
      'route-realtime': '怎么跑到实时：蒸馏、量化、编译、调度。', graph: '公司-形态-模型-论文-基准的关系图。',
      vla: '55 篇 VLA 论文索引、路线与模型版图。', wam: '33 篇 WAM 论文与世界模型路线。',
      data: '数据从哪来、怎么采、怎么训。', benchmarks: '21 个基准与读表铁律。', leaderboard: '模型×基准成绩，带口径与来源。',
      learn: '课程、教程、仿真与数据集资源。', concepts: '32 个核心概念：定义、根本问题、对照与代表工作。', feed: '多信源最新动态 + 框架解读。', archive: '抓取条目只增不删，可检索。',
      about: '数据来源、更新记录与免责声明。'
    };
    const areas = [...EA.AREAS, { id: 'meta', title: '其他', desc: '关于与维护' }];
    host.innerHTML = areas.map((a, i) => {
      const pages = EA.PAGES.filter((p) => (a.id === 'meta' ? p.area === null && p.id !== 'home' && p.id !== 'catalog' : p.area === a.id));
      if (!pages.length) return '';
      return `<section class="cat-area reveal">
        <header class="cat-head"><span class="cat-num">${String(i + 1).padStart(2, '0')}</span>
          <div><h2>${esc(a.title)}</h2><p>${esc(a.desc || '')}</p></div></header>
        <div class="cat-pages">${pages.map((p) => `
          <a class="cat-page" href="${p.file}">
            <b>${esc(p.title)}</b>
            <p>${esc(blurbs[p.id] || '')}</p>
            <span class="cat-meta">${p.sections && p.sections.length ? p.sections.length + ' 节' : '入口'}</span>
          </a>`).join('')}</div>
      </section>`;
    }).join('');
  }

  function renderLiveList() {
    const host = $('#liveList');
    if (!host || !window.EA_FEED) return;
    const F = window.EA_FEED;
    const pick = ['公众号', '小红书', '热点', '精选'];
    const rows = [];
    pick.forEach((ch) => {
      (F.items || []).filter((x) => x.channel === ch).slice(0, 3).forEach((x) => rows.push({ ...x, ch }));
    });
    host.innerHTML = rows.slice(0, 12).map((x) => `
      <a class="live-row" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">
        <span class="live-ch">${esc(x.ch)}</span>
        <span class="live-t">${esc(x.title)}</span>
        <span class="live-s">${esc(x.source || '')}</span>
      </a>`).join('') || '<p class="sub-note">暂无收录</p>';
  }

  function renderHomeDashboard() {
    const sc = $('#dashScores');
    if (sc && DATA.scores) {
      const top = DATA.scores.filter((x) => x.conf === 'high').slice(0, 5);
      sc.innerHTML = top.map((x) => `<div class="dp-row"><span>${esc(x.model)}</span><i>${esc(x.bench)}</i><b>${x.value}${esc(x.unit || '')}</b></div>`).join('') || '<div class="dp-empty">暂无核查成绩</div>';
    }
    const feed = $('#dashFeed');
    if (feed) feed.innerHTML = DATA.changelog.slice(0, 3).map((c) => `<div class="dp-row"><span>${esc(c.v)}</span><i>${esc(c.tag)}</i><b>${esc((c.items || [])[0] || '').slice(0, 18)}…</b></div>`).join('');
    const spec = $('#dashSpec');
    if (spec) {
      const P = window.EA_PAPERS || { vla: [], wam: [] };
      const R = window.EA_ROUTES ? window.EA_ROUTES.questions.length : 0;
      spec.innerHTML = [
        ['VLA 论文', P.vla.length], ['WAM 论文', P.wam.length], ['研究问题', R], ['评测基准', DATA.benchmarks.length]
      ].map(([k, v]) => `<div class="dp-row"><span>${k}</span><b>${v}</b></div>`).join('');
    }
    const reg = $('#dashRegion');
    if (reg) {
      const m = {};
      DATA.companies.forEach((c) => { m[c.region] = (m[c.region] || 0) + 1; });
      const ent = Object.entries(m).sort((a, b) => b[1] - a[1]);
      reg.innerHTML = ent.map(([k, v]) => `<div class="dp-row"><span>${esc(k)}</span><div class="hp-track"><i style="width:${Math.round(v / ent[0][1] * 100)}%"></i></div><b>${v}</b></div>`).join('');
    }
  }

  function renderHeroPanel() {
    const host = $('#heroPanel');
    if (!host) return;
    const meta = DATA.meta;
    const latest = DATA.changelog[0];
    const papers = window.EA_PAPERS ? window.EA_PAPERS.meta.count : '—';
    const rows = [
      ['更新于', meta.updatedAt],
      ['下次复核', meta.nextReview],
      ['论文索引', papers + ' 篇'],
      ['企业档案', DATA.companies.length + ' 家']
    ];
    const changes = (latest.items || []).slice(0, 2);
    host.innerHTML = `
      <div class="hp-head"><span class="hp-live">SNAPSHOT</span><b>${esc(meta.version)}</b></div>
      <div class="hp-rows">
        ${rows.map(([k, v]) => `<div class="hp-row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}
      </div>
      <div class="hp-sub">最近变更 · ${esc(latest.v)}</div>
      <ul class="hp-changes">${changes.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
      <a class="hp-more" href="about.html">更新与来源 <span aria-hidden="true">→</span></a>`;
  }

  function renderEntryCards() {
    const host = $('#entryGrid');
    if (!host) return;
    const P = window.EA_PAPERS || { vla: [], wam: [] };
    const fam = DATA.models.families;
    const counts = {
      eco: `${DATA.companies.length} 家企业 · ${DATA.forms.length} 类本体`,
      vla: `${P.vla.length} 篇论文 · ${fam.filter((f) => f.track === 'vla' || f.track === 'both').length} 个模型`,
      wam: `${P.wam.length} 篇论文 · ${fam.filter((f) => f.track === 'wam' || f.track === 'both').length} 个模型`,
      data: `${DATA.dataMethods.length} 种采法 · ${DATA.benchmarks.length} 个基准`,
      learn: `${DATA.courses.length} 条课程与资源`,
      routes: window.EA_ROUTES ? `${window.EA_ROUTES.questions.length} 个问题 · ${window.EA_ROUTES.questions.reduce((n, q) => n + q.branches.length, 0)} 条路线` : ''
    };
    host.innerHTML = EA.AREAS
      .map((a, i) => `
      <a class="entry-card reveal" href="${a.file}" data-spot style="transition-delay:${i * 40}ms">
        <span class="ec-num">0${i + 1}</span>
        <span class="ec-arrow" aria-hidden="true">→</span>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.desc)}</p>
        <div class="ec-foot">
          <span class="ec-count">${esc(counts[a.id] || '')}</span>
          <span class="ec-enter">进入</span>
        </div>
      </a>`
      )
      .join('');
    EA.observeReveals(host);
  }

  /* ------------------------------------------------------------ routes */
  function renderRouteGrid() {
    const host = $('#routeGrid');
    if (!host || !window.EA_ROUTES) return;
    host.innerHTML = window.EA_ROUTES.questions
      .map((q) => {
        const inner = `
          <div class="rq-top"><span class="rq-num">${esc(q.num)}</span><span class="rq-status ${q.status}">${q.status === 'ready' ? '已展开' : '筹备中'}</span></div>
          <h3>${esc(q.title)}</h3>
          <p class="rq-q">${esc(q.q)}</p>
          <div class="rq-tags">${q.branches.map((b) => `<span>${esc(b)}</span>`).join('')}</div>
          <div class="rq-foot"><span>${esc(q.domains.join(' / '))}</span><span class="rq-take">${esc(q.take)}</span></div>`;
        return q.status === 'ready'
          ? `<a class="rq-card ready reveal" href="${q.href}">${inner}<span class="rq-go">进入 →</span></a>`
          : `<div class="rq-card reveal">${inner}</div>`;
      })
      .join('');
    EA.observeReveals(host);
  }

  /* ------------------------------------------------------------ latency budget */
  function renderRtBudget() {
    const host = $('#rtBudget');
    if (!host || !DATA.models || !DATA.models.budget) return;
    const total = DATA.models.budget.reduce((n, b) => n + b.ms, 0);
    host.innerHTML =
      DATA.models.budget
        .map((b) => {
          const pct = (b.ms / total) * 100;
          return `<div class="rt-row">
            <span class="rt-label">${esc(b.step)}</span>
            <div class="rt-track"><i style="width:${pct.toFixed(1)}%"></i></div>
            <b>${b.ms}ms</b>
            <em>${pct.toFixed(0)}%</em>
          </div>`;
        })
        .join('') +
      `<div class="rt-total"><span>端到端合计</span><b>${total} ms</b><em>30fps 相机 · 单帧</em></div>`;
  }

  /* ------------------------------------------------------------ papers */
  function renderPapers(track, query) {
    const host = document.getElementById(track + '-paperList');
    const P = window.EA_PAPERS;
    if (!host || !P) return;
    const q = (query || '').trim().toLowerCase();
    const all = (P[track] || []).filter((x) => !q || (x.title + ' ' + x.group).toLowerCase().includes(q));
    const groups = Array.from(new Set(all.map((x) => x.group)));
    host.innerHTML = groups
      .map((g) => {
        const items = all.filter((x) => x.group === g);
        return `
        <section class="paper-group" id="${EA.gid(g)}">
          <h4 class="pg-title">${esc(g.replace(/^细读 · /, ''))}<span>${items.length}</span></h4>
          <div class="paper-list">
            ${items
              .map((x) => {
                const ext = /^https?:/.test(x.url);
                return `<a class="paper" id="p-${esc(x.slug)}" href="${esc(x.url)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ''}>
                  <span class="pp-title">${esc(x.title)}</span><span class="pp-go" aria-hidden="true">${ext ? '↗' : '→'}</span>
                </a>`;
              })
              .join('')}
          </div>
        </section>`;
      })
      .join('');
    const count = document.getElementById(track + 'PaperCount');
    if (count) count.textContent = q ? `${all.length} / ${(P[track] || []).length} 篇` : `${all.length} 篇`;
  }

  function renderTrackModels(track) {
    const host = document.getElementById(track + '-modelList');
    if (!host) return;
    const fams = DATA.models.families.filter((f) => f.track === track || f.track === 'both');
    host.innerHTML = fams
      .map((f) => {
        let href = f.url || '';
        if (href.startsWith('#')) href = 'models.html' + href;
        const tag = href ? 'a' : 'article';
        const attrs = href
          ? ` href="${esc(href)}"${href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}`
          : '';
        return `
      <${tag} class="family"${attrs} title="${esc(f.name)}">
        <div class="fam-name">${esc(f.name)}</div>
        <div class="fam-kind">${esc(f.kind)}</div>
        <div class="fam-org">${esc(f.org)}</div>
        <div class="fam-note">${esc(f.note)}</div>
      </${tag}>`;
      })
      .join('');
  }

  function renderHomeUpdates() {
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('homeVersion', 'v' + meta.version);
    set('homeDate', fmtDate(meta.updatedAt));
    set('homeReview', meta.nextReview);
    set('homeCompanies', DATA.companies.length + ' 家');
    const host = $('#homeUpdates');
    if (!host) return;
    host.innerHTML = DATA.changelog
      .slice(0, 2)
      .map(
        (c) => `
      <div class="tl-item">
        <div class="tl-head">
          <span class="tl-v">v${esc(c.v)}</span>
          <span class="tl-date">${esc(c.date)}</span>
          ${c.tag ? `<span class="tl-tag">${esc(c.tag)}</span>` : ''}
        </div>
        <ul class="tl-items">${c.items.slice(0, 3).map((it) => `<li>${esc(it)}</li>`).join('')}</ul>
      </div>`
      )
      .join('');
  }

  /* ------------------------------------------------------------ companies */
  function regionList() {
    const set = ['海外', '北京', '上海', '杭州', '深圳', '其他'];
    const list = set.map((r) => ({ r, n: DATA.companies.filter((c) => c.region === r).length })).sort((a, b) => b.n - a.n);
    return [{ r: '全部', n: DATA.companies.length }, ...list];
  }

  function renderRegionChips() {
    const host = $('#regionChips');
    if (!host) return;
    host.innerHTML = regionList()
      .map(
        (x) => `<button class="chip ${state.region === x.r ? 'is-active' : ''}" type="button" data-region="${esc(x.r)}" aria-pressed="${state.region === x.r}">${esc(x.r)}<small>${x.n}</small></button>`
      )
      .join('');
  }

  function matchesForm(c, name) {
    const f = DATA.forms.find((x) => x.name === name);
    const kws = (f && f.match) || [];
    return kws.some((k) => (c.forms || []).some((cf) => cf.includes(k)));
  }

  function filteredCompanies() {
    const q = state.companyQuery.trim().toLowerCase();
    return DATA.companies.filter((c) => {
      if (state.region !== '全部' && c.region !== state.region) return false;
      if (state.form && !matchesForm(c, state.form)) return false;
      if (!q) return true;
      const hay = [c.name, c.en, c.city, c.model, c.note, ...(c.forms || []), ...(c.tasks || [])].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }

  function renderCompanies() {
    const host = $('#companyGrid');
    if (!host) return;
    const list = filteredCompanies();
    const filtering = state.region !== '全部' || !!state.companyQuery || !!state.form;
    const shown = !filtering && !state.expanded ? list.slice(0, 12) : list;
    const countEl = $('#companyCount');
    if (countEl) countEl.textContent = list.length;
    const empty = $('#companyEmpty');
    if (empty) empty.hidden = list.length > 0;
    const bar = $('#activeFilter');
    if (bar) {
      bar.hidden = !state.form;
      const af = $('#activeForm');
      if (af) af.textContent = state.form || '';
      const afc = $('#activeFormCount');
      if (afc) afc.textContent = state.form ? `${list.length} 家` : '';
    }
    const more = $('#companyMore');
    if (more) {
      more.hidden = filtering || list.length <= 12;
      more.querySelector('span').textContent = state.expanded ? '收起' : `显示全部 ${list.length} 家`;
    }
    host.innerHTML = shown
      .map((c, i) => {
        const direct = !!c.url;
        const href = direct ? c.url : 'https://www.bing.com/search?q=' + encodeURIComponent(c.name + ' 官网');
        const jump = direct ? '官网' : '搜索官网';
        return `
      <a class="company-card reveal" style="transition-delay:${Math.min(i * 18, 260)}ms" data-spot
         href="${esc(href)}" target="_blank" rel="noopener noreferrer"
         aria-label="${esc(c.name)} ${direct ? '官网' : '官网搜索'}（新窗口打开）"
         title="${direct ? '打开官网：' + esc(c.url) : '未收录公开官网，点击搜索'}">
        <div class="cc-top">
          <span class="cc-name">${esc(c.name)}</span>
          <span class="cc-en">${esc(c.en || '')}</span>
          <span class="cc-region" data-r="${esc(c.region)}">${esc(c.city || c.region)}</span>
        </div>
        <div class="cc-model">${esc(c.model)}</div>
        <div class="cc-tags">${(c.forms || []).map((f) => `<span class="tag">${esc(f)}</span>`).join('')}${(c.tasks || [])
          .slice(0, 3)
          .map((t) => `<span class="tag">${esc(t)}</span>`)
          .join('')}</div>
        <p class="cc-note">${esc(c.note)}</p>
        <div class="cc-foot">
          <span class="dot-mini ${c.conf === 'mid' ? 'mid' : ''}"></span>
          <span>${c.conf === 'mid' ? '媒体口径 / 待核' : '一手公开信息'}</span>
          <span class="stage">${esc(c.stage || '')}</span>
          <span class="cc-jump ${direct ? '' : 'is-search'}">${jump}</span>
        </div>
      </a>`;
      })
      .join('');
    EA.observeReveals(host);
  }

  /* ------------------------------------------------------------ capability */
  function renderForms() {
    const host = $('#formGrid');
    if (!host) return;
    const count = $('#formCount');
    if (count) count.textContent = DATA.forms.length;
    host.innerHTML = DATA.forms
      .map(
        (f) => `
      <a class="form-card reveal" href="companies.html?form=${encodeURIComponent(f.name)}"
         title="查看 ${esc(f.name)} 相关企业">
        <div class="fc-top"><span class="fc-name">${esc(f.name)}</span><span class="fc-en">${esc(f.en)}</span></div>
        <p class="fc-desc">${esc(f.desc)}</p>
        <div class="fc-spec">${(f.spec || []).map((s) => `<span>${esc(s)}</span>`).join('')}</div>
        <div class="fc-hard"><b>难点</b><span>${esc(f.hard)}</span></div>
        <div class="fc-who"><b>代表</b><span>${esc(f.who)}</span></div>
        <div class="fc-more">查看相关企业 <span aria-hidden="true">→</span></div>
      </a>`
      )
      .join('');
    EA.observeReveals(host);
  }

  function renderLadder() {
    const host = $('#taskLadder');
    if (!host) return;
    host.innerHTML = DATA.taskLadder
      .map(
        (l) => `
      <div class="ladder-item reveal">
        <span class="li-lv">${esc(l.level)}</span>
        <div class="li-name">${esc(l.name)}</div>
        <p class="li-desc">${esc(l.desc)}</p>
        <div class="li-signal">${esc(l.signal)}</div>
      </div>`
      )
      .join('');
    EA.observeReveals(host);
  }

  function renderTaskCats() {
    const host = $('#taskCats');
    if (!host) return;
    const max = Math.max(...DATA.taskCategories.map((t) => t.share));
    host.innerHTML = DATA.taskCategories
      .map(
        (t) => `
      <div class="taskcat">
        <div class="tc-row">
          <span class="tc-name">${esc(t.name)}</span>
          <span class="tc-en">${esc(t.en)}</span>
          <span class="tc-share">${t.share}%</span>
        </div>
        <div class="tc-bar"><i data-bar="${(t.share / max) * 100}"></i></div>
        <div class="tc-metrics">主指标 · ${esc(t.metrics)}</div>
      </div>`
      )
      .join('');
    animateBars(host);
  }

  function renderAcceptance() {
    const host = $('#acceptGroups');
    if (host) {
      host.innerHTML = DATA.acceptance.groups
        .map(
          (g, i) => `
        <section class="accept-group reveal">
          <div class="ag-title"><i>${String(i + 1).padStart(2, '0')}</i>${esc(g.title)}</div>
          <ul class="ag-list">${g.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>
        </section>`
        )
        .join('');
    }
    const tb = $('#acceptTable');
    if (tb) {
      tb.innerHTML = DATA.acceptance.table
        .map(
          (r) => `<tr><td>${esc(r.task)}</td><td>${esc(r.primary)}</td><td><span style="color:var(--accent);font-family:var(--font-mono);font-size:11px">${esc(r.target)}</span></td></tr>`
        )
        .join('');
    }
    const rules = $('#acceptRules');
    if (rules) {
      rules.innerHTML = DATA.acceptance.rules
        .map((r, i) => `<div class="tip"><b>规则 ${String(i + 1).padStart(2, '0')}</b><p>${esc(r)}</p></div>`)
        .join('');
    }
  }

  /* ------------------------------------------------------------ models */
  function renderModels() {
    const tiers = $('#tierGrid');
    if (tiers) {
      tiers.innerHTML = DATA.models.tiers
        .map(
          (t) => `
        <article class="tier reveal">
          <div class="tier-h">${esc(t.name)}</div>
          <div class="tier-w">${esc(t.where)}</div>
          <div class="tier-kv">
            <div><span>参数规模</span><b>${esc(t.size)}</b></div>
            <div><span>运行频率</span><b>${esc(t.rate)}</b></div>
            <div><span>端到端延迟</span><b>${esc(t.latency)}</b></div>
          </div>
          <p class="tier-role"><b>职责</b>${esc(t.role)}</p>
          <div class="tier-risk">风险 · ${esc(t.risk)}</div>
        </article>`
        )
        .join('');
    }
    const lvc = $('#lvcTable');
    if (lvc) {
      lvc.innerHTML = DATA.models.localVsCloud
        .map((r) => `<tr><td>${esc(r.dim)}</td><td>${esc(r.local)}</td><td>${esc(r.cloud)}</td></tr>`)
        .join('');
    }
    const budget = $('#latencyBudget');
    if (budget) {
      const max = Math.max(...DATA.models.budget.map((b) => b.ms));
      budget.innerHTML = DATA.models.budget
        .map(
          (b) => `
        <div class="budget-row" title="${esc(b.note)}">
          <span class="bl">${esc(b.step)}</span>
          <span class="bt"><i data-bar="${(b.ms / max) * 100}"></i></span>
          <span class="bv">${b.ms}ms</span>
        </div>`
        )
        .join('');
      const total = DATA.models.budget.reduce((s, b) => s + b.ms, 0);
      const bt = $('#budgetTotal');
      if (bt) bt.textContent = total + ' ms';
      animateBars(budget);
    }
    const fam = $('#familyList');
    if (fam) {
      fam.innerHTML = DATA.models.families
        .map((f) => {
          const href = f.url || '';
          const internal = href.startsWith('#');
          const tag = href ? 'a' : 'article';
          const attrs = href
            ? internal
              ? ` href="${esc(href)}"`
              : ` href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(f.name)} 官方页面（新窗口打开）"`
            : '';
          return `
        <${tag} class="family"${attrs} title="${esc(f.name)}">
          <div class="fam-name">${esc(f.name)}</div>
          <div class="fam-kind">${esc(f.kind)}</div>
          <div class="fam-org">${esc(f.org)}</div>
          <div class="fam-note">${esc(f.note)}</div>
        </${tag}>`;
        })
        .join('');
    }
  }

  function renderOpenModels() {
    const host = $('#openModelGrid');
    if (!host) return;
    host.innerHTML = DATA.openModels
      .map((m) => {
        const name = m.url
          ? `<a class="oc-name is-link" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">${esc(m.name)}</a>`
          : `<span class="oc-name">${esc(m.name)}</span>`;
        return `
      <article class="open-card reveal" data-spot>
        <div class="oc-top">${name}<span class="oc-params">${esc(m.params)}</span></div>
        <div class="oc-org">${esc(m.org)} · ${esc(m.kind)}</div>
        <div class="oc-tags">
          <span class="oc-tag lic">${esc(m.license)}</span>
          <span class="oc-tag">${esc(m.fit)}</span>
        </div>
        <p class="oc-note">${esc(m.note)}</p>
      </article>`;
      })
      .join('');
    EA.observeReveals(host);
  }

  /* ------------------------------------------------------------ training + data */
  function renderTraining() {
    const host = $('#trainPipeline');
    if (!host) return;
    host.innerHTML = DATA.training.steps
      .map(
        (s) => `
      <li class="step reveal">
        <span class="step-n">${esc(s.n)}</span>
        <div class="step-t">${esc(s.t)}</div>
        <p class="step-d">${esc(s.d)}</p>
        <div class="step-out"><b>产出</b> · ${esc(s.out)}</div>
      </li>`
      )
      .join('');
    const tips = $('#trainTips');
    if (tips) {
      tips.innerHTML = DATA.training.tips.map((t) => `<div class="tip reveal"><b>${esc(t.t)}</b><p>${esc(t.d)}</p></div>`).join('');
    }
    EA.observeReveals(host);
  }

  function meter(v, kind) {
    let html = '<span class="m-bar' + (kind === 'cost' ? ' cost' : '') + '">';
    for (let i = 1; i <= 5; i++) html += `<i class="${i <= v ? 'on' : ''}"></i>`;
    return html + '</span>';
  }

  function renderMethods() {
    const host = $('#methodGrid');
    if (!host) return;
    host.innerHTML = DATA.dataMethods
      .map(
        (m) => `
      <article class="method reveal">
        <div class="m-top">
          <span class="m-name">${esc(m.name)}</span>
          <span class="m-en">${esc(m.en)}</span>
          <span class="m-gap" data-gap="${esc(m.gap)}">gap ${esc(m.gap)}</span>
        </div>
        <p class="m-how">${esc(m.how)}</p>
        <div class="m-meters">
          <div class="m-row" title="成本：1 最低，5 最高"><span>成本</span>${meter(m.cost, 'cost')}<b>${m.cost}/5</b></div>
          <div class="m-row" title="可获取的数据规模"><span>规模</span>${meter(m.scale)}<b>${m.scale}/5</b></div>
          <div class="m-row" title="动作真值与接触信息质量"><span>动作质量</span>${meter(m.quality)}<b>${m.quality}/5</b></div>
        </div>
        <p class="m-fit"><b>最适合</b>${esc(m.fit)}</p>
        <div class="m-tradeoff"><span class="pro">+ ${esc(m.good)}</span><span class="con">− ${esc(m.bad)}</span></div>
      </article>`
      )
      .join('');
    EA.observeReveals(host);
  }

  /* ------------------------------------------------------------ benchmarks */
  function benchGroups() {
    return ['全部', ...Array.from(new Set(DATA.benchmarks.map((b) => b.group)))];
  }

  function renderBenchChips() {
    const host = $('#benchChips');
    if (!host) return;
    const bc = $('#benchCount');
    if (bc) bc.textContent = DATA.benchmarks.length;
    host.innerHTML = benchGroups()
      .map((g) => {
        const n = g === '全部' ? DATA.benchmarks.length : DATA.benchmarks.filter((b) => b.group === g).length;
        return `<button class="chip ${state.benchGroup === g ? 'is-active' : ''}" type="button" data-bench="${esc(g)}" aria-pressed="${state.benchGroup === g}">${esc(g)}<small>${n}</small></button>`;
      })
      .join('');
  }

  function renderBenchmarks() {
    const host = $('#benchGrid');
    if (!host) return;
    const list = DATA.benchmarks.filter((b) => state.benchGroup === '全部' || b.group === state.benchGroup);
    host.innerHTML = list
      .map((b) => {
        const href = b.url || '';
        const tag = href ? 'a' : 'article';
        const attrs = href ? ` href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(b.name)} 官网（新窗口打开）"` : '';
        return `
      <${tag} class="bench-card reveal"${attrs}>
        <div class="bc-top"><span class="bc-name">${esc(b.name)}</span><span class="bc-year">${esc(b.year)}</span></div>
        <div class="bc-org">${esc(b.org)} · ${esc(b.group)}</div>
        <span class="bc-metric">${esc(b.metric)}</span>
        <p class="bc-why">${esc(b.why)}</p>
        <div class="bc-note">⚠ ${esc(b.note)}</div>
      </${tag}>`;
      })
      .join('');
    EA.observeReveals(host);
    const rules = $('#benchRules');
    if (rules) rules.innerHTML = DATA.benchRules.map((r) => `<li>${esc(r)}</li>`).join('');
  }

  /* ------------------------------------------------------------ courses */
  function renderCourseChips() {
    const host = $('#courseChips');
    if (!host) return;
    const cc = $('#courseCount');
    if (cc) cc.textContent = DATA.courses.length;
    const kinds = ['全部', ...Array.from(new Set(DATA.courses.map((c) => c.kind)))];
    host.innerHTML = kinds
      .map((k) => {
        const n = k === '全部' ? DATA.courses.length : DATA.courses.filter((c) => c.kind === k).length;
        return `<button class="chip ${state.courseKind === k ? 'is-active' : ''}" type="button" data-course="${esc(k)}" aria-pressed="${state.courseKind === k}">${esc(k)}<small>${n}</small></button>`;
      })
      .join('');
  }

  function renderCourses() {
    const host = $('#courseGrid');
    if (!host) return;
    const list = DATA.courses.filter((c) => state.courseKind === '全部' || c.kind === state.courseKind);
    host.innerHTML = list
      .map((c) => {
        const tag = c.url ? 'a' : 'div';
        const attrs = c.url ? ` href="${esc(c.url)}" target="_blank" rel="noopener noreferrer"` : '';
        return `
      <${tag} class="course-card ${c.url ? 'is-link' : ''} reveal"${attrs}>
        <div class="cc2-top"><span class="cc2-name">${esc(c.name)}</span><span class="cc2-kind">${esc(c.kind)}</span></div>
        <div class="cc2-org">${esc(c.org)}${c.lang ? ' · ' + esc(c.lang) : ''}</div>
        <p class="cc2-note">${esc(c.note)}</p>
      </${tag}>`;
      })
      .join('');
    EA.observeReveals(host);
  }

  /* ------------------------------------------------------------ playbook */
  function renderScenario() {
    const host = $('#scenarioList');
    if (!host) return;
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem('ea:checks')) || {}; } catch (e) {}
    host.innerHTML = DATA.roadmap.scenario
      .map((s, i) => {
        const key = 'sc' + i;
        const done = !!saved[key];
        return `
      <label class="check ${done ? 'is-done' : ''}">
        <input type="checkbox" data-check="${key}" ${done ? 'checked' : ''} />
        <span class="check-box"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12.5 5 5L20 6.5"/></svg></span>
        <span class="check-body">
          <span class="ct">${String(i + 1).padStart(2, '0')} · ${esc(s.t)}</span>
          <span class="cd">${esc(s.d)}</span>
        </span>
        <span class="check-gate">验收 · ${esc(s.check)}</span>
      </label>`;
      })
      .join('');
  }

  function renderMinis() {
    const t = $('#trainingList');
    if (t) {
      t.innerHTML = DATA.roadmap.training
        .map((x, i) => `<div class="mini reveal"><span class="idx">T${String(i + 1).padStart(2, '0')}</span><b>${esc(x.t)}</b><p>${esc(x.d)}</p></div>`)
        .join('');
    }
    const m = $('#modelList');
    if (m) {
      m.innerHTML = DATA.roadmap.model
        .map((x, i) => `<div class="mini reveal"><span class="idx">M${String(i + 1).padStart(2, '0')}</span><b>${esc(x.t)}</b><p>${esc(x.d)}</p></div>`)
        .join('');
    }
    EA.observeReveals(document);
  }

  function renderIssues() {
    const host = $('#issueList');
    if (!host) return;
    host.innerHTML = DATA.roadmap.issues
      .map(
        (x, i) => `
      <details class="issue" ${i === 0 ? 'open' : ''}>
        <summary>${esc(x.s)}<span class="kpi-chip">${esc(x.kpi)}</span></summary>
        <div class="issue-body">
          <div class="ib-row cause"><b>根因</b>${esc(x.cause)}</div>
          <div class="ib-row fix"><b>对策</b>${esc(x.fix)}</div>
        </div>
      </details>`
      )
      .join('');
  }

  function renderPlan() {
    const host = $('#planList');
    if (!host) return;
    host.innerHTML = DATA.roadmap.plan
      .map(
        (p) => `
      <div class="plan-row">
        <div class="pr-w">${esc(p.w)}</div>
        <div>
          <div class="pr-t">${esc(p.t)}</div>
          <p class="pr-d">${esc(p.d)}</p>
          <div class="pr-gate">${esc(p.gate)}</div>
        </div>
      </div>`
      )
      .join('');
  }

  /* ------------------------------------------------------------ about */
  function renderUpdates() {
    const tl = $('#changelogList');
    if (tl) {
      tl.innerHTML = DATA.changelog
        .map(
          (c) => `
        <div class="tl-item">
          <div class="tl-head">
            <span class="tl-v">v${esc(c.v)}</span><span class="tl-date">${esc(c.date)}</span>
            ${c.tag ? `<span class="tl-tag">${esc(c.tag)}</span>` : ''}
          </div>
          <ul class="tl-items">${c.items.map((it) => `<li>${esc(it)}</li>`).join('')}</ul>
        </div>`
        )
        .join('');
    }
    const src = $('#sourceList');
    if (src) {
      src.innerHTML = DATA.sources
        .map((s) => {
          let host = '';
          try { host = new URL(s.u).hostname.replace(/^www\./, ''); } catch (e) {}
          return `<li><a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(s.t)}<span class="src-url">${esc(host)}</span></a></li>`;
        })
        .join('');
    }
    const cav = $('#caveatText');
    if (cav) cav.textContent = meta.caveat;

    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('srcVersion', 'v' + meta.version);
    set('srcDate', fmtDate(meta.updatedAt));
    set('srcOrigin', DATA.__origin || '内置 data.js');
    const d = daysSince(meta.updatedAt);
    set('srcFresh', d <= meta.staleAfterDays ? `新鲜 · ${d <= 0 ? '今天更新' : d + ' 天前更新'}` : d <= meta.staleAfterDays * 2 ? `偏旧 · 已 ${d} 天未复核` : `过期 · 已 ${d} 天未复核`);
    set('srcChecked', localStorage.getItem('ea:lastCheck') || '尚未检查');

    const clearBtn = $('#clearOverrideBtn');
    if (clearBtn) clearBtn.hidden = !DATA.__origin;
  }

  /* ------------------------------------------------------------ animate */
  function animateBars(scope) {
    const bars = $$('[data-bar]', scope || document);
    if (reduced) { bars.forEach((b) => (b.style.width = b.dataset.bar + '%')); return; }
    const run = () => bars.forEach((b, i) => {
      b.style.transitionDelay = Math.min(i * 60, 500) + 'ms';
      b.style.width = b.dataset.bar + '%';
    });
    requestAnimationFrame(() => setTimeout(run, 120));
  }

  /* ------------------------------------------------------------ bindings */
  function bindPage() {
    const moreBtn = $('#companyMore');
    if (moreBtn) {
      moreBtn.addEventListener('click', () => {
        state.expanded = !state.expanded;
        renderCompanies();
        if (!state.expanded) {
          const el = document.getElementById('companies');
          if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: reduced ? 'auto' : 'smooth' });
        }
      });
    }
    const regionChips = $('#regionChips');
    if (regionChips) {
      regionChips.addEventListener('click', (e) => {
        const b = e.target.closest('[data-region]');
        if (!b) return;
        state.region = b.dataset.region;
        $$('#regionChips .chip').forEach((c) => {
          const on = c.dataset.region === state.region;
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-pressed', String(on));
        });
        renderCompanies();
      });
    }
    const search = $('#companySearch');
    if (search) {
      let qTimer = null;
      search.addEventListener('input', (e) => {
        clearTimeout(qTimer);
        const v = e.target.value;
        qTimer = setTimeout(() => { state.companyQuery = v; renderCompanies(); }, 90);
      });
    }

    const benchChips = $('#benchChips');
    if (benchChips) {
      benchChips.addEventListener('click', (e) => {
        const b = e.target.closest('[data-bench]');
        if (!b) return;
        state.benchGroup = b.dataset.bench;
        $$('#benchChips .chip').forEach((c) => {
          const on = c.dataset.bench === state.benchGroup;
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-pressed', String(on));
        });
        renderBenchmarks();
      });
    }

    const courseChips = $('#courseChips');
    if (courseChips) {
      courseChips.addEventListener('click', (e) => {
        const b = e.target.closest('[data-course]');
        if (!b) return;
        state.courseKind = b.dataset.course;
        $$('#courseChips .chip').forEach((c) => {
          const on = c.dataset.course === state.courseKind;
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-pressed', String(on));
        });
        renderCourses();
      });
    }

    const tabs = $$('.tab');
    const indicator = $('.tab-indicator');
    if (tabs.length && indicator) {
      const moveIndicator = () => {
        const active = $('.tab.is-active');
        if (!active) return;
        indicator.style.width = active.offsetWidth + 'px';
        indicator.style.transform = `translateX(${active.offsetLeft - 4}px)`;
      };
      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          tabs.forEach((t) => {
            const on = t === tab;
            t.classList.toggle('is-active', on);
            t.setAttribute('aria-selected', String(on));
            const pane = document.getElementById('pane-' + t.dataset.tab);
            if (pane) { pane.hidden = !on; pane.classList.toggle('is-active', on); }
          });
          moveIndicator();
          if (window.innerWidth < 720) tab.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
        });
        tab.addEventListener('keydown', (e) => {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
          e.preventDefault();
          const i = tabs.indexOf(tab);
          const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
          next.focus();
          next.click();
        });
      });
      moveIndicator();
      window.addEventListener('resize', moveIndicator);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);
    }

    const scenario = $('#scenarioList');
    if (scenario) {
      scenario.addEventListener('change', (e) => {
        const cb = e.target.closest('input[data-check]');
        if (!cb) return;
        let saved = {};
        try { saved = JSON.parse(localStorage.getItem('ea:checks')) || {}; } catch (err) {}
        saved[cb.dataset.check] = cb.checked;
        localStorage.setItem('ea:checks', JSON.stringify(saved));
        const label = cb.closest('.check');
        if (label) label.classList.toggle('is-done', cb.checked);
        const done = Object.values(saved).filter(Boolean).length;
        if (cb.checked && done === DATA.roadmap.scenario.length) toast('场景检查表已全部完成 🎉');
      });
    }

    document.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-copy]');
      if (!b) return;
      const src = document.getElementById(b.dataset.copy);
      if (!src) return;
      const text = src.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      const old = b.textContent;
      b.textContent = '已复制';
      b.classList.add('is-copied');
      setTimeout(() => { b.textContent = old; b.classList.remove('is-copied'); }, 1600);
    });

    const refreshBtn = $('#refreshDataBtn');
    if (refreshBtn) refreshBtn.addEventListener('click', () => EA.checkUpdates(true));
    const clearBtn = $('#clearOverrideBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        localStorage.removeItem('ea:dataOverride');
        toast('已清除本地覆盖版本，即将刷新…');
        setTimeout(() => location.reload(), 650);
      });
    }

    const params = new URLSearchParams(location.search);
    const q = params.get('q');
    if (q && search) {
      search.value = q;
      state.companyQuery = q;
      renderCompanies();
    }
    const formParam = params.get('form');
    if (formParam) {
      state.form = formParam;
      renderCompanies();
    }
    const clearForm = $('#clearForm');
    if (clearForm) {
      clearForm.addEventListener('click', () => {
        state.form = '';
        history.replaceState({}, '', location.pathname);
        renderCompanies();
      });
    }

    ['vla', 'wam'].forEach((track) => {
      const inp = document.getElementById(track + 'PaperFilter');
      if (inp) inp.addEventListener('input', () => renderPapers(track, inp.value));
    });
  }

  /* ------------------------------------------------------------ counts in page hero */
  function fillCounts() {
    const C = {
      companies: DATA.companies.length,
      regions: 6,
      scores: (DATA.scores||[]).length,
      scoresVerified: (DATA.scores||[]).filter((x)=>x.conf==='high').length,
      scoresWarn: (DATA.scores||[]).filter((x)=>x.conf==='warn').length,
      digest: (window.EA_DIGEST||[]).length,
      obs: (window.EA_OBS||[]).length,
      concepts: (window.EA_CONCEPTS||[]).length,
      archive: (window.EA_ARCHIVE||{}).count || 0,
      urls: DATA.companies.filter((c) => c.url).length,
      forms: DATA.forms.length,
      tasks: DATA.taskCategories.length,
      acceptance: DATA.acceptance.groups.length,
      tiers: DATA.models.tiers.length,
      dims: DATA.models.localVsCloud.length,
      budget: DATA.models.budget.reduce((s, b) => s + b.ms, 0),
      families: DATA.models.families.length,
      openModels: DATA.openModels.length,
      steps: DATA.training.steps.length,
      methods: DATA.dataMethods.length,
      tips: DATA.training.tips.length,
      benchmarks: DATA.benchmarks.length,
      benchGroups: new Set(DATA.benchmarks.map((b) => b.group)).size,
      benchRules: DATA.benchRules.length,
      courses: DATA.courses.length,
      scenario: DATA.roadmap.scenario.length,
      issues: DATA.roadmap.issues.length,
      plan: DATA.roadmap.plan.length,
      changelog: DATA.changelog.length,
      sources: DATA.sources.length,
      reviewDays: Math.max(0, daysUntil(meta.nextReview)),
      papersVla: (window.EA_PAPERS ? window.EA_PAPERS.vla.length : 0),
      papersWam: (window.EA_PAPERS ? window.EA_PAPERS.wam.length : 0),
      vlaModels: DATA.models.families.filter((f) => f.track === 'vla' || f.track === 'both').length,
      wamModels: DATA.models.families.filter((f) => f.track === 'wam' || f.track === 'both').length,
      groupsVla: window.EA_PAPERS ? new Set(window.EA_PAPERS.vla.map((x) => x.group)).size : 0,
      groupsWam: window.EA_PAPERS ? new Set(window.EA_PAPERS.wam.map((x) => x.group)).size : 0
    };
    $$('[data-c]').forEach((el) => {
      const v = C[el.dataset.c];
      if (v != null) el.textContent = v;
    });
  }

  /* ------------------------------------------------------------ boot */
  function boot() {
    fillCounts();
    renderKpis();
    renderEntryCards();
    renderHomeUpdates();

    renderRegionChips();
    renderCompanies();

    renderForms();
    renderLadder();
    renderTaskCats();
    renderAcceptance();

    renderModels();
    renderOpenModels();
    renderTraining();

    renderHeroPanel();
    renderHomeDashboard();
    renderLiveList();
    renderArchive();
    renderCatalog();
    renderFeed();
    renderFeedInsights();
    renderConcepts();
    renderObservations();
    scrollToHash();
    if (window.EA_REWRITE_PAPERS) window.EA_REWRITE_PAPERS(document);
    renderPagePanel();
    renderPaperLoc();
    renderModelRelations();
    renderScores();
    renderGraph();
    renderBenchModels();
    renderRouteGrid();
    renderRtBudget();

    renderPapers('vla');
    renderPapers('wam');
    renderTrackModels('vla');
    renderTrackModels('wam');
    renderMethods();

    renderBenchChips();
    renderBenchmarks();
    renderCourseChips();
    renderCourses();

    renderScenario();
    renderMinis();
    renderIssues();
    renderPlan();

    renderUpdates();

    bindPage();
    document.dispatchEvent(new CustomEvent('ea:ready'));
  }

  boot();
})();
