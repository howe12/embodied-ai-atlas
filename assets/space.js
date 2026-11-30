/* 站点级 3D 空间：领域 → 页面 → 概念 + 对照边。程序化几何，无外部模型。 */
(function () {
  const $ = (s) => document.querySelector(s);
  const stage = $('#spaceStage');
  const wrap = $('#spaceCanvasWrap');
  const canvas = $('#spaceCanvas');
  const labelsLayer = $('#spaceLabelsLayer');
  const panel = $('#spacePanel');
  const fallback = $('#spaceFallback');
  const stats = $('#spaceStats');
  if (!stage || !canvas) return;
  if (!window.THREE) { fallback.hidden = false; return; }

  const EA = window.EA || {};
  const PAGES = EA.PAGES || [];
  const AREAS = EA.AREAS || [];
  const CONCEPTS = window.EA_CONCEPTS || [];
  const ABS = window.EA_ABSORB || {};
  const AREA_COLORS = [0x5be9ff, 0x7fe3ff, 0x4fd6ff, 0x9ff1ff, 0x6fe0ff, 0x8aeaff];
  const LAYER_COLORS = { '感知与定位': 0x5be9ff, '动作与控制': 0x7fe3ff, '模型组织': 0x9ff1ff, '数据': 0xffc46b, '评测': 0x6fe0ff, '系统与部署': 0x8aeaff };
  const LAYER_AREA = { '感知与定位': 'vla', '动作与控制': 'vla', '模型组织': 'wam', '数据': 'data', '评测': 'data', '系统与部署': 'eco' };
  const BLURB = {
    companies: '按区域与形态筛选的企业卡片。', capability: '9 类本体、10 类任务、4 层验收。', models: '部署分层、延迟预算、模型家族。',
    playbook: '场景、训练、优化与运行时问题。', routes: '8 个问题、41 条路线。', 'route-action': '动作表示：离散/连续/流匹配。',
    'route-architecture': '模型组织：单体/分层/双系统。', 'route-training': '新任务怎么训。', 'route-realtime': '怎么跑到实时。',
    graph: '实体关系图。', vla: 'VLA 论文、路线与模型。', wam: 'WAM 与世界模型。', data: '数据从哪来、怎么采。',
    benchmarks: '21 个基准与读表铁律。', leaderboard: '模型×基准成绩。', learn: '课程与资源。', feed: '多信源动态。',
    archive: '归档检索。', interpretations: '四问解读。', concepts: '32 个核心概念。', catalog: '全站目录。', about: '来源与更新。'
  };

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (e) { fallback.hidden = false; return; }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const scene = new THREE.Scene();
  scene.add(new THREE.AmbientLight(0x9fb3d1, 0.75));
  const key = new THREE.DirectionalLight(0xffffff, 0.95); key.position.set(220, 320, 180); scene.add(key);
  const rim = new THREE.DirectionalLight(0xf472b6, 0.45); rim.position.set(-260, -120, -200); scene.add(rim);
  scene.fog = new THREE.FogExp2(0x03040a, 0.0014);
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 3000);
  const root = new THREE.Group();
  scene.add(root);
  const pGeo = new THREE.BufferGeometry();
  const pn = 420, pp = new Float32Array(pn * 3);
  for (let i = 0; i < pn; i++) {
    const r = 230 + Math.random() * 180, a = Math.random() * Math.PI * 2, b = Math.acos(2 * Math.random() - 1);
    pp[i * 3] = Math.sin(b) * Math.cos(a) * r; pp[i * 3 + 1] = Math.cos(b) * r * 0.6; pp[i * 3 + 2] = Math.sin(b) * Math.sin(a) * r;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x36e6ff, size: 1.4, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(particles);
  const grid = new THREE.PolarGridHelper(260, 16, 8, 64, 0x22d3ee, 0x123a44);
  grid.position.y = -95; grid.material.transparent = true; grid.material.opacity = 0.26; scene.add(grid);
  const g2 = new THREE.GridHelper(620, 34, 0x0e3440, 0x0a2630);
  g2.position.y = -96; g2.material.transparent = true; g2.material.opacity = 0.22; scene.add(g2);

  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d').createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(0.25, 'rgba(180,240,255,.45)'); g.addColorStop(1, 'rgba(80,200,255,0)');
    const ctx = c.getContext('2d'); ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const rings = [];
  const nodes = [], meshes = [];
  const addNode = (o) => {
    let geo;
    if (o.type === 'root') geo = new THREE.IcosahedronGeometry(o.size, 1);
    else if (o.type === 'area') geo = new THREE.SphereGeometry(o.size, 24, 18);
    else if (o.type === 'page') geo = new THREE.OctahedronGeometry(o.size, 0);
    else geo = new THREE.IcosahedronGeometry(o.size, 0);
    const mat = new THREE.MeshStandardMaterial({ color: o.color, emissive: o.color, emissiveIntensity: 0.18, roughness: 0.55, metalness: 0.08, transparent: true, opacity: o.type === 'page' ? 0.9 : 0.96 });
    const wire = new THREE.MeshBasicMaterial({ color: o.color, wireframe: true, transparent: true, opacity: 0.22 });
    const mesh = new THREE.Mesh(geo, mat);
    const targetPos = new THREE.Vector3(o.pos[0], o.pos[1], o.pos[2]);
    mesh.position.copy(targetPos);
    mesh.userData.node = o;
    mesh.add(new THREE.Mesh(geo, wire));
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: o.color, transparent: true, opacity: o.type === 'concept' ? 0.35 : 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.scale.setScalar(o.size * (o.type === 'concept' ? 5 : 6));
    mesh.add(glow);
    if (o.type === 'area' || o.type === 'root') {
      for (let k = 0; k < (o.type === 'root' ? 3 : 2); k++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(o.size * (1.5 + k * 0.28), 0.05, 4, 96),
          new THREE.MeshBasicMaterial({ color: o.color, transparent: true, opacity: 0.45 - k * 0.1, blending: THREE.AdditiveBlending, depthWrite: false }));
        ring.rotation.set(Math.PI / 2 + k * 0.5, k * 0.7, 0);
        mesh.add(ring);
        rings.push({ mesh: ring, speed: 0.15 + k * 0.1, axis: k });
      }
    }
    root.add(mesh);
    const el = document.createElement('div');
    el.className = 'space-label ' + o.type;
    el.textContent = o.label;
    labelsLayer.appendChild(el);
    const node = { ...o, mesh, el, base: o.size, target: targetPos };
    nodes.push(node); meshes.push(mesh);
    return node;
  };

  const rootNode = addNode({ id: 'root', type: 'root', label: '具身智能全景台', color: 0xffb454, size: 13, pos: [0, 0, 0], meta: { kind: 'root' } });
  const areaNodes = {}, pageNodes = {}, conceptNodes = {};
  const areaAngle = {};
  AREAS.forEach((a, i) => {
    const ang = (i / AREAS.length) * Math.PI * 2;
    areaAngle[a.id] = ang;
    const n = addNode({ id: a.id, type: 'area', label: a.title, color: AREA_COLORS[i % AREA_COLORS.length], size: 9,
      pos: [Math.cos(ang) * 105, 14 + (i % 3) * 20 - 10, Math.sin(ang) * 105], meta: { kind: 'area', area: a } });
    areaNodes[a.id] = n;
    const kids = PAGES.filter((p) => p.area === a.id);
    kids.forEach((p, j) => {
      const aa = ang + (j - (kids.length - 1) / 2) * 0.24;
      const r = 56;
      const n2 = addNode({ id: p.id, type: 'page', label: p.title, color: AREA_COLORS[i % AREA_COLORS.length], size: 4.2,
        pos: [Math.cos(aa) * r + Math.cos(ang) * 105, 42 + (j % 2) * 14, Math.sin(aa) * r + Math.sin(ang) * 105],
        meta: { kind: 'page', page: p, area: a } });
      pageNodes[p.id] = n2;
    });
  });

  CONCEPTS.forEach((c) => {
    const areaId = LAYER_AREA[c.layer] || 'vla';
    const ang = areaAngle[areaId] || 0;
    const same = CONCEPTS.filter((x) => (LAYER_AREA[x.layer] || 'vla') === areaId);
    const k = same.indexOf(c);
    const aa = ang + (k - (same.length - 1) / 2) * 0.14;
    const r = 155, y = -62 + (k % 3) * 12;
    const count = Object.values(ABS).filter((x) => (x.anchor || []).includes(c.id)).length;
    const n = addNode({ id: c.id, type: 'concept', label: c.name, color: LAYER_COLORS[c.layer] || 0x22d3ee, size: 5.4,
      pos: [Math.cos(aa) * r, y, Math.sin(aa) * r], meta: { kind: 'concept', concept: c, areaId, count } });
    conceptNodes[c.id] = n;
  });
  // data tick rings（按吸收卡数量）
  const tickRings = [];
  Object.entries(conceptNodes).forEach(([cid, n]) => {
    const count = n.meta.count || 0;
    const ticks = Math.min(12, Math.max(1, count));
    const verts = [];
    for (let i = 0; i < ticks; i++) {
      const a = (i / ticks) * Math.PI * 2, r0 = n.size * 1.9, r1 = r0 + (count ? 1.6 : 0.7);
      verts.push(Math.cos(a) * r0, 0, Math.sin(a) * r0, Math.cos(a) * r1, 0, Math.sin(a) * r1);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(verts), 3));
    const ring = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: count ? 0xffc46b : 0x5be9ff, transparent: true, opacity: count ? 0.75 : 0.18, blending: THREE.AdditiveBlending, depthWrite: false }));
    n.mesh.add(ring); tickRings.push(ring);
  });

  // boot
  const bootStart = performance.now();
  nodes.forEach((n) => { n.mesh.position.set(0, 0, 0); n.mesh.scale.setScalar(0.001); });
  // edges
  const edgePairs = [];
  const link = (a, b) => { if (a && b) edgePairs.push([a, b]); };
  AREAS.forEach((a) => { link(rootNode, areaNodes[a.id]); PAGES.filter((p) => p.area === a.id).forEach((p) => link(areaNodes[a.id], pageNodes[p.id])); });
  CONCEPTS.forEach((c) => {
    const areaId = LAYER_AREA[c.layer] || 'vla';
    link(areaNodes[areaId], conceptNodes[c.id]);
    (c.contrast || []).forEach((id) => { if (conceptNodes[id] && c.id < id) link(conceptNodes[c.id], conceptNodes[id]); });
  });
  const edgePos = new Float32Array(edgePairs.length * 6);
  edgePairs.forEach(([a, b], i) => {
    edgePos.set([a.pos[0], a.pos[1], a.pos[2], b.pos[0], b.pos[1], b.pos[2]], i * 6);
  });
  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute('position', new THREE.BufferAttribute(edgePos, 3));
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x36e6ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
  root.add(edgeLines);
  const flows = [];
  edgePairs.forEach(([a, b], i) => {
    flows.push({ a, b, phase: Math.random(), speed: 0.12 + Math.random() * 0.12, idx: flows.length });
    flows.push({ a, b, phase: (Math.random() + 0.5) % 1, speed: 0.12 + Math.random() * 0.12, idx: flows.length });
  });
  const flowPos = new Float32Array(flows.length * 3);
  const flowGeo = new THREE.BufferGeometry();
  flowGeo.setAttribute('position', new THREE.BufferAttribute(flowPos, 3));
  const flowPts = new THREE.Points(flowGeo, new THREE.PointsMaterial({ color: 0xbdf6ff, size: 1.8, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
  root.add(flowPts);
  const sweep = new THREE.Mesh(new THREE.RingGeometry(24, 258, 96, 1, 0, Math.PI / 3), new THREE.MeshBasicMaterial({ color: 0x5be9ff, transparent: true, opacity: 0.10, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
  sweep.rotation.x = -Math.PI / 2; sweep.position.y = -92; scene.add(sweep);

  // camera state
  const target = new THREE.Vector3(0, 0, 0);
  const want = { theta: 0.9, phi: 0.92, r: 360, tx: 0, ty: -10, tz: 0 };
  const cur = { ...want };
  const camPos = new THREE.Vector3();
  const fitView = () => {
    const box = new THREE.Box3();
    nodes.forEach((n) => box.expandByPoint(n.target));
    const center = box.getCenter(new THREE.Vector3());
    const sph = box.getBoundingSphere(new THREE.Sphere());
    const fov = camera.fov * Math.PI / 180;
    want.tx = center.x; want.ty = center.y - 8; want.tz = center.z;
    want.r = Math.max(170, Math.min(900, (sph.radius / Math.tan(fov / 2)) * 0.70));
    cur.tx = want.tx; cur.ty = want.ty; cur.tz = want.tz; cur.r = want.r;
  };
  fitView();
  camera.position.set(0, 150, 360);
  const setCam = () => {
    const sp = Math.sin(cur.phi), cp = Math.cos(cur.phi);
    camPos.set(cur.tx + cur.r * sp * Math.cos(cur.theta), cur.ty + cur.r * cp, cur.tz + cur.r * sp * Math.sin(cur.theta));
    camera.position.copy(camPos);
    target.set(cur.tx, cur.ty, cur.tz);
    camera.lookAt(target);
  };
  setCam();

  let lastW = 0;
  const resize = () => {
    const avail = Math.max(430, window.innerHeight - stage.getBoundingClientRect().top - 24);
    if (Math.abs(stage.clientHeight - avail) > 2) stage.style.height = avail + 'px';
    const w = wrap.clientWidth, h = wrap.clientHeight;
    if (lastW && w !== lastW) want.r = Math.max(170, Math.min(900, want.r * (lastW / w)));
    lastW = w;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  resize();
  new ResizeObserver(resize).observe(wrap);

  // controls
  let drag = null, moved = 0, hovered = null, selected = null;
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const setPointer = (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  };
  const pick = () => {
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(meshes, false)[0];
    return hit ? hit.object.userData.node : null;
  };
  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; moved = 0; canvas.setPointerCapture?.(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      moved += Math.abs(dx) + Math.abs(dy);
      want.theta -= dx * 0.005;
      want.phi = Math.max(0.35, Math.min(1.48, want.phi - dy * 0.004));
      drag = { x: e.clientX, y: e.clientY };
      return;
    }
    setPointer(e);
    const n = pick();
    if (n !== hovered) {
      if (hovered) hovered.mesh.scale.setScalar(1);
      hovered = n;
      if (hovered) hovered.mesh.scale.setScalar(1.35);
      canvas.style.cursor = hovered ? 'pointer' : 'grab';
    }
  });
  canvas.addEventListener('pointerup', (e) => {
    if (moved < 6) { setPointer(e); const n = pick(); if (n) select(n); }
    drag = null;
  });
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); want.r = Math.max(90, Math.min(760, want.r * (1 + e.deltaY * 0.0012))); }, { passive: false });
  window.addEventListener('resize', resize);

  const halo = new THREE.Mesh(new THREE.RingGeometry(1.7, 2.15, 48), new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
  halo.visible = false; root.add(halo);
  const pulse = new THREE.Mesh(new THREE.RingGeometry(0.96, 1.0, 64), new THREE.MeshBasicMaterial({ color: 0x5be9ff, transparent: true, opacity: 0.5, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
  pulse.rotation.x = -Math.PI / 2; pulse.position.y = -10; root.add(pulse);
  const flyTo = (n) => { want.tx = n.pos[0]; want.ty = n.pos[1]; want.tz = n.pos[2]; want.r = n.type === 'concept' ? 130 : n.type === 'area' ? 200 : 120; };
  const neighborsOf = (n) => {
    const set = new Set();
    edgePairs.forEach(([a, b]) => { if (a === n) set.add(b); if (b === n) set.add(a); });
    return set;
  };
  const focusNode = (n) => {
    const near = neighborsOf(n);
    nodes.forEach((x) => {
      const on = x === n || near.has(x);
      x.mesh.material.transparent = true;
      x.mesh.material.opacity = on ? (x === n ? 1 : 0.85) : 0.06;
      x.el.style.opacity = on ? '1' : '0.25';
    });
    halo.visible = !!n; halo.position.set(n.pos[0], n.pos[1], n.pos[2]);
    halo.scale.setScalar((n.size || 3) * 1.55);
  };
  const clearFocus = () => { nodes.forEach((x) => { x.mesh.material.opacity = x.type === 'page' ? 0.9 : 0.96; x.el.style.opacity = ''; }); halo.visible = false; };

  const openLink = (url) => { if (url) location.href = url; };
  const showPanel = (n) => {
    if (!panel) return;
    panel.hidden = false;
    const m = n.meta || {};
    let html = `<button class="space-close" id="spaceClose" type="button" aria-label="关闭">×</button>`;
    if (m.kind === 'concept') {
      const c = m.concept;
      html += `<div class="sp-kind">概念 · ${esc(c.layer)}</div><h3>${esc(c.name)}</h3><p class="sp-en">${esc(c.en || '')}</p>`;
      html += `<p class="sp-def">${esc(c.def)}</p><p class="sp-p"><b>根本问题</b>${esc(c.problem)}</p>`;
      html += `<div class="sp-links">${(c.contrast || []).map((id) => { const t = CONCEPTS.find((x) => x.id === id); return t ? `<a href="concepts.html#c-${esc(id)}">${esc(t.name)}</a>` : ''; }).join(' · ')}</div>`;
      const near = [...neighborsOf(n)].filter((x) => x.type === 'concept').slice(0, 6);
      if (near.length) html += `<div class="sp-near">相邻：${near.map((x) => `<a href="concepts.html#c-${esc(x.id)}">${esc(x.label)}</a>`).join(' · ')}</div>`;
      html += `<div class="sp-actions"><a class="btn btn-ghost btn-sm" href="concepts.html#c-${esc(c.id)}">打开概念卡</a>${m.count ? `<a class="btn btn-ghost btn-sm" href="interpretations.html?concept=${esc(c.id)}">${m.count} 张吸收卡</a>` : ''}</div>`;
    } else if (m.kind === 'page') {
      html += `<div class="sp-kind">页面 · ${esc(m.area ? m.area.title : '')}</div><h3>${esc(m.page.title)}</h3><p class="sp-def">${esc(BLURB[m.page.id] || '')}</p>`;
      html += `<div class="sp-actions"><a class="btn btn-ghost btn-sm" href="${esc(m.page.file)}">打开页面</a></div>`;
    } else if (m.kind === 'area') {
      const kids = PAGES.filter((p) => p.area === m.area.id);
      html += `<div class="sp-kind">领域</div><h3>${esc(m.area.title)}</h3><p class="sp-def">${esc(m.area.desc || '')}</p>`;
      html += `<div class="sp-list">${kids.map((p) => `<a href="${esc(p.file)}">${esc(p.title)}</a>`).join('')}</div>`;
    } else {
      html += `<div class="sp-kind">站点</div><h3>具身智能全景台</h3><p class="sp-def">六个领域 · 23 个页面 · 32 个概念。点击节点进入，或搜索直达。</p>`;
      html += `<div class="sp-actions"><a class="btn btn-ghost btn-sm" href="catalog.html">目录</a><a class="btn btn-ghost btn-sm" href="concepts.html">概念库</a></div>`;
    }
    panel.innerHTML = html;
    if (m.kind === 'concept' || m.kind === 'page' || m.kind === 'area') { want.tx = n.pos[0] + 110; want.r = Math.max(120, want.r * 0.82); }
    const close = $('#spaceClose'); if (close) close.onclick = () => { panel.hidden = true; clearFocus(); };
  };
  const select = (n) => {
    selected = n; flyTo(n); showPanel(n); focusNode(n);
    nodes.forEach((x) => { x.el.classList.toggle('is-selected', x === n); });
  };

  // search
  const search = $('#spaceSearch');
  if (search) search.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const q = search.value.trim().toLowerCase();
    if (!q) return;
    const hit = nodes.find((n) => n.label.toLowerCase().includes(q));
    if (hit) select(hit);
  });

  const resetBtn = $('#spaceReset');
  if (resetBtn) resetBtn.onclick = () => { want.theta = 0.9; want.phi = 0.92; want.r = 360; want.tx = 0; want.ty = -10; want.tz = 0; panel.hidden = true; clearFocus(); };
  const labelsBtn = $('#spaceLabels');
  if (labelsBtn) labelsBtn.onclick = () => { labelsLayer.classList.toggle('hide'); labelsBtn.classList.toggle('is-active'); };

  // legend
  const legend = $('#spaceLegend');
  if (legend) legend.innerHTML = AREAS.map((a, i) => `<span><i style="background:#${AREA_COLORS[i % AREA_COLORS.length].toString(16).padStart(6, '0')}"></i>${esc(a.title)}</span>`).join('');
  const ro = document.getElementById('spaceReadout'); if (ro) ro.textContent = 'NODES ' + nodes.length + ' · EDGES ' + edgePairs.length;
  if (stats) stats.innerHTML = [['节点', nodes.length], ['连边', edgePairs.length], ['概念', CONCEPTS.length]].map(([k, v]) => `<div class="hp-row"><span>${k}</span><b>${v}</b></div>`).join('');

  // labels update
  const v = new THREE.Vector3();
  const updateLabels = () => {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    nodes.forEach((n) => {
      v.copy(n.mesh.position).project(camera);
      const dist = camera.position.distanceTo(n.mesh.position);
      const behind = v.z > 1;
      const show = n.mesh.scale.x > 0.9 && !behind && (n.type === 'root' || n.type === 'area' || n === hovered || n === selected || (n.type === 'page' && dist < 320) || (n.type === 'concept' && dist < 220));
      if (!show) { n.el.style.opacity = '0'; return; }
      const x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * h;
      n.el.style.transform = `translate(-50%,${n.type === 'area' ? '-250%' : '-200%'}) translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      n.el.style.opacity = String(Math.max(0.25, Math.min(1, 1 - (dist - 160) / 700)));
    });
  };

  const clock = new THREE.Clock();
  const animate = () => {
    requestAnimationFrame(animate);
    const k = 0.12;
    cur.theta += (want.theta - cur.theta) * k;
    cur.phi += (want.phi - cur.phi) * k;
    cur.r += (want.r - cur.r) * k;
    cur.tx += (want.tx - cur.tx) * k; cur.ty += (want.ty - cur.ty) * k; cur.tz += (want.tz - cur.tz) * k;
    setCam();
    const sv = new THREE.Vector3();
    nodes.forEach((n) => { const s = n === hovered ? 1.35 : n === selected ? 1.25 : 1; n.mesh.scale.lerp(sv.set(s, s, s), 0.2); });
    updateLabels();
    const now = performance.now();
    const bt = now - bootStart;
    nodes.forEach((n, i) => {
      const k = Math.max(0, Math.min(1, (bt - i * 9) / 850));
      const e = 1 - Math.pow(1 - k, 3);
      n.mesh.position.copy(n.target).multiplyScalar(e);
      n.mesh.scale.setScalar(Math.max(0.001, e));
    });
    edgeMat.opacity = Math.max(0, Math.min(0.3, (bt - 500) / 900 * 0.3));
    const tmp = new THREE.Vector3();
    flows.forEach((f, i) => {
      const t = ((now / 1000) * f.speed + f.phase) % 1;
      tmp.copy(f.a.mesh.position).lerp(f.b.mesh.position, t);
      flowPos[i * 3] = tmp.x; flowPos[i * 3 + 1] = tmp.y; flowPos[i * 3 + 2] = tmp.z;
    });
    flowGeo.attributes.position.needsUpdate = true;
    tickRings.forEach((r, i) => { r.rotation.y += 0.002 * (i % 2 ? -1 : 1); });
    sweep.rotation.z += 0.004;
    rings.forEach((r) => { r.mesh.rotation.z += 0.003 * r.speed * (r.axis % 2 ? -1 : 1); });
    particles.rotation.y += 0.0006;
    const t2 = (now % 3000) / 3000; pulse.scale.setScalar(30 + t2 * 190); pulse.material.opacity = 0.45 * (1 - t2);
    if (halo.visible) halo.lookAt(camera.position);
    renderer.render(scene, camera);
  };
  window.__SPACE = {
    nodes: nodes.length, edges: edgePairs.length, webgl: !!renderer.getContext(),
    cam: () => ({ r: cur.r, phi: cur.phi, theta: cur.theta, aspect: camera.aspect, tx: cur.tx, ty: cur.ty, tz: cur.tz }),
    project: () => nodes.map((n) => { const p = new THREE.Vector3(n.pos[0], n.pos[1], n.pos[2]).project(camera); return { id: n.id, type: n.type, x: (p.x * 0.5 + 0.5) * wrap.clientWidth, y: (-p.y * 0.5 + 0.5) * wrap.clientHeight }; })
  };
  animate();

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
})();
