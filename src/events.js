const urlFor=c=>'study/'+c.id+'/lab';
function go(hash){if(location.hash.slice(1)===hash)route();else location.hash=hash}
function route(){
 const previous=deskPosition();
 stopJourney();stopPlay();closeSheet();
 const [where,id,k]=location.hash.slice(1).split('/');
 tab=where==='project'?'projects':where==='read'&&k!=='source'&&k!=='card'?'journey':where==='study'||k==='source'||k==='card'?'scene':navs.some(([x])=>x===where)?where:'home';
 rememberCard(tab,id);
 term=null;wrong=false;
 if(tab==='journey'){
  l=lesson(id)||lesson(S.last)||lesson('00');S.last=l.id;
  pos=/^[1-6]$/.test(k)?+k-1:S.map?.[l.id]||0;
  incident=false;decision=0;angle="neo";focusMap=false;
 }
 if(tab==='scene'){
  l=lesson(id)||lesson(S.last)||l;at=Number.isInteger(S.stage[l.id])?Math.min(l.states.length-1,Math.max(0,S.stage[l.id])):0;
  if(id)S.last=l.id;
  if(k==='card')tab='cards';
 }
 if(tab==='cards'&&!fromDeck&&lesson(id)){l=lesson(id);S.last=l.id}
 if(tab==='cards'&&!fromDeck&&previous.tab==='demo'&&!id){l=lesson('00');S.last=l.id}
 if(tab==='cards'&&!fromDeck&&id==='collab')startDeck('collab');
 else if(tab==='cards'&&!fromDeck)startDeck(['due','pins','all','new'].includes(id)?id:'lesson');
 fromDeck=false;
 if(tab==='projects'&&+id>=1&&+id<=briefs.length&&Number.isInteger(+id))projectId=+id;
 if(!$('nav'))mast();
 document.body.dataset.page=tab;chooseNav();
 main.innerHTML=({home,brand:inkShelf,collab,demo,journey:mapView,scene,terms:glossary,cards,projects:review,mine})[tab]();
 inkAfterMount();
 if(tab==='home')entrance();
 if(tab==='collab')bindCollab(id,k);
 if(tab==='journey')initMap();
 if(tab==='demo')enterOrder();
 if(tab==='scene'){hookGraph();paintScene();playIcon();introModel()}
 if(tab==='terms')fillTerms();

 finishRoom(previous);
 if(k==='source'&&lesson(id))openList('local');
 document.title=(tab==='journey'?J[l.id].name:tab==='scene'?l.topic:navs.find(([v])=>v===tab)[1])+' · 界面背后';
 window.scrollTo(0,0);flowIn(previous);save()
}
function visit(c,i){
 S.last=c.id;if(i!=null){S.stage[c.id]=i;S.seen[c.id+':'+i]=Date.now()}
 save();go(urlFor(c))
}
function download(name,data){
 const blob=new Blob([data],{type:name.endsWith('.json')?'application/json':'text/markdown;charset=utf-8'}),a=document.createElement('a');
 a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
async function copy(s){
 try{await navigator.clipboard.writeText(s);toast('已复制')}catch{
 const n=document.createElement('textarea');n.value=s;n.style.cssText='position:fixed;top:10px;left:10px;opacity:.01';(sheet.open?sheet:document.body).append(n);n.select();let ok=false;try{ok=document.execCommand('copy')}catch{}n.remove();
 if(ok)toast('已复制');else{openSheet('选中下方内容复制','<textarea id="manualCopy" readonly>'+esc(s)+'</textarea>');$('manualCopy').select()}
 }}
function turnPage(i){const dir=Math.sign(i-index);index=Math.max(0,Math.min(deck.length,i));flip=false;drawCard(false,dir)}
function togglePin(id){
 S.pins[id]=!S.pins[id];save();
 $$('[data-a^="pin:"]').forEach(b=>{if(b.dataset.a==='pin:'+id){b.classList.toggle('kept',S.pins[id]);b.title=S.pins[id]?'取消收藏':'收藏';b.setAttribute('aria-label',b.title);b.innerHTML=icon('star',19,!!S.pins[id]);if(!reduced.matches)b.animate([{scale:1},{scale:1.16},{scale:1}],{duration:330})}});
 if(tab==='mine')main.innerHTML=mine();if(tab==='terms'&&filter===6)fillTerms()
}
document.addEventListener('click',e=>{
 const item=e.target.closest('[data-a]');if(!item||item.disabled)return;
 const [a,x,y]=item.dataset.a.split(':');
 switch(a){
 case 'co':collabAction(x,y);break;
 case 'ed':editAction(x,y,item);break;
 case 'street':streetAction(x,y);break;
 case 'pine':pineAction(x,y,item);break;
 case 'desk':deskAction(x);break;
 case 'atlas':mapAction(x,y,item);break;
 case 'nav':go(x==='scene'?urlFor(l):x==='journey'?mapUrl(l.id):x);break;
 case 'theme':S.night=!S.night;mast();chooseNav();save();break;
 case 'search':openList('search');break;
 case 'catalog':openList('catalog');break;
 case 'close':closeSheet();break;
 case 'notes':editNote();break;
 case 'compare':comparison();break;
 case 'prev':case 'next':visit(L[(L.indexOf(l)+L.length+(a==='prev'?-1:1))%L.length]);break;
 case 'lesson':visit(lesson(x));break;
 case 'visit':visit(lesson(x),+y);break;
 case 'step':if(e.detail===0||+x!==at||term){changeStep(+x);playIcon()}break;
 case 'play':run();break;
 case 'tryLive':{const more=$('liveResult');more.hidden=!more.hidden;item.setAttribute('aria-expanded',String(!more.hidden));if(!more.hidden)animateIn(more);stopPlay();break}
 case 'what':{
  stopPlay();wrong=!wrong;stepTransitions();
  const panel=$('outcome');
  turnFace(panel,()=>{panel.innerHTML=outcome()},wrong?1:-1);
  panel.querySelector('.what').focus({preventScroll:true});break
 }
 case 'localTerms':openList('local');break;
 case 'term':{
  const t=T.get(x);if(drawer==='local'&&t.l===l)closeSheet();
  showTerm(t);break}
 case 'backScene':term=null;paintScene();if(phone.matches)window.scrollTo(0,0);break;
 case 'backTerm':if(prior?.type==='recap'){prior=null;takeawaySheet();break}if(prior){const back=prior;prior=null;openList(back.type,back.q);sheet.scrollTop=back.scroll}else closeSheet();break;
 case 'pin':togglePin(x);break;
 case 'copyTerm':copy(T.get(x).ask);break;
 case 'group':filter=+x;$('segs').innerHTML=groupButtons();fillTerms();break;
 case 'study':startDeck('custom',fillTerms());fromDeck=true;go('cards');break;
 case 'mix':for(let i=deck.length-1;i>index;i--){const j=index+Math.floor(Math.random()*(i-index+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
  flip=false;drawCard();toast('已打乱剩余卡片');break;
 case 'deck':startDeck(x,x==='custom'?deck:null);main.innerHTML=cards();connectInk();break;
 case 'flip':flip=!flip;drawCard(true);document.querySelector('.flash')?.focus({preventScroll:true});break;
 case 'nextCard':turnPage(index+1);break;
 case 'prevCard':turnPage(index-1);break;
 case 'rank':if(deck[index]&&flip){S.reviews[deck[index].name]={rank:+x,due:Date.now()+[600000,86400000,259200000][+x]};save();turnPage(index+1);const dueBtn=document.querySelector('[data-a="deck:due"]');if(dueBtn)dueBtn.textContent='到期 '+terms.filter(due).length}break;
 case 'jumpTerm':{const t=T.get(x);visit(t.l,t.l.states.findIndex(s=>s[2].split(',').includes(x)));break}
 case 'editCheck':go('project/'+x+'/'+y+'/change');break;
 case 'project':go('project/'+x+'/'+(y||'1'));break;
 case 'choose':setCondition(+x,+y,item);break;
 case 'build':builderAction(x);break;
 case 'copyPlan':copy(memo());break;
 case 'plan':download(getPlan()[1]+'-验收清单.md',memo());break;
 case 'export':download('技术判断笔记.md','# 技术判断笔记\n\n'+L.filter(c=>S.pins[c.id]||S.notes[c.id]).map(c=>'## '+c.topic+'\n\n'+c.q.replace('/','')+'\n\n'+(S.notes[c.id]||'')).join('\n\n')+'\n\n## 收藏术语\n\n'+terms.filter(t=>S.pins[t.name]).map(t=>'### '+t.name+'\n\n'+[t.def,t.effect,t.limit,t.ask].join('\n\n')).join('\n\n'));break;
 case 'backup':download('图书馆-判断与术语备份.json',JSON.stringify(S,null,2));break;
 case 'restore':$('restore').click();break;
 }
});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='q')showResults(t.value);
 if(t.id==='word'){query=t.value;fillTerms()}
 if(t.id==='note'){S.notes[l.id]=t.value;save();$('saved').textContent='已保存至本机'}
 if(t.matches('[data-proof]')){S.work[t.dataset.proof]=t.value;save()}
 if(t.id==='memo'){S.work['memo'+projectId]=t.value;save()}
});
$('restore').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 try{
 if(f.size>4000000)throw Error();
 const d=JSON.parse(await f.text());
 if(d.ver===1){toast('请使用本版「我的」页面导出的备份');return}
 const dict=(obj,fn)=>obj&&Object.getPrototypeOf(obj)===Object.prototype&&Object.entries(obj).every(([k,v])=>fn(k,v));
 if(d.map&&!dict(d.map,(k,v)=>lesson(k)&&Number.isInteger(v)&&v>=0&&v<6))throw Error();
 if(d.version!==3||!lesson(d.last)||typeof d.night!=='boolean'||!dict(d.stage,(k,v)=>lesson(k)&&Number.isInteger(v)&&v>=0&&v<lesson(k).states.length)||!dict(d.notes,(k,v)=>lesson(k)&&typeof v==='string')||!dict(d.pins,(k,v)=>(T.has(k)||lesson(k))&&typeof v==='boolean')||!dict(d.reviews,(k,v)=>T.has(k)&&Number.isInteger(v?.due)&&[0,1,2].includes(v?.rank))||!dict(d.work,(k,v)=>validProof(k,v)||/^memo[1-6]$/.test(k)&&typeof v==='string'||/^[1-6]-[0-2]$/.test(k)&&[0,1].includes(v))||!dict(d.seen,(k,v)=>lesson(k.split(':')[0])&&Number.isInteger(v)))throw Error();
 if(!confirm('恢复会替换当前浏览器中的新版笔记、收藏和复习安排。继续吗？'))return;
 S=Object.fromEntries(Object.keys(base()).map(k=>[k,d[k]??base()[k]]));save();l=lesson(S.last);mast();route();toast('新版记录已恢复')
 }catch{toast('请选择新版导出的完整备份文件。')}
};
sheet.addEventListener('click',e=>{if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)closeSheet()}});
sheet.addEventListener('cancel',()=>{drawer='';prior=null});
document.addEventListener('keydown',e=>{
 if(e.isComposing)return;
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openList('search');return}
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(sheet.open){
  if($('results')&&['ArrowDown','ArrowUp','Enter'].includes(e.key)){
   const hits=$$('#results button'),i=hits.indexOf(document.activeElement);
   if(e.key==='Enter'){if(e.target===$('q')&&hits.length){e.preventDefault();hits[0].click()}return}
   e.preventDefault();(hits[i+(e.key==='ArrowDown'?1:-1)]||$('q'))?.focus()
  }return
 }
 if(e.target.matches('input,textarea,select'))return;
 if(tab==='home'&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();moveCard(e.key==='ArrowLeft'?-1:1);return}
 if(tab==='journey'){
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();stepMap(pos+(e.key==='ArrowLeft'?-1:1))}
  if(e.key==='Escape'&&(incident||focusMap)){incident=false;decision=0;angle="neo";focusMap=false;drawMap()}
  if(e.key===' '&&!e.repeat&&!e.target.closest('button')){e.preventDefault();toggleJourney()}
 }
 if(tab==='scene'){
  if(e.key==='Escape'&&term){term=null;paintScene();return}
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();changeStep(at+(e.key==='ArrowLeft'?-1:1));playIcon()}
 }
 if(tab==='cards'&&!e.repeat){
  const act=({' ':'flip',ArrowLeft:'prevCard',ArrowRight:'nextCard',1:'rank:0',2:'rank:1',3:'rank:2'})[e.key];
  if(act&&(!e.target.closest('button')||e.key!==' '||e.target.closest('.flash'))){e.preventDefault();document.querySelector('[data-a="'+act+'"]')?.click()}
 }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopPlay();stopJourney()}});
window.addEventListener('hashchange',route);window.addEventListener('resize',chooseNav);
route();
