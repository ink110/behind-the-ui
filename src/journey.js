Object.assign(paths,{
 map:'m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15M15 6v15',
 expand:'M4 9V4h5M15 4h5v5M4 15v5h5M15 20h5v-5',
 shrink:'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5',
 split:'M4 20v-5a5 5 0 0 1 5-5h10m-4-4 4 4-4 4M4 16V4m-3 3 3-3 3 3',
 advance:'M18 5v14M5 5v14l10-7Z',rewind:'M6 5v14M19 5v14L9 12Z',
 alert:'M12 8v5m0 3v.2M12 2 1 21h22Z',
 pinloc:'M12 22s8-8 8-13a8 8 0 1 0-16 0c0 5 8 13 8 13ZM12 6a3 3 0 1 1 0 6 3 3 0 1 1 0-6'
});
let angle='neo',pos=0,incident=false,focusMap=false,mapTimer=0,mapRate=1;
const mapUrl=(id,i)=>'read/'+id+'/'+(i==null?'lab':i+1);
const points=[[151,190],[435,127],[719,190],[746,464],[462,401],[178,464]],
  rails=['M151 190C252 199 341 119 435 127','M435 127C533 115 610 199 719 190','M719 190C905 204 921 420 746 464','M746 464C659 463 577 403 462 401','M462 401C339 403 301 457 178 464'];
function mapRows(q,short){
 const entries=L.map(c=>{
  const j=J[c.id],head=match([c.topic,c.id,j.name,j.title,j.intro,j.app].join(' '),q);
  const i=head?-1:j.steps.findIndex(s=>match(s.slice(1).join(' '),q));
  if(!head&&i<0)return '';
  return B(`<img src="${cut(j.steps[i<0?0:i][0])}" alt=""><span><strong>${j.name}</strong><small>${c.id} · ${c.topic}</small><span>${i<0?j.title:num(i+1)+'　'+j.steps[i][3]}</span></span>${icon('chev',17)}`,'atlas:goto:'+c.id+(i<0?'':'~'+i),'flowRow '+(l===c?'now':''))
 }).filter(Boolean);
 return entries.slice(0,short&&!q?2:L.length).join('')
}
function termMap(t){
 const uses=[];
 const mainCase=tab==='demo'?lesson('00'):l;
 for(const c of [mainCase,...L.filter(c=>c!==mainCase)]){
  const j=J[c.id];
  j.steps.forEach((s,i)=>{
   const n=s[7].split(',').indexOf(t.name);
   if(n>=0)uses.push({c,j,s,i,n})
  })
 }
 if(!uses.length)return '';
 uses.sort((a,b)=>Number(tab==='journey'&&b.c===l&&b.i===pos)-Number(tab==='journey'&&a.c===l&&a.i===pos));
 const {c,j,s,i,n}=uses[0];
 return `<section class="inContext"><h4>${j.name}　/　${num(i+1)} · ${s[1]}</h4><p>${s[11]?.[n]||s[5]}</p>
 <p class="smallproof"><strong>遇到「${s[8]}」</strong>　${s[10]}</p>
 <div>${uses.map(u=>B((tab==='journey'&&u.c===l&&pos===u.i?'回到这一步':u.j.name+' · '+u.s[1])+icon('arrow',14),'atlas:goto:'+u.c.id+'~'+u.i,'jumpFlow')).join('')}</div></section>`
}
function mapView(){
 const j=J[l.id];
 return `<section class="atlas">
 <div class="world" id="world"><div class="scenic" aria-hidden="true">${landscape()}</div>
 <div class="mapIntro">
 <div class="edges"><div class="catalogLine">${returnCard?B(icon('back',15)+'回记忆卡','pine:resume','atlasMenu'):level(l)===5?B(icon('back',15)+'AI 协作','nav:collab','atlasMenu'):B(icon('grid',15)+'换案例'+icon('tri',14),'atlas:catalog','atlasMenu')}<span>${l.id} <i>/</i> ${l.topic}</span></div>${B('看验收方法'+icon('diagonal',14),'desk:recap','txtLink learnProof')}</div>
 <h1>${j.title}</h1><p>${j.intro}</p></div>
 <div class="port" id="port"><div class="board"><div id="island">
 <svg class="tracks" viewBox="0 0 900 600" aria-hidden="true">
 <defs><pattern id="quilt" x="0" y="0" width="74" height="42" patternUnits="userSpaceOnUse"><path d="M-37 21 37-21 111 21 37 63Z" fill="none" stroke="#a5ebe8" stroke-opacity=".125" stroke-width=".85"/><circle cx="37" cy="21" r="1.45" fill="#d7f3fb" opacity=".31"/></pattern></defs>
 <rect class="gridVeil" x="-500" y="-200" width="1900" height="1000" fill="url(#quilt)"/>
 ${rails.map((p,i)=>`<g class="rail"><path d="${p}" class="cut"/><path d="${p}" class="twin"/><path d="${p}" class="core"/><path d="${p}" pathLength="100" class="flow"/><path d="${p}" pathLength="100" class="spark"/><path d="M-6 -6 1 0-6 6" class="dir" /></g>`).join('')}
 </svg>
 ${j.steps.map(([asset,title],i)=>B(`<span class="baseAura"></span><span class="glass"><img alt="" draggable="false" src="${cut(asset)}"></span><span class="placard"><span>${num(i+1)}</span>${title}</span>`,'atlas:step:'+i,'station',`style="--spot:${swatches[i]};left:${points[i][0]/9}%;top:${points[i][1]/6}%" aria-label="第 ${i+1} 步　${title}"`)).join('')}
 </div></div></div>
 <div class="mapFoot">
  <div class="viewports" hidden>${[['neo','斜视'],['front','正面'],['top','俯视']].map(([v,title])=>B(title,'atlas:angle:'+v,'')).join('')}${B('返回全图'+icon('shrink',14),'atlas:zoom')}</div>
  <div id="handoff"  aria-live="polite"></div>
  <div class="atlasPlayer">
   <div class="playGroup">${B('','atlas:play','goPlay','id="goPlay"') }${tool('rewind','atlas:back','上一步','skip',16)}${tool('advance','atlas:forward','下一步','skip',16)}</div>
   <div class="scrub" id="mapScrub">${j.steps.map((s,i)=>B(`<i></i>`,'atlas:step:'+i,'segment',`aria-label="跳到${s[1]}" title="${s[1]}"`)).join('')}</div>
   ${B('1×','atlas:rate','pace','title="切换播放速度" aria-label="切换播放速度"')}${B('','atlas:zoom','tool zoom','id="zoom"')}
  </div>
 </div>
 </div>
 <section id="mapReader" aria-label="环节讲解"><div class="pageIn"><div class="edges readerHead"><div id="stepTitle"></div><div class="actions">${tool('edit','notes','本课笔记')+pinButton(l.id)}</div></div>
 <div id="spot" aria-live="polite"></div>
 <div id="readerFoot"></div></div></section></section>`
}
function spotHTML(){
 const j=J[l.id],[asset,name,time,q,screen,body,pass,ts,fail,cause,fix]=j.steps[pos];
 return `<h2>${q}</h2>
 ${liveGauge(screen,time,fail)}
 <div class="reasons">${incident?decision?`<h4>${decision===2?'复核处理结果':'为什么会出问题'}</h4><p>${trials[l.id].steps[pos][decision+6]}</p>`:`<h4>${level(l)===5?'你来判断':'为什么会这样'}</h4><p>${cause}</p>${trials[l.id]?'':'<details class="revealFix"><summary>翻看处理方法</summary><p>'+fix+'</p></details>'}`:`<p>${body}</p>`}</div>
 <div class="concepts"><h4>这一步的术语</h4><div class="wrap">${ts.split(',').map(n=>termLink(n)).join('')}</div></div>
 ${!incident?B(icon('split',18)+'<span>'+(trials[l.id]?'模拟 · '+trials[l.id].steps[pos][1]:'如果'+fail+'呢？')+'</span>'+icon('chev',16),'atlas:incident','branch'):decision?B(icon('replay',17)+'重置这次模拟','atlas:reset','branch'):''}`
}
function drawMap(animate=false){
 const j=J[l.id],s=j.steps[pos],world=$('world');
 const blocked=incident&&decision!==2,caseData=trials[l.id]?.steps[pos];
 world.classList.toggle('incident',blocked);
 world.classList.toggle('resolved',decision===2);world.classList.toggle('harm',decision===1);
 document.querySelector('.viewports').hidden=!focusMap;
 $$('[data-a^="atlas:angle:"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.a.endsWith(':'+angle))));world.classList.toggle('closeUp',focusMap);
 const [x,y]=points[pos];
 $('island').style.transform=focusMap?`scale(2.17) translate(${50-x/9}%, ${54-y/6}%)`:'';
 $$('.station').forEach((b,i)=>{
  b.querySelector('.prop')?.remove();
  if(i===pos&&incident)b.insertAdjacentHTML('beforeend',resultMark());
  const image=b.querySelector('img'),view=focusMap&&i===pos?angle:'stamp';
  if((image.dataset.view||'stamp')!==view){
   image.src=view==='stamp'?cut(j.steps[i][0]):M[view+j.steps[i][0]];image.dataset.view=view;
   if(!reduced.matches)image.animate([{opacity:.5,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],{duration:260})
  }
  b.setAttribute('aria-pressed',String(i===pos));b.dataset.phase=i<pos?'past':i===pos?'active':'future';
  b.querySelector('.placard span').innerHTML=i===pos&&blocked?'!':i<pos||i===pos&&decision===2?icon('check',13):num(i+1)
 });
 $$('.rail').forEach((g,i)=>g.setAttribute('data-state',blocked&&i===Math.max(0,pos-1)?'fail':i<pos?'past':i===pos&&!blocked?'live':'idle'));
 $('stepTitle').innerHTML=`<span>${num(pos+1)} <i>/ 06</i></span>${s[1]}`;
 $('spot').innerHTML=spotHTML();
 $('handoff').innerHTML=`<span class="streamDot"></span>${decision?decision===1?'后果':'处理后':blocked?'停在'+s[1]:pos===5?'最终得到':'交给下一步'}<b>${decision?caseData[decision+4].split('|').join(' · '):blocked?s[8]:s[6]}</b>${pos===5||incident?'':icon('arrow',15)+'<strong>'+j.steps[pos+1][1]+'</strong>'}`;
 const next=pos===5?(l.id==='00'?'L1-01':L[(L.indexOf(l)+1)%L.length].id):null;
 $('readerFoot').innerHTML=tool('back','atlas:back','上一步','mapBack',19)+B((incident?(decision===2?'回到主线':'返回正常流程'):next?'看这节课怎么验收':'下一步 · '+j.steps[pos+1][1])+icon('arrow',18),incident?'atlas:incident':next?'desk:recap':'atlas:forward','mapNext');
 $$('[data-a="atlas:back"]').forEach(b=>b.disabled=pos===0);
 $$('[data-a="atlas:forward"]').forEach(b=>b.disabled=pos===5);
 $('zoom').innerHTML=icon(focusMap?'shrink':'expand',19);$('zoom').setAttribute('aria-label',$('zoom').title=focusMap?'查看全图':'放大当前模型');
 if(animate){animateIn($('spot'),7);animateIn($('handoff'),5);if(!phone.matches)$('mapReader').scrollTop=0}
 if(!S.map)S.map={};S.map[l.id]=pos;save();mapPlayUI()
}
function initMap(){
 $$('.rail').forEach(g=>{
  const p=g.querySelector('.core'),d=p.getTotalLength()/2,a=p.getPointAtLength(d),b=p.getPointAtLength(d+2);
  g.querySelector('.dir').setAttribute('transform',`translate(${a.x} ${a.y}) rotate(${Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI})`)
 });
 drawMap();
 const scrub=$('mapScrub'),move=e=>{
  let r=scrub.getBoundingClientRect(),i=Math.min(5,Math.max(0,Math.floor((e.clientX-r.left)/r.width*6)));
  if(i!==pos)stepMap(i)
 };
 scrub.onpointerdown=e=>{scrub.setPointerCapture(e.pointerId);move(e)};
 scrub.onpointermove=e=>{if(scrub.hasPointerCapture(e.pointerId))move(e)};
 if(!reduced.matches){
  $$('.station').forEach((el,i)=>{
   el.animate([{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}],{duration:490,delay:i*53,fill:'backwards',easing:'cubic-bezier(.2,.9,.3,1)'});
   el.onpointermove=e=>{if(e.pointerType==='touch')return;const src=el.querySelector('img').src;if(el.oldSrc!==src){el.style.setProperty('--im','url('+src+')');el.oldSrc=src}let r=el.getBoundingClientRect();el.style.setProperty('--gx',((e.clientX-r.left)/r.width*100)+'%');el.style.setProperty('--gy',((e.clientY-r.top)/r.height*100)+'%')}
  })
 }
}
function mapPlayUI(){
 if(!$('goPlay'))return;
 $('goPlay').innerHTML=icon(mapTimer?'pause':pos===5?'replay':'play',16,!mapTimer&&pos!==5)+(mapTimer?'暂停':pos===5?'重播':'演示');
 document.querySelector('.pace').textContent=mapRate+'×';document.querySelector('.pace').setAttribute('aria-label','演示速度 '+mapRate+' 倍，点按切换');
 $$('.segment').forEach((b,i)=>{
  b.className='segment '+(i===pos?'current':i<pos?'played':'');
  b.innerHTML='<i></i>';
  if(i===pos&&mapTimer)b.querySelector('i').style.animation='flowStep '+mapDelay()+'ms linear forwards'
 })
}
const mapDelay=()=>Math.round(9000/mapRate);
function stopJourney(){clearTimeout(mapTimer);mapTimer=0;mapPlayUI()}
function schedule(){
 clearTimeout(mapTimer);
 mapTimer=setTimeout(()=>{
  if(tab!=='journey'||pos===5){stopJourney();return}
  stepMap(pos+1,true)
 },mapDelay());
 mapPlayUI()
}
function toggleJourney(){
 if(mapTimer)return stopJourney();
 if(pos===5||incident)stepMap(pos===5?0:pos);
 schedule()
}
function stepMap(i,auto=false,stay=false){
 if(i<0||i>5)return;
 if(!auto)stopJourney();
 if(focusMap&&!auto&&i===pos){focusMap=false;angle='neo'}
 const from=pos;pos=i;incident=false;decision=0;
 if(!focusMap&&Math.abs(from-i)===1)passSignal(from,i);drawMap(true);if(!auto&&from!==i)slideIn($('spot'),Math.sign(i-from));
 if(auto){if(pos===5)stopJourney();else schedule()}
 if(location.hash.split('/').length===3&&/\/[1-6]$/.test(location.hash))history.replaceState(null,'','#'+mapUrl(l.id,pos));
 if(phone.matches&&!stay&&!auto&&window.scrollY>0)window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'})
}
function mapAction(a,v,btn){
 if(a==='reset'){decision=0;drawMap(true);return}
 if(a==='try')return tryDecision(v);
 if(a==='angle'){angle=v;drawMap();return}
 if(a==='catalog')return openList('maps');
 if(a==='goto'){
  const [id,k]=v.split('~');
  if(tab==='journey'&&l.id===id&&k!=null&&+k===pos){closeSheet();return}
  return go(mapUrl(id,k==null?null:+k))
 }
 if(a==='play')return toggleJourney();
 if(a==='step'&&+v===pos&&btn.classList.contains('station'))a='zoom';
 if(a==='step')return stepMap(+v);
 if(a==='back'||a==='forward')return stepMap(pos+(a==='back'?-1:1));
 if(a==='prev'||a==='next')return go(mapUrl(L[(L.indexOf(l)+(a==='prev'?L.length-1:1))%L.length].id));
 if(a==='rate'){
  mapRate=mapRate===1?1.5:mapRate===1.5?2:mapRate===2?.5:1;
  if(mapTimer)schedule();else mapPlayUI();return
 }
 if(a==='zoom'){stopJourney();focusMap=!focusMap;angle='neo';drawMap();return}
 if(a==='incident'){
  stopJourney();decision=0;incident=!incident;drawMap(true);
  if(!reduced.matches)$('spot').querySelector('.resultTape')?.animate([{transform:'perspective(900px) rotateX(-36deg) translateY(-8px)',opacity:.45},{transform:'none',opacity:1}],{duration:450,easing:motionCurve});
  if(phone.matches)$('mapReader').scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'})
 }
}
function passSignal(from,to){
 if(reduced.matches)return;
 const node=document.querySelector('.board'),path=$$('.rail .core')[Math.min(from,to)],length=path.getTotalLength();
 if(!node||!path)return;
 node.querySelectorAll('.packet').forEach(el=>el.remove());
 const dot=document.createElement('div');dot.className='packet';
 dot.innerHTML=icon(from>to?'back':l.id==='00'?'list':l.id==='L2-02'?'quote':'arrow',16);
 node.appendChild(dot);
 const frames=[];
 for(let i=0;i<=36;i++){
  const f=i/36,p=path.getPointAtLength(length*(from>to?1-f:f));
  frames.push({left:p.x/9+'%',top:p.y/6+'%',opacity:Math.min(1,7*f,7*(1-f)),scale:Math.min(1,f*4,(1-f)*4)})
 }
 dot.animate(frames,{duration:840,easing:'cubic-bezier(.35,.01,.26,.98)'}).onfinish=()=>dot.remove()
}

// Mark the specific hand-off a term explains, keeping the diagram visible under its detail sheet.
const highlights={
 '00':{用户路径:'123456',界面状态:'123',前端:'1',请求:'12',后端:'23',幂等性:'12',支付回调:'23',对账:'23',事务:'34',任务队列:'45',响应:'34',前后端联调:'1234',异步任务:'45',任务编号:'456',轮询:'45',验收标准:'123456',交付物:'56',数据库:'56'},
 'L2-02':{前端:'12',界面状态:'12',本地存储:'12',请求:'23',接口:'23',乐观更新:'2',前后端联调:'2345',后端:'34',服务器:'3',超时:'23',响应:'23',状态码:'23',对象存储:'4',数据库:'4',任务编号:'345',任务队列:'45',异步任务:'45',轮询:'45',授权:'56',验收标准:'123456'},
 'L1-01':{最小可行产品:'12',用户路径:'12',原型:'2',界面状态:'23',接口:'34',前端:'234',后端:'34',本地存储:'4',云端同步:'45',版本控制:'46',乐观更新:'45',前后端联调:'345',验收标准:'56',部署:'56',持续集成与交付:'456',回滚:'56',容器:'46'}
};
function termTrace(t){
 const root=$('world');
 if(!root)return;
 root.classList.remove('tracing');sheet.classList.remove('mapGloss');
 const prev=$('traceLabel');if(prev)prev.remove();
 if(!t||!J[l.id].steps[pos][7].split(',').includes(t.name))return;
 const nodes=t.name==='响应'&&pos===5?'56':highlights[l.id]?.[t.name]||String(pos+1);
 root.classList.add('tracing');sheet.classList.add('mapGloss');
 $$('.station').forEach((el,i)=>el.classList.toggle('tagged',nodes.includes(i+1)));
 $$('.rail').forEach((el,i)=>el.classList.toggle('tagged',nodes.includes(i+1)&&nodes.includes(i+2)));
 let labels=Array.from(nodes,n=>J[l.id].steps[n-1][1]);
 if(labels.length>3)labels=[labels[0],'…',labels.at(-1)];
 $('handoff').insertAdjacentHTML('afterend',`<div id="traceLabel">${icon('pinloc',16)}<b>${t.name}</b><i></i>${labels.join(icon('arrow',14))}</div>`)
}
sheet.addEventListener('close',()=>{if(!sheet.open)termTrace()});
