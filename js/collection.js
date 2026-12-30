'use strict';

/* all poems on one page */
const book=$('#collection');
function openBook(){
  if(!book.firstChild){
    const box=el('div','in',book);
    box.innerHTML='<header><h2>Before the year ends</h2><p>all of it, in one place</p></header>'; box.firstChild.prepend(vinylButton());
    ENTRIES.forEach((e,i)=>{
      const a=el('article','',box);
      if(i<5){ /* picture */
        const f=el('div','photo',a),c=el('canvas','',f),q=crop().f; for(let k=0;k<4;k++) el('i','tape',f);
        c.width=Math.round(q.w*DPR); c.height=Math.round(q.h*DPR); c.setAttribute('aria-hidden','true'); shot(i,poems[i].n,c);
      }
      el('h3','',a).textContent=e.title; el('p','d',a).textContent=e.date; el('p','m',a).textContent=e.mat;
      const t=i===5?el('div','msg',a):a;
      e.poem.split('\n\n').forEach(s=>{ el('p','s',t).textContent=s; });
      const n=el('p','n',a); n.textContent=e.note; el('i','tape',n);
    });
    el('p','last',box).textContent='Happy New Year, Katrina!!';
    const f=el('div','foot',box),b=el('button','',f),r=el('button','restart',f);
    b.textContent='back to the letter'; b.onclick=()=>{ book.classList.remove('on'); document.body.classList.remove('reading'); $('#readall').focus({preventScroll:true}); };
    r.textContent='back to the start'; r.onclick=restart;
  }
  book.scrollTop=0; book.classList.add('on'); document.body.classList.add('reading'); book.focus({preventScroll:true});
}
function restart(){ $('#veil').style.zIndex=99; $('#veil').classList.add('on'); setTimeout(()=>location.reload(),450); }
$('#readall').onclick=openBook;
$('#after .restart').onclick=restart;
