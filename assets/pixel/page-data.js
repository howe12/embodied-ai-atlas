(() => {
  const D = window.EA_DATA; if (!D) return;
  PixelShell.mount(null);
  const dots = (n) => `<span class="score-dots">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
  document.getElementById('methodGrid').innerHTML = (D.dataMethods || []).map((m, i) => `<article class="method-card">
    <span class="tag">${String(i + 1).padStart(2, '0')} / ${m.gap} GAP</span>
    <h3>${m.name}</h3><span class="en">${m.en}</span>
    <p>${m.how}</p>
    <div class="scores">
      <span>成本 ${dots(m.cost)}</span><span>规模 ${dots(m.scale)}</span>
      <span>质量 ${dots(m.quality)}</span><span>gap ${m.gap}</span>
    </div>
    <div class="fit"><b>适合</b> ${m.fit} · <b>好</b> ${m.good} · <b>代价</b> ${m.bad}</div>
  </article>`).join('');
})();
