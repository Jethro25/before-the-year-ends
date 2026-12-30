'use strict';

/* space scene */
let stars,t3=0;
function bakeStars(){
  const r=rng(77); stars=mkCanvas(W*DPR,H*DPR); const c=stars.getContext('2d'); c.scale(DPR,DPR); let g=c.createLinearGradient(0,0,W*.4,H); g.addColorStop(0,'#070918'); g.addColorStop(.5,'#10122c'); g.addColorStop(1,'#080a18'); c.fillStyle=g; c.fillRect(0,0,W,H);
  for(const [x,y,k,q] of [[.8,.2,.6,'rgba(92,62,130,.24)'],[.1,.42,.6,'rgba(40,86,130,.2)'],[.6,.8,.7,'rgba(110,52,90,.14)']]){ const R=Math.max(W,V*.7)*k; g=c.createRadialGradient(W*x,V*y,0,W*x,V*y,R); g.addColorStop(0,q); g.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=g; c.fillRect(0,0,W,H); }
  for(let i=0;i<(P?230:420);i++){ const z=r()<.08?1.5:.4+r()*.6; c.fillStyle=`rgba(${r()>.7?'255,226,196':'220,228,255'},${.2+r()*.7})`; c.beginPath(); c.arc(r()*W,r()*H,z,0,TAU); c.fill(); }
}
function space(c,ln,t){
  t=t3; const s=F.s,x=F.x,y=F.y+(P?V*.02:0),R=s*.52; c.drawImage(stars,0,0,W,H); let g;
  c.fillStyle='#fff'; for(let i=0;i<16;i++){ c.globalAlpha=.25+.55*Math.abs(Math.sin(t*.8+i*2.1)); c.beginPath(); c.arc((i*173.7)%W,(i*97.1)%(V*.55),1.1,0,TAU); c.fill(); } c.globalAlpha=1;
  const lit=ss(8,15,ln), moon=t*.32, a=s*1.02,b=s*.36,tl=-.28, mx=Math.cos(moon)*a,my=Math.sin(moon)*b, X=x+mx*Math.cos(tl)-my*Math.sin(tl),Y=y+mx*Math.sin(tl)+my*Math.cos(tl);
  const drawMoon=()=>{ const r=s*.115; g=c.createRadialGradient(X,Y,0,X,Y,r*4); g.addColorStop(0,`rgba(226,228,255,${.3+.3*lit})`); g.addColorStop(1,'rgba(200,210,255,0)'); c.fillStyle=g; c.fillRect(X-r*4,Y-r*4,r*8,r*8); c.fillStyle='#d9dae6'; c.beginPath(); c.arc(X,Y,r,0,TAU); c.fill(); c.fillStyle='rgba(120,124,150,.5)'; for(const [u,v,k] of [[-.3,-.2,.24],[.3,.15,.18],[-.1,.45,.14]]){ c.beginPath(); c.arc(X+u*r,Y+v*r,r*k,0,TAU); c.fill(); } };
  c.strokeStyle='rgba(200,210,255,.12)'; c.lineWidth=1; c.setLineDash([2,6]); c.beginPath(); c.ellipse(x,y,a,b,tl,0,TAU); c.stroke(); c.setLineDash([]);
  if(Math.sin(moon)<0) drawMoon();
  g=c.createRadialGradient(x,y,R*.9,x,y,R*(1.35+.5*lit)); g.addColorStop(0,`rgba(255,204,146,${.08+.42*lit})`); g.addColorStop(1,'rgba(255,180,120,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y,R*2,0,TAU); c.fill();
  c.save(); c.beginPath(); c.arc(x,y,R,0,TAU); c.clip(); c.fillStyle='#1a1d38'; c.fillRect(x-R,y-R,R*2,R*2); c.globalAlpha=lit; g=c.createRadialGradient(x-R*.3,y-R*.35,0,x,y,R*1.15); g.addColorStop(0,'#ffe9bf'); g.addColorStop(.45,'#e4a27e'); g.addColorStop(1,'#6d4a7c'); c.fillStyle=g; c.fillRect(x-R,y-R,R*2,R*2); c.globalAlpha=1;
  for(let i=0;i<6;i++){ c.fillStyle=i%2?'rgba(255,236,206,.09)':'rgba(30,16,50,.17)'; c.beginPath(); c.ellipse(x,y-R*.8+i*R*.32,R*1.1,R*(.07+i%3*.03),-.14,0,TAU); c.fill(); }
  g=c.createLinearGradient(x-R,y-R,x+R,y+R); g.addColorStop(.35,'rgba(6,7,24,0)'); g.addColorStop(1,`rgba(6,7,24,${.85-.4*lit})`); c.fillStyle=g; c.fillRect(x-R,y-R,R*2,R*2); c.restore();
  if(Math.sin(moon)>=0) drawMoon();
  /* shooting stars */
  const sh=1-ss(4,6.5,ln); if(sh>0) for(let k=0;k<5;k++){ const u=(t*.15+k*.21+.1)%1,x0=W*(.62+k*.13),y0=V*(-.02+k*.05),dx=-W*(P?.75:.42),dy=V*.36, m=ss(0,.5,u); if(u<.5){ const px=x0+dx*m,py=y0+dy*m; g=c.createLinearGradient(px,py,px-dx*.17,py-dy*.17); g.addColorStop(0,`rgba(255,226,180,${.95*sh})`); g.addColorStop(1,'rgba(255,160,90,0)'); c.strokeStyle=g; c.lineWidth=2; c.lineCap='round'; c.beginPath(); c.moveTo(px,py); c.lineTo(px-dx*.17,py-dy*.17); c.stroke(); c.fillStyle=`rgba(255,244,220,${sh})`; c.beginPath(); c.arc(px,py,2.2,0,TAU); c.fill(); }
    else { const q=(u-.5)*2; c.fillStyle=`rgba(255,212,164,${(1-q)*.85*sh})`; for(let i=0;i<16;i++){ const an=i*2.4,d=q*s*(.1+(i%5)*.07); c.beginPath(); c.arc(x0+dx+Math.cos(an)*d,y0+dy+Math.sin(an)*d+q*12,1.5*(1-q*.5),0,TAU); c.fill(); } } }
  const du=ss(1,7,ln); c.fillStyle='#e9c9a4'; for(let i=0;i<54*du;i++){ const an=i*2.399+t*.04,d=R*(1.45+(i%9)*.09); c.globalAlpha=.16+.3*((i*7)%5)/5; c.beginPath(); c.arc(x+Math.cos(an)*d*1.25,y+Math.sin(an)*d*.7,.7+i%3*.35,0,TAU); c.fill(); } c.globalAlpha=1;
  /* ship */
  const vis=ss(4,5,ln)*(1-ss(9,11,ln)); if(vis>0){ c.save(); c.globalAlpha=vis; c.translate(x+s*(.8-.12*(ln-4)),y+s*.72+Math.sin(t*.6)*5); c.rotate(t*.35); c.scale(s/150,s/150); c.fillStyle='#b9bccd'; c.beginPath(); c.moveTo(0,-15); c.quadraticCurveTo(9,-4,7,10); c.lineTo(-7,10); c.quadraticCurveTo(-9,-4,0,-15); c.fill(); c.fillStyle='#747891'; c.fillRect(-12,5,5,8); c.fillRect(7,5,5,8); const bl=RM?1:.35+.65*Math.max(0,Math.sin(t*3)); c.fillStyle=`rgba(255,72,62,${bl})`; c.beginPath(); c.arc(0,-3,3.2,0,TAU); c.fill(); g=c.createRadialGradient(0,-3,0,0,-3,26); g.addColorStop(0,`rgba(255,72,62,${.55*bl})`); g.addColorStop(1,'rgba(255,60,50,0)'); c.fillStyle=g; c.fillRect(-26,-29,52,52); c.restore(); }
  pos[2]=[P?W*.44:F.x,P?V*.155:V*.13,-4,ss(.6,2,ln)*.92];
}
