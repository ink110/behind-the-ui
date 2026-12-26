// Original screen-printed illustrations. Every stop, stamp and flashcard uses
// the same drawing of the object. Enlarging the map opens the three camera views.
const swatches=['#9dcef4','#ff9e80','#9bdbbc','#c8b3ec','#ffcf59','#91d7d5'];
const objectArt=(()=>{
 const k='#322338',r='#fa5432',c='#fff1cc',y='#ffd051',b='#325499',p='#fb9686',m='#308673',a='#91c9eb',w='#fff8e3',d='#953637';
 const rec=(x,t,width,h,col,rx=7)=>`<rect x="${x}" y="${t}" width="${width}" height="${h}" rx="${rx}" fill="${col}"/>`,
 round=(x,t,size,col,attr='')=>`<circle cx="${x}" cy="${t}" r="${size}" fill="${col}" ${attr}/>`,
 path=(s,col='none',extra='')=>`<path d="${s}" fill="${col}" ${extra}/>`,
 thin=(s,col=k,n=3)=>path(s,'none',`stroke="${col}" stroke-width="${n}"`),
 group=(s,move='',cl='')=>`<g transform="${move}" class="${cl}">${s}</g>`,
 star=(x,t,size=1,fill=y)=>group(path('M0-19L6-7 19-5 10 5 12 18 0 11-12 18-10 5-19-5-6-7Z',fill),'translate('+x+' '+t+') scale('+size+')'),
 face=(x,t,size=1)=>group(round(-10,-3,3,k)+round(10,-3,3,k)+thin('M-5 6Q0 11 5 6',k,3),'translate('+x+' '+t+') scale('+size+')'),
 tab=(x,t,v,bg=c)=>group(rec(0,0,114,86,bg,9)+thin('M1 23H113',k,4)+multi(3,i=>round(13+i*11,12,2,[r,y,m][i],'stroke-width="2"'))+v,'translate('+x+' '+t+')'),
 paper=(col=c)=>rec(39,25,117,121,col,6)+thin('M58 48H119M58 65H138M58 82H138M58 99H96',k,5),
 lens=group(path('M111 96L123 84 176 137Q187 148 172 157Q166 160 158 153Z',r)+thin('M143 115L154 127',w,3)+round(92,72,52,m)+round(92,72,42,a)+thin('M63 66Q67 47 82 45M94 42h4',w,6),'','lensMove'),
 sheet=(col,code,ic)=>rec(22,36,156,104,k,11)+rec(22,29,156,104,col,11)+ic+`<text x="38" y="116" style="font:900 18px Arial,sans-serif;fill:${code};stroke:none">PASS</text>`,
 arch=path('M28 64V38Q29 27 40 27H84L98 44H162Q174 44 174 53V134H28Z',b)+rec(40,47,120,74,w,5)+rec(36,56,129,75,p,4)+path('M18 68H184L170 143H31Z',y)+thin('M42 85H98M44 101H78',k,5),
 pencil=group(rec(0,0,22,105,y,4)+rec(0,-4,22,22,r,5)+path('M0 104L11 127 22 104Z',c)+thin('M11 25V100',d,3)+thin('M0 24H22',k,4)+path('M9 122L11 127 13 122Z',k),'translate(160 17) rotate(25)'),
 check=(x,t)=>group(round(0,0,29,m)+thin('M-14 0L-5 10 14-12',w,7),'translate('+x+' '+t+')'),
 house=rec(35,65,130,78,c,2)+rec(56,85,40,58,b,2)+rec(111,86,34,31,a,1)+thin('M128 87V116M112 102H143')+round(84,116,2,y)+path('M23 57L39 29H160L177 57Z',r)+multi(6,i=>path(`M${23+i*25.7} 57h25.7v9a12.85 12.85 0 0 1-25.7 0Z`,i%2?w:r))+thin('M24 145H175',k,7),
 bubble=(x,t,col,fl=false)=>group(path('M0 12Q0 0 12 0H94Q105 0 105 12V47Q105 59 93 59H34L14 74V59Q0 59 0 47Z',col)+multi(5,i=>{let h=[10,20,34,16,8][i];return thin(`M${25+i*14} ${29-h/2}v${h}`,col===b?w:k,6)}),'translate('+x+' '+t+')'+(fl?' scale(-1 1)':'')),
 reel=(x,t)=>round(x,t,22,c)+round(x,t,10,k)+multi(6,i=>group(thin('M0-11V-15',k,4),'translate('+x+' '+t+') rotate('+i*60+')')),
 camera=rec(21,44,158,99,r,14)+rec(41,32,25,12,y,3)+path('M75 44L86 26H121L133 44Z',c)+rec(22,68,156,38,w,1)+round(101,90,42,k)+round(101,90,33,a)+round(101,90,19,b)+round(91,79,8,c,'stroke="none"')+rec(139,51,24,10,y,2),
 disc=round(100,82,69,k)+multi(4,i=>round(100,82,38+i*7,'none','stroke="#806484" stroke-width="1.8"'))+round(100,82,31,y)+star(100,82,1.1,r)+round(100,82,3,k);
 const art={
  mobile:rec(54,14,94,146,k,16)+rec(49,8,94,146,r,16)+rec(57,23,78,107,c,8)+thin('M84 16H108')+round(96,142,6,c)+rec(66,102,60,15,y,7)+path('M75 47H112L108 86H79Z',b)+path('M71 47H116L113 39H75Z',r)+star(94,67,.72),
  printer:rec(27,52,146,73,b,12)+rec(42,31,116,40,k,6)+rec(51,14,98,50,w,2)+rec(24,64,152,65,r,11)+rec(43,91,114,17,k,7)+round(155,78,5,y)+path('M56 99H147L135 151 121 144 108 151 95 144 82 151 69 144 48 151Z',c)+thin('M74 113H128M70 126H99',k,4)+thin('M68 30H131M68 44H109'),
  tap:sheet(r,k,rec(23,49,154,20,k,0)+rec(38,77,27,17,y,3)+round(138,98,23,c)+path('M134 83L126 83 138 98H128M144 83L138 98H148M128 105H148M138 98V114'))+star(166,32,.86),
  cafe:house,
  machine:rec(29,27,143,115,r,12)+rec(45,65,110,73,b,2)+rec(20,23,160,43,c,9)+round(47,44,9,y)+round(148,44,9,m)+rec(73,33,46,19,k,5)+thin('M81 42H109',y)+rec(73,66,52,12,k,2)+thin('M98 78V91',r,6)+round(126,108,12,y)+path('M69 93H122L119 122Q98 142 73 122Z',w)+rec(21,132,160,16,y,5),
  takeaway:path('M56 42H143L134 145Q99 154 67 145Z',c)+path('M59 65H141L136 122H63Z',r)+rec(49,30,101,17,k,5)+rec(56,17,87,15,w,5)+star(100,93,1.21)+thin('M43 61L22 46M37 84H15M154 84H177M157 61L177 47'),
  draft:paper()+pencil+star(64,123,.65,r),
  window:group(tab(24,20,rec(11,33,36,42,y,3)+thin('M60 37H98M60 49H89M60 61H75',k,5))+path('M82 55L140 81 119 88 134 112 121 121 106 96 92 114Z',r),'translate(-2 3) scale(1.16)'),
  hot:multi(5,i=>thin(`M${61+i*20} 17V151 M33 ${45+i*20}H168`,k,8))+rec(44,26,113,116,r,13)+rec(58,40,85,87,c,9)+path('M111 47L76 90H99L87 119 126 76H102Z',y),
  approval:rec(43,22,115,132,m)+rec(51,30,99,113,w,2)+rec(75,15,52,22,y,5)+multi(3,i=>thin(`M62 ${58+i*28}l5 5 11-12M89 ${58+i*28}H128`,k,5))+check(142,119),
  waveform:group(rec(18,29,164,115,k,11)+rec(17,21,164,115,r,11)+rec(31,37,137,77,w,9)+rec(32,50,135,38,b,2)+reel(66,70)+reel(134,70)+path('M51 135L60 107H139L148 135Z',y)+thin('M72 121H127',k,5),'rotate(4 100 80)'),
  chat:bubble(24,21,c)+bubble(180,74,b,true),
  data:multi(3,i=>group(path('M42 36C42 7 158 7 158 36V66C158 94 42 94 42 66Z',[b,m,r][i])+path('M42 36C42 9 158 9 158 36C158 62 42 62 42 36Z',i?c:y)+round(63,63,4,w)+thin('M126 63L143 60',c,4),'translate(0 '+i*33+')')),
  bell:round(99,136,15,r)+round(99,33,14,r)+path('M40 115Q53 99 55 75C59 17 140 17 145 75Q148 98 160 115Z',y)+rec(34,112,132,20,c,10)+thin('M73 71Q75 53 89 52',w,7)+thin('M42 28L55 44M22 61L41 66M155 43L170 26M161 65L182 55',k,6),
  speaker:rec(27,65,39,53,y,6)+path('M60 65L124 27V143L60 117Z',r)+rec(115,23,19,124,c,9)+path('M34 117H59L67 150H44Z',b)+thin('M148 67Q166 84 148 102M164 46Q194 84 164 123',k,7),
  gallery:group(rec(30,22,118,103,r),'rotate(-13 89 74)')+group(rec(44,34,119,106,c)+rec(54,43,98,75,a,3)+round(128,63,11,y)+path('M56 114L85 68 111 95 130 81 150 114Z',m),'rotate(8 103 87)'),
  album:camera,optic:lens+star(150,36,.91)+star(34,121,.55,c),
  model:round(100,18,10,y)+thin('M100 27V48',k,7)+rec(24,64,152,46,r,14)+rec(36,40,128,100,c,24)+rec(48,59,104,52,b,20)+round(76,85,9,c)+round(124,85,9,c)+thin('M89 121Q100 132 111 121',k,4),
  reports:rec(29,22,142,121,c,11)+multi(3,i=>rec(48+i*37,98-i*19,24,27+i*19,[r,y,m][i],3))+thin('M49 79L79 56 99 62 136 39M116 40L136 39 134 53',b,6),
  archive:arch,
  reading:path('M100 48Q54 19 20 37V133Q61 121 100 146Q133 122 180 133V37Q132 25 100 48Z',b)+path('M100 41Q59 11 27 25V120Q57 109 100 135Q131 108 173 120V25Q139 11 100 41Z',c)+thin('M100 44V132M40 51Q65 47 85 60M40 68Q65 64 85 77M40 85Q65 81 85 94M116 83Q137 74 159 76M116 99Q133 90 159 92',k,4)+path('M127 30V69L140 59 151 66V23Z',r),
  crate:path('M29 51L98 18 171 50V124L101 154 29 125Z',y)+path('M101 83L171 50V124L101 154Z',r)+path('M29 51L98 18 171 50 101 83Z',c)+path('M59 37L82 26 152 58V93L130 105V70Z',p)+thin('M48 104L75 116M49 91L67 99',k,5),
  ride:rec(30,90,25,50,k,6)+rec(146,90,25,50,k,6)+path('M26 85L42 43Q47 32 68 32H132Q152 32 157 43L174 85V124H26Z',y)+path('M41 78L56 43H144L159 78Z',a)+thin('M76 51L62 69M94 51L80 69',w,5)+rec(18,109,164,17,r,6)+round(48,95,10,c)+round(152,95,10,c)+thin('M82 95H118',k,7),
  movie:rec(29,57,142,90,b,9)+group(rec(29,37,142,23,w,4)+multi(4,i=>thin('M'+(38+i*34)+' 57l16-17',k,10)),'rotate(-12 29 57)')+path('M85 76L126 100 85 127Z',y),
  keylock:path('M58 80V54C58 2 143 2 143 54V82H123V54C123 25 78 25 78 54V80Z',w)+rec(41,69,118,79,y,12)+round(100,100,12,k)+rec(95,105,10,22,k,3)+star(155,45,.8,r),
  agents:multi(3,i=>group(round(0,0,30,[c,r,y][i])+face(0,-3,.81),'translate('+[55,144,100][i]+' '+[94,94,53][i]+')'))+thin('M74 127Q100 149 126 127M36 51L43 36M159 35L167 50',k,6),
  crystal:group(round(0,0,55,a)+star(-7,4,1.52)+thin('M-41-13Q-32-34-15-37',w,7)+star(50,-46,.7,r),'translate(97 75)')+path('M51 122H145L163 147H32Z',b)+rec(48,114,103,16,r,6),
  calendar:rec(35,32,134,117,k)+rec(30,26,134,117,w)+rec(30,25,134,37,r)+multi(3,i=>rec(51+40*i,15,12,26,c,6))+star(97,100,1.4)+thin('M48 81H61M48 101H61M48 121H61M134 81H148M134 101H148M134 121H148'),
  wallet:disc,folder:paper()+pencil,spiral:rec(48,19,113,132,b,12)+rec(43,13,113,132,r,12)+star(103,76,1.53)+multi(6,i=>rec(34,25+18*i,22,8,c,4))+thin('M78 119H130',k,5),
  fiches:group(rec(39,35,130,99,y),'rotate(18 100 85)')+group(rec(32,36,130,99,r),'rotate(4 100 85)')+group(rec(28,37,130,99,c)+star(93,86,1.61),'rotate(-12 100 85)'),
  seal:rec(30,107,140,32,b)+rec(40,97,120,18,y)+path('M78 97V73C35 26 81 17 100 17S165 26 122 73V97Z',r)+thin('M82 41H92',w,6)+thin('M35 149H164',d,5)
 };
 return art
})();

const artKeys={tiles:'optic',cover:'takeaway',atlasbook:'reading',filebox:'archive',player:'waveform',face:'window',cpu:'hot',store:'data',graph:'reports',mind:'model',team:'agents',book:'reading',gate:'keylock',files:'archive'};
function stampArt(name,cl='',weight=5){
 const shape=objectArt[artKeys[name]||name];
 if(!shape)throw Error('Unknown illustration '+name);
 return `<g class="${cl}" fill="none" stroke="${ink}" stroke-width="${weight}" stroke-linejoin="round" stroke-linecap="round">${shape}</g>`
}
const blockPrint=(name,rot=0)=>`<g transform="rotate(${rot} 100 85)">${stampArt(name,'inkBlock')}</g>`;
const uriFor=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg).replaceAll("'","%27");
const cutCache=new Map();
function cut(name){
 if(!cutCache.has(name))cutCache.set(name,uriFor(plate(blockPrint(name,-7),'','0 0 200 170')));
 return cutCache.get(name)
}
const illustration=(name,alt='',cl='')=>`<img draggable="false" class="objectPhoto ${cl}" src="${cut(name)}" alt="${alt}">`;
function starField(k){
 return `<g class="skyPlane"><path fill="${swatches[k%6]}" d="M-40-50H640V510H-40Z"/>${multi(18,n=>`<path d="M300 230L300-243 369-243Z" fill="#fff4cf" opacity=".34" transform="rotate(${n*20} 300 230)"/>`)}</g>`
}
function parcel(name,color=0,rot=-8){
 return plate(`${starField(color)}<g class="barista"><g transform="translate(46 13) scale(2.54)">${blockPrint(name,rot)}</g></g>
 <g class="ledge">${bright(78,104,1.4)}${bright(118,67,.7)}${bright(513,314,1.5)}${bright(486,356,.65)}${bright(503,100,.9)}</g>`,'','0 0 600 460')
}
// A series of three desk scenes. Keep the same skyline, hat and apron.
function mascot(name){
 const source=counterCat('start'),editor=name==='editor',lens=name==='tiles',diary=name==='spiral',hat=editor?'#7952b0':lens?'#325499':diary?'#258979':'#f45232';
 const scene=source.slice(0,source.indexOf('<g fill="#862d2b"')).replaceAll('#f45232',hat).replaceAll('#ca3b2b',editor?'#4f328e':lens?'#293870':diary?'#105a56':'#ca3b2b');
 const left=editor?'archive':lens?'reading':diary?'fiches':'seal';
 return scene+`<g fill="#86302c" opacity=".85"><ellipse cx="145" cy="407" rx="103" ry="13"/><ellipse cx="445" cy="413" rx="104" ry="13"/></g>
 <g transform="translate(46 249) scale(1.06 1.08)">${blockPrint(left,-5)}</g>
 <g class="deskProp"><g transform="translate(325 228) scale(1.22)">${blockPrint(editor?'model':lens?'optic':diary?'spiral':'approval',lens?-10:9)}</g></g>
 </g>${bright(143,198,1.44)}${bright(96,232,.7)}${bright(534,263,.92)}</svg>`
}
const projectArt=n=>n===6?parcel('data',2):n===2?parcel('crate',3):pressPrint([0,4,0,2,3,0][n]);
const coverAssets={'L5-01':'agents','L5-02':'crate','L5-03':'optic','L5-04':'movie','00B':'album','L1-01':'draft','L2-01':'ride','L2-03':'movie','L3-01':'archive','L3-02':'calendar','L3-04':'crystal','L4-01':'speaker','L4-02':'gallery','L4-03':'model','L4-04':'reports'};
function courseCover(c){
 const n=cardData.findIndex(t=>t[0]===c.id),i=L.indexOf(c);
 if(n>=0)return pressPrint(n);
 return parcel(coverAssets[c.id],(i*7+1)%6,i%2?6:-6)
}
function caseShelf(){
 return `<section class="fullShelf"><div class="edges"><h2>全部案例 <small>${num(L.length)}</small></h2>${B(icon('stack',15)+' 情境推演','desk:practice','txtLink')}</div>
 <div class="parcelGrid">${L.map((c,i)=>B(`<span class="miniPrint">${courseCover(c)}</span><span class="belowPrint"><small>${c.id}　/　${J[c.id].name}</small><b>${J[c.id].title}</b>${Number.isInteger(S.map[c.id])?'<em>继续第 '+(S.map[c.id]+1)+' 步</em>':''}</span>`,'atlas:goto:'+c.id,'parcel')).join('')}</div></section>`
}
function chapterBanner(name,label,title,sub,content){
 return `<div class="readingBanner ${name}"><div class="copyStripe">${productMark(label)}<h1>${title}</h1><p>${sub}</p>${content}</div><div class="artStripe">${mascot(name)}</div></div>`
}
function pictureCard(t){
 const {c,j,i,s}=usage(t);
 return `<span class="cardPicture">${parcel(s[0],(i+level(c))%6,i%2?7:-7)}</span>`
}
function chapterLayer(name,i){
 const col=['#ffba6a','#91bdf0','#9ed8b3'][i],c=artKeys[name]||name;
 return uriFor(plate(`<g stroke="${ink}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">
 <g transform="translate(12 7)"><path fill="${ink}" d="M7 91L171 24Q183 20 206 26L360 79V100L184 174Q175 178 158 171L6 112Z"/>
 <path fill="${col}" d="M7 91L174 27Q182 25 199 29L360 80V94L183 165Q175 169 160 163L6 107Z"/>
 <path fill="#fff0cc" d="M7 87Q4 80 17 76L166 17Q178 12 193 16L349 68Q366 75 352 82L191 149Q177 155 160 149L17 96Q8 93 7 87Z"/>
 <path d="M40 83L173 32 322 79 183 136Z" fill="${col}" stroke-width="2"/>
 <path d="M29 98L59 109M66 111L76 115M279 119L339 95" stroke-width="3"/>
 <g transform="translate(106 -1) scale(.78 .78)">${stampArt(c,'',6)}</g>
 </g></g>`,'','0 0 390 194'))
}

function landscape(){
 return `<svg viewBox="0 0 960 340" preserveAspectRatio="none"><path d="M0 257Q195 226 473 246T960 232V340H0Z" fill="#70acc9"/><path d="M0 273Q182 252 477 266T960 245" stroke="#f9eed4" stroke-width="7" fill="none"/>
 <path d="M0 291L75 264L101 277L221 258Q276 284 440 324L501 348H0Z" fill="#276f6d"/><path fill="#1d5354" d="M962 230L915 215L853 265L790 261L665 321H552L532 340H960Z"/>
 <path fill="#ffdb70" d="M384 252A115 115 0 0 1 614 251Z"/>
 <path d="M100 183Q184 180 214 182M637 156Q752 147 838 153M393 203H536M88 236H245M614 230H711" stroke="#fff1ce" stroke-width="10" stroke-linecap="round"/>
 <path d="M445 125q21-12 39 11q15-26 36-17M558 83q15-12 24 4q12-20 28-8" stroke="#332338" stroke-width="4" fill="none" stroke-linecap="round"/>
 <g fill="#ffbc81" stroke="#443042" stroke-width="3"><path d="M62 277V208L99 177 130 208V288Z"/><path d="M874 269V211L909 182 943 214V277Z"/><path fill="#ea593a" d="M50 213L99 171 139 213ZM861 216L908 179 952 216Z"/></g>
 <path stroke="#fff3d1" stroke-linecap="round" d="M296 280h79m43 9h67m145-15h104m-224 19h34" stroke-width="4"/></svg>`
}
