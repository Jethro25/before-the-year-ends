'use strict';

/* papers she has read, saved online and on her phone */
const N=STRIPS.length,capyB=$('#capy'),onTable=$('#onTable'),keep=$('#keep');
const store={ get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set(k,v){ try{ v===null?localStorage.removeItem(k):localStorage.setItem(k,v); }catch(e){} } };
/* ?test uses the test jar on this device from then on, ?test=new empties it, ?test=off goes back */
const askT=new URLSearchParams(location.search).get('test'),local=/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if(askT==='off') store.set('jar-test',null); else if(askT!==null) store.set('jar-test','1');
const testing=local||(askT!==null&&askT!=='off')||store.get('jar-test')==='1',SAVE=testing?'katrina-papers-test':'katrina-papers';
if(testing&&askT==='new') store.set(SAVE,null);
let papers=[],queue=[],drawn=-1;
const okay=i=>Number.isInteger(i)&&i>=0&&i<N;
/* unread ones always come first */
function sortQueue(){
  const seen=new Set(papers.map(k=>k[0])),left=STRIPS.map((_,i)=>i).filter(i=>!seen.has(i));
  if(!papers.length){ queue=[]; drawn=-1; return; }
  if(drawn<0) drawn=papers[papers.length-1][0];
  if(left.length){ for(let i=left.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [left[i],left[j]]=[left[j],left[i]]; } queue=[...queue.filter(i=>!seen.has(i)),...left.filter(i=>!queue.includes(i))]; }
}
const save=()=>store.set(SAVE,JSON.stringify({papers,queue,drawn}));
{ let s={}; try{ s=JSON.parse(store.get(SAVE))||{}; }catch(e){}
  const seen=new Set(); if(Array.isArray(s.papers)) papers=s.papers.filter(k=>Array.isArray(k)&&okay(k[0])&&!seen.has(k[0])&&seen.add(k[0]));
  if(Array.isArray(s.queue)) queue=[...new Set(s.queue.filter(okay))];
  if(okay(s.drawn)) drawn=s.drawn; sortQueue(); }
function keepPaper(i){ if(!papers.some(k=>k[0]===i)) papers.push([i,Date.now()]); save(); sync(); }

/* online copy, the phone copy still works without it */
const API=(location.hostname.endsWith('github.io')?'https://before-the-year-ends-2026.vercel.app':'')+'/api/papers?jar='+(testing?'test':'hers');
let online=new Set(),busy=false,more=false;
async function ask(body){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);
  try{ const r=await fetch(API,body?{method:'POST',body:JSON.stringify(body),headers:{'Content-Type':'text/plain'},keepalive:true,signal:c.signal}:{cache:'no-store',signal:c.signal}); if(!r.ok) throw 0; const j=await r.json(); if(!Array.isArray(j.papers)) throw 0; return j.papers.filter(k=>Array.isArray(k)&&Number.isInteger(k[0])&&Number.isFinite(k[1])); }
  finally{ clearTimeout(t); }
}
function blend(far){
  online=new Set(far.map(k=>k[0])); const had=papers.length,was=new Map(papers);
  for(const [i,t] of far) if(okay(i)) was.set(i,was.has(i)?Math.min(t,+was.get(i)||t):t);
  papers=[...was].sort((a,b)=>a[1]-b[1]);
  if(papers.length!==had){ if(had<N&&papers.length===N) queue=[]; sortQueue(); if(!slipOn){ inJar=queue.length||N; fill(); } fillPack(); }
  save();
}
async function sync(){
  if(busy){ more=true; return; } busy=true;
  try{ do{ more=false; const wait=papers.filter(k=>!online.has(k[0])); blend(await ask(wait.length?{papers:wait.map(([i,t])=>[i,+t||Date.now()])}:null)); } while(more); }catch(e){}
  busy=false;
}
addEventListener('load',async()=>{ if(testing&&askT==='new'){ busy=true; try{ await ask({empty:true}); }catch(e){} busy=false; } sync(); });
addEventListener('online',sync); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) sync(); });

/* capybara, the papers stick out of the backpack */
const CAPYBARA=`<svg class="puss" viewBox="0 0 120 140" aria-hidden="true">${CAPY.slice(0,-4)}<g class="eyes"><ellipse cx="62" cy="33" rx="4.600" ry="5.400"/><circle cx="60.500" cy="31" r="1.700"/></g></g></svg>`;
const PACK=['#f6c9d3','#c9dcee','#f5ead0','#cfe3c8','#f6c9d3'].map((t,i)=>`<path class="peek" d="M-4-15H4V14H-4z" fill="${t}" stroke="rgba(70,48,40,.5)" stroke-width=".8" transform="translate(${[106,111,101,114,108][i]} ${[47,53,44,60,42][i]}) rotate(${[14,32,4,48,22][i]})"/>`).join('');
capyB.innerHTML=CAPYBARA.replace('<g class="turtle">',PACK+'<g class="turtle">')+'<span>your papers</span>';
const peeks=[...capyB.querySelectorAll('.peek')];
function fillPack(){
  const n=papers.length,show=n?Math.min(5,Math.ceil(n/N*5)):0; peeks.forEach((p,i)=>cls(p,'in',i<show)); cls(capyB,'has',n>0);
  capyB.setAttribute('aria-label',n?`Your papers, ${n} of ${N}. The capybara keeps them`:'Sleeping capybara, no papers yet');
}
fillPack();

/* the page stays still while something is open */
const hold=v=>{ if(!sent&&!going) document.documentElement.style.overflow=v?'hidden':''; };
const day=t=>{ const d=new Date(t); return isNaN(d)?'':d.toLocaleDateString('en-US',{month:'long',day:'numeric'}).toLowerCase(); };
function openKeep(){
  if(slipOn||!capyB.classList.contains('on')||keep.classList.contains('on')) return;
  keep.textContent=''; const box=el('div','in',keep),n=papers.length,left=N-n,tilt=rng(17),head=el('header','',box);
  head.innerHTML=CAPYBARA; el('h2','',head).textContent=n?'he kept these for you':'his backpack is empty';
  el('p','',head).textContent=!n?'take a paper from the jar, he will keep it safe':left?`${n} of ${N} papers, ${left} still in the jar`:`all ${N} papers, you found every one`;
  if(testing) el('p','',head).textContent='(test jar)';
  const list=el('ul','',box);
  papers.forEach(([i,t],k)=>{ const p=el('li','',list); p.style.setProperty('--tint',TINT[k%4]); p.style.rotate=(tilt()*2.4-1.2).toFixed(2)+'deg'; if(!RM) p.style.animationDelay=Math.min(k,8)*70+'ms'; el('i','tape',p); el('span','',p).textContent=STRIPS[i]; el('small','',p).textContent=day(t); });
  const b=el('button','shut',box); b.textContent=n?'put them back':'okay'; b.onclick=closeKeep;
  hold(true); document.body.classList.add('reading'); keep.classList.add('on'); keep.scrollTop=0; keep.focus({preventScroll:true}); Sound.rustle();
}
function closeKeep(){ if(!keep.classList.contains('on')) return; keep.classList.remove('on'); document.body.classList.remove('reading'); hold(false); Sound.rustle(); setTimeout(()=>capyB.focus({preventScroll:true}),80); }
capyB.onclick=openKeep;
keep.onclick=e=>{ if(e.target===keep) closeKeep(); };
addEventListener('keydown',e=>{ if(!keep.classList.contains('on')) return; if(e.key==='Escape'){ e.preventDefault(); closeKeep(); } else if(e.key==='Tab'){ e.preventDefault(); keep.querySelector('button').focus(); } });
