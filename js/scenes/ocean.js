'use strict';

/* ocean scene */
const pos=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];
function ocean(c,ln,t){
  const s=F.s,x=F.x,w=s*.66,h=s*1.62,by=gy;
  let g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#0c1326'); g.addColorStop(1,'#0b1a29'); c.fillStyle=g; c.fillRect(0,0,W,H);
  g=c.createRadialGradient(W*.1,0,0,W*.1,0,V*.6); g.addColorStop(0,'rgba(255,180,96,.16)'); g.addColorStop(1,'rgba(255,180,96,0)'); c.fillStyle=g; c.fillRect(0,0,W,H);
  c.fillStyle='#1c1620'; c.fillRect(0,by-s*.05,W,H); c.fillStyle='rgba(255,214,160,.12)'; c.fillRect(0,by-s*.05,W,1.2);
  const lvl=.26+.66*ss(0,8,ln), fl=ss(8.1,10.6,ln)*(1-ss(12.3,14.8,ln)), glass=ss(12.6,14.4,ln), jar=1-ss(11.2,12.4,ln);
  g=c.createRadialGradient(x,by-h*.45,0,x,by-h*.45,s*1.9); g.addColorStop(0,`rgba(70,205,215,${.18+.2*lvl})`); g.addColorStop(1,'rgba(40,150,180,0)'); c.fillStyle=g; c.fillRect(0,0,W,H);
  const wave=(y,a,k,sp,x0,x1)=>{ c.beginPath(); c.moveTo(x0,y); const n=Math.max(8,(x1-x0)/14|0); for(let i=0;i<=n;i++){ const X=lerp(x0,x1,i/n); c.lineTo(X,y+Math.sin(X*k+t*sp)*a+Math.sin(X*k*2.3-t*sp*.7)*a*.4); } };
  const water=(y,b,x0,x1)=>{ const q=c.createLinearGradient(0,y,0,b); q.addColorStop(0,'#5fd0cf'); q.addColorStop(.25,'#2b93a6'); q.addColorStop(1,'#0f4668'); wave(y,s*.018,.07,1.7,x0,x1); c.lineTo(x1,b); c.lineTo(x0,b); c.closePath(); c.fillStyle=q; c.fill(); wave(y,s*.018,.07,1.7,x0,x1); c.strokeStyle='rgba(220,255,250,.75)'; c.lineWidth=1.6; c.stroke(); };
  if(jar>0){ c.globalAlpha=jar;
    const top=by-h, body=()=>{ c.beginPath(); c.moveTo(x-w*.72,top+s*.16); c.lineTo(x-w*.72,top+s*.24); c.bezierCurveTo(x-w,top+s*.34,x-w,top+s*.4,x-w,top+s*.52); c.lineTo(x-w,by-s*.14); c.quadraticCurveTo(x-w,by,x-w+s*.14,by); c.lineTo(x+w-s*.14,by); c.quadraticCurveTo(x+w,by,x+w,by-s*.14); c.lineTo(x+w,top+s*.52); c.bezierCurveTo(x+w,top+s*.4,x+w,top+s*.34,x+w*.72,top+s*.24); c.lineTo(x+w*.72,top+s*.16); };
    c.save(); body(); c.clip(); const wy=by-lvl*(h-s*.16); water(wy,by,x-w,x+w);
    c.fillStyle='rgba(210,255,250,.5)'; for(let i=0;i<14;i++){ const k=(t*.09*(1+i%3*.4)+i*.137)%1,yy=lerp(by,wy,k); c.beginPath(); c.arc(x+Math.sin(i*7.3)*w*.8+Math.sin(t+i)*3,yy,1+i%3,0,TAU); c.fill(); } c.restore();
    const open=ss(7.5,9,ln), sp=ss(8,8.7,ln);
    if(sp>0){ c.fillStyle=`rgba(80,195,205,${.55*sp})`; for(const d of [-1,1]){ c.beginPath(); c.moveTo(x+d*w*.2,top+s*.12); c.quadraticCurveTo(x+d*w*.95,top+s*.08,x+d*(w*1.08),top+s*.5); c.lineTo(x+d*(w*1.2+Math.sin(t*3)*3),lerp(top+s*.5,by+s*.1,sp)); c.lineTo(x+d*w*.95,lerp(top+s*.5,by+s*.1,sp)); c.quadraticCurveTo(x+d*w*.96,top+s*.3,x+d*w*.6,top+s*.2); c.fill(); } }
    body(); c.strokeStyle='rgba(215,240,245,.55)'; c.lineWidth=2.2; c.stroke(); c.strokeStyle='rgba(255,255,255,.28)'; c.lineWidth=s*.035; c.lineCap='round'; c.beginPath(); c.moveTo(x-w*.8,top+s*.62); c.lineTo(x-w*.8,by-s*.36); c.stroke();
    c.save(); c.translate(x+open*w*1.1,top+s*.1-Math.sin(open*Math.PI*.6)*s*.32+open*s*.1); c.rotate(open*.9); c.globalAlpha=jar*(1-ss(9,10,ln)); c.fillStyle='#a08355'; c.beginPath(); c.roundRect(-w*.8,-s*.08,w*1.6,s*.17,4); c.fill(); c.strokeStyle='rgba(50,32,14,.5)'; c.lineWidth=1; c.beginPath(); for(let i=-8;i<9;i++){ c.moveTo(i*w*.092,-s*.06); c.lineTo(i*w*.092,s*.07); } c.stroke(); c.restore(); c.globalAlpha=1; }
  if(glass>0){ c.globalAlpha=glass; const a=s*.42,b=s*.33,th=s*.98,top=by-th; c.save(); c.beginPath(); c.moveTo(x-a,top); c.lineTo(x-b,by); c.lineTo(x+b,by); c.lineTo(x+a,top); c.closePath(); c.clip(); water(top+th*.24,by-s*.05,x-a,x+a); c.restore(); c.strokeStyle='rgba(220,242,246,.7)'; c.lineWidth=2; c.beginPath(); c.moveTo(x-a,top); c.lineTo(x-b,by); c.lineTo(x+b,by); c.lineTo(x+a,top); c.stroke(); c.beginPath(); c.ellipse(x,top,a,a*.13,0,0,TAU); c.stroke(); c.globalAlpha=1; }
  if(fl>0){ const y=lerp(H+30,-V*.06,fl); for(let i=0;i<3;i++){ const yy=y+i*V*.035; const q=c.createLinearGradient(0,yy,0,H); q.addColorStop(0,['rgba(70,176,186,.5)','rgba(32,122,146,.6)','rgba(16,74,104,.72)'][i]); q.addColorStop(1,['rgba(12,70,98,.5)','rgba(8,50,78,.62)','rgba(5,28,50,.8)'][i]); wave(yy,V*.013,.012+i*.004,1.1+i*.35,-5,W+5); c.lineTo(W+5,H+40); c.lineTo(-5,H+40); c.closePath(); c.fillStyle=q; c.fill(); }
    const u=ss(.55,1,fl); if(u>0){ c.save(); c.globalCompositeOperation='lighter'; for(let i=0;i<5;i++){ const X=W*(.1+i*.22)+Math.sin(t*.2+i)*20; const q=c.createLinearGradient(0,0,0,V*.8); q.addColorStop(0,`rgba(150,235,230,${.08*u})`); q.addColorStop(1,'rgba(150,235,230,0)'); c.fillStyle=q; c.beginPath(); c.moveTo(X,0); c.lineTo(X+30,0); c.lineTo(X-W*.12+80,V*.8); c.lineTo(X-W*.12-40,V*.8); c.fill(); } c.restore();
      c.strokeStyle=`rgba(210,250,250,${.4*u})`; c.lineWidth=1; for(let i=0;i<22;i++){ const k=(t*.05*(1+i%4*.3)+i*.083)%1; c.beginPath(); c.arc((i*97.3)%W+Math.sin(t*.8+i)*8,H*(1-k),1.5+i%5,0,TAU); c.stroke(); } } }
  const f=ss(8,10.5,ln),b=RM?0:1; pos[0]=[x+Math.sin(t*.7)*s*(.08+.12*f)*b, by-Math.max(.26,lvl*.62)*h*(1+.1*f)+Math.sin(t*1.1)*5*b, Math.sin(t*.6)*6*b-3, ss(.3,1.2,ln)*(1-ss(11.2,12.3,ln))||0];
}
