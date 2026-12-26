// Ink's approved long-pile motion component. Load the original expression textures on demand.
function mountPlush(root,signal){
 const toy=root.querySelector('.ink-toy'),screen=toy.querySelector('canvas');
 const ctx=screen.getContext('2d'),W=624,H=690,ox=56,oy=169,ground=oy+475,center=ox+256;
 const quiet=matchMedia('(prefers-reduced-motion: reduce)');
 const atlas=/*INKATLAS*/;
 const image=src=>{const img=new Image();img.src='data:image/webp;base64,'+src;return img};
 const sprites=atlas.map(image);
 const make=(w=512,h=512)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:true})};
 const sat=x=>x<0?0:x>1?1:x,lerp=(a,b,t)=>a+(b-a)*t,sq=x=>x*x;
 function smooth(a,b,t){let z=sat((t-a)/(b-a));return z*z*(3-2*z)}
 const O=make(),C=make(),S=make(),B=make(),whites=make(),shadow=make(),face=make();
 let texture,started=false,needPlay=false;
 const iris=[{x:254.1,y:232.75,rx:22.21,ry:28.12,angle:.138,ex:230.6,ey:257.1,tilt:.236},
             {x:337.35,y:225.46,rx:21.46,ry:27.55,angle:-.104,ex:322.1,ey:253.2,tilt:.047}];
 // Each pupil rides on a small convex section of the corresponding wool eyeball.
 function eyes(){
  const field=O.getImageData(0,0,512,512),map=field.data,fixed=new Uint8ClampedArray(map);
  for(let side=0;side<2;side++){
   const eye=iris[side],co=Math.cos(eye.angle),sn=Math.sin(eye.angle);
   const disc=make(74,90),pixels=disc.createImageData(74,90),m=pixels.data;
   const L=Math.floor(eye.x)-37,T=Math.floor(eye.y)-45;
   eye.left=L-eye.x;eye.top=T-eye.y;
   for(let j=0;j<90;j++)for(let i=0;i<74;i++){
    const u=L+i,v=T+j,dx=u+.5-eye.x,dy=v+.5-eye.y;
    const px=(dx*co+dy*sn)/eye.rx,py=(dy*co-dx*sn)/eye.ry,r=Math.sqrt(px*px+py*py);
    if(r>1.49)continue;
    const k=(v*512+u)*4,ki=(i+j*74)*4;
    const maskL=side?1:1-smooth(276.3,279,u);
    const maskT=smooth(side?191:194,side?197:201,v);
    const edge=side?1-smooth(1,1.27,r)*smooth(350,361,u):1;
    let cover=maskL*maskT*edge*(1-smooth(1.18,1.43,r));
    if(r>1.108&&fixed[k]<111)cover=0;
    const sx=side?u-28:u-31,sy=v+27;
    const idx=4*(sx+sy*512),sample=fixed[idx];
    const tex=sample>166&&fixed[idx+4]>166&&fixed[idx-4]>166?Math.max(-9,Math.min(9,(sample-(fixed[idx+4]+fixed[idx-4]+fixed[idx+2048]+fixed[idx-2048])*.25)*1.51)):0;
    const light=(side?229-.49*dx-.245*dy-.0033*dx*dx:224-.756*dx-.35*dy-.005*dx*dx)+tex;
    const base=[light,light-7.1,light-6.4+dy*.112];
    const alpha=1-smooth(.938,1.062,r);
    for(let chan=0;chan<3;chan++){
      map[k+chan]=lerp(fixed[k+chan],base[chan],cover);
      m[ki+chan]=lerp(fixed[k+chan],16+chan*2,smooth(.896,1.032,r));
    }
    m[ki+3]=255*alpha;
   }
   disc.putImageData(pixels,0,0);eye.disc=disc.canvas;
  }
  shadeThread(field);whites.putImageData(field,0,0);
 }
 // Preserve the original groom down to the individual flyaway tips.
 // Separate fur coverage from the soft studio shadow so only the body leaves the ground.
 // Select yarn pigment after extracting coverage. Keep the shared Ink surface maps
 // intact so only this library changes color. Neutral fibers and irises stay neutral.
 const threadStops=[[0,36,14,24],[28,80,24,28],[52,142,31,26],[78,194,47,29],[108,228,73,40],[134,250,104,61],[164,255,146,96],[203,255,196,151],[255,255,251,235]];
 const threadLut=Array.from({length:256},(_,tone)=>{
  const i=threadStops.findIndex(s=>s[0]>=tone),lo=threadStops[Math.max(0,i-1)],hi=threadStops[i];
  return [1,2,3].map(c=>lerp(lo[c],hi[c],(tone-lo[0])/(hi[0]-lo[0]||1)))
 });
 function shadeThread(layer){
  const data=layer.data;
  for(let i=0;i<data.length;i+=4){
   const r=data[i],g=data[i+1],b=data[i+2];
   if(!data[i+3]||b-r<4||b-g<2)continue;
   // A cool reflected edge below the eyes is shadow, not dyed wool.
   const strength=smooth(.085,.69,(b-r)/b);
   const white=r*.79+g*.17+b*.04;
   const yarn=threadLut[Math.round(.20*r+.48*g+.32*b)];
   for(let k=0;k<3;k++)data[i+k]=lerp(white*(1-.025*k),yarn[k],strength)
  }
 }

 function surfaces(){
   const a=O.getImageData(0,0,512,512),b=S.getImageData(0,0,512,512),c=B.getImageData(0,0,512,512),f=shadow.createImageData(512,512);
   for(let y=0;y<512;y++)for(let x=0;x<512;x++){
    const i=(x+y*512)*4;
    const bottom=475-20*Math.pow(Math.abs(x-255)/164,4);
    for(let layer=0;layer<3;layer++){
     const t=layer===0?a.data:layer===1?b.data:c.data;
     if((x>163&&x<390&&y>177&&y<348)||(x>118&&x<403&&y>201&&y<325&&t[i+2]-t[i]<88&&t[i]>120))continue;
     const r=t[i],g=t[i+1],bl=t[i+2],low=Math.min(r,g,bl);
     let alpha=sat((254-low)/204);
     if(y>417){
       const contact=smooth(417,465,y);
       const color=smooth(3,88,bl-r);
       const weight=lerp(1,Math.max(color,(1-smooth(bottom-5,bottom+4,y))*smooth(150,26,r)),contact);
       if(layer===0){
         const density=(1-weight)*alpha*smooth(434,466,y);
         f.data[i]=52;f.data[i+1]=24;f.data[i+2]=31;f.data[i+3]=density*243;
       }
       alpha*=weight;
     }
     if(alpha<.006){t[i+3]=0;continue}
     for(let j=0;j<3;j++)t[i+j]=Math.max(0,255-(255-t[i+j])/alpha);
     t[i+3]=Math.round(alpha*255)
    }
   }
   for(const layer of [a,b,c])shadeThread(layer);
   C.putImageData(a,0,0);B.putImageData(c,0,0);S.putImageData(b,0,0);
   shadow.putImageData(f,0,0);
   texture=b.data;
 }
 // Build the plume, padded body and raised arches in the same local coordinates as the original photograph.
 const N=64,stride=N+1,count=stride*stride;
 const vx=new Float32Array(count),vy=new Float32Array(count),vz=new Float32Array(count);
 const X=new Float32Array(count),Y=new Float32Array(count),Z=new Float32Array(count);
 const elastic=new Float32Array(count),silk=new Float32Array(count),shade=new Float32Array(count);
 const raster=ctx.createImageData(W,H),pix=raster.data,depth=new Float32Array(W*H);
 function geometry(){
   const outline=[[0,380,387],[30,335,415],[64,286,427],[99,164,430],[130,106,431],[172,75,429],[215,52,449],[268,39,469],[316,31,481],[359,42,473],[400,65,452],[437,97,418],[467,139,387],[479,211,314],[512,228,283]];
   let row=1;
   for(let j=0;j<=N;j++){
     const v=j*8;
     while(outline[row][0]<v)row++;
     let a=outline[row-1],b=outline[row],t=(v-a[0])/(b[0]-a[0]);
     let l=lerp(a[1],b[1],t),r=lerp(a[2],b[2],t),rx=(r-l)*.5;
     for(let i=0;i<=N;i++){
       let u=8*i,k=j*stride+i;
       const shape=sat(1-sq((u-(r+l)*.5)/(rx+9)));
       const arch=Math.exp(-sq((v-258)/55)-sq((Math.abs(u-263)-67)/72));
       vx[k]=u-256;vy[k]=475-v;
       vz[k]=(rx*.88+4)*Math.sqrt(shape)+arch*13;
       elastic[k]=smooth(112,223,Math.abs(u-256))*(1-smooth(370,478,v))*.36+smooth(191,21,v);
       silk[k]=Math.sin(u*.038+v*.054)*.45+Math.cos(u*.03-v*.018)*.55;
     }
   }
 }
 function spring(t){
   const pulse=(at,d)=>Math.exp(-sq((t-at)/d));
   const hop=(at,d,h)=>{let p=sat((t-at)/d);return 4*h*p*(1-p)};
   const rise=hop(.295,.604,150)+hop(1.014,.324,43)+hop(1.423,.164,11);
   const crush=.209*pulse(.205,.078)+.274*pulse(.954,.058)+.129*pulse(1.379,.046)+.065*pulse(1.627,.043);
   const lift=.134*pulse(.34,.074)+.102*pulse(.866,.06)+.091*pulse(1.063,.055)+.054*pulse(1.299,.046)+.048*pulse(1.459,.049)+.024*pulse(1.707,.052);
   const scaleY=1-crush+lift-.025*pulse(.612,.103)-.013*pulse(1.798,.051);
   const scaleXZ=Math.pow(scaleY,-.488);
   const pitch=.037*pulse(.205,.116)-.104*pulse(.57,.161)+.064*pulse(.952,.124)-.041*pulse(1.21,.128)+.016*pulse(1.432,.078);
   const yaw=.114*pulse(.539,.183)-.079*pulse(.948,.15)+.037*pulse(1.198,.11)-.019*pulse(1.388,.094);
   const roll=-.034*pulse(.19,.095)+.085*pulse(.53,.17)-.047*pulse(.856,.161)+.043*pulse(1.157,.118)-.021*pulse(1.339,.087)+.013*pulse(1.55,.063);
   const drag=-30*pulse(.348,.079)+18*pulse(.66,.157)-24*pulse(1.024,.079)+12*pulse(1.162,.079)-15*pulse(1.422,.051)+9*pulse(1.527,.074)-5*pulse(1.671,.041)+2*pulse(1.756,.055);
   const curl=16*pulse(.246,.104)-23*pulse(.434,.128)+14*pulse(.912,.093)-18*pulse(1.06,.089)+10*pulse(1.24,.095)-6*pulse(1.473,.086)+3*pulse(1.645,.061);
   const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),cr=Math.cos(roll),sr=Math.sin(roll);
   for(let k=0;k<count;++k){
      let u=vx[k],v=vy[k],z=vz[k];
      const w=elastic[k],g=silk[k],base=smooth(0,90,v);
      let a=u*scaleXZ+w*(curl+drag*.22*g);
      let b=v*scaleY-194+drag*w*(.88+.21*g);
      let c=z*scaleXZ;
      let rx=a*cy+c*sy,rz=c*cy-a*sy;
      let ry=b*cp-rz*sp;rz=rz*cp+b*sp;
      const xx=rx*cr+ry*sr;
      const yy=(ry*cr-rx*sr+194)*base+(1-base)*v*scaleY;
      const parallax=1+rz/2400*(1-Math.cos(pitch+yaw));
      X[k]=center+xx*parallax;
      Y[k]=ground-rise-yy-smooth(0,23,rise)*.00047*xx*xx*(1-base);
      Z[k]=rz;
      shade[k]=1+(u*.00084*yaw+pitch*(v*.00057-.22))*(.45+z*.003);
   }
   return {rise,scaleXZ};
 }
 function triangle(a,b,c){
   const ax=X[a],ay=Y[a],bx=X[b],by=Y[b],cx=X[c],cy=Y[c];
   let left=Math.max(0,Math.floor(Math.min(ax,bx,cx))),right=Math.min(W-1,Math.floor(Math.max(ax,bx,cx)));
   let top=Math.max(0,Math.floor(Math.min(ay,by,cy))),bottom=Math.min(H-1,Math.floor(Math.max(ay,by,cy)));
   const ux=bx-ax,uy=by-ay,vx=cx-ax,vy=cy-ay,det=ux*vy-uy*vx;
   if(Math.abs(det)<.001)return;
   const du=vy/det,dv=-uy/det,eu=-vx/det,ev=ux/det;
   const ia=(a%stride)*8,ja=Math.floor(a/stride)*8,di=(b%stride)*8-ia,dj=Math.floor(b/stride)*8-ja,ei=(c%stride)*8-ia,ej=Math.floor(c/stride)*8-ja;
   const z=Z[a],dz=Z[b]-z,ez=Z[c]-z,ga=shade[a],gb=shade[b]-ga,gc=shade[c]-ga;
   for(let y=top;y<=bottom;y++){
     const d=y+.5-ay,xx=left+.5-ax;
     let u=du*xx+eu*d,v=dv*xx+ev*d;
     for(let x=left;x<=right;x++,u+=du,v+=dv){
       if(u<-.00001||v<-.00001||u+v>1.00001)continue;
       const index=y*W+x,dist=z+u*dz+v*ez;
       if(dist<depth[index])continue;
       let ti=Math.min(510.999,Math.max(0,ia+di*u+ei*v-.5)),tj=Math.min(510.999,Math.max(0,ja+dj*u+ej*v-.5));
       let ii=ti|0,jj=tj|0,fx=ti-ii,fy=tj-jj;
       const ip=(ii+jj*512)*4,op=index*4;
       let wa=(1-fx)*(1-fy)*texture[ip+3],wb=fx*(1-fy)*texture[ip+7],wc=(1-fx)*fy*texture[ip+2051],wd=fx*fy*texture[ip+2055];
       const alpha=wa+wb+wc+wd;
       if(alpha<.5)continue;
       depth[index]=dist;
       const light=(ga+gb*u+gc*v)/alpha;
       for(let k=0;k<3;k++)pix[op+k]=(texture[ip+k]*wa+texture[ip+4+k]*wb+texture[ip+2048+k]*wc+texture[ip+2052+k]*wd)*light;
       pix[op+3]=alpha;
     }
   }
 }
 function bounce(t){
   const {rise,scaleXZ}=spring(t);
   pix.fill(0);depth.fill(-10000);
   for(let j=0;j<N;j++)for(let i=0;i<N;i++){
     let k=j*stride+i;
     triangle(k,k+1,k+stride+1);triangle(k,k+stride+1,k+stride);
   }
   ctx.putImageData(raster,0,0);
   ctx.save();ctx.globalCompositeOperation='destination-over';
   ctx.translate(center,ground);ctx.scale(scaleXZ*(1+rise*.00048),1+rise*.005);
   ctx.globalAlpha=Math.exp(-rise*.049);ctx.drawImage(shadow.canvas,-256,-475);ctx.globalAlpha=1/(1+.041*rise);
   ctx.scale(200,20);
   const g=ctx.createRadialGradient(0,0,0,0,0,1);
   g.addColorStop(0,'rgba(54,29,36,.54)');g.addColorStop(1,'rgba(54,29,36,0)');
   ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
 }

 let tx=.7,ty=-.69,x=tx,y=ty,weight=0,aim=false,at=0,last=0,raf=0,pause=0,state='watch',point=null,down=null,drag=false;
 function eyeLayer(){
   if(weight<.001)return;
   face.drawImage(whites.canvas,0,0);
   for(const e of iris){
     const ddx=x*22.4,ddy=y*32.7;
     const ex=e.ex+ddx*Math.cos(e.tilt)-ddy*Math.sin(e.tilt);
     const ey=e.ey+ddx*Math.sin(e.tilt)+ddy*Math.cos(e.tilt);
     face.save();face.translate(ex,ey);face.rotate((x-.5)*.049);
     face.shadowColor='rgba(46,30,50,.37)';face.shadowBlur=4;face.shadowOffsetY=2.3;face.shadowOffsetX=.45;
     face.drawImage(e.disc,e.left,e.top);face.restore();
   }
   ctx.save();ctx.globalAlpha=Math.min(1,weight);
   ctx.drawImage(face.canvas,170,183,210,146,ox+170,oy+183,210,146);ctx.restore()
 }
 function watch(close=0,laugh=false){
   ctx.clearRect(0,0,W,H);
   ctx.drawImage(shadow.canvas,ox,oy);
   // Pose changes occur at the blink, so both sets of eyes never overlap.
   if(close>=.5)ctx.drawImage(laugh?S.canvas:B.canvas,ox,oy);
   else {ctx.drawImage(C.canvas,ox,oy);eyeLayer()}
 }
 function frame(time){
   raf=0;
   if(signal.aborted||!root.isConnected||!started)return;
   const dt=Math.max(1,Math.min(64,(time-last)||16));last=time;
   const gain=quiet.matches?1:1-Math.exp(-dt/48);
   x=lerp(x,tx,gain);y=lerp(y,ty,gain);
   weight=lerp(weight,aim?1:0,gain);
   if(Math.abs(x-tx)<.0007)x=tx;if(Math.abs(y-ty)<.0007)y=ty;
   if(Math.abs(weight-(aim?1:0))<.001)weight=aim?1:0;
   const t=Math.max(0,(time-at)/1000);
   if(state==='bounce'){
     if(t<.036)watch();
     else if(t<1.905)bounce(t-.036);
     else if(t<1.995)watch(1,true);
     else finish();
   }else if(state==='smile'){
     if(t<.66)watch(1,true);else finish()
   }else if(state==='blink'){
     if(t<.182)watch(smooth(0,.072,t)*(1-smooth(.088,.182,t)),false);
     else finish()
   }else watch();
   if(state!=='watch'||x!==tx||y!==ty||weight!==(aim?1:0))request()
 }
 function request(){ if(!raf&&started)raf=requestAnimationFrame(frame) }
 function blinkLater(){
   clearTimeout(pause);if(quiet.matches||document.hidden||!started)return;
   pause=setTimeout(()=>{
    if(signal.aborted||!root.isConnected||state!=='watch')return;
    const r=toy.getBoundingClientRect();
    if(r.bottom>0&&r.top<innerHeight){state='blink';at=performance.now();request()}else blinkLater()
   },3550+Math.random()*1950)
 }
 function finish(){
   state='watch';watch();blinkLater()
 }
 function play(){
   if(!started){needPlay=true;return}
   if(state==='bounce'||state==='smile')return;
   clearTimeout(pause);state=quiet.matches?'smile':'bounce';at=performance.now();request();
 }
 function track(px,py){
   const r=screen.getBoundingClientRect(),dx=(px-r.left)*W/r.width-(ox+274),dy=(py-r.top)*H/r.height-(oy+253);
   const ax=.99*dx+.134*dy,ay=-.134*dx+.99*dy;
   const d=Math.hypot(ax,ay*.70,49);
   tx=ax/d;ty=ay*.70/d;aim=true;point=[px,py];request()
 }
 function pointer(e){
   if(quiet.matches)return;
   if(e.isPrimary===false)return;
   if(e.pointerType==='touch'&&down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>9)drag=true;
   track(e.clientX,e.clientY)
 }
 function relax(){tx=.7;ty=-.69;point=null;aim=false;request()}

 const listen=(el,name,fn)=>el.addEventListener(name,fn,{signal,passive:true});
 listen(document,'pointermove',pointer);
 listen(document,'pointerdown',e=>{down={x:e.clientX,y:e.clientY};drag=false;pointer(e)});
 listen(document,'pointerup',()=>{down=null});
 listen(document,'pointercancel',()=>{down=null;drag=true;relax()});
 listen(document.documentElement,'pointerleave',e=>{if(e.pointerType!=='touch')relax()});
 listen(window,'blur',relax);
 listen(window,'resize',()=>{if(point)track(...point)});
 listen(document,'visibilitychange',()=>{
   clearTimeout(pause);state='watch';
   if(document.hidden){cancelAnimationFrame(raf);raf=0}else{request();blinkLater()}
 });
 listen(toy,'click',e=>{if(e.detail===0||!drag)play()});
 listen(quiet,'change',()=>{if(started){relax();finish()}});
 signal.addEventListener('abort',()=>{clearTimeout(pause);started=false;cancelAnimationFrame(raf)},{once:true});
 Promise.all(sprites.map(s=>s.decode())).then(()=>{
  if(signal.aborted)return;
  O.drawImage(sprites[0],0,0);S.drawImage(sprites[1],0,0);
  B.drawImage(sprites[0],0,0);B.drawImage(sprites[2],102,153);
  eyes();surfaces();geometry();started=true;request();if(needPlay)play();else blinkLater();
  root.dataset.ready='true';
 }).catch(()=>{if(!signal.aborted)root.dataset.ready='fallback'});
}
