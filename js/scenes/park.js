'use strict';

/* rainy park, plays after send */
const SAY=["Sorry for the rain. I\u00a0didn't mean to bring it.",'Neither of us had an umbrella.',"Next time, I'll bring one,",'even if you already have someone to share yours with.'];
const CUE=[2,6.4,10.8,14.8,21]; /* four lines, then the end */
const drops=(()=>{ const r=rng(31); return Array.from({length:130},()=>[r(),r(),.7+r()*.6]); })();
/* where things are */
function parkPlan(){
  const s=F.s,gy=P?V*.555:V*.8,bx=P?W*.37:W*.27,hy=gy-s*.44,lx=bx+s*.98;
  const A=[bx-s*.9,Math.max(gy+s*1.5,V+s*.3)],B=[bx+s*1.05,gy+s*.6],C=[bx+s*(P?1.72:1.7),gy-s*.16],D=[bx+s*(P?1.14:1.2),hy+s*.012];
  const path=k=>{ const q=1-k,f=i=>q*q*q*A[i]+3*q*q*k*B[i]+3*q*k*k*C[i]+k*k*k*D[i]; return [f(0),f(1)]; };
  const size=y=>clamp((y-hy)/(gy-hy),.05,3);
  /* the spot on the path where things look this big */
  const spot=z=>{ let a=0,b=1; for(let i=0;i<24;i++){ const k=(a+b)/2; size(path(k)[1])>z?a=k:b=k; } return path(a); };
  return {spot,s,gy,bx,hy,lx,ly:gy-s*1.82,path,size,moon:[P?W*.24:W*.44,P?V*.13:V*.15,s*.15],pools:[[bx+s*.42,gy+s*.2,s*.4,s*.052],[bx+s*1.12,gy+s*.1,s*.24,s*.03],[bx-s*.42,gy+s*.27,s*.27,s*.036]]};
}
function parkLamp(c,x,y,h,dim){
  c.strokeStyle='#1d2233'; c.fillStyle='#1d2233'; c.lineCap='round'; c.lineWidth=Math.max(1,h*.026); c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-h*.94); c.stroke();
  c.fillRect(x-h*.035,y-h*.05,h*.07,h*.05); c.fillStyle='#2b3147'; c.beginPath(); c.moveTo(x-h*.08,y-h*.935); c.quadraticCurveTo(x-h*.06,y-h*1.0,x,y-h*1.015); c.quadraticCurveTo(x+h*.06,y-h*1.0,x+h*.08,y-h*.935); c.fill();
  c.globalAlpha=dim; c.fillStyle='#ffd79a'; c.beginPath(); c.ellipse(x,y-h*.93,h*.05,h*.026,0,0,Math.PI); c.fill(); c.globalAlpha=1;
}
/* flat concrete bench */
function parkBench(c,x,y,s,r){
  const w=s*.6,t=y-s*.31; c.fillStyle='rgba(4,6,12,.55)'; c.beginPath(); c.ellipse(x,y+s*.015,w*1.08,s*.05,0,0,TAU); c.fill();
  c.fillStyle='#2d3342'; for(const k of [-.68,.68]) c.fillRect(x+k*w-s*.075,t+s*.06,s*.15,s*.26); c.fillStyle='#1c212e'; for(const k of [-.68,.68]) c.fillRect(x+k*w-s*.075,t+s*.06,s*.15,s*.05);
  c.fillStyle='#465063'; c.fillRect(x-w,t,w*2,s*.085); c.fillStyle='rgba(16,20,32,.4)'; c.fillRect(x-w,t+s*.06,w*2,s*.025);
  c.beginPath(); c.moveTo(x-w,t); c.lineTo(x-w*.94,t-s*.1); c.lineTo(x+w*.94,t-s*.1); c.lineTo(x+w,t); c.closePath(); const g=c.createLinearGradient(x-w,0,x+w,0); g.addColorStop(0,'#2e374b'); g.addColorStop(1,'#46536c'); c.fillStyle=g; c.fill();
  c.fillStyle='rgba(176,196,232,.2)'; for(let i=0;i<16;i++){ c.beginPath(); c.ellipse(x+(r()*1.8-.9)*w,t-s*(.012+r()*.075),s*(.02+r()*.05),s*.005,0,0,TAU); c.fill(); }
}
/* a bench beside the path, turned to face it */
function sideBench(c,q,z,d,far=0){
  const s=q.s,z2=1/(1/z+.8),lerpZ=k=>1/lerp(1/z,1/z2,k);
  const at=(k,o,h)=>{ const n=lerpZ(k),[x,y]=q.spot(n); return [x+d*(o+far)*s*n,y-h*s*n]; };
  const face=(col,...p)=>{ c.fillStyle=col; c.beginPath(); p.forEach((v,i)=>i?c.lineTo(...at(...v)):c.moveTo(...at(...v))); c.closePath(); c.fill(); };
  const box=(a,b,m,n,lo,hi,front,side)=>{ face(side,[a,m,lo],[b,m,lo],[b,m,hi],[a,m,hi]); face(front,[a,m,lo],[a,n,lo],[a,n,hi],[a,m,hi]); };
  face('rgba(4,6,12,.5)',[-.06,.56,-.02],[-.06,1.1,-.02],[1.05,1.1,-.01],[1.05,.56,-.01]);
  box(.76,.9,.68,.98,0,.24,'#262c3a','#343b4b'); box(.1,.24,.68,.98,0,.24,'#262c3a','#343b4b');
  box(0,1,.62,1.04,.235,.32,'#3a4356','#4c566b');
  face('#56637d',[0,.62,.32],[0,1.04,.32],[1,1.04,.32],[1,.62,.32]);
}
/* things that do not move, drawn once */
function bakePark(q){
  const {s,gy,bx,hy,lx,path,size}=q,m=mkCanvas(W*DPR,H*DPR),c=m.getContext('2d'),r=rng(12); c.scale(DPR,DPR); let g;
  g=c.createLinearGradient(0,0,0,hy); g.addColorStop(0,'#0a0c17'); g.addColorStop(1,'#1c2338'); c.fillStyle=g; c.fillRect(0,0,W,H);
  /* moon and thin clouds */
  const [mx,my,mr]=q.moon; g=c.createRadialGradient(mx,my,0,mx,my,mr*6); g.addColorStop(0,'rgba(196,210,244,.34)'); g.addColorStop(1,'rgba(180,200,240,0)'); c.fillStyle=g; c.fillRect(0,0,W,hy);
  c.fillStyle='#d5dbea'; c.beginPath(); c.arc(mx,my,mr,0,TAU); c.fill(); c.fillStyle='rgba(130,140,168,.4)'; for(const [a,b,k] of [[-.3,-.3,.24],[.35,-.05,.17]]){ c.beginPath(); c.arc(mx+a*mr,my+b*mr,mr*k,0,TAU); c.fill(); }
  for(let i=0;i<26;i++){ const near=i<9,x=near?mx+(r()-.5)*mr*5:r()*W,y=near?my+mr*(.3+r()*.7):r()*hy*.6,w=s*(.35+r()*.6); c.save(); c.translate(x,y); c.scale(1,near?.26:.17); g=c.createRadialGradient(0,0,0,0,0,w); g.addColorStop(0,near?'rgba(38,46,70,.62)':'rgba(52,62,90,.3)'); g.addColorStop(1,'rgba(40,48,72,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,w,0,TAU); c.fill(); c.restore(); }
  /* blurry city lights */
  for(let i=0;i<(P?34:60);i++){ const x=r()*W,y=hy-s*(.08+r()*.62),k=s*(.02+r()*.045); g=c.createRadialGradient(x,y,k*.3,x,y,k); const a=.12+r()*.22; g.addColorStop(0,`rgba(${r()>.5?'150,176,220':'186,196,214'},${a})`); g.addColorStop(1,'rgba(150,176,220,0)'); c.fillStyle=g; c.fillRect(x-k,y-k,k*2,k*2); }
  /* trees far away */
  for(const [col,h,n] of [['#141a2b',.62,15],['#0f1422',.4,20]]){ c.fillStyle=col; c.beginPath(); for(let i=0;i<n;i++){ const x=W*(i+r()*.8)/n,k=s*h*(.55+r()*.6); if(r()>.2){ c.moveTo(x+k*.42,hy-k*.55); c.ellipse(x,hy-k*.55,k*.42,k*.6,0,0,TAU); } } c.fill(); c.fillRect(0,hy-s*.07,W,s*.1); }
  /* ground */
  g=c.createLinearGradient(0,hy,0,Math.min(H,gy+s*1.5)); g.addColorStop(0,'#10151f'); g.addColorStop(.35,'#161d29'); g.addColorStop(1,'#0a0d16'); c.fillStyle=g; c.fillRect(0,hy,W,H-hy);
  /* wet stone path */
  const L=[],R=[]; for(let i=0;i<=40;i++){ const k=i/40,[x,y]=path(k),w=s*.36*size(y); L.push([x-w,y]); R.unshift([x+w,y]); }
  c.beginPath(); [...L,...R].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); g=c.createLinearGradient(0,hy,0,gy+s); g.addColorStop(0,'#242d42'); g.addColorStop(.5,'#2b3449'); g.addColorStop(1,'#141a27'); c.fillStyle=g; c.fill();
  c.save(); c.clip(); for(let i=0;i<150;i++){ const [x,y]=path(Math.pow(r(),.75)),k=size(y),w=s*.36*k; c.fillStyle=r()>.5?'rgba(12,16,28,.34)':'rgba(120,140,180,.07)'; c.beginPath(); c.ellipse(x+(r()*2-1)*w,y,s*(.05+r()*.05)*k,s*(.013+r()*.012)*k,0,0,TAU); c.fill(); } c.restore();
  /* grass and leaves on the ground */
  c.lineWidth=1; for(let i=0;i<(P?230:420);i++){ const y=hy+s*.04+Math.pow(r(),1.4)*s*1.1,x=r()*W,k=size(y),near=L.concat(R).some(p=>Math.abs(p[1]-y)<6&&Math.abs(p[0]-x)<4); if(near) continue; let onPath=false; for(let j=0;j<L.length;j++) if(Math.abs(L[j][1]-y)<s*.05*k&&x>L[j][0]&&x<R[40-j][0]) onPath=true; if(onPath) continue; c.strokeStyle=r()>.5?'rgba(58,74,84,.5)':'rgba(34,46,58,.7)'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+(r()-.5)*4*k,y-s*(.03+r()*.04)*k); c.stroke(); }
  for(let i=0;i<34;i++){ const x=bx+(r()*2.6-1.3)*s,y=gy-s*.12+r()*s*.55,k=size(y); c.save(); c.translate(x,y); c.rotate(r()*3); c.fillStyle=['#39404c','#454a52','#2f3743'][i%3]; c.beginPath(); c.ellipse(0,0,s*.019*k,s*.008*k,0,0,TAU); c.fill(); c.restore(); }
  /* more lamps, smaller and dimmer */
  q.far=[.5,.3,.18,.1].map((z,i)=>{ const [x,y]=q.spot(z),o={x:x+(i%2?1:-1)*s*.46*z,y,h:s*1.82*z,a:[.46,.4,.36,.24][i]}; parkLamp(c,o.x,o.y,o.h,.6+.3*o.a); return o; });
  /* bushes */
  const bush=(x,y,w)=>{ c.save(); c.beginPath(); c.rect(x-w*2,y-w*2,w*4,w*2); c.clip(); for(let i=0;i<13;i++){ const a=r()*Math.PI,d=r(); c.fillStyle=['#0e141f','#121a27','#161f2d'][i%3]; c.beginPath(); c.arc(x+Math.cos(a)*w*d,y-Math.sin(a)*w*.42*d,w*(.2+r()*.13),0,TAU); c.fill(); } c.restore(); };
  bush(bx-s*1.0,gy-s*.14,s*.4); bush(bx+s*.16,gy-s*.22,s*.27); if(!P){ bush(bx+s*2.35,gy-s*.16,s*.4); bush(bx+s*3.3,gy-s*.1,s*.45); bush(bx-s*1.6,gy,s*.4); }
  /* other benches along the path, all empty */
  if(!P){ sideBench(c,q,.26,1); sideBench(c,q,.62,1); } else sideBench(c,q,.19,-1);
  sideBench(c,q,.38,-1,P?.42:0);
  /* puddles */
  for(const [x,y,a,b] of q.pools){ c.fillStyle='#1a2236'; c.beginPath(); c.ellipse(x,y,a,b,0,0,TAU); c.fill(); c.strokeStyle='rgba(120,142,186,.3)'; c.lineWidth=1; c.beginPath(); c.ellipse(x,y,a,b,0,.1,Math.PI-.3); c.stroke(); }
  /* tree with a few leaves */
  const tips=[],twig=(x,y,a,l,w,n)=>{ const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l; c.strokeStyle='#0d101b'; c.lineWidth=w; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+Math.cos(a+.18)*l*.5,y+Math.sin(a+.18)*l*.5,X,Y); c.stroke(); if(!n){ tips.push([X,Y]); return; } const m=n>3?2:2+(r()>.65); for(let i=0;i<m;i++) twig(X,Y,a+(i-(m-1)/2)*(.62+r()*.3)+(r()-.4)*.22,l*(.66+r()*.16),w*.62,n-1); };
  c.lineCap='round'; const tx=bx-s*.78; c.fillStyle='#0d101b'; c.beginPath(); c.moveTo(tx-s*.12,gy-s*.02); c.quadraticCurveTo(tx-s*.05,gy-s*.1,tx-s*.05,gy-s*.4); c.lineTo(tx+s*.05,gy-s*.4); c.quadraticCurveTo(tx+s*.05,gy-s*.1,tx+s*.13,gy-s*.02); c.fill(); twig(tx,gy-s*.3,-1.45,s*.6,s*.1,5);
  tips.forEach(([x,y],i)=>{ if(i%3) return; c.save(); c.translate(x,y); c.rotate(r()*3); c.fillStyle=i%2?'#465061':'#39424f'; c.beginPath(); c.ellipse(0,s*.02,s*.016,s*.034,0,0,TAU); c.fill(); c.restore(); });
  parkBench(c,bx,gy,s,r);
  parkLamp(c,lx,gy+s*.02,s*1.84,1);
  return m;
}
/* one picture, o says how dry, lit and rainy it is */
function drawPark(c,q,o,t){
  const {s,gy,bx,hy,lx,ly}=q; let g; c.setTransform(DPR,0,0,DPR,0,0);
  if(!RM){ const z=1.035; c.translate(W/2,gy); c.scale(z,z); c.translate(-W/2+Math.sin(t*.11)*W*.012,-gy+Math.sin(t*.083)*V*.004); }
  c.drawImage(q.still,0,0,W,H);
  /* two dry spots */
  const top=gy-s*.31; if(o.dry>.01) for(const k of [-.17,.17]){ const X=bx+k*s,Y=top-s*.05,a=s*.135; c.save(); c.translate(X,Y); c.scale(1,.3); g=c.createRadialGradient(0,0,a*.55,0,0,a); g.addColorStop(0,`rgba(158,162,168,${.88*o.dry})`); g.addColorStop(1,'rgba(150,156,166,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,a,0,TAU); c.fill(); c.restore(); }
  /* closed umbrella */
  if(o.umb>.01){ c.save(); c.globalAlpha=o.umb; c.translate(bx+s*.72,gy+s*.035); c.rotate(-.33); const l=s*.7; c.strokeStyle='#8490ab'; c.lineWidth=Math.max(1.4,s*.014); c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(0,-l*.93); c.arc(-s*.032,-l*.93,s*.032,0,Math.PI,true); c.stroke();
    c.fillStyle='#4a5a80'; c.beginPath(); c.moveTo(0,-l*.05); c.quadraticCurveTo(-s*.055,-l*.45,-s*.036,-l*.72); c.lineTo(s*.036,-l*.72); c.quadraticCurveTo(s*.055,-l*.45,0,-l*.05); c.fill(); c.fillStyle='#6a7ba3'; c.beginPath(); c.moveTo(0,-l*.05); c.quadraticCurveTo(s*.055,-l*.45,s*.036,-l*.72); c.lineTo(s*.008,-l*.72); c.quadraticCurveTo(s*.02,-l*.4,0,-l*.05); c.fill(); c.fillStyle='#313d5a'; c.fillRect(-s*.046,-l*.55,s*.092,s*.022); c.restore(); }
  /* two people far away under one umbrella */
  if(o.walk>0&&o.walk<1){ const [x,y]=q.spot(lerp(.27,.125,o.walk)),h=s*.86*q.size(y),b=RM?0:Math.abs(Math.sin(t*4.2))*h*.02,a=ss(0,.16,o.walk)*(1-ss(.72,1,o.walk))*o.last; c.save(); c.globalAlpha=a; c.translate(x-h*.2,y-b); c.fillStyle='#05070d'; c.strokeStyle='#05070d';
    for(const [u,e] of [[-.15,1],[.15,.92]]){ c.beginPath(); c.arc(u*h,-h*.9*e,h*.075,0,TAU); c.fill(); c.beginPath(); c.moveTo(u*h-h*.1,-h*.36); c.quadraticCurveTo(u*h-h*.12,-h*.8*e,u*h,-h*.81*e); c.quadraticCurveTo(u*h+h*.12,-h*.8*e,u*h+h*.1,-h*.36); c.fill(); c.lineWidth=h*.07; const st=RM?.04:Math.sin(t*4.2+u*9)*.06; c.beginPath(); c.moveTo(u*h-h*.03,-h*.38); c.lineTo(u*h-h*.03-st*h,0); c.moveTo(u*h+h*.03,-h*.38); c.lineTo(u*h+h*.03+st*h,0); c.stroke(); }
    c.lineWidth=Math.max(.8,h*.025); c.beginPath(); c.moveTo(0,-h*.55); c.lineTo(0,-h*1.18); c.stroke(); c.beginPath(); c.moveTo(-h*.42,-h*1.02); c.quadraticCurveTo(-h*.3,-h*1.32,0,-h*1.32); c.quadraticCurveTo(h*.3,-h*1.32,h*.42,-h*1.02); c.quadraticCurveTo(0,-h*1.1,-h*.42,-h*1.02); c.fill(); c.restore(); }
  /* moon and lamp in the puddles */
  const li=o.lamp; q.pools.forEach(([x,y,a,b],i)=>{ c.save(); c.beginPath(); c.ellipse(x,y,a,b,0,0,TAU); c.clip(); const wob=RM?0:Math.sin(t*1.7+i)*a*.025;
    if(i<2){ const X=x+(i?-a*.35:a*.42)+wob; g=c.createLinearGradient(X-a*.3,0,X+a*.3,0); g.addColorStop(0,'rgba(255,190,110,0)'); g.addColorStop(.5,`rgba(255,206,134,${.75*li})`); g.addColorStop(1,'rgba(255,190,110,0)'); c.fillStyle=g; c.fillRect(X-a*.3,y-b,a*.6,b*2); }
    if(i!==1){ const X=x-a*.3-wob; c.fillStyle='rgba(206,216,240,.5)'; c.beginPath(); c.ellipse(X,y-b*.05,a*.11,b*.42,0,0,TAU); c.fill(); }
    if(!RM){ c.lineWidth=.8; for(let k=0;k<4;k++){ const u=(t*.75+k*.27+i*.13)%1,n=Math.floor(t*.75+k*.27+i*.13),X=x+Math.sin(n*7.3+k*2.1+i)*a*.72; c.strokeStyle=`rgba(200,214,244,${.5*(1-u)*(.3+.7*o.rain)})`; c.beginPath(); c.ellipse(X,y+Math.cos(n*3.7+k)*b*.4,u*a*.24,u*b*.6,0,0,TAU); c.stroke(); } }
    c.restore(); });
  /* the park gets darker with the lamp */
  if(li<.99){ c.fillStyle=`rgba(7,9,20,${.5*(1-li)})`; c.fillRect(-W*.05,0,W*1.1,H); }
  /* lamp light */
  c.globalCompositeOperation='lighter'; const R=s*2.05;
  g=c.createRadialGradient(lx,ly+s*.02,0,lx,ly,R); g.addColorStop(0,`rgba(255,186,104,${.42*li})`); g.addColorStop(.16,`rgba(255,176,92,${.2*li})`); g.addColorStop(.6,`rgba(255,160,76,${.06*li})`); g.addColorStop(1,'rgba(255,150,70,0)'); c.fillStyle=g; c.fillRect(lx-R,ly-R,R*2,R*2);
  c.save(); c.translate(lx-s*.2,gy+s*.02); c.scale(1,.24); g=c.createRadialGradient(0,0,0,0,0,s*1.35); g.addColorStop(0,`rgba(255,180,98,${.32*li})`); g.addColorStop(1,'rgba(255,160,80,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,s*1.35,0,TAU); c.fill(); c.restore();
  for(const f of q.far){ const X=f.x,Y=f.y-f.h*.92,k=f.h*.85; g=c.createRadialGradient(X,Y,0,X,Y,k); g.addColorStop(0,`rgba(255,190,110,${f.a})`); g.addColorStop(.3,`rgba(255,170,90,${f.a*.32})`); g.addColorStop(1,'rgba(255,160,80,0)'); c.fillStyle=g; c.fillRect(X-k,Y-k,k*2,k*2); c.save(); c.translate(X,f.y); c.scale(1,.2); g=c.createRadialGradient(0,0,0,0,0,k*.8); g.addColorStop(0,`rgba(255,180,100,${f.a*.6})`); g.addColorStop(1,'rgba(255,160,80,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,k*.8,0,TAU); c.fill(); c.restore(); }
  c.globalCompositeOperation='source-over';
  /* rain, clear only near the lamp */
  const n=Math.round(drops.length*o.rain); g=c.createRadialGradient(lx,ly+s*.2,s*.05,lx,ly+s*.5,s*1.45); g.addColorStop(0,`rgba(255,234,200,${.75*li})`); g.addColorStop(.55,`rgba(214,216,226,${.3*li})`); g.addColorStop(1,'rgba(170,186,220,.035)'); c.strokeStyle=g; c.lineWidth=1; c.beginPath();
  for(let i=0;i<n;i++){ const d=drops[i],k=RM?d[1]:(d[1]+t*d[2]*(.75+.35*o.rain))%1,X=lx+(d[0]*3-1.5)*s-k*s*.12,Y=ly-s*.5+k*(gy+s*.35-ly+s*.5),l=s*(.05+.07*o.rain)*d[2]; c.moveTo(X,Y); c.lineTo(X-l*.1,Y+l); } c.stroke();
  /* a leaf falls now and then */
  if(!RM){ const u=(t%8.5)/4.6,i=Math.floor(t/8.5); if(u<1){ const X=bx-s*(.55-.3*(i%3))+Math.sin(u*9)*s*.09+u*s*.2,Y=lerp(gy-s*1.15,gy+s*.1,u); c.save(); c.globalAlpha=Math.min(1,u*8,(1-u)*8); c.translate(X,Y); c.rotate(u*7); c.fillStyle='#667084'; c.beginPath(); c.ellipse(0,0,s*.034,s*.014,0,0,TAU); c.fill(); c.restore(); } }
}
/* plays the whole scene, done when it is dark */
function park(){
  return new Promise(done=>{
    const box=el('section','',$('#stage')); box.id='park'; box.setAttribute('aria-label','A rainy park');
    const cv=el('canvas','',box),was=el('canvas','was',box),c=cv.getContext('2d'),say=el('div','say',box); say.setAttribute('aria-live','polite');
    const ps=SAY.map(()=>el('p','',say)); ps.forEach((p,i)=>{ p.textContent=SAY[i]; p.setAttribute('aria-hidden','true'); });
    document.body.classList.add('raining'); Sound.mix({rain:.3,cafe:.04});
    let q,kw,kv,kd,t=0,real=0,prev=performance.now(),raf=0,step=-1,out=false; const o={dry:0,umb:0,lamp:1,rain:1,walk:0,last:1};
    const bake=()=>{ kw=W; kv=V; kd=DPR; for(const k of [cv,was]){ k.width=Math.round(W*DPR); k.height=Math.round(H*DPR); } q=parkPlan(); q.still=bakePark(q); say.style.setProperty('--at',Math.round(q.gy+q.s*.4)+'px'); };
    bake(); requestAnimationFrame(()=>box.classList.add('on'));
    const show=k=>{ /* next line, or the end */
      step=k; if(k<4){ ps[k].classList.add('on'); ps[k].removeAttribute('aria-hidden'); } else { say.classList.add('gone'); Sound.mix({rain:.11,cafe:.04}); }
      if(RM){ was.getContext('2d').drawImage(cv,0,0); was.classList.remove('go'); void was.offsetWidth; was.classList.add('go'); }
    };
    const next=()=>{ if(real>5&&step<3) t=Math.max(t,CUE[step+1]); else if(real>5&&step===3&&t>CUE[3]+1) t=Math.max(t,CUE[4]); };
    const key=e=>{ if(e.key==='Enter'||e.key===' '){ if(e.target.closest&&e.target.closest('button')) return; e.preventDefault(); next(); } };
    box.addEventListener('click',next); addEventListener('keydown',key);
    const loop=now=>{
      const dt=clamp((now-prev)/1000,0,.1); prev=now; t+=dt; real+=dt;
      if(W!==kw||V!==kv||DPR!==kd) bake();
      if(step<4&&t>=CUE[step+1]) show(step+1);
      const end=step===4,k=Math.min(1,dt*1.15),to=(n,v)=>{ o[n]=RM?v:o[n]+(v-o[n])*k; };
      to('dry',step>0&&!end?1:0); to('umb',step>1?1:0); to('rain',end?.3:1); to('last',end?0:1);
      const b=t%7.3,fl=!RM&&!end&&b>5&&b<5.7?1-.38*Math.pow(Math.sin((b-5)/.7*Math.PI*2),2):1; o.dim=RM?(end?.4:1):(o.dim===undefined?1:o.dim+((end?.4:1)-o.dim)*k); o.lamp=o.dim*fl;
      o.walk=step<3?0:RM?(end?0:.42):clamp((t-CUE[3]-.7)/5.2);
      drawPark(c,q,o,t);
      if(!out&&t>CUE[4]+6.5){ out=true; box.classList.add('dark'); Sound.mix({rain:0,cafe:.04}); setTimeout(finish,1700); }
      raf=requestAnimationFrame(loop);
    };
    function finish(){
      cancelAnimationFrame(raf); removeEventListener('keydown',key); document.body.classList.remove('raining');
      for(const e of ['#send','#journal','#items','#dim']) $(e).style.cssText+=';transition:none;opacity:0'; void box.offsetWidth;
      cv.remove(); was.remove(); say.remove(); done(); box.classList.add('off'); setTimeout(()=>box.remove(),1900);
    }
    raf=requestAnimationFrame(loop);
  });
}
