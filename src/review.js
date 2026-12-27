// A review produces a reusable decision memo. The alternatives change both the scope and its acceptance criteria.
const briefs=[
 ['book','电子书交付','新书发布前，哪些结果足够让编辑签字？','L1-02',[
 ['阅读方式','只读短篇','从头连续阅读，先保障顺读。','从开篇翻到结尾，不出现跳页或空白。','多章工具书','读者需要跳查，目录和顺读分别验收。','从目录跳到任意三章，再连续翻过章末，核对标题和顺序。'],
 ['排版目标','手机优先','选可重排版式，让用户控制字体。','将字号放大两档，在目标手机上看最长的表格与图片。','原版构图优先','保留固定版式，并提供小屏缩放。','在小屏检查缩放、阅读次序和关键标注可读性。'],
 ['分发范围','内部审稿','先发可撤回的受限试读链接。','用未获授权的账号确认不能访问，撤回后重新检查。','公开下载','明确发布版本、目录与适用阅读器。','换设备重新获取，确认封面、末章和版本与发布记录一致。']]],
 ['face','文件导出','用户什么时候能放心关掉导出窗口？','L2-02',[
 ['任务放在哪里做','只在当前页','离开可能中断，先提醒并提供取消。','关闭前提示未完成的工作，重新打开不能把中断误报为成功。','后台接手','接单后允许离开，书架保留原任务。','关闭页面再进入，应看见同一编号和最新结果。'],
 ['进度是否可信','只知已读章节','将“读入”与“制作完成”分开显示。','读入全部章节但仍在排版时，不能出现下载按钮。','拿到可用文件','展示下载，另验文件质量。','目标账号能打开文件，目录和章节逐条对应。'],
 ['结果暂不可用','只是查询超时','保留原编号，稍后再查。','中断一次查询后恢复，书架没有新增重复任务。','明确缺少封面','展示修复入口，允许补齐再提交。','缺封面时不自动重试，补齐后能生成新版本。']]],
 ['mind','知识库助教','回答到什么程度，可以给读者看？','L3-03',[
 ['资料更新','每周变化','优先检索有效版本，回答附出处。','同一个问题在规则更新后，应采用新生效版本。','长期稳定','用少量权威材料和标准回答验证效果。','换三种提问说法，核心结论与依据保持一致。'],
 ['访问范围','仅公开资料','限制取材于已发布的可引用内容。','未发布草稿不会出现在答案或引用里。','含私人笔记','先按账号隔离，再做检索和复用。','两个账号提出相同问题，不能相互读到私有资料。'],
 ['证据缺口','缺少用户条件','先询问决定结果的那一个条件。','面对不同会员等级，回答随有效权益变化。','两份材料矛盾','标出冲突，请负责人确认。','并列两处出处，不擅自对外承诺有争议的权益。']]],
 ['gate','音乐会员','怎样让一次支付只产生一次应得权益？','L4-05',[
 ['通知模式','同一订单重发','识别同一笔已确认交易，不重复开通。','重复通知三次，权益期限只增加一次。','两笔真实续费','按不同订单分别核实到账。','有效的两笔续费都生效，不能按用户去掉第二笔。'],
 ['付款与权益','付款已确认','对账后修复漏发的权益。','补发中途断开再恢复，最终仍只有一份应得权益。','暂时无法确认','保留待核对状态，避免重复扣费。','重新进入能看到原订单和查询入口。'],
 ['上线策略','先小范围试用','观察失败、重复开通和人工处理成本。','试用名单外不受影响，出现异常能暂停。','扩大使用范围','先设置异常告警和停用条件。','异常交易能定位到订单，有负责人接手并可暂停发放。']]]
];
const getPlan=()=>briefs[projectId-1],choice=i=>Number(S.work[projectId+'-'+i]||0);
briefs.push(['cover','咖啡自提','扣了钱却没有出单，如何让顾客拿到一杯、只付一次？','00',[
 ['确认付款','手机提示扣款','确认到账前显示「正在核实付款」，允许按原单查询。','先扣款、延迟商户通知。订单 A317 不能被标为失败，也不能引导顾客重复付款。','商家确认收款','核对订单号与金额后通知对应门店，等待门店确认。','模拟同一笔 24 元交易回调两次，只派一次单，接单前不显示制作中。'],
 ['门店接单','门店暂时断网','保留原订单号，重连后按原单补送，门店按单号去重。','让门店断网后再恢复。原单与补送同时到达，门店只打印一张 A317 小票。','门店已经接单','保留一份制作记录，用户刷新只更新进度。','门店接单后刷新顾客页三次，吧台仍只有一张小票，配方和取餐号一致。'],
 ['交给顾客','可以收到通知','吧台确认出杯后再叫号，店员交给顾客后核销。','让预计时间先到，咖啡还没做好时不发取餐通知。出杯后提醒一次，领取后不可再取。','顾客关闭了通知','让顾客在订单页查到实际出杯状态，凭取餐号领取。','关闭推送后重新打开订单，仍能查到 A317。核对配方后取餐，再次扫码不能重复领取。']
]]);
const products=[
 ['atlasbook','验收目录、排版和文件分发','读者会怎么读这本书？','阅读时更重要的是什么？','这次先交给谁？'],
 ['folder','判断何时能离开页面、下载成品','关掉页面，导出还会继续吗？','进度条到 100% 时，你能确认什么？','如果没拿到成品，系统知道原因吗？'],
 ['filebox','核查回答出处、隐私和证据','助教参考的资料多久更新？','它可以查阅哪些内容？','证据不够时，缺的是什么？'],
 ['wallet','核对重复扣款和会员有效期','两条付款通知属于几笔订单？','没开通会员，能确认钱已到账吗？','接下来要开放给谁？'],
 ['cover','避免重复扣款、重复出单','谁确认收到了这笔钱？','门店收到制作单了吗？','出杯后，顾客能收到提醒吗？']
];
const names=['电子书交付','文件导出','知识库助教','音乐会员','咖啡自提'];
const tips=[
 ['翻完一页就到下一页，和随时跳到指定章节，需要检查的入口不同。','固定画面能保留原构图，字号可调的正文更适合在小屏上读。','内部审稿要能撤销访问，公开下载要能认清版本。'],
 ['决定你能不能告诉用户「可以放心关闭」的，是谁接手了剩下的工作。','读完全部章节还可能在排版。现在能交给用户的到底是什么？','一时没收到回答和文件确实缺东西，需要给用户不同的下一步。'],
 ['资料改了，回答也要跟着变。先选你的知识来源。','公开资料可以共享。私人笔记还要检查每位读者的访问范围。','有些信息可以向用户补问，有些分歧必须回到资料负责人。'],
 ['通知数量和真实购买次数可能不同，先看原交易编号。','确定到账可以查漏发的权益。还在核实时，要保护用户免于重复付款。','上线范围越大，越要能快速发现和停止错误发放。'],
 ['手机扣款成功、商家收到交易结果、门店出小票，是三件不同的事。','门店暂时收不到单时，最容易在恢复网络后多做一杯。','通知有可能被关闭，真正要交付的是顾客点的那杯咖啡。']
];
briefs.push(['data','批量导入','100 条物料只有 98 条合格，怎样防止误报和重复入库？','L5-02',[
 ['生效规则','允许部分成功','展示每条真实结果，成功和失败分组。','在测试环境提交 B17，确认 98 条已保存、2 条被拒。按编号核对两条失败原因，保留已成功部分。','必须整批生效','有一条失败则整批撤销，分别显示检查与写入数量。','让两条检查失败。查询写入明细应为 0，新加入的 98 条都没有留下。'],
 ['回执归属','本批结果已确认','仅用当前批次的最终记录更新结果。','先收到 B17 的实际结果，再让 B16 的成功通知晚到。核对 B17 的各项数量均保持不变。','本批结果暂时未知','保留原编号、更新时间和查询入口，避免二次提交。','断开查询，再恢复。确认期间无成功或失败断言，重查找回 B17，没有产生 B18。'],
 ['重新提交','支持按失败行重试','只有已确认部分成功且服务支持时，才可单独处理失败行。','如果本批已保留 98 条，修正另两条再查 100 个唯一编号。整批撤销或结果未知时不能开放局部重试。','只支持整批处理','展示错误明细，先查原批是否已生效。','已写入部分未核准去重方式前不得整批重传。确认整批已回退后，修正错误再提交并核对明细。']
]]);
products.push(['data','核查 98 条成功、2 条失败的回执','一条物料不合格，其他行能先入库吗？','拿到了当前批次的最终结果吗？','处理服务可以只重试失败的行吗？']);
names.push('批量导入');
tips.push(['先问清业务规则。检查通过与实际写入可能是两个数字。','通知可能晚到，核对批次号和处理阶段后才能承诺结果。','界面上写着重试两条，服务也要能做到。']);
const labelPairs={
 '1-0':['从头读完一篇','按目录查不同章节'],'1-1':['在手机上调整字号','保持原有图文构图'],'1-2':['内部编辑审稿','所有人公开下载'],
 '2-0':['不会，必须留在页面','会，后台已经接手'],'2-1':['全部章节已读入','成品已经可以下载'],'2-2':['暂时没查到进度','确定缺少封面'],
 '4-0':['同一笔订单通知两次','两个独立的续费订单'],'4-1':['能，已核实到账','还不能确定'],'4-2':['少数试用用户','更多正式用户'],
 '5-0':['只有手机提示扣款','商家也确认了到账'],'5-1':['断网了，还没确认','已经收到并接单']
};
function conditions(i){
 const list=getPlan()[4][i],idx=choice(i)*3;
 return {label:list[0],options:labelPairs[projectId+'-'+i]||[list[1],list[4]],goal:list[2+idx],test:list[3+idx]}
}
function memo(){
 const [,name,why,,list]=getPlan(),hint=S.work['memo'+projectId]?.trim()||'';
 return '# '+name+' · 验收清单\n\n'+why+'\n\n'+(list.some((_,i)=>S.work[projectId+'-'+i]===undefined)?'含示例条件，实施前请先确认。\n\n':'')+'请按下面的条件实现功能，并逐项提供操作过程、实际结果和可核对的证据。没有实测的项目请标为待验证。\n\n'+list.map((_,i)=>{const {label,options,goal,test}=conditions(i);return '## '+(i+1)+'. '+label+' · '+options[choice(i)]+'\n\n'+goal+'\n\n'+proofText(i,test)}).join('\n\n')+(hint?'\n\n我的补充\n\n'+hint:'')
}
function projectMenu(){
 const items=[5,6,2,3,4,1];
 return `<section class="folio projectMenu"><div class="projectIntro">
 ${productMark('做一份验收清单')}<h1>交付前，<br>到底要测什么？</h1>
 <p>选一个功能，回答 3 个问题。把验收清单交给 AI 或开发者，要求对方逐项提供实测证据。</p>
 <div class="clipArt">${mascot('folder')}</div>
 </div><div class="projectPick"><div class="edges"><h2>选一个要验收的功能</h2>${B('看咖啡验收清单'+icon('diagonal',14),'project:5:result','txtLink')}</div>
 ${items.map(n=>{const [fig,desc]=products[n-1];return B(`<span class="projectArt">${projectArt(n)}</span><span><b>${names[n-1]}</b><small>${desc}</small></span>${icon('arrow',20)}`,'project:'+n,'projectItem')}).join('')}
 </div></section>`
}
function briefLine(i){
 const {goal,test}=conditions(i);
 if(S.work[projectId+'-'+i]===undefined)return `<div class="pendingRule">${icon('savebox',24)}<span>选一个条件，查看怎么测。</span></div>`;
 return `<div class="whatToDo"><small>功能要做到</small><h3>${goal}</h3><small>你可以这样测</small><p>${test}</p></div>`
}
function projectForm(i){
 const [fig]=products[projectId-1],{options,label}=conditions(i);
 const selected=S.work[projectId+'-'+i],editing=location.hash.endsWith('/change');
 return `<section class="folio formFlow"><div class="labhead">${B(icon('back',16)+'换个项目','nav:projects','txtLink')}<span>${names[projectId-1]}　/　生成验收清单</span></div>
 <div class="questions">
 <div class="currentQ"><div class="edges stepOut">${productMark(label)}<span>第 ${i+1} 题，共 3 题</span></div>
 <div class="qTrack">${[0,1,2].map(k=>`<i class="${k<=i?'passed':''}"></i>`).join('')}</div>
 <h1>${products[projectId-1][i+2]}</h1><p>${tips[projectId-1][i]}</p>
 <div class="options">${options.map((s,j)=>B(`<i>${icon('check',15)}</i>${s}`,'choose:'+i+':'+j,'opt',`aria-pressed="${selected===j}"`)).join('')}</div></div>
 <div class="instant tint${projectId%5}"><div class="edges"><div><small>验收清单　/　${num(i+1)}</small><h2>${names[projectId-1]}</h2></div><span class="miniPrint">${projectArt(projectId)}</span></div><div id="sampleRule" aria-live="polite">${briefLine(i)}</div></div>
 <div class="formButtons">${editing?'<small>已自动保存</small>':i?B(icon('back',16)+'上一题','project:'+projectId+':'+i,'txtLink'):''}${B((editing?'查看更新后的清单':i===2?'查看验收清单':'下一题')+icon('arrow',18),'build:next','cta','id="nextItem" '+(selected===undefined?'disabled':''))}</div>
 </div></section>`
}
function setCondition(i,j,item){
 S.work[projectId+'-'+i]=j;save();
 [...item.parentNode.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===j?'true':'false'));
 $('sampleRule').innerHTML=briefLine(i);slideIn($('sampleRule'),j?1:-1);$('nextItem').disabled=false
}
function projectOutput(){
 const [,name,,id,list]=getPlan(),isExample=list.some((_,i)=>S.work[projectId+'-'+i]===undefined);
 const first=list.findIndex((_,i)=>S.work[projectId+'-'+i]===undefined);
 return `<section class="folio outputPage"><div class="labhead">${B(icon('back',16)+'全部清单','nav:projects','txtLink')}<span>${isExample?'含示例条件，可修改':'按你的选择生成'} · 自动保存</span></div>
 <div class="deliver"><div class="deliverIntro"><div class="proofSeal">${illustration("seal")}</div>${productMark('把要求交给 AI')}<h1>${name}<br>验收清单</h1>
 <p>${isExample?'未选择的条件用了示例值。点「修改」换成你的条件。模拟结果不能证明项目通过，请在实际项目中逐项核验。':'按清单试一次，在每项下面记录实测结果。导出的文档会保留你的记录和依据。'}</p>
 <div class="sendPlan">${B(icon('copy',18)+'复制给 AI','copyPlan','cta')}${B(icon('down',17)+'导出文档','plan','softAction')}</div>
 ${B((isExample?'按我的项目调整':'重新选择条件')+icon('arrow',16),'project:'+projectId+':'+(first<0?1:first+1),'txtLink')}
 </div>
 <article class="finishedTicket"><div class="edges"><b>${name}</b><span id="progressProof" aria-live="polite">${proofCount()}</span></div>
 ${list.map((_,i)=>{const {label,options,goal,test}=conditions(i);return `<section class="inspectItem"><div class="edges"><small>${num(i+1)}　${label} · ${options[choice(i)]}</small>${B(icon('edit',15)+'修改','editCheck:'+projectId+':'+(i+1),'txtLink')}</div><h3>${goal}</h3><p>${test}</p>${recordTest(i)}</section>`}).join('')}
 <textarea aria-label="我的补充" id="memo" placeholder="补充项目要求（选填，自动保存）">${esc(S.work['memo'+projectId])}</textarea>
 </article></div>
 <div class="zoomOut"><span>想弄清这些要求背后的原理？</span>${id==='L2-02'?compactLink('看导出任务的不同情况','lesson:'+id):compactLink('查看相关案例','atlas:goto:'+id+'~0')}</div></section>`
}
function review(){
 const [where,id,k]=location.hash.slice(1).split('/');
 if(where!=='project'||!briefs[+id-1])return projectMenu();
 if(k==='result')return projectOutput();
 return projectForm(/^[1-3]$/.test(k)?+k-1:0)
}
function builderAction(which){
 if(which!=='next')return;
 if(location.hash.endsWith('/change'))return go('project/'+projectId+'/result');
 const i=+(location.hash.split('/')[2]||1);
 go('project/'+projectId+'/'+(i>=3?'result':i+1))
}

// Records are keyed by project, criterion and selected condition.
const proofKey=(i,k)=>k+projectId+'-'+i+'-'+choice(i);
const validProof=(k,v)=>/^rating[1-6]-[0-2]-[01]$/.test(k)&&[0,1,2].includes(v)||/^proof[1-6]-[0-2]-[01]$/.test(k)&&typeof v==='string';
const marks=['待验证','符合','不符合'];
const markAt=i=>S.work[proofKey(i,'rating')]||0;
const proofAt=i=>S.work[proofKey(i,'proof')]||'';
const proofCount=()=>{
 const m=[0,1,2].map(markAt),n=m.filter(Boolean).length,f=m.filter(v=>v===2).length;
 return n?'已记录 '+n+' / 3 项'+(f?' · '+f+' 项不符合':''):'待验证　/　03 项'
};
function recordTest(i){
 const name=conditions(i).label;
 return `<details class="testRecord" data-status="${markAt(i)}"><summary>${icon('edit',15)}记录实测结果<span>${marks[markAt(i)]} ${icon('chev',14)}</span></summary>
 <div class="markRow" role="group" aria-label="${name}的实测结果">${marks.map((s,j)=>B(s,'pine:proof:'+i,'',`aria-pressed="${markAt(i)===j}" data-value="${j}"`)).join('')}</div>
 <textarea rows="2" data-proof="${proofKey(i,'proof')}" aria-label="${name}的实测依据" placeholder="实际观察到什么？可填操作记录或证据链接。">${esc(proofAt(i))}</textarea></details>`
}
function rateTest(i,item){
 const val=Number(item.dataset.value);S.work[proofKey(i,'rating')]=val;save();
 const row=item.closest('.testRecord');row.dataset.status=val;
 row.querySelector('summary span').innerHTML=marks[val]+icon('chev',14);
 row.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===item));
 $('progressProof').textContent=proofCount();
 if(val&&!reduced.matches){
  const seal=row.querySelector('summary span');
  seal.animate([{scale:1.85,opacity:.05},{scale:.92,opacity:1,offset:.61},{scale:1}],{duration:330,easing:motionCurve});
  document.querySelector('.proofSeal img')?.animate([{translate:'0 -10px'},{translate:'0 6px',offset:.55},{translate:'0 0'}],{duration:325,easing:'ease-out'})
 }
}
function proofText(i,test){
 return '- ['+(markAt(i)===1?'x':' ')+'] '+test+'\n\n我的实测记录　'+marks[markAt(i)]+(proofAt(i).trim()?'\n\n依据　'+proofAt(i).trim():'')
}
