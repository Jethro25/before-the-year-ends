'use strict';

/* sleeping cat, takes her back to the start */
const nap=$('#nap'); let going=false,back=null,napT=0;
{ const i=CAT.indexOf('<path class="ear"');
  nap.innerHTML=`<svg viewBox="0 0 160 112" aria-hidden="true">${CAT.slice(0,i)}<g class="head">${CAT.slice(i).replace('<path d="M29 67','<path class="shut" d="M29 67')}<g class="eyes"><ellipse cx="34" cy="66" rx="4.6" ry="5.6"/><ellipse cx="58" cy="67" rx="4.6" ry="5.6"/><circle cx="35.6" cy="64" r="1.6"/><circle cx="59.6" cy="65" r="1.6"/></g></g></svg><span>back to the start?</span>`; }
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
