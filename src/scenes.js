'use strict';
Object.assign(paths,{
 stack:'m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 circle:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-4v4l3 2',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',
 diagonal:'M5 19 19 5M6 5h13v13',
 half:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 3v18M16 5v14m3-12v10',
 pause:'M8 5v14m8-14v14',minus:'M5 12h14',plus:'M4 12h16M12 4v16',
 copy:'M9 9h12v12H9zM15 6V3H3v12h3',swap:'m16 3 4 4-4 4m4-4H4m4 14-4-4 4-4m-4 4h16',
 sparkle:'m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4Z',
 dots:'M5 12h.2m6.7 0h.2m6.8 0h.2',tri:'m6 9 6 6 6-6',just:'M4 7h16M4 12h10M4 17h13',
 savebox:'M7 3h10v3H7zM6 5H4v16h16V5h-2M8 13l3 3 5-6',
 replay:'M4 12a8 8 0 1 1 2 5M4 12V5m0 7h7',quote:'M21 4H3v13h6l3 4 3-4h6V4ZM7 9h10m-10 4h6'
})
const $=id=>document.getElementById(id), $$=q=>[...document.querySelectorAll(q)],esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),num=n=>String(n).padStart(2,'0');
const B=(content,act,cl='',attrs='')=>`<button data-a="${esc(act)}" class="${cl}" ${attrs}>${content}</button>`;
const tool=(k,a,title,cl='',size=19,fill=false)=>B(icon(k,size,fill),a,'tool '+cl,`title="${title}" aria-label="${title}"`);
const groups=['导学','产品基础','前后端协作','AI 应用','规模与交付','AI 协作'],level=l=>l.id.startsWith('L')?+l.id[1]:0,lesson=id=>L.find(l=>l.id===id);
const terms=L.flatMap(l=>l.terms.map(([name,en,def,effect,limit,ask])=>({name,en,def,effect,limit,ask,l}))),T=new Map(terms.map(x=>[x.name,x]));
const key='behind-ui-decisions-v3';
function safeRead(k){try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch{return {}}}
const base=()=>({version:3,map:{},last:'00',night:false,pins:{},seen:{},stage:{},notes:{},reviews:{},work:{},small:false});
let S={...base(),...safeRead(key)},l=lesson(S.last)||lesson('L2-02'),at=0,tab='',term=null,wrong=false,playing=false,timer=0,toastTimer,drawer='',filter=-1,query='',mode='all',deck=[],index=0,flip=false,projectId=1,fromDeck=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),phone=matchMedia('(max-width:850px)');
function toast(s){const node=$('toast');(sheet.open?sheet:document.body).append(node);node.textContent=s;$('toast').className='show';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').className='',2100)}
function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch{toast('本地存储不可用，请在「我的」里备份。')}}
const navs=[['brand','墨滴读书','book'],['collab','AI 协作','teamwork'],['home','案例课','book'],['demo','模拟点单','book'],['journey','流程地图','map'],['scene','情境库','stack'],['terms','术语库','book'],['cards','记忆卡','cards'],['projects','验收清单','savebox'],['mine','我的','star']];
function mast(){
 document.documentElement.dataset.ed=variant;
 document.documentElement.dataset.theme=dimmed()?'dark':'light';
 studioNav();
}
function chooseNav(){
 const active=tab==='brand'?'mine':level(l)===5&&['scene','journey'].includes(tab)?'collab':['scene','journey','demo'].includes(tab)?'home':tab;
 $$('#nav button,#dock button').forEach(b=>{if(b.dataset.a==='nav:'+active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 const a=document.querySelector('#nav [aria-current]'),under=document.querySelector('#nav i');if(a){under.style.width=a.offsetWidth+'px';under.style.transform=`translateX(${a.offsetLeft}px)`}
}
const chapterTitle=c=>esc(c.q).split('/').join('<br>').replace('100%','<em>100%</em>');
const termLink=(name,cl='termLink')=>B(esc(name)+icon('diagonal',13),'term:'+name,cl);
const pinButton=id=>tool('star','pin:'+id,S.pins[id]?'取消收藏':'收藏','pin '+(S.pins[id]?'kept':''),19,!!S.pins[id]);
function fig(c){
 return `<div class="visual" id="visual">
 <div class="space">
 <svg viewBox="0 0 600 575" class="guide" aria-hidden="true">
 <defs><linearGradient id="ray" gradientTransform="rotate(90)"><stop stop-color="#6557ff" stop-opacity="0"/><stop offset=".5" stop-color="#7469ff"/><stop offset="1" stop-color="#998dfe" stop-opacity=".15"/></linearGradient></defs>
 <g stroke="currentColor" fill="none" stroke-width="1"><path d="M300 0v575M0 183l600 223M0 406l600-223" stroke-dasharray="2 6"/>
 <ellipse cx="300" cy="465" rx="174" ry="96" stroke-dasharray="3 7"/><ellipse cx="300" cy="465" rx="155" ry="84"/>
 <path d="M294 18h12m-6-6v12M62 279h12m-6-6v12m458 0h12m-6-6v12M294 558h12m-6-6v12" stroke-dasharray="none"/></g>
 <g class="bridgeLine"><path d="M206 112V437m94-337v340m94-325v324" stroke-dasharray="3 6" stroke-width="1.4" fill="none"/>
 <path d="M226 112V444m148-332V444" stroke="url(#ray)" stroke-width="1.8"/>
 ${[206,226,300,374,394].map((v,i)=>`<circle class="signal" style="--i:${i}" r="3.1" cx="${v}" cy="145"/>`).join('')}</g>
 </svg>
 <div class="rest"></div>${[2,1,0].map(i=>{const [f,t]=c.models[i];return `<button class="part p${i}" data-a="term:${t}" aria-label="了解${t}"><img draggable="false" alt="" src="${chapterLayer(f,i)}"></button>`}).join('')}
 ${c.models.map(([f,t],i)=>`<button class="call call${i}" data-a="term:${t}"><span><b>${t}</b><small>${T.get(t).en}</small></span><i></i></button>`).join('')}
 </div></div>`
}
const stepAction=(i)=>B(`<i></i><span>${l.states[i][0]}</span>`,'step:'+i,'stop','aria-label="切换到'+l.states[i][0]+'"');
function canvas(){
 return `<div class="worktop"><div class="canvasTop">${B(icon('list',18)+'切换场景'+icon('tri',14),'catalog','allScenes')}<div class="updown">${tool('back','prev','上一个场景')}<span>${num(L.indexOf(l)+1)} <i>/</i> ${L.length}</span>${tool('chev','next','下一个场景')}</div></div>
 ${fig(l)}
 <div class="transport"><div class="caption"><span>${icon('stack',14)} 点选图层，查看术语</span>${B(icon('swap',14)+'并排对比','compare','compareBtn')}</div>
 <div class="player">${tool('play','play','播放推演','play',19,true)}
 <div class="scrub" id="scrub" style="--n:${l.states.length}"><div class="track"><i id="trackFill"></i><b id="thumb"></b></div>${l.states.map((_,i)=>stepAction(i)).join('')}</div></div>
 </div></div>`
}
function scene(){
 return `<div class="studio">${canvas()}<div class="explain" id="explain"><div class="paper" id="paper"></div></div></div>`
}
const factId=()=>l.id+':'+at;
function sceneTop(){return `<div class="edges sceneTop"><div class="crumb"><span>${l.id}</span><i>/</i>${l.topic}</div><div class="actions">${tool('edit','notes','写下我的判断',S.notes[l.id]?'kept':'')}${pinButton(l.id)}</div></div>
 <h1>${chapterTitle(l)}</h1><p class="intro">${l.intro}</p>`}
function outcome(){
 const [label,m,t,f,title,why,alt,cost]=l.states[at];
 return `<div class="decision ${wrong?'risk':''}"><div class="label">${icon(wrong?'swap':'check',16)}${wrong?'换一种做法':'产品判断'}</div><h3>${wrong?alt:title}</h3>${miniProduct()}<p>${wrong?cost:why}</p>${B((wrong?'回到建议方案':'如果'+alt+'呢？')+icon('arrow',17),'what','what','aria-pressed="'+wrong+'"')}</div>`
}
function evidence(){
 const [name,m,t,f]=l.states[at];
 return `<div class="evidence"><div class="edges"><h2><i></i>${name}</h2><span class="mono">${num(at+1)} / ${num(l.states.length)}</span></div><p>${f}</p></div><div id="outcome">${outcome()}</div>
 <div class="hereTerms"><div class="edges"><h4>涉及的术语</h4>${B('本课全部 '+l.terms.length+' 个'+icon('chev',14),'localTerms','light')}</div><div class="wrap">${t.split(',').map(n=>termLink(n)).join('')}</div></div>`
}
function termPanel(t,inDrawer=false){
 const places=t.l.states.map((s,i)=>[s,i]).filter(([s])=>s[2].split(',').includes(t.name));
 return `<div class="termPanel"><div class="edges">${inDrawer?B(icon('back',16)+'返回','backTerm','light'):B(icon('back',16)+'回到场景','backScene','light')}<div class="actions">${pinButton(t.name)}${inDrawer?tool('close','close','关闭'):''}</div></div>
 <div class="termLead tint${level(t.l)}"><div><p class="english">${t.en}</p><h2>${t.name}</h2></div>${termObject(t)}</div><p class="def">${t.def}</p>${termMap(t)}
 <div class="definition"><h4>${icon('sparkle',17)}能带来什么</h4><p>${t.effect}</p></div>
 <div class="definition"><h4>${icon('half',17)}判断的边界</h4><p>${t.limit}</p></div>
 ${contrasted(t.name)<0?'':B(icon('swap',16)+'对比「'+pairs[contrasted(t.name)].slice(0,2).find(n=>n!==t.name)+'」','pair:'+contrasted(t.name),'pairChip termcompare')}
 <div class="ask"><div class="edges"><h4>可以这样问 AI</h4>${B(icon('copy',15)+'复制','copyTerm:'+t.name,'light')}</div><p>${t.ask}</p></div>
 <div class="hereTerms"><h4>在场景里看效果</h4>${places.map(([s,i])=>B(`<b>${s[0]}</b>${s[4]}${icon('arrow',16)}`,'visit:'+t.l.id+':'+i,'related')).join('')}</div></div>`
}
function animateIn(el,dy=12){
 if(!reduced.matches&&el)el.animate([{opacity:.14,transform:'translateY('+dy+'px)'},{opacity:1,transform:'translateY(0)'}],{duration:330,easing:'cubic-bezier(.2,.74,.25,1)'})
}
function syncPhase(){
 if(!$('scrub'))return;
 const max=l.states.length-1,p=at/max*100+'%';
 $('trackFill').style.width=p;$('thumb').style.left=p;
 $$('.stop').forEach((b,i)=>{b.classList.toggle('past',i<at);b.setAttribute('aria-pressed',i===at)});
 let x=term?l.models.findIndex(([,t])=>t===term.name):-1;
 if(x<0)x=Number(l.states[at][1]);
 $('visual').dataset.layer=x;$('visual').classList.toggle('alternate',wrong&&!term);$('visual').classList.toggle('inspect',!!term);
 $$('.part,.call').forEach((b,i)=>{let selected=(i<3?2-i:i-3)===x;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',selected)});
 $('visual').classList.toggle('playing',playing);
 if(!reduced.matches){
  const el=$('visual').querySelector('.part.active img');
  el?.animate([{translate:'0 5px'},{translate:'0 -6px'},{translate:'0 0'}],{duration:610,easing:'cubic-bezier(.2,.75,.3,1)'});
  $$('.signal').forEach((c,i)=>{c.getAnimations().filter(a=>!a.animationName).forEach(a=>a.cancel());c.animate([{opacity:0,transform:'translateY(0)'},{opacity:1,offset:.22},{opacity:.95,offset:.8},{opacity:0,transform:'translateY(295px)'}],{duration:1000,delay:i*65,easing:'ease-in-out'})})
 }
}
function paintScene(reset=true){
 if(reset){
  $('paper').innerHTML=term?termPanel(term):sceneTop()+'<div id="facts" aria-live="polite">'+evidence()+'</div>';
  $('explain').scrollTop=0;animateIn($('paper'))
 }else{
  $('facts').innerHTML=evidence();animateIn($('facts'),9);
 }
 syncPhase()
}
function changeStep(i,manual=true){
 if(manual)stopPlay();
 const was=!!term;
 term=null;wrong=false;at=Math.min(Math.max(0,i),l.states.length-1);
 if(manual){S.last=l.id;S.stage[l.id]=at;S.seen[factId()]=Date.now();save()}
 paintScene(was);playIcon();if(playing)restartRing();
}
function playIcon(){
 const p=document.querySelector('[data-a="play"]');if(!p)return;
 p.innerHTML=icon(playing?'pause':at===l.states.length-1?'replay':'play',19,!playing&&at!==l.states.length-1);
 p.title=playing?'暂停':'播放推演';p.setAttribute('aria-label',p.title);p.classList.toggle('running',playing);$('visual')?.classList.toggle('playing',playing)
}
function stopPlay(){playing=false;clearInterval(timer);playIcon()}
function restartRing(){const b=document.querySelector('.play');if(!b)return;b.classList.remove('counting');void b.offsetWidth;b.classList.add('counting')}
function run(){
 if(playing){stopPlay();return}
 if(at===l.states.length-1||term)changeStep(0,false);
 playing=true;playIcon();restartRing();
 timer=setInterval(()=>{if(at>=l.states.length-1){stopPlay();return}changeStep(at+1,false);if(at===l.states.length-1)stopPlay()},7200)
}
function hookGraph(){
 const rail=$('scrub');let holding=false,last=-1;
 function seek(e){
  const box=rail.querySelector('.track').getBoundingClientRect(),i=Math.max(0,Math.min(l.states.length-1,Math.round((e.clientX-box.x)/box.width*(l.states.length-1))));
  if(last!==i){last=i;changeStep(i);playIcon()}
 }
 rail.onpointerdown=e=>{if(e.button!==0)return;holding=true;last=-1;rail.setPointerCapture(e.pointerId);rail.classList.add('dragging');seek(e)};
 rail.onpointermove=e=>{if(holding)seek(e)};
 rail.onlostpointercapture=()=>{holding=false;rail.classList.remove('dragging')};
 const v=$('visual');v.onpointermove=e=>{if(e.pointerType!=='mouse'||reduced.matches)return;const r=v.getBoundingClientRect();v.style.setProperty('--dx',(((e.clientX-r.left)/r.width-.5)*12)+'px');v.style.setProperty('--dy',(((e.clientY-r.top)/r.height-.5)*8)+'px')};
 v.onpointerleave=()=>{v.style.setProperty('--dx','0px');v.style.setProperty('--dy','0px')}
}


function miniProduct(){
 if(l.id!=='L2-02')return '';
 const scenarios=[
  ['4 章已读入','排版中','收起','现在可以离开这个面板，后台负责接手后续制作。','书稿读入完毕','已完成','下载','文件尚未生成。作者点了下载，什么也没有拿到。'],
  ['制作已排队','导出记录已保留','去书架','回到书架能看到同一个导出编号，不需要重复提交。','预计 1 分钟','仍在等待空位','查看进度','已经过去三分钟，还没有轮到这本书。没有依据的时间承诺已经失效。'],
  ['进度暂时未知','保留上一次任务','重新查询','恢复联系。原任务还在排版，没有重新创建第二份。','任务失败','请重新提交','重新导出','书架上出现两份同名任务。旧任务刚刚完成，新任务仍在排队。'],
  ['缺少封面','书稿仍在','去补充','回到原书稿，只需要补齐封面。确认后才能再次提交。','仍在生成','请继续等待','查看进度','制作早已停止。封面没有补齐，等多久都不会自行完成。'],
  ['电子书已生成','可下载','下载','在模拟阅读器里成功打开。接下来才是目录和正文质量验证。','验收通过','全部内容无误','检查内容','打开后还要一章一章地核对。下载可用并不能替代内容验收。']
 ][at];
 const [a,b,c]=scenarios.slice(wrong?4:0);
 return `<div class="liveBox"><img src="${cut('book')}" alt=""><div><b>${a}</b><small>${b}${at===0&&!wrong?'<i class="typing"></i>':''}</small></div>${B(c,'tryLive','tryLive','aria-expanded="false" aria-controls="liveResult"')}</div><div id="liveResult" role="status" hidden>${scenarios[wrong?7:3]}</div>`
}
function stepTransitions(){
 const el=$('visual');
 if(!el)return;
 el.classList.toggle('alternate',wrong);
 if(!reduced.matches)el.querySelector('.active.part img')?.animate([{transform:'scale(1)'},{transform:'scale(.96)'},{transform:'scale(1)'}],{duration:460,easing:'ease-out'})
}
function introModel(){
 if(reduced.matches)return;
 $$('.part img').forEach((el,i)=>el.animate([{transform:'translateY('+(i-1)*60+'px) scale(.92)',opacity:.1},{transform:'translateY('+(1-i)*5+'px) scale(1.01)',opacity:1,offset:.72},{transform:'translateY(0) scale(1)',opacity:1}],{duration:760,delay:i*68,easing:'cubic-bezier(.23,.82,.3,1)',fill:'backwards'}));
}
