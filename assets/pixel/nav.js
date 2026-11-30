/* 移动端导航：给 content-top / dot-top / topbar 加菜单按钮 */
(() => {
  function init() {
    document.querySelectorAll('header.content-top, header.dot-top, header.topbar').forEach((header) => {
      if (header.querySelector('.nav-toggle')) return;
      const nav = header.querySelector('nav.content-nav, nav.dot-links, nav.topnav');
      if (!nav) return;
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'nav-toggle'; btn.setAttribute('aria-label', '打开菜单'); btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = '<span></span><span></span><span></span>';
      header.appendChild(btn);
      const close = () => { header.classList.remove('nav-open'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', '打开菜单'); document.body.style.overflow = ''; };
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = !header.classList.contains('nav-open');
        document.querySelectorAll('header.nav-open').forEach((h) => h.classList.remove('nav-open'));
        header.classList.toggle('nav-open', open);
        document.body.style.overflow = open ? 'hidden' : '';
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
      });
      nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
      document.addEventListener('click', (e) => { if (header.classList.contains('nav-open') && !header.contains(e.target)) close(); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
