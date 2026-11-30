(() => {
  const D = window.EA_DATA; if (!D) return;
  PixelShell.mount(null);
  const R = D.roadmap;
  document.getElementById('sceneGrid').innerHTML = R.scenario.map((s, i) => `<article class="form-card">
    <span class="tag">${String(i + 1).padStart(2, '0')} / SCENE</span><h3>${s.t}</h3><p>${s.d}</p>
    <div class="who">检查：${s.check}</div></article>`).join('');
  document.getElementById('trainList').innerHTML = R.training.map((x) => `<li><b>${x.t}</b>：${x.d}</li>`).join('');
  document.getElementById('modelList').innerHTML = R.model.map((x) => `<li><b>${x.t}</b>：${x.d}</li>`).join('');
  document.getElementById('issueGrid').innerHTML = R.issues.map((x) => `<article class="issue-card">
    <h3>${x.s}</h3><p><b>原因</b> ${x.cause}</p><p><b>修复</b> ${x.fix}</p><div class="kpi">KPI / ${x.kpi}</div></article>`).join('');
  document.getElementById('planGrid').innerHTML = R.plan.map((x) => `<article class="plan-card">
    <b>${x.w}</b><h3>${x.t}</h3><p>${x.d}</p><div class="gate">Gate：${x.gate}</div></article>`).join('');
})();
