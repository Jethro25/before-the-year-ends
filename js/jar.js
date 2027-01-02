'use strict';

/* jar of paper strips */
const jarB=$('#jar'),slip=$('#slip'),TINT=['#f6c9d3','#c9dcee','#f5ead0','#cfe3c8'];
let inJar=queue.length||STRIPS.length,slipOn='',soon=false;
{ const r=rng(31),n=STRIPS.length,body='M24 39V45C10 53 10 57 10 67V139Q10 150 21 150H99Q110 150 110 139V67C110 57 110 53 96 45V39';
  let s=''; for(let i=0;i<n;i++){ const row=i/3|0,x=60+(i%3-1)*29+r()*10-5,y=143-row*(70/Math.ceil(n/3))-r()*4,a=r()*44-22,t=TINT[i%4];
    s+=`<g class="bit" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})"><path d="M-18-6H18V6H-18z" fill="${t}" stroke="rgba(70,48,40,.35)" stroke-width=".8"/><path d="M-18-6H18V-1L-18 0z" fill="#fff" opacity=".35"/><path d="M6-6V6" stroke="rgba(70,48,40,.28)" stroke-width=".8"/></g>`; }
  jarB.innerHTML=`<svg viewBox="0 0 120 160" aria-hidden="true"><defs><clipPath id="jarIn"><path d="${body}z"/></clipPath></defs>
<ellipse cx="60" cy="151" rx="54" ry="7" fill="rgba(0,0,0,.42)"/><path d="${body}z" fill="rgba(206,230,238,.13)"/><g clip-path="url(#jarIn)">${s}<path d="M10 128Q60 142 110 128V152H10z" fill="rgba(20,14,24,.16)"/></g>
<path d="${body}" fill="none" stroke="rgba(222,242,247,.72)" stroke-width="2.4"/><path d="M19 74V122" stroke="#fff" stroke-opacity=".45" stroke-width="4" stroke-linecap="round"/><path d="M101 80V104" stroke="#fff" stroke-opacity=".22" stroke-width="2.6" stroke-linecap="round"/>
<g class="lid"><rect x="20" y="25" width="80" height="14" rx="4" fill="#a08355"/><path d="M20 29Q20 25 24 25H96Q100 25 100 29z" fill="#c0a271"/><path d="${Array.from({length:15},(_,i)=>`M${25+i*5} 29V38`).join('')}" stroke="rgba(50,32,14,.38)" stroke-width="1"/></g>
<path d="M22.500 40Q60 46 97.500 40V47Q60 53 22.500 47z" fill="#e79db4" stroke="#b9577a" stroke-width=".8"/><path d="M41 47C36 55 35 61 31 68L38 66 41 71C43 62 44 55 45 48zM45 48C48 56 52 60 53 67L47 66 44 70C43 62 42 55 42 48z" fill="#dc86a3" stroke="#b9577a" stroke-width=".8"/><path d="M43 46C35 36 25 38 26 45 26 53 36 53 43 46zM43 46C51 36 61 39 60 46 59 54 50 53 43 46z" fill="#f3b3c6" stroke="#b9577a" stroke-width=".9"/><rect x="39.500" y="42" width="7" height="8" rx="3" fill="#e79db4" stroke="#b9577a" stroke-width=".8"/>
<g class="tag"><path d="M84 47Q88 54 84 61" fill="none" stroke="#e8d9b8" stroke-width="1.2"/><g transform="rotate(-5 84 74)"><path d="M46 66 52 59H118V87H52L46 80z" fill="#f4e7c8" stroke="#8f7243" stroke-width=".9"/><circle cx="84" cy="62.500" r="1.700" fill="#8f7243"/><text x="85" y="81" text-anchor="middle">${testing?'test jar':'take one'}</text></g></g></svg>`; }
const bits=[...jarB.querySelectorAll('.bit')];
function fill(){ bits.forEach((b,i)=>cls(b,'out',i>=inJar)); jarB.setAttribute('aria-label',`Jar of paper strips, take one. ${inJar} left to read`); }
fill();

/* a free spot on the table, never over the letter or buttons */
function placeJar(){
  const k=.75,ck=120/140; let h,x,b,under=false,ch,cx,cb;
  if(!final){ /* opening, one on each side of the journal */
    if(P){ h=Math.min(W*.31,V*.17); x=W*.985-h*k; b=V*.925; ch=Math.min(W*.2,V*.105); cx=W*.035; cb=V*.785; }
    else { const low=V<500; h=V*(low?.3:.24); x=W*(low?.655:.64); b=V*.95; ch=V*.2; cx=W*(low?.33:.27); cb=V*.87; } }
  else {
    const L=$('#letter').getBoundingClientRect(),A=$('#after button').getBoundingClientRect(),right=$('#hud').getBoundingClientRect().right;
    if(P){ const gap=A.top-L.bottom; ch=clamp(V*.092,46,100); cx=W*.815; cb=V*.9;
      if(gap>126){ h=Math.min(gap-22,V>950?170:118); b=A.top-8; x=W*.62-Math.min(W*.4,V*.2)*.41+8-h*k; }
      else { under=true; h=clamp(V*.21,104,132); b=L.top+17; x=W*.13; ch=h*.74; cx=W*.62; cb=L.top+6; } }
    else { const c=W*.79+Math.min(V*.24,W*.16)*.53,low=V<500; b=V-(low?8:22); ch=V*(low?.22:.19); cb=V*.94; cx=low?Math.max(6,(W*.41-250-ch*ck)/2):Math.min(W*.885,W-ch*ck-12);
      if(L.left>150){ h=Math.min(V*.225,(L.left-36)/k); x=L.left/2-h*k/2; }
      else { h=Math.min(V*.27,(right-c-4)/k); x=Math.min(c+8,right-h*k); } } }
  /* his tag stays on the screen */
  const side=Math.max(0,(capyB.lastChild.offsetWidth-ch*ck)/2)+5; cx=clamp(cx,side,W-ch*ck-side);
  const put=(e,x,y,w,h)=>{ for(const [n,v] of [['left',x],['top',y],['width',w],['height',h]]) e.style[n]=v.toFixed(1)+'px'; e.style.zIndex=under?2:4; };
  put(jarB,x,b-h,h*k,h); put(capyB,cx,cb-ch,ch*ck,ch); cls(capyB,'up',under);
}
addEventListener('resize',()=>requestAnimationFrame(()=>{ if(W) placeJar(); }));
function showJar(){ onTable.style.cssText=''; placeJar(); capyB.style.filter=''; jarB.classList.add('on'); capyB.classList.add('on'); }
/* on the table in the opening, she doesn't wait as long the next time */
let early=false; const litAt=()=>(early=early||papers.length>0)?2.8:7.6;
let placed='';
function setTable(u,tilt){
  const key=W+'x'+V; if(placed!==key){ placed=key; placeJar(); }
  const here=u<.45; cls(jarB,'on',here&&intro>litAt()); cls(capyB,'on',here);
  if(u>1.1) return;
  setS(onTable,'opacity',(1-ss(.1,.45,u)).toFixed(3)); setS(onTable,'transform',RM||tilt<=0?'none':`translateY(${(-V*.3*tilt).toFixed(1)}px)`);
  setS(capyB,'filter',lamp>.985?'none':`brightness(${(.48+.52*lamp).toFixed(2)})`);
}

/* first round starts with the first strip, then all of them shuffle */
function nextStrip(){
  if(!queue.length){
    const a=STRIPS.map((_,i)=>i),first=drawn<0; for(let i=a.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; }
    if(first){ a.splice(a.indexOf(0),1); a.unshift(0); } else if(a[0]===drawn&&a.length>1) a.push(a.shift());
    queue=a;
  }
  drawn=queue.shift(); keepPaper(drawn); return drawn;
}
const paper=$('#paper'),bent=$('#bent'),run=(e,k,ms,ease='ease')=>e.animate(k,{duration:ms,easing:ease,fill:'both'}).finished;
/* from the jar or the backpack to the middle of the screen */
const way=(e=jarB)=>{ const j=e.getBoundingClientRect(),x=j.left+j.width/2-W/2,y=j.top+j.height*.26-V/2,z=j.width/120; return {x,y,z,at:(x,y,s,r)=>`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(2)}) rotate(${r}deg)`}; };
async function openStrip(){
  if(slipOn||!jarB.classList.contains('on')) return; slipOn='opening'; soon=false; hold(true);
  const t=TINT[(inJar-1)%4],i=nextStrip(); $('#ink').textContent=STRIPS[i]; slip.style.setProperty('--tint',t);
  cls(jarB,'busy',true);
  if(RM){ inJar--; fill(); slip.classList.add('on'); paper.focus({preventScroll:true}); await run(paper,[{opacity:0},{opacity:1}],500); }
  else {
    jarB.classList.add('shake'); await wait(380); jarB.classList.add('open'); await wait(260); jarB.classList.remove('shake');
    inJar--; fill(); Sound.rustle(); slip.classList.add('on'); paper.style.visibility='hidden'; bent.style.visibility='visible';
    const g=way(); await run(bent,[{transform:g.at(g.x,g.y+g.z*40,g.z,-14),opacity:0},{transform:g.at(g.x,g.y-g.z*20,g.z*1.1,-6),opacity:1,offset:.25},{transform:g.at(g.x*.3,g.y*.25-16,2,8),opacity:1,offset:.75},{transform:g.at(0,0,2.4,0),opacity:1}],1050,'cubic-bezier(.4,.1,.3,1)');
    paper.style.visibility=''; bent.style.visibility='hidden'; paper.focus({preventScroll:true}); Sound.rustle();
    $('#ink').animate([{opacity:0},{opacity:0,offset:.45},{opacity:1}],{duration:900,fill:'backwards'});
    await run(paper,[{clipPath:'inset(calc(50% - 15px) calc(50% - 44px))'},{clipPath:'inset(calc(50% - 15px) 0%)',offset:.42},{clipPath:'inset(0% 0%)'}],620,'ease-in-out');
  }
  slipOn='open'; if(soon) closeStrip();
}
async function closeStrip(){
  if(slipOn!=='open') return; slipOn='closing';
  if(RM){ await run(paper,[{opacity:1},{opacity:0}],400); slip.classList.remove('on'); }
  else {
    Sound.rustle(); $('#ink').animate([{opacity:1},{opacity:0}],{duration:200,fill:'both'});
    await run(paper,[{clipPath:'inset(0% 0%)'},{clipPath:'inset(calc(50% - 15px) 0%)',offset:.55},{clipPath:'inset(calc(50% - 15px) calc(50% - 44px))'}],460,'ease-in-out');
    paper.style.visibility='hidden'; bent.style.visibility='visible'; slip.classList.remove('on');
    const g=way(capyB),x=g.x+capyB.offsetWidth*.34; jarB.classList.remove('open'); capyB.classList.add('awake');
    /* into the backpack */
    await run(bent,[{transform:g.at(0,0,2.4,0),opacity:1},{transform:g.at(x*.85,g.y-46,1.5,-10),opacity:1,offset:.66},{transform:g.at(x,g.y+6,.5,70),opacity:.2}],900,'cubic-bezier(.45,0,.5,1)');
    bent.style.visibility='hidden'; capyB.classList.add('hop'); setTimeout(()=>capyB.classList.remove('hop','awake'),1100);
  }
  for(const e of [paper,bent,$('#ink')]) e.getAnimations().forEach(a=>a.cancel()); paper.style.visibility='';
  inJar=queue.length||N; fill(); fillPack(); cls(jarB,'busy',false); slipOn=''; hold(false); jarB.focus({preventScroll:true});
}
jarB.onclick=openStrip; slip.onclick=closeStrip;
addEventListener('keydown',e=>{ if(!slipOn) return; if(e.key==='Escape'){ e.preventDefault(); slipOn==='open'?closeStrip():slipOn==='opening'&&(soon=true); } else if(e.key==='Tab') e.preventDefault(); });
