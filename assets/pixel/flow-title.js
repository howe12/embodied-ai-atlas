/* 面板大标题：扫描线 / 半调点阵流体字 */
window.FlowTitle = (() => {
  let cv, ctx, h1, text = '', off, octx, mask = null, W = 0, H = 0, DPR = 1, raf = 0, last = 0, t0 = performance.now();
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  function mount() {
    cv = document.getElementById('flowTitle'); h1 = document.getElementById('dTitle');
    if (!cv || !h1) return false;
    ctx = cv.getContext('2d');
    new ResizeObserver(() => { if (!h1 || !text) return; measure(); }).observe(h1);
    return true;
  }
  function measure() {
    if (!cv || !h1) return;
    const r = h1.getBoundingClientRect();
    W = Math.max(20, Math.ceil(r.width)); H = Math.max(20, Math.ceil(r.height));
    DPR = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    const cs = getComputedStyle(h1);
    const size = parseFloat(cs.fontSize) || 48;
    off = document.createElement('canvas'); off.width = W; off.height = H;
    octx = off.getContext('2d', { willReadFrequently: true });
    octx.clearRect(0, 0, W, H);
    octx.fillStyle = '#000';
    octx.font = `600 ${size}px ${cs.fontFamily || 'Georgia, serif'}`;
    octx.textBaseline = 'alphabetic';
    octx.fillText(text, 0, H * .82);
    const d = octx.getImageData(0, 0, W, H).data;
    mask = new Uint8Array(W * H);
    for (let i = 0; i < d.length; i += 4) mask[i / 4] = d[i + 3];
    h1.classList.add('flow-on');
    if (!raf) { t0 = performance.now(); raf = requestAnimationFrame(draw); }
  }
  function set(t) {
    text = t || '';
    if (!cv) return;
    if (!text) return;
    requestAnimationFrame(() => { measure(); setTimeout(measure, 850); });
  }
  function draw(now) {
    if (!ctx || !mask) { raf = 0; return; }
    if (!reduce() && now - last < 32) { raf = requestAnimationFrame(draw); return; }
    last = now;
    const t = reduce() ? 0 : (now - t0) / 1000;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#16224A';
    const row = 2, col = 2;
    for (let y = 0; y < H; y += row) {
      const shift = reduce() ? 0 : Math.sin(y * .11 + t * 1.7) * 3 + Math.sin(t * .8 + y * .03) * 2;
      const glitch = !reduce() && Math.sin(y * 1.7 + t * 9) > .985 ? (Math.sin(t * 20 + y) > 0 ? 7 : -7) : 0;
      for (let x = 0; x < W; x += col) {
        const a = mask[y * W + x] || 0;
        if (a < 10) continue;
        const v = a / 255;
        ctx.globalAlpha = v * (y % 6 === 0 ? 1 : .84);
        if ((x / col + y / row) % 7 === 0) ctx.fillStyle = '#2F6FD0';
        else ctx.fillStyle = '#16224A';
        ctx.fillRect(x + shift + glitch, y, 2.2, 1.6);
      }
    }
    ctx.globalAlpha = 1;
    if (!reduce()) raf = requestAnimationFrame(draw); else raf = 0;
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }
  function mountAndSet(t) { if (mount()) set(t); }
  return { set: mountAndSet, refresh: measure, stop };
})();
