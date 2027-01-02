'use strict';

/* papers she has read, saved online and on her phone */
const N=STRIPS.length,capyB=$('#capy'),onTable=$('#onTable'),keep=$('#keep');
const store={ get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set(k,v){ try{ v===null?localStorage.removeItem(k):localStorage.setItem(k,v); }catch(e){} } };
/* ?test uses the test jar on this device from then on, ?test=new empties it, ?test=off goes back */
const askT=new URLSearchParams(location.search).get('test'),local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if(askT==='off') store.set('jar-test',null); else if(askT!==null) store.set('jar-test','1');
const testing=local||(askT!==null&&askT!=='off')||store.get('jar-test')==='1',SAVE=testing?'katrina-papers-test':'katrina-papers';
if(testing&&askT==='new') store.set(SAVE,null);
let papers=[],queue=[],drawn=-1,since=0,emptying=0,giving=[];
const okay=i=>Number.isInteger(i)&&i>=0&&i<N;
/* unread ones always come first */
function sortQueue(){
  const seen=new Set(papers.map(k=>k[0])),left=STRIPS.map((_,i)=>i).filter(i=>!seen.has(i));
  if(!papers.length){ queue=[]; drawn=-1; return; }
  if(drawn<0) drawn=papers[papers.length-1][0];
  if(left.length){ for(let i=left.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [left[i],left[j]]=[left[j],left[i]]; } queue=[...queue.filter(i=>!seen.has(i)),...left.filter(i=>!queue.includes(i))]; }
}
const save=()=>store.set(SAVE,JSON.stringify({papers,queue,drawn,since,emptying,giving}));
{ let s={}; try{ s=JSON.parse(store.get(SAVE))||{}; }catch(e){}
  const seen=new Set(); if(Array.isArray(s.papers)) papers=s.papers.filter(k=>Array.isArray(k)&&okay(k[0])&&!seen.has(k[0])&&seen.add(k[0]));
  if(Array.isArray(s.queue)) queue=[...new Set(s.queue.filter(okay))];
  if(okay(s.drawn)) drawn=s.drawn; since=+s.since||0; emptying=+s.emptying||0; if(Array.isArray(s.giving)) giving=s.giving.filter(okay); if(testing&&askT==='new') emptying=Date.now(); sortQueue(); }
function keepPaper(i){ if(!papers.some(k=>k[0]===i)) papers.push([i,Date.now()]); save(); sync(); }

/* online copy, the phone copy still works without it */
const API=(location.hostname.endsWith('github.io')?'https://before-the-year-ends-2026.vercel.app':'')+'/api/papers?jar='+(testing?'test':'hers');
let online=new Set(),busy=false,more=false;
async function ask(body){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);
  try{ const r=await fetch(API,body?{method:'POST',body:JSON.stringify(body),headers:{'Content-Type':'text/plain'},keepalive:true,signal:c.signal}:{cache:'no-store',signal:c.signal}); if(!r.ok) throw 0; const j=await r.json(); if(!Array.isArray(j.papers)) throw 0; return {emptied:+j.emptied||0,papers:j.papers.filter(k=>Array.isArray(k)&&Number.isInteger(k[0])&&Number.isFinite(k[1]))}; }
  finally{ clearTimeout(t); }
}
function blend(far){
  if(emptying) return; /* she just returned them */
  let fresh=false; if(far.emptied!==since){ since=far.emptied; papers=[]; queue=[]; drawn=-1; fresh=true; } /* returned on another phone */
  far.papers=far.papers.filter(k=>!giving.includes(k[0])); online=new Set(far.papers.map(k=>k[0])); const had=papers.length,was=new Map(papers);
  for(const [i,t] of far.papers) if(okay(i)) was.set(i,was.has(i)?Math.min(t,+was.get(i)||t):t);
  papers=[...was].sort((a,b)=>a[1]-b[1]);
  if(fresh||papers.length!==had){ if(had<N&&papers.length===N) queue=[]; sortQueue(); if(!slipOn){ inJar=queue.length||N; fill(); } fillPack(); }
  save();
}
async function sync(){
  if(busy){ more=true; return; } busy=true;
  try{ do{ more=false;
    if(emptying){ const k=emptying,r=await ask({empty:true}); since=r.emptied; online=new Set(); if(emptying===k) emptying=0; save(); }
    if(giving.length){ const g=[...giving]; blend(await ask(null)); const r=await ask({back:g}); since=r.emptied; online=new Set(r.papers.map(k=>k[0])); giving=giving.filter(i=>!g.includes(i)); save(); }
    const late=papers.filter(k=>!online.has(k[0])); blend(await ask(late.length?{since,papers:late.map(([i,t])=>[i,+t||Date.now()])}:null));
  } while(more); }catch(e){}
  busy=false;
}
addEventListener('load',sync);
addEventListener('online',sync); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) sync(); });

/* capybara, the papers stick out of the backpack */
const CAPYBARA=`<svg class="puss" viewBox="0 0 120 140" aria-hidden="true">${CAPY.slice(0,-4)}<g class="eyes"><ellipse cx="62" cy="33" rx="4.600" ry="5.400"/><circle cx="60.500" cy="31" r="1.700"/></g></g></svg>`;
const PACK=['#f6c9d3','#c9dcee','#f5ead0','#cfe3c8','#f6c9d3'].map((t,i)=>`<path class="peek" d="M-4-15H4V14H-4z" fill="${t}" stroke="rgba(70,48,40,.5)" stroke-width=".8" transform="translate(${[106,111,101,114,108][i]} ${[47,53,44,60,42][i]}) rotate(${[14,32,4,48,22][i]})"/>`).join('');
capyB.innerHTML=CAPYBARA.replace('<g class="turtle">',PACK+'<g class="turtle">')+'<span>safe with me</span>';
const peeks=[...capyB.querySelectorAll('.peek')];
function fillPack(){
  const n=papers.length,show=n?Math.min(5,Math.ceil(n/N*5)):0; peeks.forEach((p,i)=>cls(p,'in',i<show)); cls(capyB,'has',n>0);
  capyB.setAttribute('aria-label',n?`Your papers, ${n} of ${N}. The capybara keeps them`:'Sleeping capybara, no papers yet');
}
fillPack();

/* the page stays still while something is open */
const hold=v=>{ if(!sent&&!going) document.documentElement.style.overflow=v?'hidden':''; };
const day=t=>{ const d=new Date(t); return isNaN(d)?'':d.toLocaleDateString('en-US',{month:'long',day:'numeric'}).toLowerCase()+', '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).toLowerCase().replace(/\s/g,' '); };
function openKeep(){
  if(slipOn||!capyB.classList.contains('on')||keep.classList.contains('on')) return;
  fillKeep();
  hold(true); document.body.classList.add('reading'); keep.classList.add('on'); keep.scrollTop=0; keep.focus({preventScroll:true}); Sound.rustle();
}
function fillKeep(again){
  keep.textContent=''; const box=el('div','in',keep),n=papers.length,left=N-n,tilt=rng(17),head=el('header','',box);
  head.innerHTML=CAPYBARA; el('h2','',head).textContent=n?'he kept these for you':'his backpack is empty';
  el('p','',head).textContent=!n?'take a paper from the jar, he will keep it safe':left?`${n} of ${N} papers, ${left} still in the jar`:`all ${N} papers, you found every one`;
  if(testing) el('p','',head).textContent='(test jar)';
  const list=el('ul','',box);
  papers.forEach(([i,t],k)=>{ const p=el('li','',list); p.style.setProperty('--tint',TINT[k%4]); p.style.rotate=(tilt()*2.4-1.2).toFixed(2)+'deg'; if(again) p.style.animation='none'; else if(!RM) p.style.animationDelay=Math.min(k,8)*70+'ms'; el('i','tape',p); el('span','',p).textContent=STRIPS[i]; const f=el('div','low',p); oneBack(el('button','',f),i,p); el('small','',f).textContent=day(t); });
  if(n){ /* return them, asks first */
    const r=el('div','giveback',box),q=el('button','',r); q.textContent='return them all to the jar';
    q.onclick=()=>{ r.textContent=''; el('p','',r).textContent=`return ${n===1?'this paper':`all ${n} papers`}? you can find them again one by one`; const yes=el('button','yes',r),no=el('button','',r); yes.textContent='yes, return '+(n===1?'it':'them'); no.textContent='no, keep '+(n===1?'it':'them'); yes.onclick=giveBack; no.onclick=()=>{ r.textContent=''; r.appendChild(q); q.focus({preventScroll:true}); }; no.focus({preventScroll:true}); r.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'}); };
  }
  const b=el('button','shut',box); b.textContent=n?'close the backpack':'okay'; b.onclick=closeKeep;
}
function closeKeep(){ if(!keep.classList.contains('on')) return; keep.classList.remove('on'); document.body.classList.remove('reading'); hold(false); Sound.rustle(); setTimeout(()=>capyB.focus({preventScroll:true}),80); }
capyB.onclick=openKeep;
keep.onclick=e=>{ if(e.target===keep) closeKeep(); };
addEventListener('keydown',e=>{ if(!keep.classList.contains('on')) return; if(e.key==='Escape'){ e.preventDefault(); closeKeep(); } else if(e.key==='Tab'){ e.preventDefault(); const a=[...keep.querySelectorAll('button')],i=a.indexOf(document.activeElement); a[(i+(e.shiftKey?a.length-1:1)+(i<0&&e.shiftKey?1:0))%a.length].focus(); } });
/* one paper goes back, the second tap is the yes */
function oneBack(b,i,p){
  let t=0; const calm=()=>{ clearTimeout(t); t=0; b.textContent='return this one'; b.classList.remove('sure'); }; calm();
  b.setAttribute('aria-live','polite');
  b.onclick=async()=>{
    if(p.classList.contains('bye')) return; if(!t){ b.textContent='sure? tap again'; b.classList.add('sure'); t=setTimeout(calm,4000); return; }
    clearTimeout(t); p.classList.add('bye'); papers=papers.filter(k=>k[0]!==i); if(!giving.includes(i)) giving.push(i);
    sortQueue(); if(queue.length>2&&queue[queue.length-1]===i){ queue.pop(); queue.splice(1+Math.random()*queue.length|0,0,i); }
    inJar=queue.length||N; fill(); fillPack(); save(); sync(); Sound.rustle();
    await p.animate(RM?[{opacity:1},{opacity:0}]:[{transform:'none',opacity:1},{transform:'scaleY(.12)',opacity:1,offset:.45},{transform:'translate(30vw,-40vh) scale(.25,.06) rotate(40deg)',opacity:0}],{duration:RM?300:850,easing:'ease-in-out',fill:'forwards'}).finished;
    if(!keep.classList.contains('on')) return; const y=keep.scrollTop; fillKeep(true); keep.scrollTop=y; keep.querySelector('button').focus({preventScroll:true});
  };
}
/* every paper flies from the backpack into the jar */
async function giveBack(){
  if(slipOn||!papers.length) return; const n=papers.length,from=inJar===N?0:inJar; slipOn='returning';
  giving=[]; papers=[]; queue=[]; drawn=-1; emptying=Date.now(); save(); sync();
  closeKeep(); hold(true); cls(jarB,'busy',true);
  if(RM){ inJar=N; fill(); fillPack(); await wait(300); }
  else {
    await wait(500); capyB.classList.add('awake'); jarB.classList.add('open'); await wait(350);
    const a=capyB.getBoundingClientRect(),b=jarB.getBoundingClientRect(),k=Math.min(n,7),x0=a.left+a.width*.84,y0=a.top+a.height*.4,x1=b.left+b.width/2,y1=b.top+b.height*.3,top=Math.min(y0,y1)-V*.16;
    inJar=from; fill();
    await Promise.all(Array.from({length:k},async(_,i)=>{
      await wait(i*170); if(i%2===0) Sound.rustle(); cls(peeks[Math.max(0,4-i)],'in',false);
      const s=el('i','fly',$('#stage')); s.style.background=TINT[i%4]; const at=(x,y,r,z)=>`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${r}deg) scale(${z})`;
      await s.animate([{transform:at(x0,y0,70,.6),opacity:0},{transform:at(lerp(x0,x1,.15),lerp(y0,top,.7),30,1),opacity:1,offset:.25},{transform:at(lerp(x0,x1,.6),top,-20,1.1),opacity:1,offset:.6},{transform:at(x1,y1,-80,.9),opacity:1,offset:.9},{transform:at(x1,y1+b.height*.3,-90,.8),opacity:0}],{duration:950,easing:'ease-in-out',fill:'both'}).finished;
      s.remove(); inJar=Math.max(inJar,Math.round(lerp(from,N,(i+1)/k))); fill();
    }));
    jarB.classList.remove('open'); capyB.classList.remove('awake');
  }
  inJar=queue.length||N; fill(); fillPack(); cls(jarB,'busy',false); slipOn=''; hold(false); jarB.focus({preventScroll:true});
}
