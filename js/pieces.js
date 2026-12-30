'use strict';

/* collecting */
function count(){ const n=pieces.filter(p=>p.got).length; $('#count').textContent=n+'/6'; $('#count').classList.add('on'); }
function flyText(txt,x0,y0,x1,y1,s0,s1,ms,color){
  const f=el('div','fly',$('#stage')); f.textContent=txt; if(color) f.style.color=color; const w=f.offsetWidth/2,h=f.offsetHeight/2;
  const at=(x,y,s,r=0)=>`translate(${x-w}px,${y-h}px) scale(${s}) rotate(${r}deg)`;
  const kf=RM?[{transform:at(x1,y1,s1),opacity:0},{transform:at(x1,y1,s1),opacity:.7},{transform:at(x1,y1,s1),opacity:0}]:[{transform:at(x0,y0,s0),opacity:.2},{transform:at(x0,y0-26,s0*1.12,-3),opacity:1,offset:.22},{transform:at(lerp(x0,x1,.6),Math.min(y0,y1)-14,lerp(s0,s1,.6),4),opacity:1,offset:.68},{transform:at(x1,y1,s1),opacity:.15}];
  const a=f.animate(kf,{duration:RM?900:ms,easing:'cubic-bezier(.45,.05,.35,1)',fill:'both'}); return a.finished.then(()=>f.remove());
}
function take(i){
  const p=pieces[i]; if(p.got) return; p.got=true; const r=p.b.getBoundingClientRect(),e=$('#env').getBoundingClientRect(); p.b.style.visibility='hidden';
  flyText(PIECES[i],r.left+r.width/2,r.top+r.height/2,e.left+e.width/2,e.top+20,1,.3,1700).then(()=>{ count(); const v=$('#env'); v.classList.remove('hop'); void v.offsetWidth; v.classList.add('hop'); });
  if(i===5) onPiece6&&onPiece6();
}
function jump(i){ const y=(T[i].start+.02)*U; $('#veil').classList.add('on'); setTimeout(()=>{ scrollTo(0,y); sp=y/U; setTimeout(()=>$('#veil').classList.remove('on'),120); },420); }
