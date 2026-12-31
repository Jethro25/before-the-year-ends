'use strict';

/* typing and countdown */
const full=ENTRIES[5].poem,lineEnd=[]; { let p=0; for(const l of full.split('\n')){ p+=l.length; if(l) lineEnd.push(p); p++; } }
const typed=$('#typed'),go=$('#go'); let ty=0,tyShown=-1,cd=10,cdT=0,sent=false,kept=false;
function typeStep(ln,dt,now){
  /* text follows the scroll only */
  const L=Math.floor(ln),a=L?lineEnd[L-1]:0,b=lineEnd[Math.min(L,lineEnd.length-1)];
  const target=kept?full.length:RM?a:a+(b-a)*clamp((ln-L)*1.6);
  ty+=(target-ty)*(RM?1:1-Math.exp(-dt*14)); if(Math.abs(target-ty)<.6) ty=target;
  const n=Math.floor(ty); if(n!==tyShown){ tyShown=n; typed.textContent=full.slice(0,n); }
  const done=n===full.length;
  /* finished text stays, and the box can be scrolled */
  if(done&&!kept){ kept=true; const x=$('#box'); x.classList.add('free'); x.tabIndex=0; x.scrollTop=x.scrollHeight; $('#again').classList.add('on'); }
  cls(go,'ready',done); if(go.disabled===done) go.disabled=!done;
  if(!done){ if(cd!==10){ cd=10; showCd(); } cdT=now; } else if(cd>0&&now-cdT>=1000){ cdT=now; cd--; showCd(); }
}
function showCd(){ $('#cdn').textContent='0:'+String(cd).padStart(2,'0'); $('#arc').style.strokeDashoffset=50.3*(1-cd/10); }
$('#arc').style.strokeDashoffset=0;

/* send and ending */
const wait=ms=>new Promise(r=>setTimeout(r,ms));
go.onclick=async()=>{
  if(sent||going||go.disabled) return; sent=true; nap.classList.remove('on','awake'); document.documentElement.style.overflow='hidden'; go.disabled=true; go.classList.remove('ready');
  const box=$('#box'),r=box.getBoundingClientRect(),cl=box.cloneNode(true); cl.removeAttribute('id'); cl.setAttribute('aria-hidden','true'); const cs=getComputedStyle(box);
  cl.style.cssText=`position:absolute;z-index:70;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;background:linear-gradient(170deg,#9a3fe0,#4a5df5);color:#fff;border-radius:22px;padding:12px 13px;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;white-space:pre-wrap;font-size:${cs.fontSize};line-height:1.5;pointer-events:none`;
  cl.textContent=''; const inner=el('div','',cl); inner.textContent=full; $('#stage').appendChild(cl); typed.style.display='none';
  cl.animate(RM?[{opacity:1},{opacity:0}]:[{transform:'none',opacity:1},{transform:'translateY(14px) scale(.97)',opacity:1,offset:.18},{transform:`translateY(${-V*1.1}px) scale(.6) rotate(3deg)`,opacity:.9}],{duration:RM?900:2000,easing:'cubic-bezier(.5,0,.6,1)',fill:'both'}).finished.then(()=>cl.remove());
  await wait(1900); while(cd>0){ cd--; showCd(); await wait(130); } $('#scr').classList.add('off'); await wait(1300);
  const p=pieces[5]; p.show=true; const s=$('#chat').getBoundingClientRect(),bw=p.b.offsetWidth; p.b.style.transform=`translate(${s.left+s.width/2-bw/2}px,${V*.3}px)`; p.b.style.transition='opacity 1.4s'; p.b.style.opacity=0; p.b.style.visibility='visible'; void p.b.offsetWidth; p.b.style.opacity=1;
  await wait(900); sendPlaque.classList.add('on'); await wait(1800);
  /* wait for a tap, anywhere on the screen */
  const m=$('#more'),st=$('#stage'); m.classList.add('on'); st.classList.add('anywhere'); await wait(500);
  await new Promise(r=>{ const tap=e=>{ const q=p.b.getBoundingClientRect(),near=!p.got&&e.clientX>q.left-34&&e.clientX<q.right+34&&e.clientY>q.top-34&&e.clientY<q.bottom+34; if(e.target.closest('#hud,#pieces')||(near&&!e.target.closest('#more'))) return; st.removeEventListener('click',tap); r(); }; st.addEventListener('click',tap); }); m.classList.remove('on'); st.classList.remove('anywhere');
  p.b.style.opacity=0; await wait(1400); p.b.style.visibility='hidden';
  await park(); ending();
};
async function ending(){
  final=true; fw=[]; lamp=.55; dawn=.5; bg.style.cssText='visibility:visible;opacity:1;transform:none';
  for(const e of [J,$('#items'),$('#dim')]){ e.style.transition='opacity 2.2s'; e.style.opacity=0; setTimeout(()=>e.style.visibility='hidden',2300); } $('#words').style.display='none'; $('#hint').style.display='none';
  $('#send').style.transition='opacity 2.4s'; $('#send').style.opacity=0; $('#marks').classList.remove('on'); lastMix=-9; Sound.mix({cafe:.3});
  await wait(2000);
  const big=$('#big'),e=$('#env').getBoundingClientRect(); big.style.visibility='visible'; const b=big.getBoundingClientRect();
  $('#hud').style.transition='opacity .6s'; $('#env').style.visibility='hidden';
  await big.animate(RM?[{opacity:0},{opacity:1}]:[{opacity:1,transform:`translate(${e.left+e.width/2-b.left-b.width/2}px,${e.top+20-b.top-b.height/2}px) scale(.25)`},{opacity:1,transform:'none'}],{duration:RM?900:1700,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'}).finished;
  $('#send').style.visibility='hidden'; big.classList.add('open'); await wait(1200);
  /* the letter slides out empty, then writes itself */
  const L=$('#letter'),lines=[...L.querySelectorAll('span')]; L.classList.add('on'); const lb=L.getBoundingClientRect(),eb=big.getBoundingClientRect(),dy=eb.top+eb.height/2-lb.top-lb.height/2;
  L.animate(RM?[{opacity:0},{opacity:1}]:[{opacity:0,transform:`translateY(${dy}px) scale(.3)`},{opacity:1,transform:`translateY(${dy*.35}px) scale(.62)`,offset:.35},{opacity:1,transform:'none'}],{duration:RM?900:1700,easing:'cubic-bezier(.3,0,.2,1)'});
  big.animate([{opacity:1,transform:'none'},{opacity:1,transform:`translateY(${V*(P?.23:.12)}px) scale(.8)`}],{duration:RM?1:1500,easing:'ease-in-out',fill:'forwards'});
  await wait(2100); fwOn=2;
  for(let i=0;i<lines.length;i++){ const s=lines[i],found=i&&pieces[i-1].got; if(found) s.classList.add('gold');
    for(const c of s.children){ c.classList.add('on'); if(!RM) await wait(c.textContent===' '?45:/[.,!]/.test(c.textContent)?190:72); }
    await wait(RM?1300:i?380:900); s.classList.remove('gold'); }
  L.querySelector('.sr').textContent=LETTER.join(' ');
  await wait(1400); big.animate([{opacity:1},{opacity:0}],{duration:1400,fill:'forwards'}); L.querySelector('.pressed').classList.add('on');
  await wait(1200); $('#after').classList.add('on'); setTimeout(showJar,1500); await wait(26000); fwOn=false;
}
