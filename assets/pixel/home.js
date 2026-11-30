(() => {
  const DATA = window.ROVER_DATA;
  const $ = (s) => document.querySelector(s);
  const world = $('#world'), foldersEl = $('#folders'), robot = $('#robot');
  const detail = $('#detail'), sheet = $('#sheet'), backBtn = $('#back');
  const WORLD_W = 1440, FOLDER_W = 160;
  const isNarrow = () => window.matchMedia('(max-width: 980px)').matches;
  let scene = 'home', items = DATA.places;
  let robotX = 700, vx = 0, dir = 1, camera = 0, active = -1, walking = false, hopPhase = 0, hopY = 0;
  let last = performance.now(), panelOpen = false, lastRect = null;
  let folderEls = [];

  const SHEET = {
    home: { url: 'assets/pixel/places.png', cols: 3, rows: 4, gap: 30, left: 80 },
    upstream: { url: 'assets/pixel/folders.png', cols: 4, rows: 4, gap: 10, left: 40 }
  };
  const posOf = (i) => SHEET[scene].left + i * (FOLDER_W + SHEET[scene].gap);

  function renderScene() {
    const sh = SHEET[scene];
    foldersEl.innerHTML = '';
    folderEls = items.map((item, i) => {
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'folder';
      el.setAttribute('role', 'listitem');
      el.setAttribute('aria-label', `${item.name}，${item.en}`);
      const col = i % sh.cols, row = Math.floor(i / sh.cols);
      el.style.backgroundImage = `url('${sh.url}')`;
      el.style.backgroundSize = `${sh.cols * 100}% ${sh.rows * 100}%`;
      el.style.backgroundPosition = `${(col / (sh.cols - 1)) * 100}% ${(row / (sh.rows - 1)) * 100}%`;
      el.dataset.col = col; el.dataset.row = row;
      if (!isNarrow()) el.style.left = posOf(i) + 'px';
      el.innerHTML = `<span class="flabel">${item.name}<em>${item.en}</em></span>`;
      el.addEventListener('click', () => openItem(i, el));
      el.addEventListener('pointerenter', () => { if (!panelOpen) setActive(i); });
      foldersEl.appendChild(el);
      return el;
    });
  }

  function setActive(i) {
    if (active === i) return;
    const sh = SHEET[scene];
    if (active >= 0 && folderEls[active]) {
      folderEls[active].classList.remove('is-active');
      folderEls[active].style.backgroundPosition = `${(Number(folderEls[active].dataset.col) / (sh.cols - 1)) * 100}% ${(Math.floor(active / sh.cols) / (sh.rows - 1)) * 100}%`;
    }
    active = i;
    if (i >= 0) {
      folderEls[i].classList.add('is-active');
      folderEls[i].style.backgroundPosition = `${(Number(folderEls[i].dataset.col) / (sh.cols - 1)) * 100}% ${(2 + Math.floor(i / sh.cols)) / (sh.rows - 1) * 100}%`;
    }
  }

  function switchScene(next) {
    scene = next; items = next === 'home' ? DATA.places : DATA.hubs;
    active = -1; robotX = next === 'home' ? 700 : 760; camera = 0;
    $('#deskKicker').textContent = next === 'home' ? 'EMBODIED ATLAS · 06 PLACES' : 'UPSTREAM KNOWLEDGE · 08 HUBS';
    const tb = document.querySelector('.desk-title');
    tb.innerHTML = next === 'home'
      ? '<b>EMBODIED</b><span>ATLAS</span><em>6 个场所 · 点击文件夹进入</em>'
      : '<b>UPSTREAM</b><span>KNOWLEDGE</span><em>8 个上游 hub · 点击卡片展开</em>';
    backBtn.hidden = next === 'home';
    renderScene();
    foldersEl.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' });
    if (!isNarrow()) { camera = Math.max(0, Math.min(WORLD_W - innerWidth, robotX - innerWidth / 2)); }
    place();
  }

  // ---------- loading ----------
  const bar = $('#loadBar');
  for (let i = 0; i < 16; i++) bar.appendChild(document.createElement('i'));
  const segs = [...bar.children];
  let pct = 0;
  const loadTimer = setInterval(() => {
    pct = Math.min(100, pct + 7);
    $('#loadPct').textContent = pct + '%';
    segs.forEach((s, i) => s.classList.toggle('on', i < Math.round(pct / 100 * segs.length)));
    if (pct >= 100) { clearInterval(loadTimer); setTimeout(() => document.body.classList.add('is-ready'), 180); }
  }, 55);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    clearInterval(loadTimer); document.body.classList.add('is-ready');
  }

  // ---------- panel ----------
  let deckHandler = null;
  function renderDeck(item) {
    const box = $('#cards');
    const list = item.concepts || [];
    let idx = 0;
    box.innerHTML = `<div class="deck">
      <div class="deck-top"><span>CONTENT</span><b>${item.en}</b><span id="deckCount">01 / ${String(list.length).padStart(2, '0')}</span></div>
      <div class="deck-stack" id="deckStack"></div>
      <div class="deck-bottom">
        <button class="deck-arrow" id="deckPrev" type="button" aria-label="上一张">←</button>
        <div class="deck-dots" id="deckDots"></div>
        <button class="deck-arrow" id="deckNext" type="button" aria-label="下一张">→</button>
        <a class="deck-open" id="deckOpen" href="${list[0] && (list[0].href || item.href) || item.href}">打开页面 →</a>
      </div>
    </div>`;
    const stack = $('#deckStack');
    list.forEach((c, i) => {
      const card = document.createElement('button');
      card.type = 'button'; card.className = 'deck-card';
      card.innerHTML = `<div class="cover" style="--c1:${['#2F6FD0', '#E8823C', '#E9A93B', '#3FA7A0', '#7B6FD0', '#5AA469'][i % 6]}"><i class="s1"></i><i class="s2"></i><span class="cover-num">${String(i + 1).padStart(2, '0')}</span></div>
        <div class="deck-label"><b>${String(i + 1).padStart(2, '0')}</b><h3>${c.t}</h3><p>${c.d}</p></div>`;
      card.addEventListener('click', () => { if (i === idx) openDeckItem(); else setDeck(i); });
      stack.appendChild(card);
    });
    const dots = $('#deckDots');
    list.forEach((_, i) => {
      const d = document.createElement('button'); d.type = 'button'; d.className = 'dot'; d.setAttribute('aria-label', '第 ' + (i + 1) + ' 张');
      d.addEventListener('click', () => setDeck(i)); dots.appendChild(d);
    });
    function setDeck(n) {
      idx = (n + list.length) % list.length;
      [...stack.children].forEach((el, i) => {
        let off = i - idx; if (off < 0) off += list.length; if (off > list.length / 2) off -= list.length;
        const abs = Math.abs(off);
        el.style.transform = off === 0
          ? 'translate(-50%,-50%) rotate(-2.4deg) scale(1)'
          : `translate(calc(-50% + ${off * 16}px), calc(-50% - ${Math.min(abs, 3) * 14}px)) rotate(${off * 2.2}deg) scale(${1 - Math.min(abs, 3) * .035})`;
        el.style.zIndex = String(20 - abs);
        el.classList.toggle('front', off === 0);
        el.tabIndex = off === 0 ? 0 : -1;
        el.setAttribute('aria-hidden', off === 0 ? 'false' : 'true');
        el.style.pointerEvents = abs <= 2 ? 'auto' : 'none';
      });
      [...dots.children].forEach((d, i) => d.classList.toggle('on', i === idx));
      $('#deckCount').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
      $('#deckOpen').href = list[idx].href || item.href;
    }
    function openDeckItem() {
      const href = list[idx].href || item.href;
      if (href && href !== '#') location.href = href;
    }
    $('#deckPrev').addEventListener('click', () => setDeck(idx - 1));
    $('#deckNext').addEventListener('click', () => setDeck(idx + 1));
    $('#deckOpen').addEventListener('click', (e) => e.stopPropagation());
    if (deckHandler) document.removeEventListener('keydown', deckHandler);
    deckHandler = (e) => {
      if (detail.hidden) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); setDeck(idx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); setDeck(idx + 1); }
      if (e.key === 'Enter' && document.activeElement.closest('.deck')) openDeckItem();
    };
    document.addEventListener('keydown', deckHandler);
    setDeck(0);
  }

  function renderCards(list, mode, fallback) {
    const box = $('#cards'); box.innerHTML = '';
    (list || []).forEach((c, i) => {
      if (mode === 'place' && (c.href || fallback)) {
        const a = document.createElement('a');
        a.className = 'card nav-card'; a.href = c.href || fallback;
        a.innerHTML = `<span class="num">${String(i + 1).padStart(2, '0')}</span>
          <h3>${c.t}</h3><p>${c.d}</p>
          <span class="go">打开页面 →</span>`;
        box.appendChild(a);
        return;
      }
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'card'; b.setAttribute('aria-expanded', 'false');
      b.innerHTML = `<span class="num">${String(i + 1).padStart(2, '0')}</span><span class="plus">+</span>
        <h3>${c.t}</h3><p>${c.d}</p>
        <div class="more"><p><b>对具身的意义</b><br>${c.e}</p></div>`;
      b.addEventListener('click', () => {
        const open = b.getAttribute('aria-expanded') === 'true';
        b.setAttribute('aria-expanded', String(!open));
        b.querySelector('.plus').textContent = open ? '+' : '−';
      });
      box.appendChild(b);
    });
  }

  function renderRecent(item) {
    const wrap = document.querySelector('.recent');
    const list = $('#recentList');
    if (!item.concepts || !item.concepts.length) { wrap.hidden = true; return; }
    wrap.hidden = false;
    const items = [
      { t: `《${item.concepts[0].t}》的新综述与 ${item.concepts[1] ? item.concepts[1].t : item.name} 的对照`, s: 'arXiv', d: '11-28' },
      { t: `${item.name}：一条来自工程一线的失败复盘`, s: '公众号', d: '11-26' },
      { t: `${item.concepts[2] ? item.concepts[2].t : item.name} 在真机上的延迟数据`, s: '小红书', d: '11-24' }
    ];
    list.innerHTML = items.map((x) => `<li><span>${x.d} · ${x.s}</span><b>${x.t}</b></li>`).join('');
  }

  function renderStrip(cur) {
    const strip = $('#hubstrip');
    if (scene !== 'upstream') { strip.hidden = true; return; }
    strip.hidden = false; strip.innerHTML = '';
    DATA.hubs.forEach((h, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'mini' + (i === cur ? ' on' : '');
      b.setAttribute('aria-label', h.name);
      b.style.setProperty('--col', i % 4); b.style.setProperty('--row', 2 + Math.floor(i / 4));
      b.innerHTML = `<i class="mfolder" aria-hidden="true"></i><span>${h.name}</span>`;
      b.addEventListener('click', () => openItem(i, folderEls[i]));
      strip.appendChild(b);
    });
  }

  function openItem(i, el) {
    const item = items[i];
    if (scene === 'home' && item.kind === 'scene') { switchScene('upstream'); return; }
    lastRect = el.getBoundingClientRect();
    $('#dEyebrow').textContent = `${scene === 'home' ? 'PLACE' : 'UPSTREAM'} / ${String(i + 1).padStart(2, '0')} · ${item.en}`;
    $('#dTitle').textContent = item.name;
    $('#dEn').textContent = item.en;
    $('#dDesc').textContent = item.desc;
    $('#dCount').textContent = String((item.concepts || []).length).padStart(2, '0');
    $('#dLink').textContent = scene === 'home' ? '知识脉络' : '语义 / 预测';
    $('#dEnter').href = item.href || '#';
    $('#dEnter').textContent = scene === 'home' ? '进入该领域 →' : '进入完整 hub →';
    if (scene === 'home') {
      renderDeck(item); renderRecent(item); $('#hubstrip').hidden = true;
    } else {
      renderCards(item.concepts, 'hub', item.href); renderRecent(item); renderStrip(i);
    }
    detail.hidden = false; panelOpen = true; sheet.dataset.num = String(i + 1).padStart(2, '0');
    document.body.style.overflow = 'hidden';
    const vpw = innerWidth, vph = innerHeight;
    const from = `inset(${lastRect.top}px ${Math.max(0, vpw - lastRect.right)}px ${Math.max(0, vph - lastRect.bottom)}px ${lastRect.left}px round 4px)`;
    sheet.animate([{ clipPath: from, transform: 'rotate(-2.5deg)' }, { clipPath: 'inset(0px 0px 0px 0px round 0px)', transform: 'rotate(0deg)' }],
      { duration: 760, easing: 'cubic-bezier(.76,0,.18,1)', fill: 'both' });
    sheet.querySelectorAll('.sheet-left > *').forEach((n, idx) => {
      n.animate([{ transform: 'translateY(18px)' }, { transform: 'translateY(0)' }],
        { duration: 620, delay: 200 + idx * 55, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
    });
    setTimeout(() => $('#close').focus(), 500);
  }

  function closePanel() {
    if (!panelOpen) return;
    const vpw = innerWidth, vph = innerHeight;
    const to = lastRect ? `inset(${lastRect.top}px ${Math.max(0, vpw - lastRect.right)}px ${Math.max(0, vph - lastRect.bottom)}px ${lastRect.left}px round 4px)` : 'inset(0 0 100% 0 round 0)';
    const anim = sheet.animate([{ clipPath: 'inset(0px 0px 0px 0px round 0px)', transform: 'rotate(0deg)' }, { clipPath: to, transform: 'rotate(-2.5deg)' }],
      { duration: 620, easing: 'cubic-bezier(.76,0,.18,1)', fill: 'both' });
    anim.onfinish = () => { detail.hidden = true; panelOpen = false; sheet.style.clipPath = ''; document.body.style.overflow = ''; lastRect = null; };
  }

  $('#close').addEventListener('click', closePanel);
  backBtn.addEventListener('click', () => switchScene('home'));
  const keys = { left: false, right: false };
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closePanel(); return; }
    if (panelOpen) return;
    if (e.key === 'Enter' && active >= 0) { openItem(active, folderEls[active]); return; }
    if (['ArrowLeft', 'a', 'A'].includes(e.key)) keys.left = true;
    if (['ArrowRight', 'd', 'D'].includes(e.key)) keys.right = true;
  });
  document.addEventListener('keyup', (e) => {
    if (['ArrowLeft', 'a', 'A'].includes(e.key)) keys.left = false;
    if (['ArrowRight', 'd', 'D'].includes(e.key)) keys.right = false;
  });

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!isNarrow() && !panelOpen) {
      const target = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      vx += (target * 420 - vx) * (1 - Math.exp(-12 * dt));
      if (Math.abs(vx) < 2) vx = 0;
      robotX = Math.max(80, Math.min(WORLD_W - 80, robotX + vx * dt));
      walking = Math.abs(vx) > 20;
      if (vx < -10) dir = -1; else if (vx > 10) dir = 1;
      let f = 0;
      if (walking) {
        hopPhase += dt * 3.4;
        hopY = -Math.abs(Math.sin(hopPhase * Math.PI)) * 15;
        const ph = hopPhase % 1;
        f = ph < .14 ? 1 : ph < .44 ? 2 : ph < .74 ? 3 : 4;
      } else { hopPhase = 0; hopY = -Math.abs(Math.sin(now / 780)) * 2; }
      robot.style.transform = `translate3d(${robotX - 40}px,${hopY.toFixed(1)}px,0) scaleX(${dir})`;
      robot.style.backgroundPosition = `${f * 25}% 0`;
      camera += (Math.max(0, Math.min(WORLD_W - innerWidth, robotX - innerWidth / 2)) - camera) * (1 - Math.exp(-8 * dt));
      world.style.transform = `translate3d(${-camera.toFixed(2)}px,0,0)`;
      let near = -1, best = 1e9;
      folderEls.forEach((el, i) => {
        const x = posOf(i) + FOLDER_W / 2;
        const d = Math.abs(x - robotX);
        if (d < best) { best = d; near = i; }
      });
      if (best < 130) setActive(near);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  const place = () => {
    folderEls.forEach((el, i) => { el.style.left = isNarrow() ? '' : posOf(i) + 'px'; });
    if (camera > WORLD_W - innerWidth) camera = Math.max(0, WORLD_W - innerWidth);
  };
  window.addEventListener('resize', place);

  renderScene();
  place();
  const qsScene = new URLSearchParams(location.search).get('scene');
  if (qsScene === 'upstream') setTimeout(() => switchScene('upstream'), 60);
})();
