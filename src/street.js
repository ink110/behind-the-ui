const multi=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const plate=(content,label,box='0 0 620 460')=>`<svg class="plate" role="img" aria-label="${label}" viewBox="${box}" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
function bindDrift(el){
 if(!el||reduced.matches)return;
 el.onpointermove=e=>{
  if(reduced.matches||e.pointerType!=='mouse'||e.buttons)return;
  const r=el.getBoundingClientRect();
  el.style.setProperty('--mx',String((e.clientX-r.x)/r.width-.5));
  el.style.setProperty('--my',String((e.clientY-r.y)/r.height-.5))
 };
 el.onpointerleave=()=>{el.style.removeProperty('--mx');el.style.removeProperty('--my')}
}
function orderInspector(m){
 if(!['B','C'].includes(variant))return '';
 const facts=m==='start'?['手机收到 24 元扣款提示。','商家还没核对到账情况。','门店查不到 A317，付款结果仍需核实。']:m==='check'?['手机只扣了 A317 的 24 元。','核对 A317 到账后，沿用原单号补发。','按单号去重，通知再多也只打印一张小票。']:['两笔扣款合计 48 元。','A317 和 A318 是两笔独立的交易。','门店收到两个单号，各打印一张小票。'];
 return `<section class="tracePaper">
 <div class="traceStrip">${['手机','商家','门店'].map((t,i)=>B(icon(['time','savebox','list'][i],15)+t,'ed:point:'+i,'',`data-fact="${esc(facts[i])}" aria-pressed="${i===2}"`)).join('')}</div>
 <p id="traceFact" role="status">${facts[2]}</p></section>`
}
function notifyShop(count){
 const art=main.querySelector('.photoLab');if(!art)return;
 if(['B','C'].includes(variant)){
  main.querySelector('.traceStrip button:last-child')?.click();
  const label=$('traceFact');if(label)label.textContent='门店已收到 '+count+' 次 A317，认出同一单，未再出小票。';
 }
 if(reduced.matches)return;
 art.querySelectorAll('.travelSlip').forEach(n=>n.remove());
 const note=document.createElement('span');note.className='travelSlip';note.textContent='A317';art.append(note);
 note.animate([{transform:'translate(-60%,-70%) rotate(-18deg) scale(.55)',opacity:0},{transform:'translate(-15%,-105%) rotate(-6deg)',offset:.31,opacity:1},{transform:'translate(58%,34%) rotate(9deg) scale(.65)',opacity:1,offset:.77},{transform:'translate(64%,60%) scale(.25)',opacity:0}],{duration:690,easing:'ease-in-out'}).onfinish=()=>note.remove();
 art.querySelector('.stub')?.animate([{scale:1},{scale:.92},{scale:1}],{duration:310,delay:435});
 art.querySelector('.cup,.catPaw')?.animate([{translate:'0 0'},{translate:'0 -7px'},{translate:'0 0'}],{duration:400,delay:220})
}
function enterOrder(){
 const paper=main.querySelector('.photoLab');
 if(!paper)return;
 if(['C','B'].includes(variant))bindDrift(paper);
 if(!reduced.matches&&['C','B'].includes(variant)){
  paper.querySelector('.register')?.animate([{translate:'0 -13px',opacity:.2},{translate:'0 0',opacity:1}],{duration:410,easing:'cubic-bezier(.19,.8,.23,1)'})
 }
}

const cardInks=['#99c9ef','#fb9f8a','#9bd3b2','#c5b0ee','#ffc956'];
const cardDeep=['#264875','#bc4233','#125f50','#5e3c91','#993f24'];
const cardData=[
 ['00','咖啡自提','点了一杯，<br>扣了两次钱？','手机已扣 24 元，门店却没出单。试两种处理办法，带走 3 项能交给 AI 的验收要求。','模拟下单','desk:start','COFFEE'],
 ['L2-02','语音消息','已发送，<br>就能听到吗？','追踪一条 12 秒的语音，分清发送、送达和播放，学会验收前后端联调。','追踪语音','atlas:goto:L2-02','VOICE'],
 ['L3-03','AI 检索','AI 的回答，<br>能直接发吗？','跟着一条客户提问去找证据，判断引用的资料能不能支持回答。','核对出处','atlas:goto:L3-03','SEARCH'],
 ['L4-05','音乐会员','两次通知，<br>多送一个月？','看一笔会员续费如何到账，找出重复开通和漏发权益的风险。','检查续费','atlas:goto:L4-05','MUSIC'],
 ['L1-02','电子书交付','一换手机，<br>图片去哪了？','从打包到打开文件，判断一本电子书在另一台设备上离线可读的条件。','检查电子书','atlas:goto:L1-02','BOOKS']
];
const ink='#30253a';
const bright=(x,y,r,col='#fffbe2')=>`<path d="M0 -21Q2 -2 15 0Q2 2 0 21Q-2 2 -15 0Q-2 -2 0 -21Z" fill="${col}" transform="translate(${x} ${y}) scale(${r})"/>`;
function seaside(i){
 return `<g class="skyPlane">
 <rect x="-30" y="-30" width="666" height="550" fill="${cardInks[i]}"/>
 <circle cx="133" cy="153" r="91" fill="#ffdc7a"/>
 <g fill="#fff3d7" class="coastCloud"><path d="M-50 187H232Q222 174 187 175Q184 150 152 153Q134 134 102 142Q86 105 48 123Q18 127 18 158Q-28 158-50 187Z"/>
 <path d="M440 146H664V63Q624 62 618 91Q573 73 548 120Q530 108 505 127Q466 126 440 146Z"/></g>
 <g stroke="#35273a" stroke-width="3.4" fill="none" stroke-linecap="round"><path d="M128 86q13 -6 23 8q4 -15 18 -15m12 -36q6 -2 13 6q6 -10 16 -10M56 99q8 -4 13 4q6 -8 13 -7"/></g></g>
 <g class="coastPlane">
 <path d="M-50 280L33 238 112 244Q141 210 172 204L328 184 498 234Q551 201 604 187L650 199V395H-50Z" fill="#648387"/>
 <path d="M-40 261L621 246V453H-40Z" fill="#377db2"/>
 <path d="M-35 272L628 257" stroke="#f8e8b7" stroke-width="4"/>
 <g class="ripple" stroke="#f8e6c0" fill="none" stroke-width="3" stroke-linecap="round"><path d="M12 298H66M36 313H96M78 280h99m-14 20h31m-108 47h45m344-46h56m-29 19h104M61 378h57M26 361h15m476-20h37m-4-56h17m-466 42h54"/></g>
 <g stroke="#333048" stroke-width="2.8"><path fill="#fff9d7" d="M60 276l23 3-5 6H65Zm12 0v-34L53 271Z"/><path fill="#eb552e" d="M77 273v-24l14 26Z"/></g>
 <path fill="#2e5850" d="M-32 364Q59 340 88 355Q138 336 193 353L622 331L625 447H-32Z"/>
 <g fill="#e77a53" stroke="#372a38" stroke-width="3">
 ${multi(5,j=>`<g transform="translate(${483+j*33} ${297-(j%3)*26-j*12})"><path d="M0 0h44v92H0z" fill="${j%2?'#ffe2b5':'#fcbd8e'}"/><path d="M-5 0l20-16h18L49 0Z"/><path d="M10 13v9m12-9v9m11-9v9m-23 10v9m12-9v9m11-9v9" stroke-width="5"/></g>`)}</g>
 <g fill="#193f3b">
 ${multi(5,j=>`<path d="M529 356Q${540+j*36} ${228+j*30} ${585+j*9} ${276+j*20}Q${542+j*22} ${276+j*20} 541 364Z"/>`)}
 <path d="M-10 310Q41 211 11 80L19 77Q56 201 13 339ZM4 90Q45 27 114 32L87 46 77 44 74 51 58 53 47 65Q90 55 116 109L95 91 86 90 78 81 62 79 51 74 22 79Q61 98 57 145L41 128 44 120 32 116 13 89Q-4 133-26 136V0H-7L12 53Q17 10 63 -12L56 8 43 13 42 24 24 43 20 72Z"/></g>
 <path fill="#ec8a67" d="M-12 385H632V498H-15Z"/><path d="M-30 391H630" stroke="#352338" stroke-width="7"/>
 </g>`
}
function espressoCup(x,y,s,angle,id){
 return `<g class="frontDrink"><g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})" fill="#fff3d5" stroke="${ink}" stroke-linejoin="round" stroke-width="6">
 <path d="M-59 0H59L43 137Q0 150 -43 137Z"/><path d="M-54 45Q0 50 54 45L47 113Q0 120 -47 113Z" fill="#ed522e" />
 <path d="M-62 -3L-52 -25H49L60 -4" fill="#3e3745"/><rect x="-70" y="-6" width="140" height="20" rx="7" fill="${ink}"/>
 <path d="M-55 0H43" fill="none" stroke="#fff3d5" stroke-width="3"/>
 <text y="89" fill="#fff5cd" stroke="none" text-anchor="middle" font-size="29" font-family="Arial" font-weight="900">${id}</text></g></g>`
}
function counterCat(m=''){
 const twice=m==='twice';
 return plate(`${seaside(0)}
 <g class="barista" stroke="${ink}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" fill="#fff1ce">
 <g class="catBody">
 <path d="M245 242Q153 278 155 385L408 409Q487 300 383 252Z" fill="#ffda60"/>
 <path d="M168 319Q253 294 436 328M163 348Q266 326 426 356M200 289Q291 267 423 300" fill="none" stroke="#ea5433" stroke-width="13"/>
 <path fill="#344e82" d="M236 249H268L261 301H352L359 250L390 262 378 319Q374 374 407 421H208Q240 376 236 249Z"/>
 <circle cx="252" cy="317" r="6" fill="#ffdd60"/><circle cx="361" cy="317" r="6" fill="#ffdd60"/>
 <path d="M229 137L242 39Q254 18 324 94Q355 90 390 102Q460 47 472 71L466 168C536 311 184 336 193 207Q199 165 229 137"/>
 <path d="M234 126L243 45Q255 24 315 92Q280 102 271 144L235 186 202 176Q210 154 234 126M393 104Q458 50 469 72L463 167Q433 150 422 148Z" fill="#ea6331" stroke="none"/>
 <path d="M245 111L255 64 286 99M425 111L454 87 450 140" fill="#f9b2aa" stroke-width="4"/>
 <g transform="rotate(-12 317 91)">
 <path d="M184 121C189 56 247 13 337 42Q380 54 395 109Z" fill="#f45232"/>
 <path d="M208 75Q255 46 269 40Q272 72 270 106L204 110Z" fill="#ca3b2b" stroke="none"/>
 <path d="M270 109Q274 40 317 40" fill="none" stroke-width="4"/>
 <ellipse cx="303" cy="36" rx="13" ry="7" fill="#f45232"/>
 <path d="M179 119Q299 97 396 104Q451 119 457 135C436 151 319 122 199 136Q176 137 179 119Z" fill="#f45232"/>
 <path d="M352 65L357 78 372 80 360 89 362 100 350 93 337 98 340 86 330 76 344 77Z" stroke="none"/>
 </g>
 <g class="catEyes" fill="${ink}" stroke="none"><ellipse cx="305" cy="188" rx="11" ry="18"/><ellipse cx="407" cy="180" rx="11" ry="18"/><circle fill="#fff3da" cx="309" cy="180" r="3"/><circle fill="#fff3da" cx="411" cy="173" r="3"/></g>
 <g fill="#ff9b81" stroke="none"><ellipse cx="271" cy="216" rx="22" ry="11"/><ellipse cx="434" cy="201" rx="20" ry="11"/></g>
 <path d="M347 207q11-8 21-3l-8 11Z" fill="${ink}"/>
 <path d="M328 222q16 19 32 -7q16 19 30 -3M252 202L176 186M248 220l-70 8m72 7-53 26M451 186l55-22M458 201l53 4M454 218l39 15" fill="none" stroke-width="5"/>
 <path class="catPaw" d="M160 339Q165 313 196 311Q229 309 244 341L269 394L159 396Q146 379 160 339Z"/>
 <path d="M187 325l-3 13m23-16 2 16" fill="none" stroke-width="4"/>
 <path d="M420 305C459 282 498 322 486 363L452 387L403 365Q393 323 420 305Z"/>
 </g></g>
 <g class="ledge"><path d="M-28 382L614 382V483H-28Z" fill="#743730"/><path d="M-20 382H626V431H-20Z" stroke="${ink}" stroke-width="6" fill="#ffa66a"/><path d="M-20 438H626" stroke="#ffdb9b" stroke-width="6"/><path d="M-10 455H625" stroke="#291f35" stroke-width="12"/>
 <g fill="#862d2b"><ellipse cx="166" cy="402" rx="98" ry="13"/><ellipse cx="447" cy="404" rx="115" ry="15"/></g>
 <g stroke="${ink}" stroke-width="5" stroke-linejoin="round" fill="#fbcb40"><path d="M62 396L98 291 129 296 94 400Z" fill="#873737"/><path d="M96 290H201L251 400H129Z"/><path d="M117 304H194L229 385H141Z" fill="#fff5cd"/>
 <text transform="translate(170 354) skewX(19)" fill="${ink}" font-size="33" stroke="none" font-weight="900" text-anchor="middle">¥${twice?'48':'24'}</text></g>
 ${m==='start'?'':twice?espressoCup(390,315,.63,-6,'A317')+espressoCup(491,301,.73,5,'A318'):espressoCup(453,283,.82,6,'A317')}</g>
 ${bright(164,248,1.25)}${bright(131,219,.62)}${bright(527,267,1.12)}${bright(507,294,.48)}
 `,'海边咖啡店的猫店员，'+(m==='start'?'还没有出杯':twice?'吧台上有两杯咖啡':'吧台上有一杯咖啡'),'0 0 600 460')
}


function pressPrint(i){
 if(!i)return counterCat();
 const gold='#ffd14f',milk='#fff2cd',red='#ff5c38',royal='#33499c',g='#238675';
 const spokes=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${ink}"/><circle cx="${x}" cy="${y}" r="${r*.61}" fill="${milk}"/>${multi(8,k=>`<path d="M${x} ${y+r*.45}v13" transform="rotate(${k*45} ${x} ${y})"/>`)}`;
 const topics=[
 '',
 `<g transform="rotate(-10 300 220)">
 <rect x="80" y="102" width="443" height="292" rx="26" fill="${ink}"/>
 <rect x="68" y="89" width="443" height="292" rx="26" fill="${gold}"/>
 <rect x="94" y="112" width="390" height="219" rx="17" fill="${milk}"/>
 <path d="M96 247H483V294H96Z" fill="${red}"/>
 <path d="M177 185H394Q459 185 459 243T394 301H177Q124 301 124 243T177 185" fill="${royal}"/>
 <g class="spinA">${spokes(189,243,47)}</g><g class="spinB">${spokes(391,243,47)}</g>
 <path d="M257 247h6m11 -17v32m17 -49v63m17 -48v32m16 -14h4" stroke="${milk}" stroke-width="9"/>
 <path d="M149 381l19-49h233l29 49Z" fill="${red}"/>
 <text fill="${ink}" font="Arial" stroke="none" font-weight="900" font-size="32" x="131" y="156">VOICE　 /　 00:12</text></g>`,
 `<g transform="rotate(-9 300 220)"><path d="M94 337V94Q94 70 116 70H229L266 113H490V348Z" fill="${gold}"/>
 ${multi(3,j=>`<rect x="150" y="83" rx="9" width="257" height="226" transform="rotate(${21-j*12} 300 270)" fill="${[royal,red,milk][j]}"/>`)}
 <path d="M94 341L73 176Q69 153 94 153H507Q526 153 523 177L507 341Q505 367 476 367H123Q99 367 94 341Z" fill="${gold}"/>
 <path d="M124 204H274M124 236H211" stroke-width="15"/><g class="magnify"><path d="M379 285l72 109" stroke-width="46"/><path d="M379 285l72 109" stroke-width="28" stroke="${red}"/><circle cx="335" cy="223" r="94" fill="${red}"/><circle cx="335" cy="223" r="77" fill="${milk}"/><text fill="${ink}" stroke="none" font-size="114" font-weight="900" x="303" y="265">?</text></g></g>`,
 `<g transform="rotate(12 300 220)"><rect x="97" y="62" width="407" height="342" rx="31" fill="${ink}"/>
 <rect x="88" y="49" width="408" height="341" rx="31" fill="${red}"/>
 <g class="spinning"><circle cx="268" cy="217" r="146" fill="${ink}"/>
 ${multi(6,j=>`<circle cx="268" cy="217" r="${75+j*12}" stroke="#736483" stroke-width="2" fill="none"/>`)}
 <circle cx="268" cy="217" r="67" fill="${gold}"/><path d="M268 161l17 35 35 3-26 25 6 44-32-23-32 23 8-43-32-26 40-3Z" fill="${milk}"/><circle cx="268" cy="217" r="8"/></g>
 <path d="M444 98v163L383 305" stroke-width="23"/><path d="M444 98v163L383 305" stroke-width="11" stroke="${milk}"/><circle cx="444" cy="98" r="26" fill="${milk}"/><path d="M387 290L344 320 366 345 405 313Z" fill="${g}"/></g>`,
 `<g transform="rotate(-8 300 220)"><path d="M295 391Q194 333 69 353L58 117Q183 77 295 143Q395 80 528 117V354Q387 337 295 391Z" fill="${royal}"/>
 <path d="M295 355Q224 293 88 318V82Q183 51 295 114Q395 51 505 82V319Q372 290 295 355Z" fill="${milk}"/>
 <path d="M295 120V355M116 238Q192 223 262 255M116 265Q191 254 250 284M330 146Q395 107 476 121M330 177Q395 138 476 152M330 208Q396 177 476 186" fill="none"/>
 <path d="M136 199L167 144 193 180 218 149 259 220Z" fill="${g}"/><circle cx="147" cy="129" r="19" fill="${gold}"/><path d="M392 79V317l27-46 29 31V78Z" fill="${red}"/></g>`];
 return plate(`<g class="skyPlane"><path d="M-20 -20H622V480H-20Z" fill="${cardInks[i]}"/>
 ${multi(16,k=>`<path d="M300 230L301 -247H380Z" fill="#fff2cd" opacity=".32" transform="rotate(${k*22.5} 300 230)"/>`)}</g>
 <g class="barista" stroke="${ink}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${topics[i]}</g>
 <g class="ledge">${bright(66,125,1.56)+bright(516,349,1.68)+bright(492,388,.78)+bright(92,82,.64)}</g>`,cardData[i][1]+' 插画','0 0 600 460')
}

const wrapCard=k=>(k+cardData.length)%cardData.length;
function printCard(n){
 const [id,name,question,text,cta,action,word]=cardData[n];
 return `<article class="journeyCard" style="--cardBack:${cardInks[n]};--cardDeep:${cardDeep[n]}">
 ${B(pressPrint(n),action,'counterArt printScene','aria-label="打开'+name+'" tabindex="-1"')}
 <div class="copyDesk ticketText">
 <div class="postMark"><span>${num(n+1)}　/　${name}</span><i aria-hidden="true"></i></div>
 <h1>${question}</h1><p>${text}</p>
 <div class="splashAction">${act(cta,action)}<span>${n?'6 步拆解':'模拟体验，不会扣款'}</span></div>
 </div></article>`
}
function postcardCover(){
 return `<section class="splash postcardCover" role="region" aria-label="可左右滑动的案例卡片">
 <div class="rackHead"><span>${flare(18)} AI 做完了，怎么验收？</span>${compactLink('全部 '+L.length+' 个案例','atlas:catalog')}</div>
 <div class="rack"><i class="backCard prevBack"></i><i class="backCard nextBack"></i><div class="rackFront" aria-live="polite">${printCard(onCard)}</div></div>
 </section>`
}
function stampList(){
 return `<section class="features stamps"><span class="srCounter" aria-live="polite">${num(onCard+1)} / 05</span>
 ${tool('back','street:step:-1','上一张案例','flipStep',21)}
 <div class="indexCards">${cardData.map((c,i)=>B('<span>'+pressPrint(i)+'</span><b>'+c[1]+'</b>','street:show:'+i,'postIndex',`aria-label="查看${c[1]}" aria-pressed="${onCard===i}"`)).join('')}</div>
 ${tool('chev','street:step:1','下一张案例','flipStep',21)}
 </section>`
}
function streetAction(a,k){
 if(a==='step')moveCard(+k);
 else if(a==='show')moveCard(+k-onCard)
}
function moveCard(by){
 if(tab!=='home'||variant!=='C'||!by)return;
 const front=document.querySelector('.rackFront'),old=front?.querySelector('.journeyCard');
 if(!old)return;
 const dir=Math.sign(by),flight=-dir*42;
 front.querySelectorAll('.leaving').forEach(n=>n.remove());
 old.classList.add('leaving');old.querySelectorAll('[data-a]').forEach(b=>b.removeAttribute('data-a'));old.inert=true;old.setAttribute('aria-hidden','true');
 onCard=wrapCard(onCard+by);
 front.insertAdjacentHTML('afterbegin',printCard(onCard));
 const fresh=front.firstElementChild;
 if(!reduced.matches){
  const dx=old.style.getPropertyValue('--swipe')||'0px';
  const o=old.animate([{translate:dx+' 0',rotate:'0deg',opacity:1},{translate:flight+'% 10%',rotate:-dir*8+'deg',opacity:0}],{duration:315,easing:'cubic-bezier(.22,.69,.27,1)',fill:'forwards'});
  o.onfinish=()=>old.remove();
  fresh.animate([{opacity:.7,scale:'.92',translate:dir*9+'% -3%',rotate:dir*4+'deg'},{opacity:1,scale:1,translate:'0 0',rotate:'0deg'}],{duration:475,easing:'cubic-bezier(.21,.8,.26,1)'})
 }else old.remove();
 $$('.postIndex').forEach((n,i)=>n.setAttribute('aria-pressed',i===onCard));
 document.querySelector('.srCounter').textContent=num(onCard+1)+' / 05';
 bindStack()
}
function bindStack(){
 const card=main.querySelector('.journeyCard'),rack=main.querySelector('.rack');
 if(!card)return;
 rack.style.setProperty('--prev',cardInks[wrapCard(onCard-1)]);rack.style.setProperty('--next',cardInks[wrapCard(onCard+1)]);
 bindDrift(card);
 let active,dx=0,dragging=false;
 card.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary||e.target.closest('.cta'))return;
  active={x:e.clientX,y:e.clientY,id:e.pointerId};dx=0;dragging=false
 };
 card.onpointermove=((drift)=>e=>{
  if(!active||active.id!==e.pointerId){drift?.(e);return}
  dx=e.clientX-active.x;
  if(!dragging&&Math.abs(dx)<9)return;
  if(!dragging&&Math.abs(e.clientY-active.y)>Math.abs(dx)){active=null;return}
  if(!dragging){dragging=true;card.setPointerCapture(e.pointerId);card.classList.add('pulling')}
  if(!reduced.matches){card.style.setProperty('--swipe',Math.min(145,Math.max(dx,-145))+'px');card.style.setProperty('--tilt',(dx*.012)+'deg')}
 })(card.onpointermove);
 function release(e,cancel){
  if(!active||e.pointerId!==active.id)return;
  active=null;if(!dragging)return;
  dragging=false;swallowedUntil=performance.now()+360;
  card.classList.remove('pulling');
  if(!cancel&&Math.abs(dx)>Math.min(65,card.offsetWidth*.15)){moveCard(dx>0?-1:1)}
  else {card.style.removeProperty('--swipe');card.style.removeProperty('--tilt')}
 }
 card.onpointerup=e=>release(e,false);
 card.onpointercancel=e=>release(e,true);
 card.onlostpointercapture=e=>{if(e.target===card)release(e,true)};
}
