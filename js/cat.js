'use strict';

/* sleeping cat, takes her back to the start */
const nap=$('#nap'); let going=false,back=null,napT=0;
{ const i=CAT.indexOf('<path class="ear"');
  const loop='M0 0C-8-17-30-25-35-13-39-1-33 13-26 13-16 13-6 7 0 0z',side=`<path d="${loop}" fill="#f4a6bf" stroke="#c85c80" stroke-width="1.4"/><path d="M-3 0C-12-3-24-1-30 6-31 10-29 12-26 12-16 12-7 6-3 0z" fill="#d8708f"/><path d="M-8-7C-16-15-27-18-31-10" fill="none" stroke="#fde0e9" stroke-width="3.6" stroke-linecap="round"/><path d="${loop}" transform="translate(-2.5 -.5) scale(.87)" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width=".8" stroke-dasharray="2 2"/>`;
  nap.innerHTML=`<svg class="puss" viewBox="0 0 160 112" aria-hidden="true">${CAT.slice(0,i)}<g class="head">${CAT.slice(i).replace('<path d="M29 67','<path class="shut" d="M29 67')}<g class="eyes"><ellipse cx="34" cy="66" rx="4.6" ry="5.6"/><ellipse cx="58" cy="67" rx="4.6" ry="5.6"/><circle cx="35.6" cy="64" r="1.6"/><circle cx="59.6" cy="65" r="1.6"/></g></g></svg><svg class="strand" aria-hidden="true"></svg><svg class="bow" viewBox="-40 -28 80 68" aria-hidden="true"><path d="M-3 4C-7 14-15 24-22 32l10-1 5 8C0 28 3 16 4 5z" fill="#ec93b0" stroke="#c85c80" stroke-width="1.4"/><g>${side}</g><g transform="scale(-1 1)">${side}</g><rect x="-6.5" y="-7.5" width="13" height="15" rx="5" fill="#f7b6ca" stroke="#c85c80" stroke-width="1.4"/><path d="M-2.5-5v10M2-5v10" stroke="#d8708f" stroke-width="1.2"/></svg><span class="says"><i>back to the start</i><i>tap again to go back</i></span>`; }
/* the long strand is as wide as its words */
function tieRibbon(){
  const w=Math.ceil($('#nap .says').offsetWidth),a=34,R=a+w+19,s=$('#nap .strand'); if(!w) return; const e=(y,k)=>`${a+(R-a)*.33} ${y+3*k} ${a+(R-a)*.66} ${y-3*k}`;
  s.setAttribute('viewBox',`0 0 ${R} 34`); s.style.width=R+'px';
  s.innerHTML=`<defs><linearGradient id="silk"><stop stop-color="#d8708f"/><stop offset=".2" stop-color="#f4a6bf"/><stop offset=".5" stop-color="#fbcfdc"/><stop offset=".8" stop-color="#f6b0c6"/><stop offset="1" stop-color="#ee98b4"/></linearGradient></defs><path d="M0 7C10 9 20 3 ${a} 4C${e(4,1)} ${R} 4L${R-10} 17 ${R} 30C${a+(R-a)*.66} 27 ${a+(R-a)*.33} 33 ${a} 30C20 29 10 18 0 13z" fill="url(#silk)" stroke="#c85c80" stroke-width=".9" stroke-linejoin="round"/><path d="M8 10C16 9 22 6 ${a} 6.5C${e(6.5,1)} ${R-4} 6.5M12 19C20 26 24 27 ${a} 27.5C${a+(R-a)*.33} 30.5 ${a+(R-a)*.66} 24.5 ${R-4} 27.5" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width=".7" stroke-dasharray="2.5 2.5"/>`;
  nap.style.width=41+R+'px';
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
