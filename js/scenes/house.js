'use strict';

/* house scene */
const rain=(()=>{ const r=rng(5); return Array.from({length:150},()=>[r(),r(),.6+r()*.7]); })();
function house(c,ln,t){
  const s=F.s,x=F.x,w=s*.78,wh=s*1.2; let g=c.createLinearGradient(0,0,0,gy); g.addColorStop(0,'#0b1023'); g.addColorStop(1,'#232744'); c.fillStyle=g; c.fillRect(0,0,W,H);
  const wet=1-ss(20,23.4,ln), mo=.4+.6*ss(19,24,ln), mx=P?W*.17:W*.1,my=P?V*.15:V*.16,mr=s*.15;
  g=c.createRadialGradient(mx,my,0,mx,my,mr*6); g.addColorStop(0,`rgba(214,224,255,${.5*mo})`); g.addColorStop(1,'rgba(200,214,255,0)'); c.fillStyle=g; c.fillRect(0,0,W,V); c.globalAlpha=mo; c.fillStyle='#eef0fa'; c.beginPath(); c.arc(mx,my,mr,0,TAU); c.fill(); c.globalAlpha=1;
  if(wet<1){ c.fillStyle='#e9edff'; for(let i=0;i<34;i++){ c.globalAlpha=(1-wet)*(.25+(i%5)*.12); c.fillRect((i*131.7)%W,(i*61.3)%(gy*.7),1.5,1.5); } c.globalAlpha=1; }
  /* train */
  const ry=gy-s*.5; c.fillStyle='#14172b'; c.beginPath(); c.moveTo(0,ry+s*.05); c.lineTo(W,ry+s*.05); c.lineTo(W,gy); c.lineTo(0,gy); c.fill(); c.strokeStyle='#353b5c'; c.lineWidth=2; c.beginPath(); c.moveTo(0,ry+s*.05); c.lineTo(W,ry+s*.05); c.stroke();
  const len=s*3.4,run=RM?.5:((t*.075+.3)%1.25), tx=lerp(W+20,-len-20,run); if(run<1.01){ for(let i=0;i<5;i++){ const cx=tx+i*s*.68; if(cx>W||cx<-s) continue; c.fillStyle='#3b4163'; c.beginPath(); c.roundRect(cx,ry-s*.24,s*.65,s*.27,5); c.fill(); c.fillStyle='#ffd594'; for(let k=0;k<4;k++) c.fillRect(cx+s*(.05+k*.148),ry-s*.18,s*.1,s*.1); } }
  c.fillStyle='#12141f'; c.fillRect(0,gy,W,H-gy);
  /* walls */
  c.fillStyle='#2c2a42'; c.fillRect(x-w,gy-wh,w*2,wh); c.strokeStyle='rgba(10,10,24,.3)'; c.lineWidth=1; c.beginPath(); for(let y=gy-wh;y<gy;y+=s*.075){ c.moveTo(x-w,y); c.lineTo(x+w,y); } c.stroke();
  c.fillStyle='#1b1a2c'; c.fillRect(x+w*.5,gy-wh-s*.52,s*.16,s*.4); c.beginPath(); c.moveTo(x-w-s*.12,gy-wh); c.lineTo(x,gy-wh-s*.56); c.lineTo(x+w+s*.12,gy-wh); c.fill();
  const wins=[[-.36,-.36,.66,.44],[-.5,-.9,.32,.32],[.5,-.9,.32,.32],[0,-.9,.32,.32],[0,-1.37,.2,.2]], out=[23.2,20.4,21.2,22,22.7];
  wins.forEach((q,i)=>{ const on=ss(.6+i*1.35,1.3+i*1.35,ln)*(1-ss(out[i]-.6,out[i],ln)); const X=x+q[0]*s,Y=gy+q[1]*s,ww=q[2]*s,h=q[3]*s,l=X-ww/2,tp=Y-h/2;
    c.fillStyle='#14131f'; c.fillRect(l-3,tp-3,ww+6,h+6);
    if(on>0){ c.globalAlpha=on; g=c.createRadialGradient(X,tp+h*.2,0,X,Y,ww*.8); g.addColorStop(0,'#ffe9b4'); g.addColorStop(1,'#dfa05a'); c.fillStyle=g; c.fillRect(l,tp,ww,h); c.fillStyle='rgba(120,66,34,.34)'; c.fillRect(l,tp+h*.82,ww,h*.18); c.strokeStyle='rgba(90,48,24,.7)'; c.lineWidth=1; c.beginPath(); c.moveTo(X,tp); c.lineTo(X,tp+h*.12); c.stroke();
      if(i===1){ c.lineWidth=2; c.beginPath(); c.moveTo(X-5,tp+h*.5); c.lineTo(X-5,tp+h*.92); c.moveTo(X-5,tp+h*.7); c.lineTo(X+7,tp+h*.7); c.lineTo(X+7,tp+h*.92); c.stroke(); }
      if(i===2){ c.strokeRect(X-7,tp+h*.28,14,11); }
      c.globalCompositeOperation='lighter'; g=c.createRadialGradient(X,Y,0,X,Y,ww*1.5); g.addColorStop(0,'rgba(255,176,88,.2)'); g.addColorStop(1,'rgba(255,160,70,0)'); c.fillStyle=g; c.fillRect(X-ww*1.5,Y-ww*1.5,ww*3,ww*3);
      if(q[1]>-1){ g=c.createLinearGradient(0,gy,0,gy+s*.7); g.addColorStop(0,`rgba(255,180,90,${i?.1:.26})`); g.addColorStop(1,'rgba(255,170,80,0)'); c.fillStyle=g; c.fillRect(l+Math.sin(t*2+i)*2,gy,ww,s*.7); }
      c.globalCompositeOperation='source-over'; c.globalAlpha=1; }
    c.strokeStyle='#4a4560'; c.lineWidth=2; c.strokeRect(l-1,tp-1,ww+2,h+2); if(i&&i<4){ c.beginPath(); c.moveTo(X,tp); c.lineTo(X,tp+h); c.stroke(); } });
  c.fillStyle='#0f0d17'; c.fillRect(x+s*.28,gy-s*.62,s*.32,s*.62); c.strokeStyle='#3b3650'; c.lineWidth=2.5; c.strokeRect(x+s*.28,gy-s*.62,s*.32,s*.62); c.fillStyle='#8d7645'; c.beginPath(); c.arc(x+s*.54,gy-s*.29,s*.022,0,TAU); c.fill(); c.fillRect(x+s*.525,gy-s*.25,s*.03,s*.045);
  if(wet>.01){ c.strokeStyle=`rgba(176,196,232,${.34*wet})`; c.lineWidth=1; c.beginPath(); const n=P?95:150; for(let i=0;i<n;i++){ const q=rain[i],k=(q[1]+t*q[2]*1.15)%1,X=q[0]*W*1.1-k*16,Y=k*(gy+s*.7); c.moveTo(X,Y); c.lineTo(X-2.4,Y+13*q[2]); } c.stroke(); c.beginPath(); for(let i=0;i<12;i++){ const k=(t*1.3+i*.29)%1; c.moveTo((i*89.3)%W+k*9,gy+8+(i*13)%(s*.5)); c.ellipse((i*89.3)%W,gy+8+(i*13)%(s*.5),k*9,k*2.6,0,0,TAU); } c.stroke(); }
  pos[3]=[x-s*.36,gy-s*.345,0,ss(1,2,ln)*(1-ss(22.6,23.2,ln))];
}
