'use strict';

/* papers she has read, saved on her own device */
const SAVE='katrina-papers',N=STRIPS.length,capyB=$('#capy'),onTable=$('#onTable'),keep=$('#keep');
let papers=[],queue=[],drawn=-1;
{ let s={}; try{ s=JSON.parse(localStorage.getItem(SAVE))||{}; }catch(e){}
  const ok=i=>Number.isInteger(i)&&i>=0&&i<N,seen=new Set();
  if(Array.isArray(s.papers)) papers=s.papers.filter(k=>Array.isArray(k)&&ok(k[0])&&!seen.has(k[0])&&seen.add(k[0]));
  if(Array.isArray(s.queue)) queue=[...new Set(s.queue.filter(ok))];
  if(ok(s.drawn)) drawn=s.drawn;
  /* unread ones always come first */
  const left=STRIPS.map((_,i)=>i).filter(i=>!seen.has(i));
  if(!papers.length){ queue=[]; drawn=-1; } else if(left.length) queue=[...queue.filter(i=>!seen.has(i)),...left.filter(i=>!queue.includes(i))]; }
function keepPaper(i){ if(!papers.some(k=>k[0]===i)) papers.push([i,Date.now()]); try{ localStorage.setItem(SAVE,JSON.stringify({papers,queue,drawn})); }catch(e){} }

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
  const list=el('ul','',box);
  papers.forEach(([i,t],k)=>{ const p=el('li','',list); p.style.setProperty('--tint',TINT[k%4]); p.style.rotate=(tilt()*2.4-1.2).toFixed(2)+'deg'; if(!RM) p.style.animationDelay=Math.min(k,8)*70+'ms'; el('i','tape',p); el('span','',p).textContent=STRIPS[i]; el('small','',p).textContent=day(t); });
  const b=el('button','shut',box); b.textContent=n?'put them back':'okay'; b.onclick=closeKeep;
  hold(true); document.body.classList.add('reading'); keep.classList.add('on'); keep.scrollTop=0; keep.focus({preventScroll:true}); Sound.rustle();
}
function closeKeep(){ if(!keep.classList.contains('on')) return; keep.classList.remove('on'); document.body.classList.remove('reading'); hold(false); Sound.rustle(); setTimeout(()=>capyB.focus({preventScroll:true}),80); }
capyB.onclick=openKeep;
keep.onclick=e=>{ if(e.target===keep) closeKeep(); };
addEventListener('keydown',e=>{ if(!keep.classList.contains('on')) return; if(e.key==='Escape'){ e.preventDefault(); closeKeep(); } else if(e.key==='Tab'){ e.preventDefault(); keep.querySelector('button').focus(); } });
