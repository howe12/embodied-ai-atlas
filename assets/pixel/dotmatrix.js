/* Kindred-style dot-matrix hands: image luminance -> quantised LED dots.
   Reusable: new DotMatrix(canvas, {src, tiles, cols, loop, quiet}); */
(function () {
  const HASH = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const mixAt = (t, on, off, dur) => smooth(on, on + dur, t) * (1 - smooth(off, off + dur, t));

  window.DotMatrix = function (canvas, opts) {
    const o = Object.assign({
      src: 'assets/pixel/hands.webp', cols: 300, loop: 20, dprCap: 2, quiet: true, cy: .67, hw: .55, qx: .34, qy: .46, qyR: .18,
      tiles: {
        LA: [0, .06, .47, .40], RA: [.53, .06, .47, .40],
        LB: [0, .55, .47, .40], RB: [.53, .55, .47, .40]
      }
    }, opts || {});
    const ctx = canvas.getContext('2d');
    const img = new Image();
    let W = 0, H = 0, DPR = 1, step = 7, rowStep = 14, cols = 0, rows = 0, R = 3;
    let fA, fB, gA, gB, tiles = {};
    let ready = false, raf = 0, t0 = performance.now();

    const makeTile = (r) => {
      const sw = img.naturalWidth * r[2], sh = img.naturalHeight * r[3];
      const c = document.createElement('canvas');
      c.width = 420; c.height = Math.round(420 * sh / sw);
      const x = c.getContext('2d');
      x.imageSmoothingQuality = 'high';
      x.drawImage(img, img.naturalWidth * r[0], img.naturalHeight * r[1], sw, sh, 0, 0, c.width, c.height);
      return c;
    };
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      tiles = Object.fromEntries(Object.entries(o.tiles).map(([k, r]) => [k, makeTile(r)]));
      resize(); ready = true; canvas.classList.add('is-ready'); loop();
    };
    img.src = o.src;

    function resize() {
      W = canvas.clientWidth; H = canvas.clientHeight;
      DPR = Math.min(o.dprCap, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
      step = Math.max(5, W / o.cols);
      rowStep = step * 1.35;
      cols = Math.ceil(W / step); rows = Math.ceil(H / rowStep);
      R = step * .34;
      fA = document.createElement('canvas'); fA.width = cols; fA.height = rows;
      fB = document.createElement('canvas'); fB.width = cols; fB.height = rows;
      gA = fA.getContext('2d', { willReadFrequently: true });
      window.__dotFields = { fA, fB };
      gB = fB.getContext('2d', { willReadFrequently: true });
    }
    new ResizeObserver(() => { if (ready) resize(); }).observe(canvas);

    function drawHands(g, t, pose) {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.fillStyle = '#fff'; g.fillRect(0, 0, cols, rows);
      g.setTransform(cols / W, 0, 0, rows / H, 0, 0);
      const a = 2 * Math.PI * t / o.loop;
      const portrait = H > W * 1.05;
      const hw = W * (portrait ? .9 : (o.hw || .53));
      const hh = hw * (.40 * 1520) / (.47 * 2688);
      const cy = H * (portrait ? .64 : (o.cy || .67));
      [0, Math.PI].forEach((ph, k) => {
        const left = k === 0;
        const reach = (.035 * Math.sin(a + ph) + .012 * Math.sin(2 * a + 1.3 + ph)) * W;
        const scale = 1 + .07 * Math.sin(a + .9 + ph);
        const rot = (left ? 1 : -1) * .045 * Math.sin(a + 2.1 + ph);
        const x = left ? reach - W * .045 : W - hw + W * .045 - reach;
        const tile = pose === 'A' ? (left ? tiles.LA : tiles.RA) : (left ? tiles.LB : tiles.RB);
        g.save();
        g.translate(left ? x : x + hw, cy);
        g.rotate(rot); g.scale(scale, scale);
        g.translate(left ? -x : -(x + hw), -cy);
        g.drawImage(tile, x, cy - hh / 2, hw, hh);
        g.restore();
      });
    }

    function render(t) {
      if (!ready || !W) return;
      t = ((t % o.loop) + o.loop) % o.loop;
      drawHands(gA, t, 'A'); drawHands(gB, t, 'B');
      const portrait = H > W * 1.05;
      const a = gA.getImageData(0, 0, cols, rows).data;
      const b = gB.getImageData(0, 0, cols, rows).data;
      const mL = mixAt(t, 6.2, 14.6, 1.6), mR = mixAt(t, 2.4, 10.4, 1.6);
      const tick = Math.floor(t * 7);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#0d0d0d';
      ctx.beginPath();
      for (let j = 0; j < rows; j++) {
        const shift = HASH(j, tick) > .965 ? Math.round((HASH(tick, j) - .5) * 8) : 0;
        for (let i = 0; i < cols; i++) {
          const seed = .55 * HASH(i, j) + .45 * HASH(j * 3.1, 7.7);
          const m = i < cols / 2 ? mL : mR;
          const useB = seed < m;
          const si = clamp(i - shift, 0, cols - 1);
          const idx = (j * cols + si) * 4;
          let lum = (useB ? b[idx] : a[idx]) / 255;
          let v = clamp((1 - lum - .16) / .42, 0, 1);
          v *= .86 + .14 * Math.sin(t * 3.2 + seed * 40);
          const cx = Math.abs((i + .5) / cols - .5);
          v *= smooth(.035, .11, cx);
          if (o.quiet) {
            const ex = ((i + .5) / cols - .5) / (portrait ? .5 : (o.qx || .33));
            const ey = ((j + .5) * rowStep / H - (portrait ? .30 : (o.qy || .41))) / (portrait ? .13 : (o.qyR || .15));
            v *= smooth(.85, 1.2, Math.hypot(ex, ey));
          }
          if (m > .001 && m < .999 && Math.abs(seed - m) < .12) {
            v *= Math.abs(seed - m) / .12;
            if (HASH(i + tick, j) <= .4) v *= .3;
          }
          if (v <= .08) continue;
          let level = 0;
          if (v >= .87) level = 1; else if (v >= .65) level = .78; else if (v >= .39) level = .52; else if (v >= .13) level = .26;
          if (!level) continue;
          const rad = R * level;
          const x = (i + .5) * step, y = (j + .5) * rowStep;
          ctx.moveTo(x + rad, y); ctx.arc(x, y, rad, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    }

    function loop() {
      raf = requestAnimationFrame((now) => { render((now - t0) / 1000); loop(); });
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else { t0 = performance.now(); loop(); }
    });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTimeout(() => { cancelAnimationFrame(raf); render(0); }, 1200);
    }
    return { render, resize };
  };
})();
