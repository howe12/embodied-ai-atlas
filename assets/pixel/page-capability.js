(() => {
  const D = window.EA_DATA; if (!D) return;
  PixelShell.mount(null);
  document.getElementById('formGrid').innerHTML = D.forms.map((f) => `<article class="form-card">
    <span class="tag">${String(D.forms.indexOf(f)+1).padStart(2,'0')} / FORM</span><h3>${f.name}</h3><span class="en">${f.en}</span><p>${f.desc}</p>
    <div class="spec">${(f.spec || []).map((s) => `<span>${s}</span>`).join('')}</div>
    <p><b>难点</b> ${f.hard}</p><div class="who">${f.who}</div></article>`).join('');
  const max = Math.max(...D.taskCategories.map((t) => t.share));
  document.getElementById('taskList').innerHTML = D.taskCategories.map((t) => `<div class="task-row">
    <div><h3>${t.name}</h3><span class="en">${t.en}</span></div>
    <div class="share"><i style="width:${Math.round(t.share / max * 100)}%"></i><b>${t.share}%</b></div>
    <p>${t.metrics}</p></div>`).join('');
  document.getElementById('ladder').innerHTML = D.taskLadder.map((l) => `<article class="ladder-step">
    <b>${l.level}</b><h3>${l.name}</h3><p>${l.desc}</p><div class="signal">${l.signal}</div></article>`).join('');
  document.getElementById('acceptGrid').innerHTML = D.acceptance.groups.map((g) => `<div class="paper-callout">
    <h3>${g.title}</h3><ul>${g.items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`).join('');
  document.getElementById('rules').innerHTML = D.acceptance.rules.map((r) => `<li>${r}</li>`).join('');
})();
