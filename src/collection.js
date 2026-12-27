const titleRow=(title,desc,t='')=>`<div class="headRow"><div><h1>${title}</h1><p>${desc}</p></div>${t}</div>`
const sheet=$('sheet'),main=$('main');
let prior=null,pendingTerm=null;
function openSheet(title,html,wide=false){
 if($('toast')?.parentElement===sheet)document.body.append($('toast'));termTrace();stopJourney();stopPlay();sheet.className=wide?'wide':'';
 sheet.innerHTML=(title?`<div class="sheetHead edges"><h2>${title}</h2>${tool('close','close','关闭')}</div>`:'')+html;
 if(!sheet.open)sheet.showModal();
 sheet.scrollTop=0
}
function closeSheet(){if($('toast')?.parentElement===sheet)document.body.append($('toast'));if(sheet.open)sheet.close();drawer='';prior=null}
function searchBar(ph,id='q',v=''){return `<label class="lookup">${icon('search',18)}<input id="${id}" type="search" autocomplete="off" value="${esc(v)}" aria-label="${ph}" placeholder="${ph}"></label>`}
const match=(s,q)=>s.toLowerCase().includes(q.trim().toLowerCase());
function lessonRow(c){return B(`<small>${c.id}</small><span><strong>${c.topic}</strong><span>${c.q.replace('/','')}</span></span>${icon(c===l?'stack':'chev',17)}`,'lesson:'+c.id,'courseRow '+(c===l?'selected':''))}
function termRow(t){return B(`<span><b>${t.name}</b><small>${t.en}</small></span>${icon('diagonal',16)}`,'term:'+t.name,'termRow')}
function showResults(q=''){
 let list=drawer==='catalog'||drawer==='search'?L.filter(c=>match([c.topic,c.q,c.intro,c.id].join(' '),q)):[];
 let found=drawer==='local'?l.terms.map(t=>T.get(t[0])):drawer==='search'?terms.filter(t=>match([t.name,t.en,t.def,t.effect,t.limit,t.ask,t.l.topic].join(' '),q)):[];
 const extra=drawer==='search'?shelfMatches(q):'';
 const direct=!!q.trim()&&found.some(t=>t.name===q.trim()||t.en.toLowerCase().includes(q.trim().toLowerCase()));
 let html=direct?'':extra;
 if(['maps','search'].includes(drawer)){
  const routes=mapRows(q,drawer==='search');
  if(routes)html+='<h4 class="sub">流程地图</h4>'+routes
 }
 if(list.length)html+=(drawer==='catalog'?groups.map((name,i)=>{let a=list.filter(c=>level(c)===i);return a.length?`<h4 class="sub">${i?'L'+i+'　':''}${name}</h4>`+a.map(lessonRow).join(''):''}).join(''):'<h4 class="sub">场景</h4>'+list.slice(0,q?L.length:3).map(lessonRow).join(''));
 if(found.length)html+=(drawer==='local'?'':'<h4 class="sub">术语</h4>')+found.map(termRow).join('');
 if(direct)html+=extra;
 $('results').innerHTML=html||empty('没找到相关内容，试试“保存”“权限”或“RAG”。')
}
function openList(kind,q=''){
 drawer=kind;
 openSheet(kind==='maps'?'选一个案例':kind==='catalog'?'全部场景':kind==='search'?'全馆搜索':l.topic+' · '+l.terms.length+' 个术语',(kind==='local'?'':searchBar(kind==='maps'?'搜任务、现象、术语或课程编号':kind==='search'?'搜现象、术语、缩写或课程编号':'搜索场景或课程编号','q',q))+'<div id="results"></div>');
 showResults(q);$('q')?.focus()
}
function showTerm(t){
 if(!t)return;stopPlay();
 if(tab==='scene'&&!sheet.open&&t.l===l){
  term=t;paintScene();
  if(phone.matches)$('explain').scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'})
 }else{
  prior=sheet.open?{type:drawer,q:$('q')?.value,scroll:sheet.scrollTop}:null;drawer='term';
  openSheet('',termPanel(t,true));termTrace(t)
 }
}
function comparison(){
 drawer='compare';
 openSheet('同一场景，换个条件',`<p class="hint">${l.q.replace('/','')}</p><div class="compareCases">${l.states.map(([label,n,k,f,d,why],i)=>B(`<b>${num(i+1)}　${label}</b><span>${f}</span><strong>${icon('arrow',16)} ${d}</strong>`,'visit:'+l.id+':'+i,'caseRow '+(i===at?'selected':''))).join('')}</div>`,true)
}
function editNote(){
 drawer='notes';
 openSheet('我的判断',`<h3>${tab==='journey'?J[l.id].title:l.q.replace('/','')}</h3><p class="hint">${tab==='journey'?J[l.id].steps[pos][3]:l.states[at][3]}</p><textarea aria-label="场景笔记" id="note" placeholder="我会这样决定，因为……如果情况变成……我会改变主意。">${esc(S.notes[l.id])}</textarea><div class="edges"><small id="saved">本课笔记自动保存在本机</small>${B('完成','close','primary')}</div>`)
 $('note').focus()
}
function empty(t){return `<div class="empty">${t}</div>`}
const groupButtons=()=>[-1,0,1,2,3,4,5,6].map(i=>B(i===-1?'全部':i===6?'收藏':groups[i],'group:'+i,'seg','aria-pressed="'+(i===filter)+'"')).join('')
function glossary(){
 return `<section class="folio lexPage">
 ${readingBanner('tiles',terms.length+' 个术语　/　'+pairs.length+' 组辨析','这个效果叫什么？','用日常说法查术语。翻面看含义，点开看应用案例。',searchBar('试试「换设备」「保存」或 RAG','word',query))}
 <div class="filtersBar"><div class="segs" id="segs">${groupButtons()}</div></div>${pairButtons()}<div id="lexicon"></div></section>`
}
const lexCard=t=>`<div class="word"><div class="lexCard tint${level(t.l)}">
 <div class="edges"><small>${t.en}</small>${pinButton(t.name)}</div>
 ${B(`<b>${t.name}</b><span class="purpose">${t.effect}</span><span class="gloss">${t.def}</span>`,'term:'+t.name,'wordMain')}
 <div class="edges">${B(icon('flip',16)+'翻看释义','pine:peek','light','aria-pressed="false"')}${B('看案例'+icon('diagonal',15),'term:'+t.name,'light')}</div>
 </div></div>`;
function fillTerms(){
 const f=terms.filter(t=>(filter===-1||level(t.l)===filter||(filter===6&&S.pins[t.name]))&&match([t.name,t.en,t.def,t.effect,t.limit,t.ask,t.l.topic,t.l.id,t.l.q].join(' '),query));
 $('lexicon').innerHTML=`<div class="edges tally"><span role="status">${f.length} 个术语</span>${f.length?B(icon('cards',17)+'复习这组','study','light'):''}</div>`+(f.length?L.map(c=>{
 const a=f.filter(t=>t.l===c);if(!a.length)return '';
 return `<div class="wordGroup"><div class="chapter"><span class="chapterPost">${courseCover(c)}</span>${B(c.topic+icon('diagonal',14),'lesson:'+c.id,'category')}<small>${c.id} · ${a.length} 个术语</small></div><div class="termGrid">${a.map(lexCard).join('')}</div></div>`}).join(''):empty(filter===6?'这里会收纳你收藏的术语。':'没有匹配。试试“书架”“资料”或“登录”。'));
 return f
}
const due=t=>S.reviews[t.name]&&S.reviews[t.name].due<=Date.now();
function startDeck(m='all',custom){
 mode=m;deck=custom||(m==='lesson'?[...new Set(J[l.id].steps.flatMap(s=>s[7].split(',')))].map(n=>T.get(n)):terms.filter(t=>m==='all'||m==='collab'&&level(t.l)===5||m==='pins'&&S.pins[t.name]||m==='due'&&due(t)||m==='new'&&!S.reviews[t.name]));
 if(m==='all')deck=[...deck.filter(t=>t.l===l),...deck.filter(t=>t.l!==l)];
 index=0;flip=false
}
function cards(){
 return `<section class="folio flashPage"><div class="edges studyTop"><h1>记忆卡</h1>${B(icon('flip',17)+'打乱顺序','mix','txtLink',deck.length-index<2?'disabled':'')}</div>
 <div class="segs">${[['lesson',J[l.id].name],['all','全部'],['collab','AI 协作'],['due','到期 '+terms.filter(due).length],['pins','收藏'],['new','未复习'],...(mode==='custom'?[['custom','筛选结果']]:[])].map(([v,t])=>B(t,'deck:'+v,'seg','aria-pressed="'+(v===mode)+'"')).join('')}</div>
 <div id="cardZone">${cardZone()}</div></section>`
}
function flashContent(t){
 const {c,j,i,s,hint}=usage(t);
 return `<span class="visualHalf tint${level(c)}"><span>${flare(20)} ${flip?'术语释义':'猜猜术语'}</span>${pictureCard(t)}<i>${j.name}　/　${s[1]}</i></span>
 <span class="answerHalf">
 <span class="cardNum">${flip?t.en:'这里用到了哪个概念？'}<i></i></span>
 <strong class="${!flip&&hint.length>40?'longHint':''}">${flip?t.name:hint}</strong>
 ${flip?`<span>${t.def}</span><span class="limit"><b>容易忽略</b>　${t.limit}</span>`:''}
 <span class="flip">${icon('flip',17)}${flip?'翻回正面':'翻面看术语'}</span></span>`
}
function gradeRow(){
 return flip?`<div class="grade">${['再看看','有印象','能解释'].map((g,i)=>B(g+'<small>'+['10 分钟后','1 天后','3 天后'][i]+'</small>','rank:'+i,i===2?'primary':'secondary')).join('')}</div>`:'<p class="center cardHint"><span>左右滑动换卡，点卡片翻面</span><span>空格翻面　·　左右键换卡　·　1 / 2 / 3 安排复习</span></p>'
}
const flashInfo=t=>B((flip?'查看完整释义':usage(t).j.name+' · '+usage(t).s[1])+icon('diagonal',14),flip?'term:'+t.name:'pine:see','light');
function cardZone(){
 const t=deck[index];
 if(!t)return `<div class="emptyDeck">${deck.length?inkToy():illustration('fiches')}<h2>${deck.length?'这组看完了':mode==='due'?'暂时没有到期的卡片':'这一组暂时没有卡片'}</h2><p>${deck.length?'你标记过的卡片会在相应时间进入「到期」。':'可以从「术语库」选一组感兴趣的术语。'}</p><div class="center">${B('去术语库','nav:terms','secondary')}${B('浏览全部卡片','deck:all','primary')}</div></div>`;
 return `<div class="edges cardBar">${flashInfo(t)}<span class="mono" role="status">${num(index+1)} / ${num(deck.length)}</span><progress value="${index+1}" max="${deck.length}" aria-label="本组位置"></progress>${pinButton(t.name)}</div>
 <div class="deckBox">${B(flashContent(t),'flip','flash '+(flip?'answer':''),'data-swipe="cards" aria-pressed="'+flip+'"')}</div>
 <div class="edges under">${B(icon('back',17)+'上一张','prevCard','light',index===0?'disabled':'')}${B('查看对应步骤'+icon('arrow',15),'pine:see','light')}${B((index+1===deck.length?'结束':'跳过')+icon('chev',16),'nextCard','light')}</div>
 <div id="grading">${gradeRow()}</div>`
}
function drawCard(turned=false,dir=1){
 const node=main.querySelector('.flash');
 if(turned&&node){
  turnFace(node,()=>{node.classList.toggle('answer',flip);node.setAttribute('aria-pressed',flip);node.innerHTML=flashContent(deck[index]);main.querySelector('.cardBar .light').outerHTML=flashInfo(deck[index]);$('grading').innerHTML=gradeRow()},flip?1:-1);
  return
 }
 $('cardZone').innerHTML=cardZone();connectInk();slideIn(main.querySelector('.flash'),dir)
}
function myLibrary(){
 const last=S.map?.[l.id],cur=Number.isInteger(last);
 const saved=products.flatMap(([fig],n)=>{
  const id=n+1,count=[0,1,2].filter(i=>S.work[id+'-'+i]!==undefined).length;
  const first=[0,1,2].find(i=>S.work[id+'-'+i]===undefined);
  const proof=Object.keys(S.work).some(k=>k.startsWith('proof'+id+'-')||k.startsWith('rating'+id+'-'));
  if(!count&&!proof&&!S.work['memo'+id])return [];
  return [B(illustration(fig)+'<span><b>'+names[n]+'</b><small>已选 '+count+' / 3 项条件</small></span>'+icon('chev',18),'project:'+id+':'+(proof||S.work['memo'+id]||count===3?'result':first+1),'savedWork')]
 });
 return `${readingBanner('spiral','我的学习记录',cur?'接着看「'+J[l.id].name+'」':'从一个案例开始',cur?'第 '+(last+1)+' 步 / 6　'+J[l.id].steps[last][1]:'先试一笔咖啡订单，看看钱怎么扣、门店怎么接单。',act(cur?'继续学习':'模拟点单',cur?'atlas:goto:'+l.id:'desk:start'))}
 <div class="mineTiles">${[[Object.keys(S.map||{}).length,'看过的案例','atlas:catalog','atlasbook'],[Object.keys(S.reviews).length,'复习过的术语','nav:cards/all','fiches'],[terms.filter(due).length,'到期复习','nav:cards/due','filebox']].map(([n,t,a,img])=>B(illustration(img)+'<span><b>'+n+'</b>'+t+'</span>'+icon('diagonal',18),a)).join('')}</div>
 <div class="myWork"><div class="edges"><h3>验收清单</h3>${compactLink('全部清单','nav:projects')}</div>${saved.join('')||'<p>选择项目条件后，草稿和验收记录会自动收在这里。</p>'}</div>`
}

function mine(){
 const pins=terms.filter(t=>S.pins[t.name]),cs=L.filter(c=>S.pins[c.id]),notes=L.filter(c=>S.notes[c.id]?.trim());
 return `<section class="folio journal">${myLibrary()}
 <div class="archiveMenu">${B(icon('cards',17)+'复习记忆卡','nav:cards','secondary')}${B(icon('stack',17)+'更多情境推演','desk:practice','secondary')}${B(icon('map',17)+'全部流程','atlas:catalog','secondary')}</div>
 <div class="desk"><div><h3>收藏的术语 <small>${pins.length}</small></h3>${pins.map(termRow).join('')||empty('在术语详情里点书签，留住想再看的词。')}</div><div><h3>收藏的场景 <small>${cs.length}</small></h3>${cs.map(lessonRow).join('')||empty('在推演页点书签，把场景收在这里。')}</div></div>
 <div class="desk"><div><h3>我的判断</h3>${notes.map(c=>`<div class="memo">${B(c.topic+icon('diagonal',13),'lesson:'+c.id,'category')}<p>${esc(S.notes[c.id])}</p></div>`).join('')||empty('使用场景页的铅笔按钮，随手记下你的想法。')}</div>
 <div><h3>备份与导出</h3><p class="hint">笔记与进度保存在当前浏览器。换设备前，请先备份。</p><div class="backupLine">${B(icon('down',16)+'备份','backup','secondary')+B('恢复','restore','secondary')}</div>
 ${B('导出判断笔记与收藏'+icon('down',15),'export','related')}${B('AI 协作 · 练习手册'+icon('arrow',15),'nav:collab','related')}${B('认识墨滴 · 互动标志'+icon('arrow',15),'nav:brand','related')}<a class="related" href="https://github.com/ink110/behind-the-ui" rel="noopener noreferrer" target="_blank">GitHub · 界面背后${icon('diagonal',15)}</a></div></div></section>`
}


const pairs=[
 ['请求','响应','前者说想办什么，后者说这次得到什么答复。先看问的是“创建”还是“查询”，再解释那句“成功”。'],
 ['前端','后端','一个负责让用户看见和操作，一个负责受理与处理。界面显示已保存时，再验证换设备能不能取回。'],
 ['前后端联调','原型','原型验证用户会不会用，联调验证真实处理结果能不能被正确表达。同一个按钮要分别过这两关。'],
 ['身份认证','授权','先问是不是本人，再问这个人能否下载这本书。确认无权时，多登几次也不会获得权益。'],
 ['超时','响应','一次超时只说明约定时间内没等到结果。收到明确失败的答复后，才可能知道原任务为何停下。'],
 ['数据库','对象存储','书架按账号和书名查记录，读者下载的是整本文件。两者可以通过文件位置关联。'],
 ['导航目录','阅读顺序','目录决定点一下能跳去哪里，阅读顺序决定一直往后翻会到哪里。两种动作需要分别试。'],
 ['本地存储','云端同步','刷新再看能验证当前设备是否保留；换一台设备，用同一个账号才能进一步验证同步。'],
 ['工作流','智能体','路径确定时把步骤编排好。要根据新线索改变路线时，再考虑给系统有限的自主选择。'],
 ['长期记忆','上下文','上次存下来的偏好，只有这次被取出并提供给模型，才能作为回答依据。'],
 ['检索增强生成','微调','规则每周变，优先让助教取到当前材料。资料已正确但长期表现不稳，再对比是否值得改变模型行为。'],
 ['并发','并行','一个厨师轮流照看三锅汤，三锅都在处理中。三位厨师各炒一道菜，三个动作可以真正同时发生。'],
 ['训练','推理','训练改变模型以后怎么做，推理用当前能力完成眼前这一次。给本次对话一份新稿，不代表模型已经学会它。'],
 ['缓存','索引','反复看同一封面可复用上次的结果。在百万条里第一次找某一本，先考虑怎样更快定位。'],
 ['部分成功','未知状态','部分成功有同一批次的分项回执，可以查看失败明细。未知状态没有足够证据判断结果，保留查询入口。'],
 ['漏检','误删','复查通过项，找本该拦下却被放过的错。再看淘汰项，找本该留下却被丢弃的好材料。两边分别记样本数。'],
 ['同源信息','独立证据','两篇文章转述同一份经历，仍只有一条来源链。另找一份独立生成的原始记录，才有机会发现共同错误。'],
 ['留出样本','参考样例','给创作者看过的样例帮助定标准。留到最后才出现的样本检验能否处理未见过的新情况。'],
 ['幂等性','对账','前者避免一次业务重复生效，后者发现本应一致的两份记录出现偏差。两道措施可以同时使用。']
];
const contrasted=name=>pairs.findIndex(p=>p.slice(0,2).includes(name));
function pairButtons(){
 return `<div class="contrastStrip">${B(icon('swap',17)+'容易混淆','pairs','light')}${[1,3,10,11].map(i=>B(pairs[i][0]+' / '+pairs[i][1],'pair:'+i,'pairChip')).join('')}</div>`
}
function showPairs(){
 drawer='pairs';openSheet('容易混淆的概念',pairs.map(([a,b],i)=>B(`<strong>${a}</strong>和<strong>${b}</strong>${icon('chev',15)}`,'pair:'+i,'related')).join(''))
}
function showPair(i){
 const [a,b,summary]=pairs[i];
 drawer='pair';
 openSheet('两个词，怎么选？',`<p class="difference">${summary}</p><div class="twocol">${[a,b].map(n=>{
 const t=T.get(n);return `<section><div class="pairObject tint${level(t.l)}">${termObject(t)}</div><small>${t.en}</small><h3>${n}</h3><p>${t.def}</p><h4>实际作用</h4><p>${t.effect}</p><h4>容易误判</h4><p>${t.limit}</p>${B('放进场景看'+icon('arrow',15),'jumpTerm:'+n,'light')}</section>`}).join('')}</div>${B(icon('back',16)+'更多术语对照','pairs','light')}`,true)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-a]')?.dataset.a?.split(':');
 if(a?.[0]==='pairs')showPairs();
 if(a?.[0]==='pair')showPair(+a[1])
})
