'use strict';

/* textures */
(() => {
  const tex=(n,fn)=>{ const c=mkCanvas(n,n),x=c.getContext('2d'),d=x.createImageData(n,n); for(let i=0;i<d.data.length;i+=4) fn(d.data,i); x.putImageData(d,0,0); return [c,x]; };
  const r=rng(4);
  const [p,px]=tex(256,(d,i)=>{ d[i]=70;d[i+1]=44;d[i+2]=20;d[i+3]=r()*26; });
  px.strokeStyle='rgba(80,50,20,.13)'; for(let i=0;i<70;i++){ const x=r()*256,y=r()*256; px.beginPath(); px.moveTo(x,y); px.quadraticCurveTo(x+r()*14-7,y+r()*14-7,x+r()*24-12,y+r()*24-12); px.stroke(); }
  document.documentElement.style.setProperty('--ptex',`url(${p.toDataURL()})`);
  const [g]=tex(180,(d,i)=>{ const v=r()>.5?255:0; d[i]=d[i+1]=d[i+2]=v; d[i+3]=r()*24; });
  $('#grain').style.backgroundImage=`url(${g.toDataURL()})`;
})();

/* layout */
const bg=$('#bg'),scene=$('#scene'),old=$('#old'),wood=$('#wood'),wrap=$('#wrap');
const bx=bg.getContext('2d'),sx=scene.getContext('2d');
let W=0,H=0,V=0,P=true,U=1,DPR=1,F={x:0,y:0,s:1},gy=0,page={},dprCap=2;
let PH=.43,T=[],total=0,lastW=0,lastH=0;
function timeline(){
  let u=2; T=ENTRIES.map((e,i)=>{ const n=poems[i].n,o={start:u,r0:u+.25,r1:u+.9}; o.p0=o.r1+.12; o.L=i<5?.26:.3; o.p1=o.p0+n*o.L+(i<5?.42:.3);
    o.s1=o.p1+.65; o.t0=o.s1+.85; o.t1=o.t0+.75; u=o.t1; return o; });
  total=T[5].p1;
}
function placeHint(){ const w=$('#words'); if(w.offsetHeight) $('#hint').style.top=w.offsetTop+w.offsetHeight+(V<500?2:12)+'px'; }
function layout(force){
  const w=innerWidth,h=$('#lvh').offsetHeight||innerHeight,v=$('#svh').offsetHeight||innerHeight;
  if(!force&&w===lastW&&Math.abs(v-lastH)<2) return;
  const keep=U?scrollY/U:0; lastW=w; lastH=v; W=w;H=h;V=v;P=W/V<.95;
  U=V; timeline();
  document.body.classList.toggle('land',!P); document.body.classList.toggle('short',!P&&V<500); document.body.classList.toggle('tiny',P&&V<640); PH=!P&&V<500?.34:P&&V<640?.36:.43;
  DPR=Math.min(devicePixelRatio||1,P?dprCap:Math.min(dprCap,1.5));
  for(const c of [bg,scene,old,wood]){ c.width=Math.round(W*DPR); c.height=Math.round(H*DPR); }
  if(P){ page.w=Math.min(W*.83,480); page.h=Math.min(V*.76,page.w*1.72); page.x=(W-page.w)/2-W*.02; page.y=(V-page.h)*.52; }
  else { page.h=V*.84; page.w=Math.min(W*.4,page.h*(V<500?1.15:.76)); page.x=W/2; page.y=V*.08; }
  const s=P?Math.min(W*.42,V*.2):Math.min(W*.19,V*.32);
  F={x:P?W*.47:W*.29,y:P?V*.34:V*.47,s}; gy=P?V*.565:V*.8;
  const R=document.documentElement.style;
  R.setProperty('--pw',page.w+'px');R.setProperty('--ph',page.h+'px');R.setProperty('--px',page.x+'px');R.setProperty('--py',page.y+'px');R.setProperty('--sh',V+'px');R.setProperty('--s',s+'px');
  $('#track').style.height=Math.ceil(total*U+innerHeight)+'px';
  const put=(id,x,y,wd,r)=>{ const e=$(id); e.style.cssText=`left:${x}px;top:${y}px;width:${wd}px;rotate:${r}deg`; };
  const small=P&&V<640; $('#book').style.display='';
  if(P){ const m=(V-page.h)/2,cw=small?112:162; put('#cat',W-cw-24,V-Math.max(cw*.73,m+(small?14:40)),cw,0);
    if(small){ put('#cup',-28,V-84,92,0); put('#pastry',70,V-50,58,8); put('#bunny',140,V-58,32,-9); $('#book').style.display='none'; }
    else { const y=Math.max(64,m*.5-6); put('#cup',-28,y,104,0); put('#pastry',98,y+8,78,8); put('#bunny',196,y+2,40,-9); put('#book',-54,V-Math.min(80,m+16),180,-13); } }
  else if(V<500){ put('#cup',10,V*.2,80,0); put('#pastry',10,V*.46,58,-8); put('#bunny',42,V*.59,26,8); put('#book',-40,V*.72,130,-16); put('#cat',W-190,V-76,106,0); }
  else { const m=W/2-page.w; put('#pastry',Math.max(10,m*.5-55),V*.4,116,-8); put('#bunny',Math.min(W-112,W/2+page.w+16),V*.36,64,7); put('#cup',Math.max(10,m*.5-75),Math.max(74,V*.12),150,0); put('#book',Math.max(-60,m*.5-120),V*.66,220,-16); put('#cat',Math.min(W-250,W/2+page.w-60),V-190,230,0); }
  placeHint(); tieRibbon(); drawWood(); bakeFront(); bakeWall(); bakeVines(); bakeStars();
  leaves.forEach((l,i)=>{ if(!l.cv) return; l.cv.width=(page.w*.84-10)*DPR; l.cv.height=(page.h*PH-10)*DPR; l.snap=''; });
  if(keep) scrollTo(0,keep*U);
  sp=scrollY/U;
}
