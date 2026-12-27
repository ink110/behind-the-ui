// The first lesson starts with an outcome the learner can observe.
const flare=(size=30)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="-21 -21 42 42" fill="currentColor">${Array.from({length:6},(_,i)=>`<rect x="-2.95" y="-20" width="5.9" height="40" rx=".85" transform="rotate(${i*30})"/>`).join('')}</svg>`;
const act=(title,action,cl='cta')=>B(title+icon('arrow',19),action,cl);
const compactLink=(name,action)=>B(name+icon('chev',16),action,'txtLink');
const productMark=(txt)=>`<div class="kicker">${flare(17)} ${txt}</div>`;
function home(){
 const prev=Number.isInteger(S.map?.[l.id]);
 return `<div class="folio">
 ${postcardCover()}${stampList()}
 ${prev?`<div class="remember">${B(icon('replay',16)+'继续上次<b>'+J[l.id].name+'</b><span>'+num(S.map[l.id]+1)+' / 06　'+J[l.id].steps[S.map[l.id]][1]+'</span>'+icon('arrow',16),'atlas:goto:'+l.id,'resume')}</div>`:''}
 ${caseShelf()}
  <div class="bottomShelf">${B(illustration('folder')+'<span><b>手上已经有项目了？</b><small>选一个功能，生成验收清单</small></span>'+icon('arrow',20),'nav:projects')}${B(illustration('fiches')+'<span><b>想巩固刚学的术语？</b><small>从具体场景猜术语，翻面看答案</small></span>'+icon('arrow',20),'nav:cards')}</div></div>`
}
const trialStates={
 start:['门店没收到单，<br>还要再付一次吗？','手机已扣 24 元，店里却查不到 A317。试两种处理办法，看扣款和小票怎么变，再带走 3 项验收要求。','¥24.00','订单 A317','等待门店确认','未出单'],
 twice:['两笔扣款，<br>两张制作单。','重新付款生成了 A318。网络恢复后，原单 A317 也到了。两次各扣 24 元，合计 48 元，门店要做两杯。','¥48.00','A317 ＋ A318','两笔扣款','制作 2 杯'],
 check:['只扣一次钱，<br>门店只做一杯。','商家核实 A317 已到账，沿用原单号通知门店。点「再发一次通知」，看看小票会不会变多。','¥24.00','订单 A317','付款已核实','制作 1 杯']
};
function demo(){
 const state=location.hash.split('/')[1],m=['twice','check'].includes(state)?state:'start',first=m==='start',bad=m==='twice';
 const [heading,body,total,numLabel,phrase,bar]=trialStates[m];
 return `<section class="folio compactLab ${m}">
 <div class="labhead">${B(icon('back',16)+'返回案例课','nav:home','txtLink')}<span>咖啡自提　/　模拟体验，不会扣款</span></div>
 <div class="lessonSplit">
 <div class="labPrompt">${productMark(first?'你来决定':bad?'重新付款　/　新订单':'查原订单　/　原单补发')}<h1>${heading}</h1>
 <p>${body}</p>
 ${first?`<div class="decisions">${B('重新付款','desk:twice','softAction')+act('先查原订单','desk:check')}</div>`:`<div class="rule"><b>${bad?'新订单号会触发新的制作单':'为什么只做一杯？'}</b>${bad?'门店没出票时，先核实原订单有没有到账。再付一次钱，就会产生另一笔交易。':'门店按订单号认单。A317 的通知来几次都只打印一张小票。验收时就查这一点。'}${B((bad?'支付回调':'幂等性')+icon('diagonal',14),'term:'+(bad?'支付回调':'幂等性'),'termInline')}</div>
 <div class="decisions">${act(bad?'试试查原订单':'查看验收清单',bad?'desk:check':'project:5:result')}${B(bad?'重来一次':'对比重新付款',bad?'desk:start':'desk:twice','txtLink')}</div>`}
 </div>
 <div class="orderEvidence"><div class="photoLab">
 <div class="register">
 <div class="edges"><b>付款凭证</b><span>${numLabel}</span></div>
 <div class="readTotal"><small>已扣款</small><strong>${total}</strong></div>
 <div class="receiptStatus"><i></i>${phrase}</div></div>
 <div class="machineStage">${mainArtwork(m)}
 ${first?'':`<div class="vouchers">${(bad?['A317','A318']:['A317']).map(id=>`<div class="stub">门店制作单<b>${id}</b><small>冰拿铁 × 1</small><i></i></div>`).join('')}</div>`}
 </div><div class="barEvidence">${icon(first?'time':'list',18)}<span>门店 · ${bar}</span></div></div>${liveEvidence(m)}${orderInspector(m)}</div>
 </div>
 <div class="zoomOut"><span>想知道一张订单到底经过了哪些系统？</span>${compactLink('看完整的 6 步流程','atlas:goto:00~0')}</div>
 </section>`
}
function deskAction(which){
 if(which==='retry')return repeatOrder();
 if(which==='recap')return takeawaySheet();
 if(which==='flash')return recapCards();
 if(which==='copytest')return copy('请验证以下情况，并提供实际结果。尚未实测的项目请明确标记。\n'+takeaways[l.id][2]);
 if(which==='start')go('demo/start');
 else if(['twice','check'].includes(which)){go('demo/'+which)}
 else if(which==='practice'){openList('catalog')}
}
function studioNav(){
 const visible=[['home','案例课','book'],['collab','AI 协作','teamwork'],['terms','术语库','library'],['cards','记忆卡','cards'],['projects','验收清单','savebox'],['mine','我的','star']];
 const buttons=visible.map(([k,t,i])=>B(icon(i,20)+'<span>'+t+'</span>','nav:'+k)).join('');
 document.querySelector('button.brand')?._ip?.();
 $('mast').innerHTML=`<div class="globalBar">${B(brandHeader(),'nav:home','brand','aria-label="界面背后 · 返回案例课"')}<nav id="nav" aria-label="主导航">${buttons}<i></i></nav><div class="actions">${B(icon('search',18)+'<span>搜索</span><kbd>⌘ K</kbd>','search','find','aria-label="全馆搜索"')}${tool(dimmed()?'sun':'moon','theme','切换明暗')}</div></div>`;
 $('dock').innerHTML=buttons;inkWatch(document.querySelector('button.brand'));
}
Object.assign(paths,{moon:'M21 13a9 9 0 1 1-10-10 7.7 7.7 0 0 0 10 10Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v1M12 21v1M2 12h1M21 12h1M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1'});
function entrance(){bindStack()}

const takeaways=/*OUTCOMES*/;
function takeawaySheet(){
 const [principle,term,test,pid]=takeaways[l.id];
 drawer='recap';
 openSheet(J[l.id].name+' · 你可以这样验收',`<div class="recap"><div class="recapArt">${illustration("folder")}</div><h2>${principle}</h2><p>${test}</p>${B(icon('copy',16)+'复制测试要求','desk:copytest','cta')}${pid?act('做完整的验收清单','project:'+pid,'softAction'):''}<div>${B('查「'+term+'」'+icon('diagonal',16),'term:'+term,'related')}${B('复习本课术语'+icon('cards',16),'desk:flash','related')}${(level(l)===5?collabRecap():'' )+B('选择下个案例'+icon('arrow',16),'atlas:catalog','related')}</div></div>`);
}
function recapCards(){
 const names=new Set(J[l.id].steps.flatMap(s=>s[7].split(',')));startDeck('custom',[...names].map(n=>T.get(n)));fromDeck=true;go('cards')
}

// Follow the same object between scenes, without blocking a second tap.
function deskPosition(){
 if(reduced.matches)return {};
 const from=document.querySelector('.counterArt img.objectPhoto,.machineStage img.objectPhoto,.instant img,.clipArt img');
 const box=from?.getBoundingClientRect();
 return {box:box&&box.bottom>0&&box.top<innerHeight?box:null,tab,source:from?.getAttribute('alt')||'',amt:document.querySelector('.readTotal strong')?.textContent,projectId}
}
function flowIn(previous){
 if(reduced.matches)return;
 if(!['projects','demo','home'].includes(tab)){if(tab!=='scene')animateIn(main.firstElementChild);return}
 const photo=main.querySelector('.counterArt img.objectPhoto,.machineStage img.objectPhoto,.instant img,.clipArt img');
 if(photo&&previous.box&&['home','demo'].includes(previous.tab)&&['home','demo'].includes(tab)){
  const r=photo.getBoundingClientRect(),s=previous.box;
  if(r.width&&r.height&&s.width){
   const x=s.left+s.width*.5-r.left-r.width*.5,y=s.top+s.height*.5-r.top-r.height*.5;
   photo.animate([{transform:`translate(${x}px,${y}px) scale(${s.width/r.width})`},{transform:'none'}],{duration:540,easing:'cubic-bezier(.18,.77,.25,1)'})
  }
 }else if(photo&&!(tab==='projects'&&previous.tab==='projects'&&main.querySelector('.instant'))){
  photo.animate([{opacity:.1,translate:'0 13px',rotate:'2deg'},{opacity:1,translate:'0 0',rotate:'0deg'}],{duration:480,easing:'cubic-bezier(.2,.82,.21,1)'})
 }
 animateIn(main.querySelector('.labPrompt,.copyDesk h1,.currentQ,.deliverIntro,.projectIntro'),10);
 const total=main.querySelector('.readTotal strong');
 if(total&&total.textContent!==previous.amt)total.animate([{opacity:.1,transform:'translateY(-8px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,easing:'ease-out'});
 const pages=main.querySelectorAll('.projectItem,.inspectItem');
 pages.forEach((row,i)=>row.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:360,delay:32*i,fill:'backwards',easing:'cubic-bezier(.22,.85,.16,1)'}))
}
