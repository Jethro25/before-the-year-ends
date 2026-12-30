'use strict';

/* flower scene */
const BR=(()=>{ const k=[[0,5,0,3],[0,6,1,3]]; for(let r=2;r<9;r++){ k.push([0,1,r,2]); if(r===4) k.push([-2,3,4,2]); if(r===5) k.push([-3.5,2,5,2],[2,3,5,2]); if(r===6) k.push([3.5,2,6,2]); }
  k.push([0,3,9,0]); for(const [r,m] of [[10,1],[11,4],[12,4],[13,4],[14,1]]){ const q=r===12?2:3,o=r===12?2.5:3; k.push([-o,q,r,0],[0,3,r,m],[o,q,r,r===11||r===14?1:0]); } k.push([0,3,15,1]); return k; })();
const BC=[['#d9667a','#ee8b99'],['#c4506a','#de7488'],['#4d7c58','#6a9b72'],['#b06a45','#cb8960'],['#e3ae45','#f4cb72']];
const SEAS=[[[150,178,196],[126,156,104],[232,170,184]],[[118,170,204],[96,140,78],[84,136,76]],[[206,158,122],[150,112,66],[204,104,50]],[[134,148,180],[214,222,234],[190,200,214]]];
const books=(()=>{ const r=rng(61); return Array.from({length:60},()=>[.08+r()*.09,.5+r()*.42,['#5a3440','#2f4a56','#6d5532','#3d4a38','#4b3a5c','#73413a'][r()*6|0],r()]); })();
function flower(c,ln,t){
  const s=F.s,x=F.x; let g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#3d3040'); g.addColorStop(1,'#231b28'); c.fillStyle=g; c.fillRect(0,0,W,H);
  const ww=P?Math.min(W*.8,s*2.3):s*2.3,wt=P?V*.105:V*.09,wb=gy-s*.38,l=x-ww/2,hh=wb-wt,sv=clamp((ln-3.5)/12.5)*3.999,a=sv|0,b=Math.min(3,a+1),k=ss(.55,1,sv-a),S=j=>SEAS[a][j].map((v,i)=>lerp(v,SEAS[b][j][i],k)),rgb=(v,m=1)=>`rgb(${v.map(q=>q*m|0).join(',')})`;
  c.save(); c.beginPath(); c.rect(l,wt,ww,hh); c.clip(); g=c.createLinearGradient(0,wt,0,wb); g.addColorStop(0,rgb(S(0),.55)); g.addColorStop(1,rgb(S(0),.86)); c.fillStyle=g; c.fillRect(l,wt,ww,hh);
  c.fillStyle=rgb(S(1),.55); c.beginPath(); c.ellipse(l+ww*.75,wb+hh*.12,ww*.7,hh*.36,0,0,TAU); c.fill(); c.fillStyle=rgb(S(1),.72); c.beginPath(); c.ellipse(l+ww*.15,wb+hh*.14,ww*.65,hh*.32,0,0,TAU); c.fill();
  const X=l+ww*.13,Y=wb-hh*.16; c.strokeStyle='#4a352e'; c.lineCap='round'; for(const [x1,y1,x2,y2,w] of [[0,.05,.01,-.3,7],[0,-.18,-.08,-.42,4],[.01,-.22,.09,-.44,4],[.01,-.3,.02,-.5,3]]){ c.lineWidth=w*s/170; c.beginPath(); c.moveTo(X+x1*hh,Y+y1*hh); c.lineTo(X+x2*hh,Y+y2*hh); c.stroke(); }
  const leafA=(a===3?.12:1)*(1-(b===3&&a!==3?k*.88:0)); c.globalAlpha=leafA*.92; c.fillStyle=rgb(S(2),.84); for(const [u,v,r] of [[-.1,-.42,.13],[.09,-.45,.14],[0,-.56,.15],[-.02,-.36,.11]]){ c.beginPath(); c.arc(X+u*hh,Y+v*hh,r*hh,0,TAU); c.fill(); } c.globalAlpha=1;
  const kind=Math.round(sv)%4,win4=sv>2.6; if(sv<.8||sv>1.7) { c.fillStyle=win4?'rgba(250,252,255,.85)':sv<.8?'rgba(244,190,204,.85)':'rgba(214,122,58,.85)'; for(let i=0;i<(P?20:34);i++){ const q=((i*.137)%1+t*(.05+.02*(i%3)))%1; c.beginPath(); const px=l+((i*.271)%1)*ww+Math.sin(t*.8+i)*9,py=wt+q*hh; win4?c.arc(px,py,1.2+i%3*.6,0,TAU):c.ellipse(px,py,3.2,1.7,t+i,0,TAU); c.fill(); } }
  c.restore(); c.strokeStyle='#6a4a38'; c.lineWidth=s*.06; c.strokeRect(l,wt,ww,hh); c.lineWidth=s*.026; c.beginPath(); c.moveTo(l,wt+hh*.5); c.lineTo(l+ww,wt+hh*.5); c.stroke();
  g=c.createRadialGradient(x,wt+hh*.5,0,x,wt+hh*.5,s*2); g.addColorStop(0,'rgba(255,206,150,.13)'); g.addColorStop(1,'rgba(255,200,140,0)'); c.fillStyle=g; c.fillRect(0,0,W,H);
  /* shelf */
  let n=0; const shelf=(y,h,gap,m)=>{ let bx=-4; while(bx<W&&n<60){ const q=books[n++],w=q[0]*s*1.5; if(gap&&bx+w>x-s*.5&&bx<x+s*.75){ bx=x+s*.76; continue; } const bh=q[1]*h; c.fillStyle=q[2]; c.globalAlpha=m; c.fillRect(bx,y-bh,w-1.5,bh); c.fillStyle='rgba(230,200,140,.45)'; c.fillRect(bx+w*.2,y-bh*.84,w*.55,2); c.fillRect(bx+w*.2,y-bh*.2,w*.55,1.5); c.globalAlpha=1; bx+=w; } };
  shelf(gy,s*.62,true,1); c.fillStyle='#6b4930'; c.fillRect(0,gy,W,s*.09); c.fillStyle='rgba(255,220,170,.25)'; c.fillRect(0,gy,W,1.5); c.fillStyle='rgba(0,0,0,.4)'; c.fillRect(0,gy+s*.09,W,s*.06);
  if(P){ shelf(gy+s*1.15,s*.85,false,.5); c.fillStyle='#4a3224'; c.fillRect(0,gy+s*1.15,W,s*.09); }
  if(ready(bunnyImg)) c.drawImage(bunnyImg,x+s*.4,gy-s*.49,s*.32,s*.5);
  /* bricks */
  const cw=s*.112,ch=s*.108; BR.forEach((q,i)=>{ const e=ss(0,1,(ln+.25-i*.31)/1.1); if(e<=0) return; const w=q[1]*cw,X=x+q[0]*cw-w/2,Y=gy-(q[2]+1)*ch-(1-e)*(RM?0:s*.5),[c1,c2]=BC[q[3]]; c.save(); c.globalAlpha=e; if(!RM&&e<1){ c.translate(X+w/2,Y); c.rotate((1-e)*(i%2?.5:-.5)); c.translate(-X-w/2,-Y); }
    c.fillStyle=c2; for(let j=0;j<q[1];j++) c.fillRect(X+cw*(j+.2),Y-ch*.2,cw*.6,ch*.24); c.fillStyle=c1; c.beginPath(); c.roundRect(X+.5,Y+.5,w-1,ch-1,1.5); c.fill(); c.fillStyle='rgba(255,240,230,.22)'; c.fillRect(X+1.5,Y+1.5,w-3,1.6); c.fillStyle='rgba(40,10,20,.2)'; c.fillRect(X+1,Y+ch-3,w-2,2.2); c.restore(); });
  pos[4]=[x+cw*3.7,gy-13.6*ch,6,ss(9.5,11,ln)]; cls(pieces[4].b,'flip',ln>10.8);
}
const SC=[ocean,wall,space,house,flower];
