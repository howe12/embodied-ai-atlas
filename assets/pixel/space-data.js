window.EA = {
  PAGES: [
    ['index','index.html','首页','entry'],['embodied','embodied.html','具身技术','entry'],['concepts','concepts.html','概念库','entry'],['interpretations','interpretations.html','解读与吸收','entry'],['learn','learn.html','学习','entry'],
    ['data','data.html','数据与评测','data'],['benchmarks','benchmarks.html','基准','data'],['leaderboard','leaderboard.html','成绩榜','data'],
    ['capability','capability.html','本体·任务·验收','build'],['models','models.html','技术底座','build'],['playbook','playbook.html','落地路线','build'],['companies','companies.html','企业图谱','build'],
    ['routes','routes.html','路线总览','routes'],['route-action','route-action.html','动作表示','routes'],['route-architecture','route-architecture.html','模型组织','routes'],['route-training','route-training.html','怎么训练','routes'],['route-realtime','route-realtime.html','怎么实时','routes'],['vla','vla.html','VLA','routes'],['wam','wam.html','WAM','routes'],['graph','graph.html','关系图','routes'],
    ['feed','feed.html','动态','monitor'],['archive','archive.html','归档','monitor'],
    ['space','space.html','3D 空间','tools'],['catalog','catalog.html','目录','tools'],['about','about.html','更新与维护','tools']
  ].map(([id,file,title,area])=>({id,file,title,area})),
  AREAS: [
    {id:'entry',title:'入口'},{id:'data',title:'数据'},{id:'build',title:'工程'},{id:'routes',title:'路线'},{id:'monitor',title:'更新'},{id:'tools',title:'工具'}
  ]
};
