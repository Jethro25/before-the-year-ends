'use strict';

/* wall scene */
let wallTex,brick={x:0,y:0},vines=[];
function bakeWall(){
  const r=rng(33),s=F.s,bw=s*.56,bh=s*.185,top=P?V*.13:V*.12; wallTex=mkCanvas(W*DPR,(gy-top)*DPR); wallTex.top=top; const c=wallTex.getContext('2d'); c.scale(DPR,DPR); c.fillStyle='#2a1f22'; c.fillRect(0,0,W,gy);
  const hx=P?F.x-s*.76:F.x-s*1.05,rowH=P?6:9; brick={x:hx,y:top+bh*(rowH+.5)};
  for(let y=0,j=0;y<gy-top;y+=bh,j++) for(let x=hx-bw/2-bw*Math.ceil(hx/bw+1)+(j%2!==rowH%2?bw/2:0);x<W;x+=bw){ const hit=j===rowH&&Math.abs(x+bw/2-hx)<2; c.fillStyle=hit?'hsl(14 34% 33%)':`hsl(${10+r()*10} ${26+r()*12}% ${24+r()*11}%)`; c.beginPath(); c.roundRect(x+1.3,y+1.3,bw-2.6,bh-2.6,2); c.fill(); c.fillStyle=`rgba(255,220,190,${r()*.09})`; c.fillRect(x+2,y+2,bw-4,1.4); for(let k=0;k<5;k++){ c.fillStyle=`rgba(15,8,10,${r()*.3})`; c.fillRect(x+r()*(bw-4),y+r()*(bh-3),1+r()*3,1+r()*1.6); } }
  c.fillStyle='#4a3a3a'; c.fillRect(0,0,W,5);
}
function bakeVines(){
  const r=rng(12),s=F.s,top=wallTex.top; vines=[];
  const add=(x,y,dir,len,door,delay)=>{ const p=[]; let a=0; const st=s*.075; for(let i=0;i<len;i++){ p.push({x,y,l:r()*TAU,z:s*(.04+r()*.032),c:r()*3|0}); a=clamp(a+(r()-.5)*.7,-.75,.75); x+=Math.sin(a)*st; y+=dir*Math.cos(a)*st; if(dir<0&&y<top-4) break; if(dir>0&&y>gy-3) break; } vines.push({p,door,delay}); };
  for(let x=s*.06;x<W;x+=s*.3){ const d=Math.abs(x-F.x); if(d<s*.42) continue; add(x+r()*s*.12,gy,-1,(8+r()*17)|0,0,r()*2.5); }
  for(let i=0;i<13;i++){ const o=(i-6)/6; add(F.x+o*s*.4,gy-s*1.42-r()*s*.12,1,22,o<0?-1:1,2.2+r()*2); }
  for(let i=0;i<4;i++) add(F.x+(i-1.5)*s*.22,gy-s*1.35,-1,(5+r()*9)|0,0,1.5+r());
}
function wall(c,ln,t){
  const s=F.s,x=F.x,top=wallTex.top,ph=ln/16*2, d=.5-.5*Math.cos((ph+.35)*TAU), day=ss(.15,.85,d);
  let g=c.createLinearGradient(0,0,0,top*2.2); g.addColorStop(0,mix([9,12,32],[84,112,140],day)); g.addColorStop(1,mix([32,28,58],[196,150,126],day)); c.fillStyle=g; c.fillRect(0,0,W,top+6);
  const orb=(p,sun)=>{ if(p<0||p>1) return; const X=W*p,Y=top*.72-Math.sin(p*Math.PI)*top*.36,R=s*.1; g=c.createRadialGradient(X,Y,0,X,Y,R*4); g.addColorStop(0,sun?'rgba(255,214,150,.6)':'rgba(214,224,255,.4)'); g.addColorStop(1,'rgba(255,220,170,0)'); c.fillStyle=g; c.fillRect(X-R*4,Y-R*4,R*8,R*8); c.fillStyle=sun?'#ffdf9e':'#e6e9f6'; c.beginPath(); c.arc(X,Y,R,0,TAU); c.fill(); };
  const q=(ph+.35)%1; orb((q-.22)/.56,true); orb(((q+.5)%1-.22)/.56,false);
  c.drawImage(wallTex,0,top,W,gy-top);
  /* door */
  const w=s*.34,h=s*1.2,arch=()=>{ c.beginPath(); c.moveTo(x-w,gy); c.lineTo(x-w,gy-h+w*.7); c.quadraticCurveTo(x-w,gy-h,x,gy-h); c.quadraticCurveTo(x+w,gy-h,x+w,gy-h+w*.7); c.lineTo(x+w,gy); c.closePath(); };
  arch(); c.fillStyle='#4a3323'; c.fill(); c.strokeStyle='#221614'; c.lineWidth=s*.05; c.stroke(); c.lineWidth=1.2; c.strokeStyle='rgba(18,9,6,.65)'; c.beginPath(); for(let i=-2;i<3;i++){ c.moveTo(x+i*w*.36,gy-h+w*.3); c.lineTo(x+i*w*.36,gy); } c.stroke();
  c.fillStyle='#1e1514'; c.fillRect(x-w*.95,gy-h*.72,w*1.1,s*.035); c.fillRect(x-w*.95,gy-h*.24,w*1.1,s*.035); c.fillStyle='#c19a52'; c.beginPath(); c.arc(x+w*.68,gy-h*.42,s*.032,0,TAU); c.fill();
  c.fillStyle=mix([15,17,22],[44,43,33],day*.8); c.fillRect(0,gy,W,H-gy);
  const light=ss(9,13,ln);
  /* vines */
  const part=ss(8,10.2,ln), leafP=[new Path2D(),new Path2D(),new Path2D()], stem=new Path2D();
  for(const v of vines){ const G=clamp((ln+.6-v.delay)/5.2)*v.p.length; if(G<=0) continue; const off=(p,i)=>v.door?v.door*part*s*.36*ss(0,7,i)+(v.door*part*i*.6):0;
    const sway=RM?0:Math.sin(t*.7+v.delay*5)*1.2; let first=true;
    for(let i=0;i<v.p.length&&i<G;i++){ const p=v.p[i],X=p.x+off(p,i)+sway*i*.08; if(first){stem.moveTo(X,p.y);first=false;} else stem.lineTo(X,p.y); const z=p.z*clamp(G-i); if(!v.door&&Math.abs(X-brick.x)<s*.46&&Math.abs(p.y-brick.y)<s*.19) continue; const L=leafP[p.c]; L.moveTo(X+z,p.y); L.ellipse(X+Math.cos(p.l)*z*.8,p.y+Math.sin(p.l)*z*.5,z,z*.62,p.l,0,TAU); } }
  c.strokeStyle='#34432c'; c.lineWidth=1.8; c.stroke(stem); ['#3e5a38','#547048','#2f4a34'].forEach((k,i)=>{ c.fillStyle=k; c.fill(leafP[i]); });
  /* night tint */
  c.fillStyle=`rgba(9,11,34,${.58-.5*day})`; c.fillRect(0,top,W,H-top);
  if(light>0){ const f=light*(RM?1:.93+.07*Math.sin(t*2.1)); c.fillStyle=`rgba(255,205,120,${f})`; c.fillRect(x-w*.95,gy-s*.03,w*1.9,s*.035); g=c.createLinearGradient(0,gy,0,gy+s*.8); g.addColorStop(0,`rgba(255,190,100,${.5*f})`); g.addColorStop(1,'rgba(255,170,80,0)'); c.fillStyle=g; c.beginPath(); c.moveTo(x-w*.95,gy); c.lineTo(x+w*.95,gy); c.lineTo(x+w*2,gy+s*.8); c.lineTo(x-w*2,gy+s*.8); c.fill(); }
  /* figure */
  const X=x+s*.6,b=RM?0:Math.sin(t*1.3)*s*.006; c.fillStyle='rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(X+s*.08,gy+s*.02,s*.28,s*.04,0,0,TAU); c.fill();
  const limb=(col,w,p)=>{ c.strokeStyle=col; c.lineWidth=s*w; c.beginPath(); p.forEach((q,k)=>k?c.lineTo(X+s*q[0],gy+s*q[1]):c.moveTo(X+s*q[0],gy+s*q[1])); c.stroke(); };
  c.lineCap='round'; c.lineJoin='round';
  /* black pants, white shoes */
  limb('#0b0b10',.105,[[.0,-.06],[.19,-.25],[.25,-.07]]);
  c.fillStyle='#1c2b58'; c.beginPath(); c.moveTo(X-s*.13,gy-s*.03); c.quadraticCurveTo(X-s*.16,gy-s*.37-b,X,gy-s*.385-b); c.quadraticCurveTo(X+s*.13,gy-s*.35-b,X+s*.11,gy-s*.03); c.fill();
  limb('#17171e',.1,[[-.03,-.055],[.14,-.24],[.2,-.06]]); limb('#33333e',.012,[[-.01,-.1],[.13,-.275]]);
  c.fillStyle='#f6f4ee'; for(const o of [.25,.19]){ c.beginPath(); c.roundRect(X+s*(o-.05),gy-s*.065,s*.17,s*.065,[s*.03,s*.045,s*.012,s*.012]); c.fill(); } c.fillStyle='#c9c6be'; c.fillRect(X+s*.14,gy-s*.012,s*.17,s*.012);
  /* arm and navy polo */
  limb('#d2a17c',.05,[[.01,-.22],[.07,-.15],[.17,-.21]]); limb('#243669',.085,[[-.01,-.3],[.015,-.22]]);
  c.fillStyle='#d2a17c'; c.fillRect(X-s*.03,gy-s*.42-b,s*.07,s*.05); c.beginPath(); c.arc(X+s*.01,gy-s*.48-b,s*.088,0,TAU); c.fill();
  c.fillStyle='#131e40'; c.beginPath(); c.moveTo(X-s*.07,gy-s*.395-b); c.lineTo(X+s*.075,gy-s*.395-b); c.lineTo(X+s*.085,gy-s*.345-b); c.lineTo(X+s*.035,gy-s*.36-b); c.lineTo(X+s*.01,gy-s*.335-b); c.lineTo(X-s*.07,gy-s*.355-b); c.fill();
  c.fillStyle='#2a1b1a'; c.beginPath(); c.arc(X-s*.006,gy-s*.5-b,s*.096,2.5,6.1); c.fill();
  pos[1]=[brick.x,brick.y,-3,ss(.4,1.4,ln)];
}
