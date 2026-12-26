// The two sizes share the pose. At navigation size, animate the original SVG curves.
const inkSigns=/*INKSIGNS*/;
const inkQuiet=matchMedia('(prefers-reduced-motion:reduce)');
const brandHeader=()=>'<span class="ipContainer">'+inkSigns.live+'</span>'+inkSigns.word;
const inkToy=()=>`<div class="ipStage"><button type="button" class="ink-toy" aria-label="点一下，让墨滴笑着跳起来"><canvas width="624" height="690" aria-hidden="true"></canvas>${inkSigns.volume}<span class="ipFallback">${inkSigns.mark}</span></button></div>`;
function inkWatch(btn){
 if(!btn||btn._ip)return;
 const svg=btn.querySelector('.inkBook'),pupils=svg.querySelector('.inkDots'),wide=svg.querySelector('.inkWide'),joy=svg.querySelector('.inkJoy'),head=svg.querySelector('.inkHead'),leaf=svg.querySelector('.leaf');
 const cancel=new AbortController(),signal=cancel.signal,listen=(el,name,fn)=>el.addEventListener(name,fn,{signal,passive:true});
 let blink=0,back=0,raf=0,pt=null,x=3.5,y=-1.7,tx=x,ty=y,anims=[],last=0,busy=false;
 function frame(t){
  raf=0;
  const k=1-Math.exp(-Math.min(50,t-last)/40);last=t;
  x+=(tx-x)*k;y+=(ty-y)*k;
  if(Math.abs(tx-x)+Math.abs(ty-y)<.04){x=tx;y=ty}else raf=requestAnimationFrame(frame);
  pupils.setAttribute('transform','translate('+x.toFixed(2)+' '+y.toFixed(2)+')')
 }
 function aim(p){
  if(inkQuiet.matches)return;
  pt=p;
  if(!pt){tx=3.5;ty=-1.7}
  else{
   const r=svg.getBoundingClientRect(),a=p[0]-r.left-r.width*.52,b=p[1]-r.top-r.height*.40;
   const d=Math.hypot(a,b,Math.max(24,r.width*.25));
   tx=4.6*(a*.996-b*.087)/d;ty=5.6*(b*.996+a*.087)/d
  }
  if(!raf)raf=requestAnimationFrame(frame)
 }
 function flick(){
  clearTimeout(blink);if(inkQuiet.matches||document.hidden)return;
  blink=setTimeout(()=>{
   if(!btn.isConnected)return;
   if(!busy&&svg.getBoundingClientRect().bottom>0){
    if(document.hidden||inkQuiet.matches)return;
    const a=wide.animate([{transform:'scaleY(1)'},{transform:'scaleY(.045)',offset:.41},{transform:'scaleY(.045)',offset:.55},{transform:'scaleY(1)'}],{duration:154,easing:'ease-in-out'});
    anims=[a]
   }
   flick()
  },3800+Math.random()*3500)
 }
 function reset(){
  clearTimeout(back);clearTimeout(blink);for(const a of anims)a.cancel();anims=[];
  wide.removeAttribute('display');joy.setAttribute('display','none');busy=false;btn.removeAttribute('data-laugh')
 }
 function laugh(){
  if(busy)return;
  reset();busy=true;btn.dataset.laugh='yes';wide.setAttribute('display','none');joy.removeAttribute('display');
  const end=()=>{reset();flick()};
  if(inkQuiet.matches){back=setTimeout(end,590);return}
  const motion=(el,poses)=>el.animate(poses.map(([offset,dy,sx,sy,rot=0])=>({offset,transform:'translateY('+dy+'px) rotate('+rot+'deg) scale('+sx+','+sy+')',easing:'cubic-bezier(.3,.02,.32,1)'})),{duration:990,fill:'both'});
  const a=motion(head,[[0,0,1,1],[.12,3,1.1,.77,-2],[.2,-6,.96,1.07,2],[.34,-24,1,.99,4],[.47,-5,.97,1.05,1],[.54,3,1.13,.75,-2],[.64,-8,.98,1.04],[.74,2,1.05,.9],[.84,-3,1,1.015],[.93,1,1.02,.97],[1,0,1,1]]);
  anims=[a,motion(leaf,[[0,0,1,1],[.135,1,1.04,.86],[.29,0,.99,1.025],[.47,0,1,1],[.565,1,1.085,.83],[.68,0,.99,1.04],[.77,0,1.03,.94],[1,0,1,1]])];
  a.onfinish=end
 }
 function quietChange(){
  reset();cancelAnimationFrame(raf);raf=0;x=tx=3.5;y=ty=-1.7;
  pupils.setAttribute('transform','translate(3.5 -1.7)');flick()
 }
 listen(document,'pointermove',e=>{if(e.isPrimary&&e.pointerType!=='touch')aim([e.clientX,e.clientY])});
 listen(btn,'pointermove',e=>{if(e.isPrimary&&e.pointerType==='touch')aim([e.clientX,e.clientY])});
 listen(document.documentElement,'pointerleave',()=>aim(null));
 listen(window,'blur',()=>aim(null));listen(window,'resize',()=>aim(pt));
 listen(btn,'click',laugh);listen(inkQuiet,'change',quietChange);
 listen(document,'visibilitychange',()=>{if(document.hidden)reset();else flick()});
 btn._ip=()=>{cancel.abort();cancelAnimationFrame(raf);reset();delete btn._ip};flick()
}
let inkController;
function connectInk(){
 const stage=document.querySelector('.ipStage');
 if(inkController?.stage===stage)return;
 inkController?.abort();inkController=null;
 if(stage){
  inkController=new AbortController();inkController.stage=stage;
  if(stage.querySelector('canvas').getContext('2d'))mountPlush(stage,inkController.signal);
  else stage.dataset.ready='fallback'
 }
}
let oldTap;
function inkAfterMount(){
 if(oldTap&&!oldTap.isConnected)oldTap._ip?.();
 oldTap=document.querySelector('.ipTap');
 document.querySelectorAll('.brand,.ipTap').forEach(el=>{if(el.querySelector('.inkBook'))inkWatch(el)});
 connectInk()
}
const inkExperience=()=>`<section class="ipSpread" aria-label="界面背后品牌互动">
 <div class="ipPlayer">${inkToy()}<div class="ipCaption"><strong>墨滴读书</strong><span class="ipHint">移动鼠标看它的眼神，点一下试试</span><span class="ipTouch">轻轻拖动视线，点一下试试</span></div></div>
 <div class="ipSpec">
  <div class="ipSignature"><button class="ipTap" type="button" aria-label="让标志笑着弹跳">${brandHeader()}</button></div>
  <div class="ipSamples"><span>${inkSigns.mark}<small>观察</small></span><span>${inkSigns.laugh}<small>笑眼</small></span><span>${inkSigns.small}<small>16 px</small></span></div>
  <div class="ipNight">${inkSigns.reverse}</div>
 </div>
 </section>`;
function inkShelf(){
 return '<section class="folio ipInApp"><div class="coHead">'+B(icon('back',16)+'我的','nav:mine','txtLink')+B('返回案例课'+icon('arrow',16),'nav:home','txtLink')+'</div>'+inkExperience()+'</section>'
}
