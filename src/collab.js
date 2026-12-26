// AI collaboration. The reading room, challenges and index share the same local sources.
const shelf=/*SHELF*/;
Object.assign(trials,/*TRIALS*/);
paths.teamwork='M7 7a3 3 0 1 1 6 0 3 3 0 1 1-6 0ZM3 20v-2a6 6 0 0 1 12 0v2H3Zm13-16a3 3 0 0 1 0 6m1 3q5 0 5 7h-4';
const origins={'L5-01':'guide','L5-02':'cases/2','L5-03':'cases/1','L5-04':'cases/6'};
const coLessons=L.filter(c=>level(c)===5);
const bookNames={guide:'AI 协作手册',cases:'AI 验收实战'};
const bookExtra={guide:['approval','先定验收，再派活'],cases:['reading','七个工作现场，七个判断']};
const coLink=(text,to,cl='txtLink')=>B(text+icon('chev',16),'nav:collab/'+to,cl);
const coBack=()=>B(icon('back',16)+'AI 协作','nav:collab','txtLink');
const collabRecap=()=>coLink('看判断示例',origins[l.id],'related')+B('回到 AI 协作'+icon('arrow',15),'nav:collab','related');
const coItems=[
 ['shift','AI 值班室','当一天主编，闯过五关','agents'],
 ['tool','写一份 AI 任务单','填目标和边界，带走指令','draft'],
 ['practice','批量导入实战','为真实项目做验收清单','crate'],
 ['cards','20 张协作术语卡','翻面看答案，安排复习','fiches']
];
const coActions={practice:'project:6',cards:'nav:cards/collab'};
const coTile=([id,name,desc,pic])=>B(illustration(pic)+`<span><b>${name}</b><small>${desc}</small></span>`+icon('chev',17),coActions[id]||'nav:collab/'+id,'coTile');
function shelfMatches(q){
 const hits=[];
 const add=(title,note,a)=>hits.push(B(`<small>${esc(title)}</small><span><strong>${esc(note)}</strong></span>`+icon('chev',15),a,'courseRow'));
 if(!q.trim()||match('AI 人机协作 派活 验收 任务单 值班室',q))add('专题','AI 人机协作','nav:collab');
 for(const [id,title,desc] of coItems)if(q&&match(title+' '+desc,q))add('工具',title,coActions[id]||'nav:collab/'+id);
 if(q.trim()){
  for(const [id,d] of Object.entries(shelf.books)){
   const k=d.parts.findIndex(p=>match(p[0]+p[2],q));
   if(k>=0||match(d.name,q))add('手册',bookNames[id]+' · '+(k<0?d.parts[0]:d.parts[k])[0],'nav:collab/'+id+'/'+Math.max(k,0))
  }
 }
 return hits.length?'<h4 class="sub">AI 协作</h4>'+hits.join(''):''
}
const coDescriptions=['分清 AI 能做什么，哪一步等你拍板','看实际回执，避免重复入库','逐条核对链接，识别同源观点','用一道新题验证读者是否学会'];
function collab(){
 const [,id,n]=location.hash.split('/');
 if(id==='shift'||id==='tool')return `<section class="coArcade"><div class="coHead">${coBack()}<b>${id==='shift'?'AI 值班室':'AI 值班室 · 实战工具'}</b></div><iframe id="coGame" title="AI 值班室与任务单" allow="clipboard-write"></iframe></section>`;
 if(Object.hasOwn(bookNames,id))return coRead(id,n);
 return `<section class="folio coRoom">
 <div class="coLead"><div class="coArt">${mascot('editor').replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" ')}<b id="coSeal">待验收</b></div>
 <div class="coWords">${productMark('AI 人机协作　/　判断练习')}
 <h1>AI 说做完了，<br>你会签字吗？</h1>
 <p>要求十集都能从目录直达。电子书能打开，目录却只有 001、004、007、010。你能确定什么？</p>
 <div id="coVerdict" aria-live="polite">${coQuiz()}</div></div></div>
 <div class="coTools">${coItems.map(coTile).join('')}</div>
 <div class="edges coHeading"><h2>从四个决定开始</h2><div class="actions">${coLink('协作手册','guide')}${coLink('验收实战','cases')}</div></div>
 <div class="parcelGrid coGrid">${coLessons.map((c,i)=>B(`<span class="miniPrint">${courseCover(c)}</span><span class="belowPrint"><small>${c.id}　/　${J[c.id].name}</small><b>${J[c.id].title}</b><span>${coDescriptions[i]}</span><em>${S.map?.[c.id]!=null?'继续第 '+(S.map[c.id]+1)+' 步':'开始推演'} ${icon('arrow',15)}</em></span>`,'atlas:goto:'+c.id,'parcel')).join('')}</div>

 </section>`
}
function coQuiz(pick){
 if(pick==null)return ['文件能打开，可以交付','正文丢了六篇','目录缺项，正文待核'].map((s,i)=>B('<small>'+['A','B','C'][i]+'</small>'+s+icon('chev',16),'co:answer:'+i,'coOption')).join('');
 return `<div class="coAnswer ${pick===2?'right':''}"><strong>${['先别放行。能打开只验证了文件可读。','退回有依据。丢了六篇正文还不能确定。','判断正确。目录可退回，正文还要再查。'][pick]}</strong><p>缺的是 002、003、005、006、008、009 这六个入口。正文可能并在别章里。抽一段独有文字，在成品里查它归在哪一章。</p><div class="edges">${coLink('看验收示范','cases/0')}${B(icon('replay',15)+'再选一次','co:again','light')}</div></div>`
}
function collabAction(action,k){

 if(action==='answer'||action==='again'){
  const seal=$('coSeal');
  seal.textContent=action==='again'?'待验收':k==='2'?'退回补目录':'再核对';
  if(action==='again')delete seal.dataset.reviewed;else seal.dataset.reviewed=String(k==='2');
  const slot=$('coVerdict');slot.innerHTML=coQuiz(action==='answer'?+k:null);slideIn(slot,action==='again'?-1:1);
  slot.querySelector('button')?.focus({preventScroll:true});return
 }
 if(action==='week')return download('AI 协作一周试验.md','# 一周只验证一个改变\n\n本周任务类型　＿＿\n保持不变的条件　＿＿\n只改变这一项　＿＿\n\n每次任务填一行。人时包含布置、核对、返工。两侧分别抽查，未测处标未测。\n\n| 方法 | 日期与样本量 | 人用时 | 通过项有错 / 复查数 | 淘汰项有用 / 复查数 | 严重错例与依据 | 隔天独立判断 |\n| --- | --- | --- | --- | --- | --- | --- |\n'+['旧方式','旧方式','旧方式','一屏交付','一屏交付','一屏交付','一屏交付'].map(n=>'| '+n+' | | | | | | |').join('\n')+'\n\n下周决定与理由　＿＿\n');
 if(action==='copy')return copy('我要帮＿＿在＿＿时做出决定。\n交付物与数量　＿＿\n最怕的错误　＿＿\n请提供原始依据、实际结果和反例，标出未验证项。\n可自行处理　＿＿\n必须等我确认　＿＿');
}
function coRead(id,n){
 const book=shelf.books[id],k=Number.isInteger(+n)&&book.parts[+n]?+n:0,[title,html]=book.parts[k];
 const assoc=book.parts[k][3];
 return `<section class="folio coRoom"><div class="coHead">${coBack()}${coLink(id==='guide'?'读验收实战':'读协作手册',id==='guide'?'cases':'guide')}</div>
 <div class="coReader"><aside><div class="coBookLabel">${illustration(bookExtra[id][0])}<div>${productMark('AI 练习册')}<h2>${bookNames[id]}</h2></div></div>
 <details id="coToc" ${phone.matches?'':'open'}><summary>章节目录 · ${k+1} / ${book.parts.length}</summary>${book.parts.map(([s],i)=>B(num(i+1)+'　'+esc(s),'nav:collab/'+id+'/'+i,'coChapter',i===k?'aria-current="page"':'')).join('')}</details></aside>
 <article class="coArticle"><div class="coFolio">${num(k+1)}　 /　 ${num(book.parts.length)}</div><h1>${esc(title)}</h1>
 ${id==='guide'&&k===0?'<div class="coGuide">'+B(icon('copy',16)+'复制派活模板','co:copy','primary')+coLink('填自己的任务单','tool')+'</div>':''}
 ${id==='cases'&&k===6?B(icon('down',16)+'下载一周试验表','co:week','primary'):''}
 <div id="coProse">${html}</div>
 <div class="coGuide">${B('去练习 · '+J[assoc].name+icon('arrow',16),'atlas:goto:'+assoc+'~0','primary')}${k+1<book.parts.length?coLink('下一节',id+'/'+(k+1)):coBack()}</div>
 <p class="coFine">来自《${esc(book.name)}》。文中的数据用于练习。交付前，请用自己产品里的测试记录核对。</p></article></div></section>`
}
function bindCollab(id,k){
 for(const table of $$('#coProse table')){
  const labels=[...table.querySelectorAll('th')].map(x=>x.textContent);
  for(const row of table.querySelectorAll('tbody tr'))[...row.cells].forEach((cell,i)=>cell.dataset.caption=labels[i]||'')
 }
 const frame=$('coGame');
 if(frame){
  if(id==='tool')frame.onload=()=>{
   const btn=frame.contentDocument?.querySelector('[data-action="tool"]');
   if(btn){frame.onload=null;btn.click()}
  };
  frame.srcdoc=shelf.game;
 }
 const art=main.querySelector('.coLead');if(art)bindDrift(art)
}
