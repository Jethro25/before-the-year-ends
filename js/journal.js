'use strict';

/* icons */
const ICON = {
  ocean:'<path d="M5 3h10M6 3v3L4 9v10q0 2 2 2h8q2 0 2-2V9l-2-3V3M4 14q3-2 6 0t6 0"/>',
  wall:'<path d="M4 21V8q0-5 6-5t6 5v13zM10 3v18M13 13v1"/>',
  space:'<path d="M14 4a8.5 8.5 0 1 0 3 12A8 8 0 0 1 14 4z"/>',
  house:'<path d="m2 11 8-8 8 8M4 9v12h12V9M8 21v-6h4v6"/>',
  flower:'<circle cx="10" cy="8" r="2"/><path d="M10 6q-3-4 0-4t0 4M10 10q-3 4 0 4t0-4M8 8q-4-3-4 0t4 0M12 8q4-3 4 0t-4 0M10 14v8M10 19q4 0 5-3"/>',
  send:'<path d="M2 12 18 4l-6 16-3-6zM9 14l9-10"/>'
};
const icon = k => `<svg viewBox="0 0 20 24" aria-hidden="true">${ICON[k]}</svg>`;

/* pressed flowers */
function pressed(i){
  const r=rng(70+i), f=v=>v.toFixed(1);
  const leaf=(x,y,a,l=20,c='#6d7a4c')=>`<path d="M0 0Q${l*.5} ${-l*.5} ${l} 0Q${l*.5} ${l*.4} 0 0" fill="${c}" opacity=".88" transform="translate(${x} ${y}) rotate(${a})"/><path d="M2 0H${l*.85}" stroke="rgba(50,60,30,.45)" stroke-width=".6" transform="translate(${x} ${y}) rotate(${a})"/>`;
  const stem=d=>`<path d="${d}" fill="none" stroke="#6b7048" stroke-width="2" stroke-linecap="round"/>`;
  /* peony */
  const peony=(cx,cy,R,cols)=>{ let o=''; [[9,.62,.44],[8,.44,.38],[7,.27,.3],[5,.12,.21]].forEach(([n,d,z],k)=>{ for(let q=0;q<n;q++){ const a=q*360/n+k*23+r()*12,w=R*z*(.9+r()*.2),h=R*z*(1+r()*.18);
    o+=`<path d="M0 ${f(h)}C${f(-w*1.1)} ${f(h*.5)} ${f(-w)} ${f(-h*.8)} ${f(-w*.35)} ${f(-h*.85)}Q0 ${f(-h*.55)} ${f(w*.35)} ${f(-h*.85)}C${f(w)} ${f(-h*.8)} ${f(w*1.1)} ${f(h*.5)} 0 ${f(h)}" fill="${cols[k]}" stroke="rgba(140,50,80,.28)" stroke-width=".6" opacity=".93" transform="translate(${cx} ${cy}) rotate(${f(a)}) translate(0 ${f(-R*d)})"/>`; } }); return o; };
  /* hydrangea */
  const hydra=(cx,cy,R,cols)=>{ let o=''; for(let q=0;q<30;q++){ const a=q*2.4,d=R*.86*Math.sqrt((30-q)/30),x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d*.86,z=R*.17,c=cols[r()*cols.length|0],t=r()*90;
    o+=`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(t)})">${[0,90,180,270].map(g=>`<ellipse cy="${f(-z*.8)}" rx="${f(z*.72)}" ry="${f(z*.86)}" fill="${c}" stroke="rgba(60,60,110,.25)" stroke-width=".5" transform="rotate(${g})"/>`).join('')}<circle r="${f(z*.24)}" fill="#f4e6c0"/></g>`; } return o; };
  const blush=['#f3c3cd','#eda9b9','#e48da3','#d8708c'],rose=['#eaa0b3','#e0839b','#d26482','#bd4a6c'],soft=['#f8d9dc','#f3c3cb','#eca9b7','#e18ea2'];
  const blue=['#8fa6d0','#a3b5da','#9a9fd2','#b3b0dc'],lilac=['#b9a3d3','#c9b2dc','#a99bd0','#d9b5d6'],mixd=['#9fb0da','#b7a8d8','#dcb0cf','#c8b8e0'];
  let g='';
  if(i===0) g=stem('M40 145Q36 90 42 44')+leaf(39,98,-35,24)+leaf(38,114,205,26)+peony(41,36,31,blush);
  if(i===1) g=stem('M40 145Q43 95 40 50')+leaf(41,86,-30,30)+leaf(41,96,212,32)+hydra(40,37,32,blue);
  if(i===2) g=stem('M42 145Q37 90 36 46')+stem('M39 104Q56 92 62 76')+leaf(39,120,205,26)+leaf(40,112,-14,22)+peony(35,36,29,rose)+peony(63,72,12,rose);
  if(i===3) g=stem('M38 145Q44 95 41 50')+leaf(41,90,-24,32)+leaf(41,102,208,30)+hydra(41,37,32,lilac);
  if(i===4) g=stem('M40 145Q44 95 40 46')+leaf(41,94,-38,26)+leaf(41,106,216,26)+leaf(41,116,-20,20)+peony(40,36,32,soft);
  if(i===5) g=stem('M40 145Q36 110 24 62')+stem('M40 145Q46 105 57 50')+leaf(36,108,205,24)+leaf(45,104,-20,26)+hydra(56,40,24,mixd)+peony(25,58,25,blush);
  return `<svg class="pressed" viewBox="0 0 80 150" aria-hidden="true">${g}<path d="M20 118l42-7 2 13-42 7z" fill="rgba(244,228,178,.72)"/></svg>`;
}

/* build journal */
const J=$('#journal');
el('div','base',J); el('div','edges',J);
const RINGS=[['56%','62%'],['-12%','40%'],['40%','-6%'],['-8%','74%'],['60%','38%'],['28%','56%']];
const leaves=ENTRIES.map((e,i)=>{
  const L=el('section','leaf',J); L.setAttribute('aria-label',e.mark);
  const f=el('div','f pap',L), b=el('div','b pap',L);
  f.innerHTML=`<div class="ring" style="left:${RINGS[i][0]};top:${RINGS[i][1]}"></div>
   <div class="smudge" style="left:${10+i*13%60}%;top:${50+i*17%38}%;width:${34+i*5}px;height:${18+i*3}px;rotate:${i*37}deg"></div>
   <div class="smudge" style="right:${6+i*7%30}%;top:${3+i*29%80}%;width:17px;height:14px"></div>`+
   (i<5?`<div class="photo"><canvas></canvas><div class="tape"></div><div class="tape"></div><div class="tape"></div><div class="tape"></div></div>
   <div class="plaque${e.note.length>150?' long':''}"><h3>${e.title}</h3><p class="d">${e.date}</p><p class="m">${e.mat}</p><p class="n">${e.note}</p></div>${pressed(i)}`:'<div class="tape" style="left:-16px;top:14px;rotate:-40deg"></div><div class="tape" style="right:-16px;bottom:14px;rotate:-40deg"></div>');
  b.innerHTML=`<div class="ring" style="left:${RINGS[i][0]};top:${RINGS[i][1]};opacity:.4"></div><div class="smudge" style="left:${20+i*11}%;top:${20+i*12}%;width:50px;height:24px;rotate:${i*50}deg"></div>`;
  return {el:L,f,b,sh:el('div','sh',L),cv:L.querySelector('canvas'),plaque:L.querySelector('.plaque'),flower:L.querySelector('.pressed'),snap:''};
});
const C=el('div','leaf cover',J);
C.innerHTML='<div class="f"><h2>Before the year ends</h2><svg viewBox="0 0 40 40" fill="none" stroke="#e6c88f" stroke-width="1.2"><path d="M20 38V18M20 30q8 0 10-7-9 0-10 7M20 26q-8 0-10-7 9 0 10 7"/><circle cx="20" cy="11" r="3"/><path d="M20 8q-4-6 0-6t0 6M20 14q-4 6 0 6t0-6M17 11q-6-4-6 0t6 0M23 11q6-4 6 0t-6 0"/></svg></div><div class="b pap"></div><div class="sh"></div>';
const cover={el:C,f:C.children[0],b:C.children[1],sh:C.children[2]};
const jshade=el('div','jshade',J);

/* build poems */
const poems=ENTRIES.map((e,i)=>{
  const a=el('article','poem',i<5?$('#poems'):$('#send'));
  a.setAttribute('aria-label',e.mark);
  const stanzas=e.poem.split('\n\n').map(s=>s.split('\n'));
  let n=0;
  const st=stanzas.map(ls=>{ const p=el('p','',a), from=n; const sp=ls.map(t=>{ const s=el('span','',p); s.textContent=t; n++; return s; }); return {p,sp,from,to:n}; });
  if(i===5) a.className='sr';
  return {el:a,st,n,shown:0,cur:0,last:0};
});

/* build pieces */
const pieces=PIECES.map((t,i)=>{
  const b=el('button','piece p'+i,$('#pieces')); b.setAttribute('aria-label','Hidden note: '+t);
  b.style.position='absolute';
  let h=t;
  if(i===2) h=`<svg viewBox="0 0 200 66" preserveAspectRatio="none"><path d="M4 40 34 14 78 22 112 6 150 20 196 8M150 20 172 58" fill="none" stroke="rgba(200,216,255,.4)" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>${t}`;
  if(i===3) h='Thank you<br>for giving me';
  if(i===4) h=`<b></b><b>${t}</b>`;
  b.innerHTML='<i>'+h+'</i>';
  b.onclick=()=>take(i);
  return {b,got:false};
});

/* build bookmarks */
const marks=ENTRIES.map((e,i)=>{
  const b=el('button','',$('#marks')); b.disabled=true; b.setAttribute('aria-label',e.mark);
  b.innerHTML='<span>'+icon(e.key)+'</span>'; b.onclick=()=>jump(i); return b;
});
const sendPlaque=el('div','plaque',$('#send'));
sendPlaque.innerHTML=`<h3>${ENTRIES[5].title}</h3><p class="d">${ENTRIES[5].date}</p><p class="m">${ENTRIES[5].mat}</p><p class="n">${ENTRIES[5].note}</p>`;
