const variant='C';
const dimmed=()=>S.night;
const mainArtwork=m=>counterCat(m);
function liveEvidence(m){
 if(m==='start')return '<div class="watchLine"><b>手机已扣款</b><i></i><b>商家待核实</b><i></i><b>门店没收到</b></div>';
 if(m==='twice')return '<div class="watchLine extra"><b>A317　¥24</b>＋<b>A318　¥24</b><i></i><b>多付了 ¥24</b></div>';
 return `<div class="retry">${B(icon('replay',16)+'再发一次通知','desk:retry','retryButton')}<div role="status" id="again"><b>门店收到 1 次</b> · 只做 1 杯</div><div class="stacks" aria-hidden="true"><i></i></div></div>`
}
function repeatOrder(){
 const a=$('again');if(!a)return;
 const count=+(a.dataset.n||1)+1;a.dataset.n=count;
 a.innerHTML=`<b>收到 ${count} 次</b> · 仍做 1 杯`;
 const node=document.querySelector('.retry .stacks');
 if(node.children.length===4)node.firstElementChild.remove();
 node.insertAdjacentHTML('beforeend','<i></i>');
 notifyShop(count);
}
function editAction(x,y,item){
 if(x==='point'){
  $$('.traceStrip button').forEach(n=>n.setAttribute('aria-pressed',n===item));
  $('traceFact').textContent=item.dataset.fact;
  if(!reduced.matches)$('traceFact').animate([{opacity:.15,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:220});
  return
 }
}
