(() => {
  const D = window.EA_DATA; if (!D) return;
  PixelShell.mount(null);
  const M = D.models;
  document.getElementById('tierGrid').innerHTML = M.tiers.map((t, i) => `<article class="form-card">
    <span class="tag">${String(i + 1).padStart(2, '0')} / TIER</span><h3>${t.name}</h3>
    <div class="spec"><span>${t.where}</span><span>${t.size}</span><span>${t.rate}</span><span>${t.latency}</span></div>
    <p><b>职责</b> ${t.role}</p><p><b>风险</b> ${t.risk}</p></article>`).join('');
  document.getElementById('familyGrid').innerHTML = M.families.map((f) => `<article class="form-card">
    <span class="tag">${f.kind}</span><h3>${f.name}</h3><span class="en">${f.org}</span>
    <p>${f.note}</p><p><a href="${f.url}" target="_blank" rel="noopener">项目主页 ↗</a></p></article>`).join('');
  document.getElementById('openGrid').innerHTML = D.openModels.map((m) => `<article class="form-card">
    <span class="tag">${m.kind} · ${m.license}</span><h3>${m.name}</h3><span class="en">${m.org} · ${m.params}</span>
    <p>${m.note}</p><div class="spec"><span>${m.fit}</span></div>
    <p><a href="${m.url}" target="_blank" rel="noopener">权重 / 仓库 ↗</a></p></article>`).join('');
  document.getElementById('trainSteps').innerHTML = D.training.steps.map((s) => `<div class="step-item">
    <b>${s.n}</b><div><h3>${s.t}</h3><p>${s.d}</p><div class="out">产出：${s.out}</div></div></div>`).join('');
})();
