'use strict';

/* table wood */
function drawWood(){
  const c=wood.getContext('2d'),r=rng(9); c.setTransform(DPR,0,0,DPR,0,0);
  const pw=P?W*.36:W*.15;
  for(let x=-10,i=0;x<W;x+=pw,i++){
    c.fillStyle=mix([74,44,28],[54,31,21],r()); c.fillRect(x,0,pw,H);
    for(let k=0;k<26;k++){ const gx=x+r()*pw; c.strokeStyle=`rgba(${r()>.5?'24,12,8':'140,88,52'},${.05+r()*.13})`; c.lineWidth=.6+r()*1.6; c.beginPath(); c.moveTo(gx,0); c.bezierCurveTo(gx+r()*14-7,H*.3,gx+r()*18-9,H*.7,gx+r()*8-4,H); c.stroke(); }
    c.fillStyle='rgba(10,5,4,.7)'; c.fillRect(x-1,0,2,H);
  }
  const g=c.createRadialGradient(W*.5,H*.35,0,W*.5,H*.4,Math.max(W,H)*.75); g.addColorStop(0,'rgba(255,186,104,.34)'); g.addColorStop(.5,'rgba(190,100,50,.1)'); g.addColorStop(1,'rgba(8,6,14,.6)'); c.fillStyle=g; c.fillRect(0,0,W,H);
}

/* cafe window */
let front,sky,win;
function bakeFront(){
  win=P?{x:W*.06,y:V*.035,w:W*.88,h:V*.53}:{x:W*.12,y:V*.04,w:W*.76,h:V*.56};
  const r=rng(21); sky=mkCanvas(W*DPR,H*DPR); let c=sky.getContext('2d'); c.scale(DPR,DPR);
  let g=c.createLinearGradient(0,win.y,0,win.y+win.h); g.addColorStop(0,'#080b1e'); g.addColorStop(.65,'#171c3d'); g.addColorStop(1,'#33294a'); c.fillStyle=g; c.fillRect(win.x,win.y,win.w,win.h);
  for(let i=0;i<110;i++){ c.fillStyle=`rgba(235,238,255,${.15+r()*.6})`; const z=.5+r()*1.1; c.fillRect(win.x+r()*win.w,win.y+r()*win.h*.8,z,z); }
  front=mkCanvas(W*DPR,H*DPR); c=front.getContext('2d'); c.scale(DPR,DPR);
  const by=win.y+win.h;
  for(let layer=0;layer<2;layer++){ let x=win.x; while(x<win.x+win.w){ const bw=20+r()*38,bh=win.h*(layer?.05+r()*.12:.12+r()*.13); c.fillStyle=layer?'#0b0d1c':'#141731'; c.fillRect(x,by-bh,bw+1,bh);
    for(let k=0;k<bw*bh/170;k++) if(r()>.5){ c.fillStyle=`rgba(255,205,130,${.25+r()*.5})`; c.fillRect(x+3+Math.floor(r()*(bw-7)/6)*6,by-bh+5+Math.floor(r()*(bh-6)/8)*8,2.4,3.4); } x+=bw; } }
  c.beginPath(); c.rect(0,0,W,H); c.rect(win.x,win.y,win.w,win.h); g=c.createLinearGradient(0,0,0,by); g.addColorStop(0,'#17121f'); g.addColorStop(1,'#231a25'); c.fillStyle=g; c.fill('evenodd');
  c.strokeStyle='#38251e'; c.lineWidth=11; c.strokeRect(win.x,win.y,win.w,win.h); c.strokeStyle='#5c3e2c'; c.lineWidth=1.5; c.strokeRect(win.x+5,win.y+5,win.w-10,win.h-10);
  c.fillStyle='#38251e'; const mw=P?5:7; if(P) c.fillRect(W/2-mw/2,win.y,mw,win.h); else for(const k of [1/3,2/3]) c.fillRect(win.x+win.w*k-mw/2,win.y,mw,win.h);
  c.fillStyle='#4a3124'; c.fillRect(win.x-14,by+2,win.w+28,11);
  const ty=by+V*.055; win.ty=ty; g=c.createLinearGradient(0,ty,0,H); g.addColorStop(0,'#3a2219'); g.addColorStop(1,'#1f120f'); c.fillStyle=g; c.fillRect(0,ty,W,H-ty);
  for(let i=0;i<26;i++){ c.strokeStyle=`rgba(${i%2?'12,6,5':'130,80,48'},.16)`; const y=ty+Math.pow(i/26,1.6)*(H-ty); c.beginPath(); c.moveTo(0,y); c.bezierCurveTo(W*.3,y+4,W*.6,y-4,W,y+2); c.stroke(); }
  c.fillStyle='rgba(255,214,160,.13)'; c.fillRect(0,ty,W,1.5);
}

/* fireworks */
let fw=[],fwOn=false,fwA=1,fwNext=0,flash=0;
const HUES=[[255,206,120],[255,140,120],[150,210,235],[245,235,210],[222,160,225],[170,225,170]];
function burst(x,y,big){ const col=HUES[Math.random()*HUES.length|0],n=P?46:64,v=(big?.44:.31)*(.8+Math.random()*.4),q=[],m=Math.min(win.w,win.h*1.3),kx=m/win.w,ky=m/win.h; for(let i=0;i<n;i++){ const a=i/n*TAU+Math.random()*.12,k=v*(i%2?1:.62)*(.88+Math.random()*.2); q.push({x,y,vx:Math.cos(a)*k*kx,vy:Math.sin(a)*k*ky}); } fw.push({t:0,life:1.7+Math.random()*.8,col,q}); flash=1; Sound.boom(); }
function stepFw(dt,now){
  if(RM){ if(fwOn&&!fw.length){ burst(.27,.3,1);burst(.72,.24,1);burst(.52,.52); fw.forEach(b=>{ b.t=.55; for(const p of b.q){ p.x+=p.vx*.55; p.y+=p.vy*.55; } }); } fwA+=((fwOn?1:0)-fwA)*Math.min(1,dt*1.5); return; }
  fwA=1;
  if(fwOn&&now>fwNext){ fw.push({rocket:1,t:0,x:.14+Math.random()*.72,y:1,ty:.14+Math.random()*.36,col:[255,220,170],q:[]}); fwNext=now+(fwOn===2?430:560)+Math.random()*480; }
  for(const b of fw){ b.t+=dt; if(b.rocket){ b.y+=(b.ty-.03-b.y)*dt*2.3; if(b.y<b.ty){ b.dead=1; burst(b.x,b.y,Math.random()>.45); } }
    else { const d=Math.exp(-dt*1.5); for(const p of b.q){ p.vx*=d; p.vy=p.vy*d+.075*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; } if(b.t>b.life) b.dead=1; } }
  fw=fw.filter(b=>!b.dead); flash*=Math.exp(-dt*3.5);
}
function drawFw(c,x0,y0,w,h,a,lw,flip){
  const m=Math.min(w,h*1.3); c.globalCompositeOperation='lighter'; c.lineCap='round';
  for(const b of fw){ const k=b.rocket?.8:clamp(1-b.t/b.life)*fwA; if(k<=0) continue; c.beginPath();
    const Y=y=>flip?y0+h*(1-y):y0+h*y, f=flip?-1:1;
    if(b.rocket){ const x=x0+b.x*w; c.moveTo(x,Y(b.y)); c.lineTo(x,Y(b.y+.045)); }
    else { const cx=b.q[0]; for(const p of b.q){ const X=x0+p.x*w, ax=p.vx*w*.26, ay=p.vy*h*.26*f; c.moveTo(X,Y(p.y)); c.lineTo(X-ax,Y(p.y)-ay-.4); } }
    const co=b.col.join(','); c.strokeStyle=`rgba(${co},${a*k*.28})`; c.lineWidth=lw*3.6; c.stroke(); c.strokeStyle=`rgba(${co},${a*k})`; c.lineWidth=lw; c.stroke();
    if(!b.rocket&&b.t<.9){ let X=0,Z=0; for(const p of b.q){ X+=p.x; Z+=p.y; } X=x0+X/b.q.length*w; Z=Y(Z/b.q.length); const R=m*.34,g=c.createRadialGradient(X,Z,0,X,Z,R); g.addColorStop(0,`rgba(${co},${.42*(1-b.t/.9)*fwA})`); g.addColorStop(1,`rgba(${co},0)`); c.fillStyle=g; c.fillRect(X-R,Z-R,R*2,R*2); } }
  c.globalCompositeOperation='source-over';
}

/* window scene */
let lamp=0,final=false,dawn=0;
function drawCup(c,x,y0,w,t,reflect){
  const rx=w*.41,bx2=w*.32,ry=rx*.33,y=y0-w*.2,b=y0+w*.66,top=y+ry*.55,h=b-top;
  c.lineCap='round'; c.lineJoin='round';
  /* coaster */
  c.fillStyle='rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(x+3,b+5,w*.52,w*.15,0,0,TAU); c.fill();
  c.fillStyle='#7d5433'; c.beginPath(); c.ellipse(x,b+3,w*.49,w*.135,0,0,TAU); c.fill(); c.fillStyle='#a87a4c'; c.beginPath(); c.ellipse(x,b,w*.49,w*.13,0,0,TAU); c.fill();
  const body=yy=>{ const k=(yy-y)/(b-y),r=lerp(rx,bx2,k); c.beginPath(); c.moveTo(x-r,yy); c.lineTo(x-bx2,b); c.quadraticCurveTo(x,b+w*.13,x+bx2,b); c.lineTo(x+r,yy); };
  /* milk and matcha */
  const sr=rx*.955; c.save(); body(top); c.quadraticCurveTo(x,top+ry*1.6,x-sr,top); c.clip();
  let g=c.createLinearGradient(0,top,0,b+w*.06); g.addColorStop(0,'#6f9240'); g.addColorStop(.4,'#86a852'); g.addColorStop(.62,'#bfcf97'); g.addColorStop(.8,'#eef0dc'); g.addColorStop(1,'#f8f5ea'); c.fillStyle=g; c.fillRect(x-w,top-ry,w*2,h+w*.3);
  c.lineWidth=w*.045; for(let i=0;i<5;i++){ const X=x+(i-2)*w*.15; c.strokeStyle=i%2?'rgba(134,168,82,.5)':'rgba(250,248,236,.38)'; c.beginPath(); c.moveTo(X,top+h*(i%2?.42:.3)); c.bezierCurveTo(X+w*.09,top+h*.5,X-w*.08,top+h*.62,X+w*.03,top+h*(i%2?.84:.68)); c.stroke(); }
  /* ice */
  const ice=(X,Y,a,z,o)=>{ c.save(); c.translate(X,Y); c.rotate(a); c.fillStyle=`rgba(240,252,240,${o})`; c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=Math.max(.8,w*.009); c.beginPath(); c.roundRect(-z/2,-z/2,z,z,z*.2); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-z*.26,-z*.26); c.lineTo(z*.1,-z*.26); c.stroke(); c.restore(); };
  ice(x-w*.2,top+h*.3,-.25,w*.2,.32); ice(x+w*.06,top+h*.36,.35,w*.21,.28); ice(x+w*.25,top+h*.25,-.12,w*.17,.32); ice(x-w*.06,top+h*.56,.12,w*.17,.22);
  c.restore();
  /* surface */
  c.save(); c.beginPath(); c.ellipse(x,top,sr,ry,0,0,TAU); c.fillStyle=reflect?'#4d6a2c':'#86a852'; c.fill(); c.clip();
  if(reflect){ c.fillStyle='rgba(26,44,52,.6)'; c.beginPath(); c.ellipse(x,top,sr*.9,ry*.86,0,0,TAU); c.fill(); drawFw(c,x-sr*.95,top-ry*1.05,sr*1.9,ry*2.1,.95,1.1,true);
    c.strokeStyle='rgba(235,245,215,.14)'; c.lineWidth=1; for(let i=0;i<2;i++){ const k=((RM?.4:t*.12)+i*.5)%1; c.globalAlpha=1-k; c.beginPath(); c.ellipse(x,top,sr*k,ry*k,0,0,TAU); c.stroke(); } c.globalAlpha=1; }
  c.restore(); c.strokeStyle='#a9c26f'; c.lineWidth=w*.018; c.beginPath(); c.ellipse(x,top,sr,ry,0,0,TAU); c.stroke();
  ice(x-sr*.66,top-ry*.08,-.2,w*.13,.6); ice(x+sr*.38,top+ry*.42,.3,w*.12,.55);
  /* straw */
  const X1=x+sr*.52,Y1=top-ry*.1,X2=x+w*.5,Y2=y-w*.42; c.lineCap='butt'; c.strokeStyle='#f3b6c4'; c.lineWidth=w*.065; c.beginPath(); c.moveTo(X1,Y1); c.lineTo(X2,Y2); c.stroke(); c.strokeStyle='#fff6f3'; c.setLineDash([w*.045,w*.085]); c.beginPath(); c.moveTo(X1,Y1); c.lineTo(X2,Y2); c.stroke(); c.setLineDash([]); c.lineCap='round';
  /* glass */
  body(y); c.strokeStyle='rgba(228,244,240,.62)'; c.lineWidth=Math.max(1,w*.016); c.stroke(); c.beginPath(); c.ellipse(x,y,rx,ry,0,0,TAU); c.stroke();
  c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=w*.03; c.beginPath(); c.moveTo(x-rx*.82,top+h*.24); c.lineTo(x-rx*.72,top+h*.74); c.stroke();
  /* cold drops */
  c.fillStyle='rgba(240,252,250,.6)'; for(let i=0;i<13;i++){ const k=.2+((i*.377)%1)*.72,q=((i*.618)%1)*2-1; c.beginPath(); c.ellipse(x+q*lerp(rx,bx2,k)*.9,top+h*k,w*.009*(1+i%3*.35),w*.012*(1+i%3*.5),0,0,TAU); c.fill(); }
}
function drawFront(t,now,dt){
  stepFw(dt,now); const c=bx; c.setTransform(1,0,0,1,0,0); c.drawImage(sky,0,0); c.setTransform(DPR,0,0,DPR,0,0);
  c.save(); c.beginPath(); c.rect(win.x,win.y,win.w,win.h); c.clip();
  if(dawn>0){ const g=c.createLinearGradient(0,win.y,0,win.y+win.h); g.addColorStop(0,'rgba(40,52,104,0)'); g.addColorStop(.6,`rgba(116,92,140,${.45*dawn})`); g.addColorStop(1,`rgba(240,160,120,${.7*dawn})`); c.fillStyle=g; c.fillRect(win.x,win.y,win.w,win.h); }
  if(flash>.02&&!RM){ c.fillStyle=`rgba(255,215,170,${flash*.07})`; c.fillRect(win.x,win.y,win.w,win.h); }
  drawFw(c,win.x,win.y,win.w,win.h,.95,P?1.6:2); c.restore();
  c.setTransform(1,0,0,1,0,0); c.drawImage(front,0,0); c.setTransform(DPR,0,0,DPR,0,0);
  const ty=win.ty, k=P?1:1.5, lx=P?W*.86:W*.8, ly=ty+16*k;
  const cw=P?104:170, cx=final?(P?W*.02:W*.07):(P?W*.06:W*.16), cy=final&&P?V*.83:ty-cw*.36;
  if(ready(bunnyImg)){ const w=final?(P?50:62):(P?38:62),h=w*100/64,x=final?(P?W*.13:W*.64):(P?W*.375:W*.315),y=final?(P?V*.835-h*.9:V*.74-h):ty+10*k-h; c.drawImage(bunnyImg,x,y,w,h); }
  if(catImg.complete&&catImg.naturalWidth){ const b=RM?0:Math.sin(t*1.35)*.012; c.drawImage(catImg,cx,cy-cw*.7*b,cw,cw*.7*(1+b)); }
  if(ready(capyImg)){ const low=!P&&V<500,h=final?(P?clamp(V*.092,46,100):V*(low?.22:.19)):(P?W*.2:V*.2),w=h*120/140,b=RM?0:Math.sin(t*1.2+1)*.01;
    const x=final?(P?W*.815:low?Math.max(6,(W*.41-250-w)/2):Math.min(W*.885,W-w-12)):(P?W*.035:W*(low?.33:.27)),y=V*(final?(P?.9:.94):(P?.785:.87)); c.drawImage(capyImg,x,y-h*(1+b),w,h*(1+b)); }
  if(ready(pastryImg)){ const w=final?(P?88:112):(P?54:88),x=final?(P?W*.05:W*.605):(P?W*.655:W*.685),y=final?(P?V*.92:V*.85):ty+3*k; c.drawImage(pastryImg,x,y,w,w*62/94); }
  if(final) drawCup(c,P?W*.62:W*.79,P?V*.83:V*.73,P?Math.min(W*.4,V*.2):Math.min(V*.24,W*.16),t,true);
  else drawCup(c,P?W*.55:W*.62,ty-16*k,P?46:74,t,false);
  if(!final||!P){
    if(final){ c.save(); c.translate(W*.13,0); }
    c.fillStyle='#6d4a2c'; c.beginPath(); c.ellipse(lx,ly,24*k,6*k,0,0,TAU); c.fill(); c.fillRect(lx-2.5*k,ly-66*k,5*k,66*k);
    c.fillStyle=lamp>.02?mix([80,58,44],[236,168,92],lamp):'#503a2c'; c.beginPath(); c.moveTo(lx-17*k,ly-112*k); c.lineTo(lx+17*k,ly-112*k); c.lineTo(lx+36*k,ly-60*k); c.quadraticCurveTo(lx,ly-52*k,lx-36*k,ly-60*k); c.fill();
    if(final) c.restore();
  }
  const dk=.52*(1-lamp); if(dk>.01){ c.fillStyle=`rgba(5,6,16,${dk})`; c.beginPath(); c.rect(0,0,W,H); c.rect(win.x+5,win.y+5,win.w-10,win.h-10); c.fill('evenodd'); }
  if(lamp>.01){ c.globalCompositeOperation='lighter'; let g=c.createRadialGradient(lx,ly-70*k,0,lx,ly-70*k,190*k); g.addColorStop(0,`rgba(255,176,88,${.5*lamp})`); g.addColorStop(1,'rgba(255,150,60,0)'); c.fillStyle=g; c.fillRect(0,0,W,H);
    c.save(); c.translate(W*(P?.55:.52),V*.82); c.scale(1,.42); g=c.createRadialGradient(0,0,0,0,0,P?W*.7:W*.42); g.addColorStop(0,`rgba(255,170,84,${.34*lamp})`); g.addColorStop(1,'rgba(255,150,60,0)'); c.fillStyle=g; c.fillRect(-W,-H,W*2,H*2); c.restore(); c.globalCompositeOperation='source-over'; }
}
