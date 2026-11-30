/* 共享像素内容页壳：顶栏 + 页脚 + 键盘焦点 */
window.PixelShell = (() => {
  const NAV = [
    ['首页', 'index.html'],
    ['具身技术', 'embodied.html'],
    ['概念库', 'concepts.html'],
    ['解读', 'interpretations.html'],
    ['3D', 'space.html'],
    ['目录', 'catalog.html']
  ];
  function mount(active, root = '') {
    const h = document.getElementById('pixelHeader');
    if (h) {
      h.innerHTML = `<a class="brand" href="${root}index.html"><span class="brand-cn">具身智能全景台</span><span class="brand-en">EMBODIED / ATLAS</span></a>
        <nav class="content-nav" aria-label="导航">${NAV.map(([t, u]) => `<a href="${root}${u}"${t === active ? ' class="on"' : ''}>${t}</a>`).join('')}</nav>`;
    }
    const f = document.getElementById('pixelFooter');
    if (f) f.innerHTML = `<p class="pager-line"><span>具身智能全景台 · v2027.01-pixel</span><a href="${root}catalog.html">全站目录 →</a></p>`;
  }
  return { mount };
})();

/* 自动填充：页面只放 <header id="pixelHeader"> 时也能显示导航 */
document.addEventListener('DOMContentLoaded', () => {
  const h = document.getElementById('pixelHeader');
  if (h && !h.children.length) window.PixelShell.mount(null);
  const f = document.getElementById('pixelFooter');
  if (f && !f.children.length) f.innerHTML = '<p class="pager-line"><span>具身智能全景台 · v2027.01-pixel</span><a href="catalog.html">全站目录 →</a></p>';
});
