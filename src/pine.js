// All gestures have a button alternative. A swipe never submits an answer.
let onCard=0,returnCard=null;
function visitCardStep(){
 const t=deck[index];if(!t)return;
 const {c,i}=usage(t);
 returnCard={origin:l,hash:location.hash.slice(1),destination:c.id,top:scrollY};
 go(mapUrl(c.id,i))
}
function rememberCard(tab,id){
 if(!returnCard)return;
 if(tab==='journey'&&id===returnCard.destination)return;
 if(tab==='cards'&&location.hash.slice(1)===returnCard.hash&&!fromDeck){
  l=returnCard.origin;S.last=l.id;fromDeck=true;
  const y=returnCard.top;requestAnimationFrame(()=>window.scrollTo(0,y))
 }
 returnCard=null
}

function usage(t){
 const ctx=tab==='demo'?lesson('00'):l;
 const picks=[...new Set([ctx,t.l,...L])];
 for(const c of picks){
  const j=J[c.id];
  const has=s=>s[7].split(',').includes(t.name);
  const i=tab==='journey'&&c===ctx&&has(j.steps[pos])?pos:j.steps.findIndex(has);
  if(i<0)continue;
  const s=j.steps[i], n=s[7].split(',').indexOf(t.name);
  const hint=s[11][n].replaceAll(t.name,'____').replaceAll(t.en,'____');
  return {c,j,i,s,hint,target:'atlas:goto:'+c.id+'~'+i}
 }
}
const termObject=t=>illustration(usage(t).s[0]);
const readingBanner=(name,label,title,sub,content='')=>chapterBanner(name,label,title,sub,content);
const motionCurve='cubic-bezier(.18,.8,.21,1)';
function slideIn(node,dir=1){
 if(!node||reduced.matches)return;
 node.animate([{transform:`perspective(1600px) translateX(${dir*8}%) rotateY(${-15*dir}deg) rotate(${dir*2.2}deg) scale(.95)`,opacity:.38},{transform:'none',opacity:1}],{duration:430,easing:motionCurve})
}
// Match the outgoing face to the new one. Only the live side can take focus.
function turnFace(node,update,dir=1){
 if(reduced.matches||!node){update();return}
 const surface=node.parentElement;
 surface.querySelectorAll('.retiring').forEach(o=>o.remove());
 const prev=node.cloneNode(true);
 if(node.id==='outcome')prev.classList.add('oldChoice');
 prev.removeAttribute('id');prev.removeAttribute('data-a');prev.removeAttribute('data-swipe');
 prev.inert=true;prev.setAttribute('aria-hidden','true');prev.classList.add('retiring');
 prev.querySelectorAll('[data-a],[id]').forEach(e=>{e.removeAttribute('id');e.removeAttribute('data-a')});
 update();
 if(node.id==='outcome'){prev.style.top=node.offsetTop+'px';prev.style.height='auto'}
 surface.append(prev);
 const opts={duration:480,easing:'cubic-bezier(.36,.03,.19,1)'};
 const pose=a=>`perspective(1300px) rotateY(${a*dir}deg)`;
 const out=prev.animate([{transform:pose(0)},{transform:pose(-180)}],opts);
 out.oncancel=out.onfinish=()=>prev.remove();
 node.animate([{transform:pose(180)},{transform:pose(0)}],opts)
}
function pineAction(a,v,item){
 if(a==='left'||a==='right')return moveCard(a==='left'?-1:1);
 if(a==='see')return visitCardStep();
 if(a==='resume'&&returnCard)return go(returnCard.hash);
 if(a==='peek'){
  const n=item.closest('.lexCard'),on=n.classList.contains('reveal');
  turnFace(n,()=>{n.classList.toggle('reveal',!on);item.setAttribute('aria-pressed',!on);item.innerHTML=icon('flip',16)+(on?'翻看释义':'看用途')},on?-1:1);
 }
 if(a==='proof')return rateTest(+v,item);
}
function finishRoom(previous){
 if(tab==='projects'&&previous.tab==='projects')slideIn(main.querySelector('.currentQ,.finishedTicket'));
 main.querySelectorAll('.readingBanner,.projectIntro,.instant,.deliverIntro').forEach(bindDrift);
}
let hold=null,swallowedUntil=0;
document.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 swallowedUntil=0;
 const node=e.target.closest('[data-swipe],#spot,#facts');
 if(!node||sheet.open||e.target.closest('input,textarea,select,a,button:not(.counterArt,.flash)')||node.id==='spot'&&incident)return;
 hold={node,start:e.clientX,y:e.clientY,id:e.pointerId,dx:0,drag:false}
},{passive:true});
document.addEventListener('pointermove',e=>{
 const h=hold;if(!h||h.id!==e.pointerId)return;
 const dx=e.clientX-h.start,dy=e.clientY-h.y;
 if(!h.drag){
  if(Math.max(Math.abs(dx),Math.abs(dy))<9)return;
  if(Math.abs(dy)*1.25>Math.abs(dx)||!h.node.isConnected){hold=null;return}
  h.drag=true;h.node.setPointerCapture(e.pointerId);h.node.classList.add('inHand')
 }
 h.dx=dx;
 if(!reduced.matches)h.node.style.transform=`translateX(${Math.sign(dx)*Math.min(Math.abs(dx)*.42,86)}px) rotate(${Math.max(-5,Math.min(5,dx/37))}deg)`
},{passive:true});
function releasePage(e){
 const h=hold;if(!h||e.pointerId!==h.id||e.type==='lostpointercapture'&&e.target!==h.node)return;
 hold=null;if(!h.drag)return;
 const n=h.node;n.classList.remove('inHand');n.style.removeProperty('transform');swallowedUntil=performance.now()+390;
 if(e.type!=='pointerup'||!n.isConnected||Math.abs(h.dx)<Math.min(70,n.offsetWidth*.15))return;
 const dir=h.dx>0?-1:1;

 if(n.dataset.swipe==='cards'&&index+dir>=0&&index+dir<deck.length)turnPage(index+dir);
 if(n.id==='spot'&&!incident)stepMap(pos+dir,false,true);
 if(n.id==='facts')changeStep(at+dir)
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(type,releasePage,true);
document.addEventListener('click',e=>{
 if(e.detail&&performance.now()<swallowedUntil){e.stopImmediatePropagation();e.preventDefault();swallowedUntil=0}
},true);
