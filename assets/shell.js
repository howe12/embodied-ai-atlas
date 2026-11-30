/* ==========================================================================
   站点外壳 / shell
   负责任一页共享的部分：主题、顶栏、骨架屏、侧边栏、页脚、翻页、命令面板、
   阅读进度、滚动高亮、数据新鲜度与在线数据源检查。
   页面自身的内容渲染在 assets/app.js。
   ========================================================================== */
(function () {
  'use strict';

  const AREAS = [
    { id: 'eco', title: '生态', file: 'companies.html', desc: '产业图谱、本体与任务、技术底座、落地路线' },
    { id: 'routes', title: '路线', file: 'routes.html', desc: '按研究问题组织的路线图：8 个问题、41 条路线' },
    { id: 'vla', title: 'VLA', file: 'vla.html', desc: '视觉-语言-动作：55 篇论文与模型版图' },
    { id: 'wam', title: 'WAM', file: 'wam.html', desc: '世界-动作模型：33 篇论文与模型' },
    { id: 'data', title: '数据与评测', file: 'data.html', desc: '数据采集、数据集、基准与榜单' },
    { id: 'learn', title: '学习', file: 'learn.html', desc: '课程、开源资源与学习路径' }
  ];

  const PAGES = [
    { id: 'space', file: 'space.html', area: null, title: '空间', sections: [{ id: 'space', t: '3D 空间' }], related: [{ p: 'concepts', why: '概念库' }, { p: 'catalog', why: '全站目录' }] },
    { id: 'catalog', file: 'catalog.html', area: null, title: '目录', sections: [], related: [{ p: 'home', why: '回到总览' }] },
    { id: 'home', file: 'index.html', area: null, title: '总览', sections: [{ id: 'dashboard', t: '仪表总览' }, { id: 'space-preview', t: '全息空间' }, { id: 'live', t: '最新收录' }, { id: 'chapters', t: '六个领域' }],
      related: [{ p: 'companies', why: '先看产业图谱' }, { p: 'vla', why: '再看技术主线' }] },
    { id: 'companies', file: 'companies.html', area: 'eco', title: '企业图谱',
      sections: [{ id: 'companies', t: '企业列表' }],
      related: [{ p: 'capability', why: '形态与任务的定义' }, { p: 'models', why: '这些公司在用什么模型' }] },
    { id: 'capability', file: 'capability.html', area: 'eco', title: '本体 · 任务 · 验收',
      sections: [{ id: 'forms', t: '形态与任务' }, { id: 'acceptance', t: '验收标准' }],
      related: [{ p: 'companies', why: '每类形态的代表企业' }, { p: 'benchmarks', why: '指标怎么被评测' }] },
    { id: 'models', file: 'models.html', area: 'eco', title: '技术底座',
      sections: [{ id: 'models', t: '模型与算力' }, { id: 'training', t: '训练流水线' }, { id: 'model-relations', t: '关系索引' }],
      related: [{ p: 'vla', why: 'VLA 论文与模型' }, { p: 'wam', why: '世界模型路线' }] },
    { id: 'playbook', file: 'playbook.html', area: 'eco', title: '落地路线',
      sections: [{ id: 'roadmap', t: '落地路线' }],
      related: [{ p: 'capability', why: '验收线参考' }, { p: 'benchmarks', why: '评测口径别混用' }] },
    { id: 'routes', file: 'routes.html', area: 'routes', hub: true, title: '路线总览',
      sections: [{ id: 'layers', t: '四层模型' }, { id: 'questions', t: '八个问题' }, { id: 'howto', t: '怎么用' }],
      related: [{ p: 'vla', why: '路线 VLA 侧的论文' }, { p: 'wam', why: '世界模型侧' }] },
    { id: 'route-action', file: 'route-action.html', area: 'routes', title: '动作表示',
      sections: [{ id: 'action-problem', t: '问题与约束' }, { id: 'action-branches', t: '五条路线' }, { id: 'action-matrix', t: '差异矩阵' }, { id: 'action-choose', t: '怎么选' }, { id: 'action-failures', t: '失败模式' }, { id: 'action-open', t: '开放问题' }, { id: 'action-works', t: '代表工作' }],
      related: [{ p: 'vla', why: '这一轨道的论文' }, { p: 'data', why: '动作数据与采集' }] },
    { id: 'route-architecture', file: 'route-architecture.html', area: 'routes', title: '模型组织',
      sections: [{ id: 'arch-problem', t: '问题与约束' }, { id: 'arch-branches', t: '五条路线' }, { id: 'arch-distinction', t: '双系统 vs 分层' }, { id: 'arch-matrix', t: '差异矩阵' }, { id: 'arch-choose', t: '怎么选' }, { id: 'arch-failures', t: '失败模式' }, { id: 'arch-open', t: '开放问题' }, { id: 'arch-works', t: '代表工作' }],
      related: [{ p: 'vla', why: '双系统 / 分层的论文' }, { p: 'wam', why: '世界模型侧的架构' }] },
    { id: 'route-training', file: 'route-training.html', area: 'routes', title: '怎么训练',
      sections: [{ id: 'train-problem', t: '问题与约束' }, { id: 'train-branches', t: '六条路线' }, { id: 'train-recipe', t: '真实配方' }, { id: 'train-matrix', t: '差异矩阵' }, { id: 'train-choose', t: '怎么选' }, { id: 'train-failures', t: '失败模式' }, { id: 'train-open', t: '开放问题' }, { id: 'train-works', t: '代表工作' }],
      related: [{ p: 'data', why: '数据采集与配比' }, { p: 'benchmarks', why: '训完怎么评' }] },
    { id: 'graph', file: 'graph.html', area: 'routes', title: '关系图',
      sections: [{ id: 'graph', t: '关系图' }],
      related: [{ p: 'routes', why: '回到路线总览' }, { p: 'leaderboard', why: '模型×基准成绩' }] },
    { id: 'route-realtime', file: 'route-realtime.html', area: 'routes', title: '怎么做到实时',
      sections: [{ id: 'rt-problem', t: '问题与约束' }, { id: 'rt-budget', t: '延迟预算' }, { id: 'rt-branches', t: '六条路线' }, { id: 'rt-matrix', t: '差异矩阵' }, { id: 'rt-choose', t: '怎么选' }, { id: 'rt-failures', t: '失败模式' }, { id: 'rt-open', t: '开放问题' }, { id: 'rt-works', t: '代表工作' }],
      related: [{ p: 'models', why: '端/边/云与延迟预算' }, { p: 'playbook', why: '真机部署问题' }] },
    { id: 'vla', file: 'vla.html', area: 'vla', hub: true, title: 'VLA 论文与模型',
      sections: [{ id: 'vla-route', t: '路线与必读' }, { id: 'vla-framework', t: '框架演进' }, { id: 'vla-papers', t: '论文库 55 篇' }, { id: 'vla-models', t: '模型版图' }],
      related: [{ p: 'benchmarks', why: '这些模型的分数' }, { p: 'data', why: '训练数据与评测口径' }] },
    { id: 'wam', file: 'wam.html', area: 'wam', hub: true, title: 'WAM 论文与模型',
      sections: [{ id: 'wam-framework', t: '框架演进' }, { id: 'wam-papers', t: '论文库 33 篇' }, { id: 'wam-models', t: '模型版图' }],
      related: [{ p: 'benchmarks', why: '世界模型怎么评' }, { p: 'models', why: '部署与算力' }] },
    { id: 'data', file: 'data.html', area: 'data', hub: true, title: '数据采集与数据集',
      sections: [{ id: 'data', t: '数据采集' }, { id: 'datasets', t: '数据集与评测' }],
      related: [{ p: 'benchmarks', why: '21 个基准与榜单' }, { p: 'models', why: '训练流水线' }] },
    { id: 'leaderboard', file: 'leaderboard.html', area: 'data', title: '成绩榜',
      sections: [{ id: 'scores', t: '模型 × 基准' }],
      related: [{ p: 'benchmarks', why: '基准口径与读表铁律' }, { p: 'models', why: '这些模型在哪跑' }] },
    { id: 'benchmarks', file: 'benchmarks.html', area: 'data', title: '评测与榜单',
      sections: [{ id: 'benchmarks', t: '评测与榜单' }],
      related: [{ p: 'data', why: '数据集与采集' }, { p: 'vla', why: 'VLA 模型分数' }] },
    { id: 'concepts', file: 'concepts.html', area: 'learn', title: '概念库',
      sections: [{ id: 'concepts', t: '概念库' }],
      related: [{ p: 'interpretations', why: '逐条解读' }, { p: 'graph', why: '实体关系图' }] },
    { id: 'interpretations', file: 'interpretations.html', area: 'learn', title: '解读库',
      sections: [{ id: 'observations', t: '解读库' }],
      related: [{ p: 'feed', why: '最新动态' }, { p: 'archive', why: '归档检索' }] },
    { id: 'archive', file: 'archive.html', area: 'learn', title: '归档库',
      sections: [{ id: 'archive', t: '归档库' }],
      related: [{ p: 'feed', why: '最新动态' }] },
    { id: 'feed', file: 'feed.html', area: 'learn', title: '动态与解读',
      sections: [{ id: 'observations', t: '第一性原理观察' }, { id: 'insights', t: '主题观察' }, { id: 'digest', t: '框架解读' }, { id: 'feed', t: '最新动向' }],
      related: [{ p: 'leaderboard', why: '最新成绩' }, { p: 'graph', why: '关系图' }] },
    { id: 'learn', file: 'learn.html', area: 'learn', title: '课程与资源',
      sections: [{ id: 'courses', t: '课程与资源' }],
      related: [{ p: 'vla', why: '学完去看论文' }, { p: 'playbook', why: '再落到工位' }] },
    { id: 'about', file: 'about.html', area: null, title: '更新与维护',
      sections: [{ id: 'updates', t: '更新与维护' }],
      related: [{ p: 'home', why: '回到总览' }] }
  ];

  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = (s) =>
    String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LS = {
    get(k, fb) { try { const v = localStorage.getItem(k); return v == null ? fb : v; } catch (e) { return fb; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };

  const gid = (g) => 'g-' + String(g).replace(/[\s·/（）()]+/g, '-');
  const PAPER = window.EA_PAPER || null;
  const ROOT = PAPER ? '../../' : '';
  const page = PAPER
    ? { id: 'paper', title: PAPER.title, area: PAPER.track === 'eco' ? null : PAPER.track, hub: false, sections: [], file: '' }
    : PAGES.find((p) => p.id === document.body.dataset.page) || PAGES[0];
  const isHome = page.id === 'home';

  /* ---------------------------------------------------------------- theme */
  function applyTheme(t, animate) {
    document.documentElement.setAttribute('data-theme', t);
    const mc = $('meta[name="theme-color"]');
    if (mc) mc.setAttribute('content', t === 'light' ? '#f2f4f9' : '#05060a');
    LS.set('ea:theme', t);
    if (animate) {
      const btn = $('#themeBtn');
      if (btn && !reduced) {
        btn.animate(
          [{ transform: 'scale(1)' }, { transform: 'scale(0.86) rotate(-14deg)' }, { transform: 'scale(1)' }],
          { duration: 420, easing: 'cubic-bezier(.22,1,.36,1)' }
        );
      }
    }
  }
  applyTheme(LS.get('ea:theme', 'dark'), false);

  /* ---------------------------------------------------------------- icons */
  const ICON = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    up: '<path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/>'
  };

  /* ---------------------------------------------------------------- topbar */
  const navLinks = AREAS.map((a) => {
    const active = page.area === a.id;
    return `<a href="${ROOT}${a.file}"${active ? ' class="is-active" aria-current="true"' : ''}>${a.title}</a>`;
  }).join('') + `<a href="${ROOT}space.html"${page.id === 'space' ? ' class="is-active" aria-current="true"' : ''}>空间</a>` + `<a href="${ROOT}catalog.html"${page.id === 'catalog' ? ' class="is-active" aria-current="true"' : ''}>目录</a>`;

  const topbarHTML = `
  <header class="topbar" id="topbar">
    <div class="topbar-inner">
      <a class="brand" href="${ROOT}index.html" aria-label="回到总览">
        <span class="brand-orb" aria-hidden="true"></span>
        <span class="brand-text"><b>具身智能全景台</b><i>EMBODIED AI ATLAS</i></span>
      </a>
      <nav class="topnav" aria-label="章节导航">${navLinks}</nav>
      <div class="topbar-actions">
        <button class="freshness" id="freshnessBtn" type="button" title="查看数据来源与更新状态">
          <span class="pulse" aria-hidden="true"></span>
          <span class="freshness-text"><span id="freshnessLabel">数据快照</span><i id="freshnessDate">— —</i></span>
        </button>
        <button class="search-trigger" id="searchBtn" type="button" aria-haspopup="dialog">
          <svg viewBox="0 0 24 24" aria-hidden="true">${ICON.search}</svg>
          <span>搜索</span><kbd>⌘K</kbd>
        </button>
        <button class="icon-btn" id="themeBtn" type="button" aria-label="切换深浅色" title="切换深浅色 (T)">
          <svg class="ico-sun" viewBox="0 0 24 24" aria-hidden="true">${ICON.sun}</svg>
          <svg class="ico-moon" viewBox="0 0 24 24" aria-hidden="true">${ICON.moon}</svg>
        </button>
        <button class="icon-btn" id="calmBtn" type="button" aria-label="切换冷静模式" title="冷静模式：降霓虹/减动效" aria-pressed="false">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2-6 4 12 2-6h6"/></svg>
        </button>
        <button class="icon-btn menu-btn" id="menuBtn" type="button" aria-label="打开目录" aria-expanded="false" aria-controls="sidebar">
          <svg viewBox="0 0 24 24" aria-hidden="true">${ICON.menu}</svg>
        </button>
      </div>
    </div>
    <div class="readbar" aria-hidden="true"><i id="readbarFill"></i></div>
  </header>`;

  const skeletonHTML = `
  <div class="skeleton" id="skeleton" aria-hidden="true">
    <div class="sk-top"><div class="sk sk-logo"></div><div class="sk sk-nav"></div><div class="sk sk-pill"></div></div>
    <div class="sk-body">
      <div class="sk-side">
        <div class="sk sk-line w60"></div><div class="sk sk-line w80"></div><div class="sk sk-line w50"></div>
        <div class="sk sk-line w70"></div><div class="sk sk-line w40"></div><div class="sk sk-line w65"></div>
      </div>
      <div class="sk-main">
        <div class="sk sk-eyebrow"></div>
        <div class="sk sk-title"></div><div class="sk sk-title w70"></div>
        <div class="sk sk-sub"></div>
        <div class="sk-row"><div class="sk sk-card"></div><div class="sk sk-card"></div><div class="sk sk-card"></div><div class="sk sk-card"></div></div>
        <div class="sk sk-block"></div><div class="sk sk-block short"></div>
      </div>
    </div>
    <div class="sk-status"><span class="dot"></span> 正在载入研究快照…</div>
  </div>`;

  const cmdkHTML = `
  <div class="cmdk" id="cmdk" role="dialog" aria-modal="true" aria-labelledby="cmdkTitle" hidden>
    <div class="cmdk-backdrop" data-close="1"></div>
    <div class="cmdk-panel" role="document">
      <div class="cmdk-head">
        <svg viewBox="0 0 24 24" aria-hidden="true">${ICON.search}</svg>
        <input id="cmdkInput" type="text" placeholder="搜索章节、企业、基准、课程…" autocomplete="off" aria-label="全站搜索" />
        <kbd>ESC</kbd>
      </div>
      <div class="cmdk-body" id="cmdkBody" role="listbox" aria-label="搜索结果"></div>
      <div class="cmdk-foot">
        <span><kbd>↑</kbd><kbd>↓</kbd> 选择</span>
        <span><kbd>↵</kbd> 跳转</span>
        <span id="cmdkCount"></span>
      </div>
    </div>
    <h2 id="cmdkTitle" class="sr-only">全站搜索</h2>
  </div>`;

  document.body.insertAdjacentHTML('afterbegin', topbarHTML + skeletonHTML);

  /* ---------------------------------------------------------------- toast */
  let toastTimer = null;
  function toast(msg, opts) {
    const o = Object.assign({ type: 'ok', duration: 2600, action: null }, opts || {});
    const wrap = $('#toastWrap');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'toast' + (o.type === 'warn' ? ' warn' : '');
    el.innerHTML = `<i></i><span>${esc(msg)}</span>`;
    if (o.action) {
      const b = document.createElement('button');
      b.className = 'copy-btn';
      b.type = 'button';
      b.textContent = o.action.label;
      b.style.marginLeft = '6px';
      b.addEventListener('click', () => { o.action.onClick(); dismiss(); });
      el.appendChild(b);
    }
    wrap.appendChild(el);
    function dismiss() {
      el.classList.add('out');
      setTimeout(() => el.remove(), 320);
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(dismiss, o.duration);
  }

  /* ---------------------------------------------------------------- utils */
  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const daysSince = (s) => Math.round((startOfDay(new Date()) - new Date(s + 'T00:00:00')) / 86400000);
  const fmtDate = (s) => {
    const d = new Date(s + 'T00:00:00');
    if (isNaN(d)) return s;
    return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  };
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
  function freshnessText(meta) {
    const d = daysSince(meta.updatedAt);
    const ago = d <= 0 ? '今天更新' : `${d} 天前更新`;
    if (d <= meta.staleAfterDays) return `新鲜 · ${ago}`;
    if (d <= meta.staleAfterDays * 2) return `偏旧 · 已 ${d} 天未复核`;
    return `过期 · 已 ${d} 天未复核`;
  }

  /* ---------------------------------------------------------------- sidebar */
  function buildCrumbs() {
    const el = $('.crumbs');
    if (!el) return;
    if (PAPER) {
      const a = AREAS.find((x) => x.id === PAPER.track);
      el.innerHTML = `<a href="${ROOT}index.html">总览</a><span>/</span>` +
        (a ? `<a href="${ROOT}${a.file}">${esc(a.title)}</a><span>/</span>` : '') +
        `<b>${esc(PAPER.title)}</b>`;
      return;
    }
    const area = page.area ? AREAS.find((a) => a.id === page.area) : null;
    const isHub = !!page.hub;
    let html = '<a href="index.html">总览</a>';
    if (area) html += `<span>/</span><a href="${area.file}">${esc(area.title)}</a>`;
    if (page.id !== 'home' && !isHub) html += `<span>/</span><b>${esc(page.title)}</b>`;
    el.innerHTML = html;
  }

  function buildSidebar() {
    const host = $('#sidebarInner');
    if (!host) return;
    if (PAPER) {
      const area = AREAS.find((a) => a.id === PAPER.track) || null;
      const toc = $$('.paper-content h2[id]')
        .map((h) => `<a class="sub-link" href="#${h.id}" data-target="${h.id}"><span class="t">${esc(h.textContent.replace(/\u200b/g, '').trim())}</span></a>`)
        .join('');
      host.innerHTML = `
        <div class="side-cap">论文 · PAPER</div>
        <nav class="sidenav" id="sidenav">
          ${area ? `<a class="area-link" href="${ROOT}${area.file}"><span class="t">← ${esc(area.title)}</span></a>` : ''}
          ${PAPER.track === 'vla' || PAPER.track === 'wam' ? `<a class="page-link sub" href="${ROOT}${PAPER.track}.html"><span class="t">论文库索引</span></a>` : ''}
          <div class="side-cap" style="margin:18px 0 6px">本页目录</div>
          ${toc || '<p class="side-foot" style="padding:0 10px">本页无小节</p>'}
        </nav>
        <div class="side-panel">
          <div class="side-panel-head"><span>快照状态</span><span class="badge" id="sideVersion">v—</span></div>
          <ul class="side-meta">
            <li><span>更新于</span><b id="sideUpdated">—</b></li>
            <li><span>下次复核</span><b id="sideReview">—</b></li>
            <li><span>企业条目</span><b id="sideCount">—</b></li>
          </ul>
          <button class="btn btn-ghost btn-sm" id="checkUpdateBtn" type="button">检查数据更新</button>
        </div>
        <p class="side-foot">正文来自「具身星图」，仅供研究参考。<kbd>/</kbd> 搜索</p>`;
      return;
    }
    const home = PAGES.find((p) => p.id === 'home');
    const about = PAGES.find((p) => p.id === 'about');
    let html = '<div class="side-cap">目录 · INDEX</div><nav class="sidenav" id="sidenav">';
    html += `<a class="page-link${page.id === 'home' ? ' is-active' : ''}" href="${home.file}"><span class="t">总览</span><span class="dots"></span></a>`;
    html += `<a class="page-link${page.id === 'catalog' ? ' is-active' : ''}" href="${ROOT}catalog.html"><span class="t">目录</span><span class="dots"></span></a>`;
    // 只显示当前大类：顶部导航已承担“跨大类”职责
    const curArea = AREAS.find((a) => a.id === page.area) || null;
    if (curArea) {
      const kids = PAGES.filter((p) => p.area === curArea.id);
      html += `<div class="area-label is-current">${esc(curArea.title)}</div>`;
      kids.forEach((p) => {
        html += `<a class="page-link sub${p.id === page.id ? ' is-active' : ''}" href="${p.file}"><span class="t">${esc(p.title)}</span></a>`;
      });
      page.sections.forEach((sct) => {
        html += `<a class="sub-link" href="#${sct.id}" data-target="${sct.id}"><span class="t">${esc(sct.t)}</span></a>`;
      });
      if ((curArea.id === 'vla' || curArea.id === 'wam') && window.EA_PAPERS) {
        const groups = [...new Set(window.EA_PAPERS[curArea.id].map((x) => x.group))];
        html += `<div class="side-cap" style="margin:12px 0 4px">论文分组</div>`;
        groups.forEach((g) => {
          html += `<a class="sub-link deep" href="#${gid(g)}"><span class="t">${esc(g.replace(/^细读 · /, ''))}</span></a>`;
        });
      }
    } else {
      html += `<div class="area-label is-current">总览</div>`;
      html += `<a class="page-link sub${page.id === 'space' ? ' is-active' : ''}" href="${ROOT}space.html"><span class="t">3D 空间</span></a>`;
      html += `<a class="page-link sub${page.id === 'catalog' ? ' is-active' : ''}" href="${ROOT}catalog.html"><span class="t">全站目录</span></a>`;
    }
    html += `<div class="sidenav-sep"></div><a class="page-link${page.id === 'about' ? ' is-active' : ''}" href="${about.file}"><span class="t">更新与维护</span><span class="dots"></span></a>`;
    html += '</nav>';
    html += `
      <div class="side-panel">
        <div class="side-panel-head"><span>快照状态</span><span class="badge" id="sideVersion">v—</span></div>
        <ul class="side-meta">
          <li><span>更新于</span><b id="sideUpdated">—</b></li>
          <li><span>下次复核</span><b id="sideReview">—</b></li>
          <li><span>企业条目</span><b id="sideCount">—</b></li>
        </ul>
        <button class="btn btn-ghost btn-sm" id="checkUpdateBtn" type="button">检查数据更新</button>
      </div>
      <p class="side-foot">内容为研究快照，引用前请核对一手来源。<kbd>/</kbd> 搜索 · <kbd>T</kbd> 换肤</p>`;
    host.innerHTML = html;
  }

  /* ---------------------------------------------------------------- footer + pager */
  function buildFooter() {
    const foot = $('#footer');
    const D = window.EA_DATA;
    const v = D ? 'v' + D.meta.version : 'v—';
    const d = D ? D.meta.updatedAt : '—';
    if (foot) {
      foot.innerHTML = `
        <div class="footer-mark" aria-hidden="true"></div>
        <p>具身智能全景台 · ${esc(v)} · 数据更新 ${esc(d)}</p>
        <p class="footer-sub">研究快照，非官方排名。转载或引用请保留口径与来源。</p>`;
    }
  }

  function buildRelated() {
    const main = $('#main');
    if (PAPER || !main || !page.related || !page.related.length) return;
    const idx0 = PAGES.findIndex((p) => p.id === page.id);
    const adjacent = new Set([PAGES[idx0 - 1] && PAGES[idx0 - 1].id, PAGES[idx0 + 1] && PAGES[idx0 + 1].id]);
    const rel = page.related.filter((r) => !adjacent.has(r.p) && r.p !== page.id);
    if (!rel.length) return;
    const cards = rel
      .map((r) => {
        const p = PAGES.find((x) => x.id === r.p);
        if (!p) return '';
        return `<a class="related-card" href="${p.file}">
          <span class="rc-num">·</span>
          <b>${esc(p.title)}</b>
          <span class="rc-why">${esc(r.why)}</span>
        </a>`;
      })
      .join('');
    const nav = document.createElement('nav');
    nav.className = 'related';
    nav.setAttribute('aria-label', '相关章节');
    nav.innerHTML = `<div class="related-cap">相关章节 · RELATED</div><div class="related-grid">${cards}</div>`;
    const foot = $('#footer');
    if (foot) main.insertBefore(nav, foot);
    else main.appendChild(nav);
  }

  function loadDisplayFont() {
    if (document.querySelector('link[data-display-font]')) return;
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.setAttribute('data-display-font', '');
    l.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@500;600;700;800&display=swap';
    document.head.appendChild(l);
  }

  // 默认站内；如需外链上游，显式设置 window.EA_PAPER_BASE 即可
  const PAPER_BASE = window.EA_PAPER_BASE || '';
  function paperHref(href) {
    if (!PAPER_BASE || !href || !href.startsWith('library/')) return href;
    const m = href.match(/^library\/(vla|wam)\/(.+)\.html$/);
    if (m) return PAPER_BASE + m[1] + '/papers/' + m[2];
    const t = href.match(/^library\/topic\/(vla|wam|eco)\.html$/);
    if (t) return PAPER_BASE + ({ vla: 'vla/', wam: 'wam/', eco: 'ecosystem/' })[t[1]];
    if (href.startsWith('library/topic/')) return PAPER_BASE;
    return href;
  }
  function rewritePaperLinks(root) {
    (root || document).querySelectorAll('a[href^="library/"]').forEach((a) => {
      const next = paperHref(a.getAttribute('href'));
      if (next !== a.getAttribute('href')) { a.setAttribute('href', next); a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener noreferrer'); }
    });
  }

  function buildToTop() {
    const b = document.createElement('button');
    b.id = 'toTop'; b.type = 'button'; b.setAttribute('aria-label', '返回顶部'); b.textContent = '↑';
    document.body.appendChild(b);
    const onScroll = () => b.classList.toggle('show', window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    b.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }));
  }

  function buildPager() {
    const main = $('#main');
    if (!main) return;
    if (PAPER) {
      const all = (window.EA_PAPERS && (PAPER.track === 'vla' ? window.EA_PAPERS.vla : window.EA_PAPERS.wam)) || [];
      const base = PAPER.file.split('/').pop();
      const i = all.findIndex((x) => x.url.split('/').pop() === base);
      const prev = i > 0 ? all[i - 1] : null;
      const next = i >= 0 && i < all.length - 1 ? all[i + 1] : null;
      const nav = document.createElement('nav');
      nav.className = 'pager';
      nav.setAttribute('aria-label', '论文翻页');
      nav.innerHTML = `
        ${prev ? `<a class="pager-link" href="${ROOT}${prev.url}"><span>← 上一篇</span><b>${esc(prev.title)}</b></a>` : '<span></span>'}
        ${next ? `<a class="pager-link next" href="${ROOT}${next.url}"><span>下一篇 →</span><b>${esc(next.title)}</b></a>` : '<span></span>'}`;
      const foot = $('#footer');
      if (foot) main.insertBefore(nav, foot);
      else main.appendChild(nav);
      return;
    }
    const idx = PAGES.findIndex((p) => p.id === page.id);
    const prev = PAGES[idx - 1];
    const next = PAGES[idx + 1];
    const nav = document.createElement('nav');
    nav.className = 'pager';
    nav.setAttribute('aria-label', '章节翻页');
    nav.innerHTML = `
      ${prev ? `<a class="pager-link" href="${prev.file}"><span>← 上一页</span><b>${esc(prev.title)}</b></a>` : '<span></span>'}
      ${next ? `<a class="pager-link next" href="${next.file}"><span>下一页 →</span><b>${esc(next.title)}</b></a>` : '<span></span>'}`;
    const foot = $('#footer');
    if (foot) main.insertBefore(nav, foot);
    else main.appendChild(nav);
  }

  /* ---------------------------------------------------------------- search */
  let searchIndex = [];
  function buildSearchIndex() {
    const D = window.EA_DATA;
    searchIndex = [];
    PAGES.forEach((p) => {
      const area = p.area ? AREAS.find((a) => a.id === p.area) : null;
      searchIndex.push({
        group: '页面', title: p.title, sub: area ? area.title : '总览',
        href: p.file, kw: p.title + ' ' + (area ? area.title : '')
      });
      p.sections.forEach((sct) => {
        searchIndex.push({ group: '章节', title: sct.t, sub: p.title, href: p.file + '#' + sct.id, kw: p.title + ' ' + sct.t });
      });
    });
    if (!D) return;
    D.companies.forEach((c) =>
      searchIndex.push({
        group: '企业', title: c.name, sub: c.city || c.region,
        href: 'companies.html?q=' + encodeURIComponent(c.name),
        kw: [c.en, c.model, c.note, ...(c.forms || []), ...(c.tasks || []), c.region].join(' ')
      })
    );
    D.benchmarks.forEach((b) => searchIndex.push({ group: '基准', title: b.name, sub: b.group, href: 'benchmarks.html#benchmarks', kw: [b.org, b.metric, b.why].join(' ') }));
    D.courses.forEach((c) => searchIndex.push({ group: '资源', title: c.name, sub: c.org, href: 'learn.html#courses', kw: [c.kind, c.note, c.org].join(' ') }));
    D.forms.forEach((f) => searchIndex.push({ group: '形态', title: f.name, sub: f.en, href: 'capability.html#forms', kw: [f.desc, f.who].join(' ') }));
    const P = window.EA_PAPERS;
    if (P) {
      P.vla.forEach((x) => searchIndex.push({ group: '论文 · VLA', title: x.title, sub: x.group.replace(/^细读 · /, ''), href: paperHref(x.url), kw: x.title + ' ' + x.group + ' vla' }));
      P.wam.forEach((x) => searchIndex.push({ group: '论文 · WAM', title: x.title, sub: x.group.replace(/^细读 · /, ''), href: paperHref(x.url), kw: x.title + ' ' + x.group + ' wam' }));
    }
  }

  function scoreItem(item, q) {
    const hay = (item.title + ' ' + item.sub + ' ' + item.kw).toLowerCase();
    const t = item.title.toLowerCase();
    if (t === q) return 100;
    if (t.startsWith(q)) return 80;
    if (t.includes(q)) return 60;
    if (hay.includes(q)) return 30;
    let i = 0;
    for (const ch of q) {
      const at = hay.indexOf(ch, i);
      if (at === -1) return -1;
      i = at + 1;
    }
    return 10;
  }

  let cmdIndex = 0;
  function setCmdkActive(i) {
    const items = $$('#cmdkBody .cmdk-item');
    if (!items.length) return;
    cmdIndex = (i + items.length) % items.length;
    items.forEach((el, k) => {
      const on = k === cmdIndex;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-selected', String(on));
    });
    items[cmdIndex].scrollIntoView({ block: 'nearest' });
    const input = $('#cmdkInput');
    if (input) input.setAttribute('aria-activedescendant', items[cmdIndex].id);
  }

  function renderCmdk(q) {
    const body = $('#cmdkBody');
    if (!body) return;
    const query = (q || '').trim().toLowerCase();
    let list = searchIndex;
    if (query) {
      list = searchIndex
        .map((x) => ({ x, s: scoreItem(x, query) }))
        .filter((o) => o.s > 0)
        .sort((a, b) => b.s - a.s)
        .slice(0, 24)
        .map((o) => o.x);
    } else {
      list = searchIndex.filter((x) => x.group === '页面');
    }
    if (!list.length) {
      body.innerHTML = `<div class="cmdk-group">没有结果</div>`;
      $('#cmdkCount').textContent = '0';
      return;
    }
    let html = '';
    let last = '';
    list.forEach((item, i) => {
      if (item.group !== last) {
        html += `<div class="cmdk-group">${esc(item.group)}</div>`;
        last = item.group;
      }
      html += `<div class="cmdk-item" role="option" id="cmdk-item-${i}" aria-selected="false" data-href="${esc(item.href)}">
        <span class="ci-dot"></span><span class="ci-title">${esc(item.title)}</span><span class="ci-sub">${esc(item.sub || '')}</span>
      </div>`;
    });
    body.innerHTML = html;
    $('#cmdkCount').textContent = list.length + ' 项';
    setCmdkActive(0);
  }

  function openCmdk() {
    const c = $('#cmdk');
    if (!c || !c.hidden) return;
    c.hidden = false;
    const input = $('#cmdkInput');
    input.value = '';
    renderCmdk('');
    setTimeout(() => input.focus(), 30);
    document.body.style.overflow = 'hidden';
  }
  function closeCmdk() {
    const c = $('#cmdk');
    if (!c || c.hidden) return;
    c.hidden = true;
    document.body.style.overflow = '';
  }
  function go(href) { location.href = paperHref(href); return;
    closeCmdk();
    setTimeout(() => { location.href = /^https?:/.test(href) ? href : ROOT + href; }, 60);
  }

  /* ---------------------------------------------------------------- updates */
  async function checkUpdates(showToast) {
    const D = window.EA_DATA;
    if (!D) return;
    if (!location.protocol.startsWith('http')) {
      if (showToast) toast('当前以本地文件打开，无法检查在线数据源。', { type: 'warn' });
      return;
    }
    try {
      if (showToast) toast('正在检查在线数据源…', { duration: 1500 });
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3500);
      const res = await fetch(ROOT + 'assets/data.json?t=' + Date.now(), { cache: 'no-store', signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      if (!json || !json.meta) throw new Error('bad schema');
      LS.set('ea:lastCheck', new Date().toLocaleString('zh-CN', { hour12: false }));
      if (semverGt(json.meta.version, D.meta.version)) {
        toast(`发现新版本 v${json.meta.version}`, {
          duration: 8000,
          action: {
            label: '载入',
            onClick: () => {
              LS.set('ea:dataOverride', JSON.stringify(json));
              toast('已载入新版本，即将刷新…');
              setTimeout(() => location.reload(), 700);
            }
          }
        });
      } else if (showToast) {
        toast('已是最新版本 v' + D.meta.version);
      }
    } catch (err) {
      if (showToast) toast('在线数据源不可用，继续使用内置 data.js', { type: 'warn' });
    }
  }

  /* ---------------------------------------------------------------- meta */
  function hydrateMeta() {
    const D = window.EA_DATA;
    if (!D) return;
    const meta = D.meta;
    const fl = $('#freshnessLabel');
    if (fl) fl.textContent = '数据快照 v' + meta.version;
    const fd = $('#freshnessDate');
    if (fd) fd.textContent = fmtDate(meta.updatedAt);
    const sv = $('#sideVersion');
    if (sv) sv.textContent = 'v' + meta.version;
    const su = $('#sideUpdated');
    if (su) su.textContent = meta.updatedAt;
    const sr = $('#sideReview');
    if (sr) sr.textContent = meta.nextReview;
    const sc = $('#sideCount');
    if (sc) sc.textContent = D.companies.length + ' 家';
    const fb = $('#freshnessBtn');
    if (fb) {
      fb.classList.remove('is-stale', 'is-old');
      const d = daysSince(meta.updatedAt);
      if (d > meta.staleAfterDays * 2) fb.classList.add('is-old');
      else if (d > meta.staleAfterDays) fb.classList.add('is-stale');
    }
  }

  /* ---------------------------------------------------------------- scroll */
  const sections = [];
  let rafScroll = false;
  let lastActive = '';

  function collectSections() {
    sections.length = 0;
    $$('main .section[id]').forEach((s) => sections.push(s));
  }

  function setActive(id) {
    if (id === lastActive) return;
    lastActive = id;
    $$('#sidenav .sub-link').forEach((a) => a.classList.toggle('is-active', a.dataset.target === id));
  }

  function onScroll() {
    if (rafScroll) return;
    rafScroll = true;
    requestAnimationFrame(() => {
      rafScroll = false;
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const fill = $('#readbarFill');
      if (fill) fill.style.width = (h > 0 ? Math.min(1, y / h) * 100 : 0).toFixed(2) + '%';
      const tb = $('#topbar');
      if (tb) tb.classList.toggle('is-scrolled', y > 12);
      const tt = $('#toTop');
      if (tt) tt.classList.toggle('is-on', y > 700);

      let current = sections[0];
      for (const s of sections) {
        if (s.getBoundingClientRect().top - 120 <= 0) current = s;
        else break;
      }
      if (current) setActive(current.id);
    });
  }

  /* ---------------------------------------------------------------- reveal */
  let revealObserver = null;
  function initReveal() {
    if (reduced) return;
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            revealObserver.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.04 }
    );
  }
  function observeReveals(scope) {
    const nodes = $$('.reveal:not(.in)', scope || document);
    if (!revealObserver || reduced) {
      nodes.forEach((n) => n.classList.add('in'));
      return;
    }
    nodes.forEach((n) => revealObserver.observe(n));
  }
  // 动态插入的 .reveal 也要被观察，否则筛选后新卡片会停在 opacity:0
  function watchNewReveals() {
    if (typeof MutationObserver === 'undefined') return;
    new MutationObserver((muts) => {
      let hit = false;
      for (const m of muts) {
        for (const n of m.addedNodes) {
          if (n.nodeType !== 1) continue;
          if (n.matches?.('.reveal:not(.in)') || n.querySelector?.('.reveal:not(.in)')) { hit = true; break; }
        }
        if (hit) break;
      }
      if (hit) observeReveals(document);
    }).observe(document.body, { childList: true, subtree: true });
  }

  window.EA_OBSERVE_REVEALS = observeReveals;
  window.EA_REWRITE_PAPERS = rewritePaperLinks;
  window.EA_PAPER_HREF = paperHref;

  /* ---------------------------------------------------------------- bind */
  function bindGlobal() {
    const menu = $('#menuBtn');
    const sidebar = $('#sidebar');

    $('#themeBtn').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark', true);
    });
    const calmBtn = $('#calmBtn');
    const setMode = (m, save) => {
      document.documentElement.setAttribute('data-mode', m);
      if (calmBtn) calmBtn.setAttribute('aria-pressed', String(m === 'calm'));
      if (save) localStorage.setItem('ea:mode', m);
    };
    setMode(localStorage.getItem('ea:mode') === 'calm' ? 'calm' : 'neon', false);
    if (calmBtn) calmBtn.addEventListener('click', () => {
      setMode(document.documentElement.getAttribute('data-mode') === 'calm' ? 'neon' : 'calm', true);
    });
    $('#freshnessBtn').addEventListener('click', () => { location.href = 'about.html#updates'; });

    if (menu && sidebar) {
      menu.addEventListener('click', () => {
        const open = sidebar.classList.toggle('is-open');
        menu.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', (e) => {
        if (window.innerWidth > 1024) return;
        if (!sidebar.classList.contains('is-open')) return;
        if (sidebar.contains(e.target) || menu.contains(e.target)) return;
        sidebar.classList.remove('is-open');
        menu.setAttribute('aria-expanded', 'false');
      });
      $$('#sidenav a').forEach((a) =>
        a.addEventListener('click', () => {
          if (window.innerWidth <= 1024) {
            sidebar.classList.remove('is-open');
            menu.setAttribute('aria-expanded', 'false');
          }
        })
      );
    }

    const checkBtn = $('#checkUpdateBtn');
    if (checkBtn) checkBtn.addEventListener('click', () => checkUpdates(true));

    $('#searchBtn').addEventListener('click', openCmdk);
    $('#cmdkInput').addEventListener('input', (e) => renderCmdk(e.target.value));
    $('#cmdkInput').addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setCmdkActive(cmdIndex + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setCmdkActive(cmdIndex - 1); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        const items = $$('#cmdkBody .cmdk-item');
        if (items[cmdIndex]) go(items[cmdIndex].dataset.href);
      }
    });
    $('#cmdk').addEventListener('click', (e) => {
      if (e.target.dataset.close) { closeCmdk(); return; }
      const item = e.target.closest('.cmdk-item');
      if (item) go(item.dataset.href);
    });
    $('#cmdkBody').addEventListener('pointermove', (e) => {
      const item = e.target.closest('.cmdk-item');
      if (!item) return;
      setCmdkActive($$('#cmdkBody .cmdk-item').indexOf(item));
    });

    const toTop = $('#toTop');
    if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

    document.addEventListener('keydown', (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCmdk(); return; }
      if (e.key === 'Escape') {
        closeCmdk();
        if (sidebar) sidebar.classList.remove('is-open');
        return;
      }
      if (typing) return;
      if (e.key === '/') { e.preventDefault(); openCmdk(); }
      if (e.key === 't' || e.key === 'T') applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });

    // 卡片光斑 + 按钮涟漪（全站通用）
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest('[data-spot]');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', e.clientX - r.left + 'px');
      card.style.setProperty('--my', e.clientY - r.top + 'px');
    });
    document.addEventListener('pointerdown', (e) => {
      const btn = e.target.closest('.btn');
      if (!btn || reduced) return;
      btn.classList.remove('is-rippling');
      void btn.offsetWidth;
      btn.classList.add('is-rippling');
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    let rTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(rTimer);
      rTimer = setTimeout(onScroll, 120);
    });
  }

  /* ---------------------------------------------------------------- ready */
  let ready = false;
  function onReady() {
    if (ready) return;
    ready = true;
    document.body.insertAdjacentHTML('beforeend', cmdkHTML + `<div class="toast-wrap" id="toastWrap" aria-live="polite" aria-atomic="true"></div>
      <button class="to-top" id="toTop" type="button" aria-label="回到顶部" title="回到顶部"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON.up}</svg></button>`);

    loadDisplayFont();
    rewritePaperLinks();
    new MutationObserver(() => {
      rewritePaperLinks();
      document.querySelectorAll('[data-href^="library/"]').forEach((el) => { el.setAttribute('data-href', paperHref(el.getAttribute('data-href'))); });
    }).observe(document.body, { childList: true, subtree: true });
    buildToTop();
    buildCrumbs();
    buildSidebar();
    buildFooter();
    buildRelated();
    buildPager();
    hydrateMeta();
    buildSearchIndex();
    collectSections();
    bindGlobal();

    initReveal();
    document.body.classList.add('reveal-ready');
    observeReveals(document);
    watchNewReveals();

    onScroll();

    const sk = $('#skeleton');
    const done = () => {
      if (sk) sk.classList.add('is-done');
      document.body.classList.remove('is-booting');
      // 兜底：任何情况下内容都要可见
      setTimeout(() => {
        $$('.reveal:not(.in)').forEach((n) => {
          const r = n.getBoundingClientRect();
          if (r.top < window.innerHeight * 1.3) n.classList.add('in');
        });
      }, 900);
    };
    if (reduced) setTimeout(done, 60);
    else setTimeout(done, 380);

    setTimeout(() => $$('.reveal:not(.in)').forEach((n) => n.classList.add('in')), 7000);

    if (location.protocol.startsWith('http')) setTimeout(() => checkUpdates(false), 1400);
  }

  document.addEventListener('ea:ready', onReady, { once: true });
  // 如果 app.js 出错，3 秒后仍然放出页面
  setTimeout(() => { if (document.body.classList.contains('is-booting')) onReady(); }, 3000);

  window.EA = {
    $, $$, esc, toast, reduced, PAGES, AREAS, page, gid,
    applyTheme,
    openSearch: openCmdk,
    checkUpdates,
    observeReveals,
    setActive
  };
})();
