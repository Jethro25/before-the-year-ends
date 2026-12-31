'use strict';

/* sleeping cat, takes her back to the start */
const nap=$('#nap'); let going=false,back=null,napT=0;
{ const i=CAT.indexOf('<path class="ear"');
  const side='<path d="M0-2C-8-15-26-24-35-17-41-11-39 11-33 16-24 21-8 11 0 3z" fill="url(#satin)" stroke="#b9577a" stroke-width="1.3"/><path d="M-4 0C-13-6-24-8-31-3-32 3-30 8-27 10-18 10-10 5-4 1z" fill="#c4607f"/><path d="M-8-9C-16-17-26-20-32-14" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="3" stroke-linecap="round"/><path d="M-6 6C-13 11-20 15-27 15" fill="none" stroke="#b9577a" stroke-opacity=".5" stroke-width="1.4" stroke-linecap="round"/>';
  nap.innerHTML=`<svg class="puss" viewBox="0 0 160 112" aria-hidden="true">${CAT.slice(0,i)}<g class="head">${CAT.slice(i).replace('<path d="M29 67','<path class="shut" d="M29 67')}<g class="eyes"><ellipse cx="34" cy="66" rx="4.6" ry="5.6"/><ellipse cx="58" cy="67" rx="4.6" ry="5.6"/><circle cx="35.6" cy="64" r="1.6"/><circle cx="59.6" cy="65" r="1.6"/></g></g></svg><svg class="strand" aria-hidden="true"></svg><svg class="bow" viewBox="-42 -26 84 52" aria-hidden="true"><defs><linearGradient id="satin" x2="0" y2="1"><stop stop-color="#fbd3df"/><stop offset=".45" stop-color="#f3a3bd"/><stop offset="1" stop-color="#dd7f9f"/></linearGradient></defs><g>${side}</g><g transform="scale(-1 1)">${side}</g><rect x="-7" y="-8" width="14" height="17" rx="6" fill="url(#satin)" stroke="#b9577a" stroke-width="1.3"/></svg>`; }
/* one long strand, the words follow its curve */
function tieRibbon(){
  const s=$('#nap .strand'),words=['back to the start','tap again to go back'];
  s.innerHTML=words.map(x=>`<text class="says">${x}</text>`).join('');
  const w=Math.max(...[...s.children].map(x=>x.getComputedTextLength())); if(!w) return;
  const a=24,R=Math.ceil(a+w+22),L=R-a,h=10,y=12;
  const line=(d,x0=a,x1=R)=>`${x0} ${y+d}C${x0+L*.3} ${y+d+6} ${x0+L*.62} ${y+d-7} ${x1} ${y+d}`,rev=d=>`${R} ${y+d}C${a+L*.62} ${y+d-7} ${a+L*.3} ${y+d+6} ${a} ${y+d}`;
  s.setAttribute('viewBox',`0 0 ${R} 30`); s.style.width=R+'px';
  s.innerHTML=`<defs><linearGradient id="silk" x2="0" y2="1"><stop stop-color="#fbd6e1"/><stop offset=".3" stop-color="#f9c6d5"/><stop offset=".75" stop-color="#f2a9c1"/><stop offset="1" stop-color="#e48dab"/></linearGradient><linearGradient id="fold"><stop stop-color="#b9577a"/><stop offset="1" stop-color="#e08ba8"/></linearGradient><path id="lay" d="M${line(5)}"/></defs>`+
    `<path d="M${line(-h)}Q${R-5} ${y-3} ${R-9} ${y+1}Q${R-3} ${y+4} ${R} ${y+h}L${rev(h)}C${a-8} ${y+h-1} 8 ${y+2} 0 2L3-2C9 1 ${a-9} ${y-h+1} ${a} ${y-h}z" fill="url(#silk)" stroke="#b9577a" stroke-width=".8" stroke-linejoin="round"/>`+
    `<path d="M0 2L3-2C9 1 ${a-9} ${y-h+1} ${a} ${y-h}C${a-7} ${y-4} ${a-9} ${y+4} ${a-6} ${y+h-2}C10 ${y+3} 5 7 0 2z" fill="url(#fold)" opacity=".55"/>`+
    `<path d="M${line(-h+2.6,a+3,R-6)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>`+
    words.map(x=>`<text class="says"><textPath href="#lay" startOffset="48%" text-anchor="middle">${x}</textPath></text>`).join('');
  nap.style.width=38+R+'px';
}
tieRibbon();
const sleep=()=>{ clearTimeout(napT); nap.classList.remove('awake'); };
nap.onclick=()=>{
  if(going||sent) return;
  if(!nap.classList.contains('awake')){ nap.classList.add('awake'); napT=setTimeout(sleep,4500); return; }
  sleep(); goHome();
};
function goHome(){
  going=true; document.documentElement.style.overflow='hidden'; nap.classList.add('stretch');
  setTimeout(()=>$('#veil').classList.add('on'),RM?0:450);
  setTimeout(()=>{ back={n:curI,t:0}; nap.classList.remove('stretch'); sp=RM?0:2; scrollTo(0,sp*U); setTimeout(()=>$('#veil').classList.remove('on'),120); },RM?450:950);
}
/* pages turn back, then the journal closes */
const turned=i=>{ const k=back.n-1-i; return k<0?0:1-ss(k*.28,k*.28+.65,back.t-.4); };
function backStep(dt){
  back.t+=dt; const d=RM?0:.7+back.n*.28,g=RM?1:clamp((back.t-d)/2.4);
  if(back.t<=d&&!RM) return;
  if(!back.shut){ back.shut=true; intro=0; }
  scrollTo(0,2*U*(1-ss(0,1,g)));
  if(g>=1&&sp<.03){ back=null; going=false; document.documentElement.style.overflow=''; }
}
