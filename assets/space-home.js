/* 首页 3D 预览：领域 + 概念的全息投影，懒加载；点击进入全屏空间。 */
window.EA_SPACE_HOME = function () {
  if (window.__HOME_SPACE_INIT) return;
  window.__HOME_SPACE_INIT = true;
  const host = document.getElementById('homeSpace');
  if (!host || !window.THREE) return;
  const canvas = document.getElementById('homeSpaceCanvas');
  const labelLayer = document.getElementById('homeSpaceLabels');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { host.classList.add('no-webgl'); return; }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x03040a, 0.0022);
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 2000);
  scene.add(new THREE.AmbientLight(0x9fb3d1, 0.8));
  const key = new THREE.DirectionalLight(0xffffff, 0.9); key.position.set(180, 260, 160); scene.add(key);
  const AREAS = (window.EA && window.EA.AREAS) || [];
  const CONCEPTS = window.EA_CONCEPTS || [];
  const ABS = window.EA_ABSORB || {};
  const COLORS = [0x5be9ff, 0x7fe3ff, 0x4fd6ff, 0x9ff1ff, 0x6fe0ff, 0x8aeaff];
  const LAYER_AREA = { '感知与定位': 'vla', '动作与控制': 'vla', '模型组织': 'wam', '数据': 'data', '评测': 'data', '系统与部署': 'eco' };
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const ctx = c.getContext('2d'), g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.3, 'rgba(180,240,255,.4)'); g.addColorStop(1, 'rgba(80,200,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  })();
  const nodes = [], meshes = [], rings = [], labels = [];
  const root = new THREE.Group(); scene.add(root);
  const add = (o) => {
    const geo = o.type === 'root' ? new THREE.IcosahedronGeometry(o.size, 1) : o.type === 'area' ? new THREE.SphereGeometry(o.size, 20, 14) : new THREE.IcosahedronGeometry(o.size, 0);
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: o.color, emissive: o.color, emissiveIntensity: 0.25, roughness: 0.5, metalness: 0.1, flatShading: true }));
    mesh.position.set(o.pos[0], o.pos[1], o.pos[2]); mesh.userData.node = o; const target = new THREE.Vector3(o.pos[0], o.pos[1], o.pos[2]);
    mesh.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xd9f7ff, wireframe: true, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false })));
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: o.color, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.scale.setScalar(o.size * 6); mesh.add(glow);
    if (o.type === 'concept') {
      const count = Object.values(ABS).filter((x) => (x.anchor || []).includes(o.id)).length;
      const ticks = Math.min(12, Math.max(1, count));
      const verts = [];
      for (let i = 0; i < ticks; i++) { const a = (i / ticks) * Math.PI * 2, r0 = o.size * 1.9, r1 = r0 + 0.8; verts.push(Math.cos(a) * r0, 0, Math.sin(a) * r0, Math.cos(a) * r1, 0, Math.sin(a) * r1); }
      const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(verts), 3));
      mesh.add(new THREE.LineSegments(tg, new THREE.LineBasicMaterial({ color: count ? 0xffc46b : 0x5be9ff, transparent: true, opacity: count ? 0.7 : 0.16, blending: THREE.AdditiveBlending, depthWrite: false })));
    }
    if (o.type === 'area') {
      mesh.add(new THREE.Mesh(new THREE.SphereGeometry(o.size * 1.35, 16, 12), new THREE.MeshBasicMaterial({ color: 0xd9f7ff, wireframe: true, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false })));
      for (let k = 0; k < 2; k++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(o.size * (1.5 + k * 0.3), 0.05, 4, 72), new THREE.MeshBasicMaterial({ color: o.color, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false }));
        ring.rotation.set(Math.PI / 2 + k * 0.6, k * 0.8, 0); mesh.add(ring); rings.push(ring);
      }
    }
    if (o.type === 'area') {
      const el = document.createElement('div'); el.className = 'hs-label'; el.textContent = o.label; labelLayer.appendChild(el); labels.push({ el, pos: o.pos });
    }
    o.target = target; o.mesh = mesh; root.add(mesh); nodes.push(o); meshes.push(mesh);
    return o;
  };
  const rootN = add({ id: 'root', type: 'root', label: '具身智能全景台', color: 0xffb454, size: 7, pos: [0, 0, 0] });
  const areaPos = {};
  AREAS.forEach((a, i) => {
    const ang = (i / AREAS.length) * Math.PI * 2;
    areaPos[a.id] = add({ id: a.id, type: 'area', label: a.title, color: COLORS[i % COLORS.length], size: 4.6, pos: [Math.cos(ang) * 78, (i % 2) * 14 - 6, Math.sin(ang) * 78] });
  });
  CONCEPTS.forEach((c) => {
    const aid = LAYER_AREA[c.layer] || 'vla'; const base = areaPos[aid]; if (!base) return;
    const list = CONCEPTS.filter((x) => (LAYER_AREA[x.layer] || 'vla') === aid); const k = list.indexOf(c);
    const ang = Math.atan2(base.pos[2], base.pos[0]) + (k - (list.length - 1) / 2) * 0.18;
    add({ id: c.id, type: 'concept', label: c.name, color: COLORS[AREAS.findIndex((a) => a.id === aid) % COLORS.length], size: 2.6,
      pos: [Math.cos(ang) * 118, -34 + (k % 3) * 8, Math.sin(ang) * 118] });
  });
  const bootStart = performance.now();
  nodes.forEach((n) => { n.mesh.position.set(0, 0, 0); n.mesh.scale.setScalar(0.001); });
  const pairs = [];
  AREAS.forEach((a) => { if (areaPos[a.id]) pairs.push([rootN, areaPos[a.id]]); });
  CONCEPTS.forEach((c) => { const aid = LAYER_AREA[c.layer] || 'vla'; const cn = nodes.find((n) => n.type === 'concept' && n.id === c.id); if (areaPos[aid] && cn) pairs.push([areaPos[aid], cn]); });
  const ep = new Float32Array(pairs.length * 6);
  pairs.forEach(([a, b], i) => { if (!a || !b) return; ep.set([a.pos[0], a.pos[1], a.pos[2], b.pos[0], b.pos[1], b.pos[2]], i * 6); });
  const eg = new THREE.BufferGeometry(); eg.setAttribute('position', new THREE.BufferAttribute(ep, 3));
  root.add(new THREE.LineSegments(eg, new THREE.LineBasicMaterial({ color: 0x36e6ff, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false })));
  const pGeo = new THREE.BufferGeometry(); const pn = 260, pp = new Float32Array(pn * 3);
  for (let i = 0; i < pn; i++) { const r = 150 + Math.random() * 120, a = Math.random() * Math.PI * 2, b = Math.acos(2 * Math.random() - 1); pp[i * 3] = Math.sin(b) * Math.cos(a) * r; pp[i * 3 + 1] = Math.cos(b) * r * 0.6; pp[i * 3 + 2] = Math.sin(b) * Math.sin(a) * r; }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x36e6ff, size: 1.2, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(particles);
  const pulse = new THREE.Mesh(new THREE.RingGeometry(0.96, 1.0, 64), new THREE.MeshBasicMaterial({ color: 0x5be9ff, transparent: true, opacity: 0.45, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
  pulse.rotation.x = -Math.PI / 2; pulse.position.y = -12; scene.add(pulse);
  const flows = [];
  pairs.forEach(([a, b]) => { flows.push({ a, b, phase: Math.random(), speed: 0.12 + Math.random() * 0.1 }); flows.push({ a, b, phase: (Math.random() + 0.5) % 1, speed: 0.12 + Math.random() * 0.1 }); });
  const flowPos = new Float32Array(flows.length * 3);
  const flowGeo = new THREE.BufferGeometry(); flowGeo.setAttribute('position', new THREE.BufferAttribute(flowPos, 3));
  scene.add(new THREE.Points(flowGeo, new THREE.PointsMaterial({ color: 0xbdf6ff, size: 1.5, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })));
  const sweep = new THREE.Mesh(new THREE.RingGeometry(18, 190, 96, 1, 0, Math.PI / 3), new THREE.MeshBasicMaterial({ color: 0x5be9ff, transparent: true, opacity: 0.10, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
  sweep.rotation.x = -Math.PI / 2; sweep.position.y = -70; scene.add(sweep);
  let theta = 0.9, phi = 1.02, radius = 245, dragging = null, spin = true, moved = 0;
  const cam = new THREE.Vector3();
  const resize = () => { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  resize(); new ResizeObserver(resize).observe(host);
  canvas.addEventListener('pointerdown', (e) => { dragging = { x: e.clientX, y: e.clientY }; spin = false; moved = 0; });
  window.addEventListener('pointerup', () => { dragging = null; setTimeout(() => { spin = true; }, 2500); });
  canvas.addEventListener('pointermove', (e) => { if (!dragging) return; const dx = e.clientX - dragging.x, dy = e.clientY - dragging.y; moved += Math.abs(dx) + Math.abs(dy); theta -= dx * 0.006; phi = Math.max(0.5, Math.min(1.45, phi - dy * 0.004)); dragging = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); radius = Math.max(150, Math.min(380, radius * (1 + e.deltaY * 0.001))); }, { passive: false });
  const ray = new THREE.Raycaster(), pt = new THREE.Vector2();
  canvas.addEventListener('click', (e) => {
    if (moved > 6) return;
    const r = canvas.getBoundingClientRect(); pt.x = ((e.clientX - r.left) / r.width) * 2 - 1; pt.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(pt, camera); const hit = ray.intersectObjects(meshes, false)[0];
    if (hit) location.href = 'space.html';
  });
  const v = new THREE.Vector3();
  const loop = () => {
    requestAnimationFrame(loop);
    const now = performance.now(), bt = now - bootStart;
    nodes.forEach((n, i) => { const k = Math.max(0, Math.min(1, (bt - i * 10) / 900)); const e = 1 - Math.pow(1 - k, 3); n.mesh.position.copy(n.target).multiplyScalar(e); n.mesh.scale.setScalar(Math.max(0.001, e)); });
    const tmp = new THREE.Vector3();
    flows.forEach((f, i) => { const t = ((now / 1000) * f.speed + f.phase) % 1; tmp.copy(f.a.mesh.position).lerp(f.b.mesh.position, t); flowPos[i * 3] = tmp.x; flowPos[i * 3 + 1] = tmp.y; flowPos[i * 3 + 2] = tmp.z; });
    flowGeo.attributes.position.needsUpdate = true;
    sweep.rotation.z += 0.004;
    if (spin && !dragging) theta += 0.0016;
    cam.set(radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta));
    camera.position.copy(cam); camera.lookAt(0, -10, 0);
    rings.forEach((r, i) => { r.rotation.z += 0.003 * (i % 2 ? -1 : 1); });
    particles.rotation.y += 0.0007;
    const t = (performance.now() % 3000) / 3000; pulse.scale.setScalar(20 + t * 130); pulse.material.opacity = 0.4 * (1 - t);
    labels.forEach((l) => {
      const ln = nodes.find((n) => n.type === 'area' && n.label === l.el.textContent);
      v.copy(ln ? ln.mesh.position : new THREE.Vector3(l.pos[0], l.pos[1], l.pos[2])).project(camera);
      const dist = camera.position.distanceTo(new THREE.Vector3(l.pos[0], l.pos[1], l.pos[2]));
      l.el.style.opacity = v.z > 1 ? '0' : String(Math.max(0.4, Math.min(1, 1 - (dist - 120) / 300)));
      l.el.style.transform = `translate(-50%,-160%) translate(${((v.x * 0.5 + 0.5) * host.clientWidth).toFixed(1)}px,${((-v.y * 0.5 + 0.5) * host.clientHeight).toFixed(1)}px)`;
    });
    renderer.render(scene, camera);
  };
  loop();
};
if (document.readyState !== 'loading' && document.getElementById('homeSpace')) window.EA_SPACE_HOME();
