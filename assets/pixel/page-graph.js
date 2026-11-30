(() => {
  PixelShell.mount(null);
  const C = window.EA_CONCEPTS || [];
  const AREAS = [
    ['entry', '入口与知识', '#2F6FD0'], ['data', '数据与评测', '#E8823C'],
    ['build', '工程与产业', '#3FA7A0'], ['routes', '路线与论文', '#7B6FD0'],
    ['monitor', '更新与归档', '#E9A93B'], ['tools', '工具', '#5AA469']
  ].map(([id, label, color], i) => ({ id, label, color, type: 'area', x: Math.cos(i / 6 * Math.PI * 2) * 230, y: Math.sin(i / 6 * Math.PI * 2) * 170 }));
  const PAGES = [
    ['index','首页','entry'],['embodied','具身技术','entry'],['concepts','概念库','entry'],['interpretations','解读与吸收','entry'],['learn','学习','entry'],
    ['data','数据与评测','data'],['benchmarks','基准','data'],['leaderboard','成绩榜','data'],
    ['capability','本体·任务·验收','build'],['models','技术底座','build'],['playbook','落地路线','build'],['companies','企业图谱','build'],
    ['routes','路线总览','routes'],['route-action','动作表示','routes'],['route-architecture','模型组织','routes'],['route-training','怎么训练','routes'],['route-realtime','怎么实时','routes'],['vla','VLA','routes'],['wam','WAM','routes'],['graph','关系图','routes'],
    ['feed','动态','monitor'],['archive','归档','monitor'],
    ['space','3D 空间','tools'],['catalog','目录','tools'],['about','更新与维护','tools']
  ].map(([id,label,area])=>({id,label,area,type:'page',href:id+'.html'}));
  const CONCEPTS = C.map((c)=>({id:'c-'+c.id,label:c.name,type:'concept',layer:c.layer,href:'concepts.html#c-'+c.id}));
  const nodes = [...AREAS, ...PAGES, ...CONCEPTS];
  const edges = [];
  PAGES.forEach((p)=>{ const a=AREAS.find((x)=>x.id===p.area); if(a) edges.push([a,p]); });
  const layerPage = { '感知与定位':'embodied','动作与控制':'route-action','模型组织':'models','数据':'data','评测':'benchmarks','系统与部署':'playbook' };
  CONCEPTS.forEach((c)=>{ const pid=layerPage[c.layer] || 'embodied'; const p=PAGES.find((x)=>x.id===pid); if(p) edges.push([c,p]); });
  C.forEach((c)=>{ (c.contrast||[]).forEach((id)=>{ const a=nodes.find((n)=>n.id==='c-'+c.id); const b=nodes.find((n)=>n.id==='c-'+id); if(a&&b) edges.push([a,b]); }); });
  let inited=false;
  const shell=document.getElementById('graphShell'), cv=document.getElementById('graphCanvas'), ctx=cv.getContext('2d'), panel=document.getElementById('graphPanel');
  let W=0,H=0,DPR=1,show={area:true,page:true,concept:true},hover=null,drag=null,moved=false;
  function resize(){ W=shell.clientWidth; H=shell.clientHeight; DPR=Math.min(2,devicePixelRatio||1); cv.width=W*DPR; cv.height=H*DPR; cv.style.width=W+'px'; cv.style.height=H+'px'; ctx.setTransform(DPR,0,0,DPR,0,0); }
  new ResizeObserver(()=>{ resize(); if(inited) reset(); }).observe(shell); resize();
  function reset(){
    const cx=W/2, cy=H/2, rx=Math.min(W*.30,330), ry=Math.min(H*.28,200);
    AREAS.forEach((a,i)=>{ a.x=cx+Math.cos(i/AREAS.length*Math.PI*2)*rx; a.y=cy+Math.sin(i/AREAS.length*Math.PI*2)*ry; a.vx=a.vy=0; });
    PAGES.forEach((n)=>{ const a=AREAS.find((x)=>x.id===n.area); n.x=a.x+(Math.random()-.5)*90; n.y=a.y+(Math.random()-.5)*70; n.vx=n.vy=0; });
    CONCEPTS.forEach((n)=>{ const pid=layerPage[n.layer]||'embodied'; const p=PAGES.find((x)=>x.id===pid); n.x=p.x+(Math.random()-.5)*60; n.y=p.y+(Math.random()-.5)*45; n.vx=n.vy=0; });
    for(let k=0;k<160;k++) step();
  }
  function visible(n){ return show[n.type]; }
  function step(){
    const cx=W/2, cy=H/2;
    for(let i=0;i<nodes.length;i++){ const a=nodes[i]; if(!visible(a)) continue;
      for(let j=i+1;j<nodes.length;j++){ const b=nodes[j]; if(!visible(b)) continue;
        let dx=b.x-a.x, dy=b.y-a.y, d2=dx*dx+dy*dy||1; if(d2>40000) continue;
        const f=Math.min(900/d2, 1.2); const d=Math.sqrt(d2); dx/=d; dy/=d; a.vx-=dx*f; a.vy-=dy*f; b.vx+=dx*f; b.vy+=dy*f;
      }
    }
    edges.forEach(([a,b])=>{ if(!visible(a)||!visible(b)) return; let dx=b.x-a.x, dy=b.y-a.y, d=Math.hypot(dx,dy)||1; const f=(d-78)*.03; dx/=d; dy/=d; a.vx+=dx*f; a.vy+=dy*f; b.vx-=dx*f; b.vy-=dy*f; });
    nodes.forEach((n)=>{ if(!visible(n)) return; n.vx+=(cx-n.x)*.0009; n.vy+=(cy-n.y)*.0011; if(n===drag) return; n.vx*=.82; n.vy*=.82; n.x+=n.vx; n.y+=n.vy; n.x=Math.max(34,Math.min(W-34,n.x)); n.y=Math.max(26,Math.min(H-26,n.y)); });
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle='rgba(22,34,74,.12)'; ctx.lineWidth=1;
    edges.forEach(([a,b])=>{ if(!visible(a)||!visible(b)) return; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); });
    nodes.forEach((n)=>{ if(!visible(n)) return; const r=n.type==='area'?10:n.type==='page'?5:4; const color=n.type==='area'?n.color:n.type==='page'?'#E8823C':'#2F6FD0';
      ctx.fillStyle=color; ctx.beginPath(); ctx.arc(n.x,n.y,r,0,Math.PI*2); ctx.fill();
      if(n.type==='area'){ ctx.font='8px "Press Start 2P", monospace'; ctx.fillStyle='#16224A'; ctx.textAlign='center'; ctx.fillText(n.label,n.x,n.y-r-6); }
      else if(n.type==='page'){ ctx.font='9px "DotGothic16", sans-serif'; ctx.fillStyle='rgba(22,34,74,.75)'; ctx.textAlign='center'; ctx.fillText(n.label,n.x,n.y-r-4); }
    });
    if(hover){ ctx.font='9px "DotGothic16", sans-serif'; ctx.fillStyle='#2F6FD0'; ctx.textAlign='center'; ctx.fillText(hover.label,hover.x,hover.y+r+14); }
  }
  function loop(){ step(); draw(); requestAnimationFrame(loop); }
  reset(); inited=true; loop();
  function pick(e){ const r=cv.getBoundingClientRect(); const x=e.clientX-r.left,y=e.clientY-r.top; let best=null,bd=400; nodes.forEach((n)=>{ if(!visible(n)) return; const d=(n.x-x)**2+(n.y-y)**2; if(d<bd){bd=d;best=n;} }); return best; }
  cv.addEventListener('pointerdown',(e)=>{ drag=pick(e); moved=false; if(drag){ cv.setPointerCapture(e.pointerId); } });
  cv.addEventListener('pointermove',(e)=>{ if(drag){ const r=cv.getBoundingClientRect(); drag.x=e.clientX-r.left; drag.y=e.clientY-r.top; drag.vx=drag.vy=0; moved=true; } else hover=pick(e); });
  cv.addEventListener('pointerup',()=>{ if(drag && !moved) openNode(drag); drag=null; });
  function openNode(n){ if(n.href){ location.href=n.href; return; } panel.hidden=false; panel.innerHTML=`<h3>${n.label}</h3><p>${n.type==='area'?'领域节点':'页面节点'}</p>`; }
  document.getElementById('gNodes').textContent=nodes.length; document.getElementById('gEdges').textContent=edges.length;
  const legend=document.getElementById('graphLegend');
  [['area','领域'],['page','页面'],['concept','概念']].forEach(([k,t])=>{ const b=document.createElement('button'); b.textContent=t; b.className='on'; b.addEventListener('click',()=>{ show[k]=!show[k]; b.classList.toggle('on',show[k]); draw(); }); legend.appendChild(b); });
  document.getElementById('graphReset').addEventListener('click',()=>{ reset(); });
  document.getElementById('graphQ').addEventListener('input',(e)=>{ const q=e.target.value.trim().toLowerCase(); hover=null; if(!q) return; const n=nodes.find((x)=>x.label.toLowerCase().includes(q)); if(n){ hover=n; panel.hidden=false; panel.innerHTML=`<h3>${n.label}</h3><p>${n.type}</p>`; } });
  document.addEventListener('keydown',(e)=>{ if(e.key==='/'&&document.activeElement.tagName!=='INPUT'){e.preventDefault();document.getElementById('graphQ').focus();} });
})();
