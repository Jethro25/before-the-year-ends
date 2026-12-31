'use strict';

/* main loop */
let sp=0,clock=8,last=0,intro=0,litOn=false,lampGo=false,curI=-1,rmLn=-1,seen=-1,slow=0,frames=0,begun=false;
function turn(l,a,k,z){ /* page turn */
  if(RM){ setS(l.el,'opacity',String(1-a)); setS(l.el,'visibility',a>=1?'hidden':'visible'); setS(l.el,'zIndex',z); return; }
  setS(l.el,'transform',a>0?`perspective(1900px) rotateY(${(-180*a).toFixed(2)}deg)`:'none'); const bk=a>.5; setS(l.f,'display',bk?'none':'block'); setS(l.b,'display',bk?'block':'none'); setS(l.sh,'opacity',(Math.sin(a*Math.PI)*.55).toFixed(3)); setS(l.el,'zIndex',bk?k+1:z); setS(l.el,'visibility',a>=1&&P?'hidden':'visible');
}
function frame(now){
  requestAnimationFrame(frame); const dt=Math.min(.05,(now-last)/1000||.016); if(now-last>27&&now-last<200) slow++; frames++; last=now;
  if(frames===240){ if(slow>120&&dprCap>1){ dprCap=Math.max(1,dprCap-.5); layout(true); } frames=slow=0; }
  if(!RM) clock+=dt;
  if(final){ drawFront(clock,now,dt); return; }
  if(sent) return;
  const tg=scrollY/U; sp+=(tg-sp)*(RM?1:1-Math.exp(-dt*8)); if(Math.abs(tg-sp)<.0004) sp=tg; const u=sp;
  /* opening */
  if(begun) intro+=dt; if(u>.04&&intro<9) intro=9; if(intro<6.2) fwOn=intro>.7; else fwOn=false;
  const tilt=ss(0,1.05,u), W0=$('#words'); cls(W0,'lit',intro>2.4); cls(W0,'soft',intro>7.4); cls($('#hint'),'on',intro>9.4&&u<.12); lamp+=((intro>7.6?1:0)-lamp)*Math.min(1,dt*1.6);
  cls($('#hud'),'on',intro>8.6); cls($('#marks'),'on',u>1.7);
  const fr=u<1.1; setS(bg,'visibility',fr?'visible':'hidden'); setS(W0,'visibility',fr?'visible':'hidden');
  if(fr){ drawFront(clock,now,dt); const o=1-ss(.35,1,u); setS(bg,'opacity',o.toFixed(3)); setS(bg,'transform',RM?'none':`translateY(${(-V*.3*tilt).toFixed(1)}px)`); setS(W0,'opacity',(1-ss(.05,.5,u)).toFixed(3)); setS(W0,'transform',RM?'none':`translateY(${(-V*.3*tilt).toFixed(1)}px)`); }
  setS($('#items'),'opacity',ss(.5,1.05,u).toFixed(3)); setS($('#items'),'visibility',u>.5?'visible':'hidden');
  setS($('#dim'),'opacity',(ss(.4,1,u)*lerp(.62,.08,clamp(u/total))).toFixed(3));
  /* journal */
  const op=ss(1.05,1.95,u),sc0=P?.6:.41, e0=1-tilt, dx=P?0:-page.w/2*(1-op), ty0=(P?V*.785:V*.785)-(page.y+page.h/2);
  setS(J,'transform',`translate(${(dx+(P?W*.02*e0:0)).toFixed(1)}px,${(ty0*e0).toFixed(1)}px) perspective(1100px) rotateX(${(56*e0).toFixed(2)}deg) scale(${lerp(1,sc0,e0).toFixed(4)})`);
  setS(jshade,'opacity',(.82*(1-lamp)).toFixed(3)); setS(jshade,'visibility',lamp>.985?'hidden':'visible');
  turn(cover,op,0,20);
  let I=0; for(let i=0;i<6;i++) if(u>=T[i].start-.3) I=i;
  leaves.forEach((l,i)=>{ turn(l,i<5?ss(T[i].t0,T[i].t1,u):0,i+1,10-i); if(i<5){ const lab=u>T[i].s1-.12; cls(l.plaque,'on',lab); cls(l.flower,'on',lab); } });
  /* cup */
  const lv=1-clamp((u-1)/(total-1.5)); $('#matcha').setAttribute('r',(37*Math.sqrt(Math.max(0,lv))).toFixed(1)); setS($('#shine'),'opacity',lv>.45?'1':'0');
  /* bookmarks */
  if(I!==curI||(I===0&&u>1.9&&seen<0)){ curI=I; if(u>1.9&&I>seen) seen=I; marks.forEach((m,i)=>{ m.disabled=i>seen; i===I?m.setAttribute('aria-current','step'):m.removeAttribute('aria-current'); }); }
  if(I>seen&&u>1.9) seen=I;
  const o=T[I],inS=u>o.r0&&u<o.s1; const mk=inS?I:-1; if(mk!==lastMix){ lastMix=mk; Sound.mix(mk<0?{cafe:.3}:MIX[mk]); }
  let ln=clamp((u-o.p0)/o.L,0,poems[I].n);
  /* poem lines */
  poems.forEach((p,i)=>{ if(i===5) return; const q=T[i],vis=u>q.r1-.05&&u<q.p1+.3; setS(p.el,'visibility',vis?'visible':'hidden'); if(!vis){ if(u<q.r1) p.shown=0; return; }
    setS(p.el,'opacity',(1-ss(q.p1-.05,q.p1+.25,u)).toFixed(3)); const l=clamp((u-q.p0)/q.L,0,p.n),want=l<=0?0:Math.min(p.n,Math.floor(l)+1);
    if(want<p.shown) p.shown=want; else if(want>p.shown){ const S=k=>p.st.findIndex(s=>k>s.from&&k<=s.to); if(S(want)-Math.max(0,S(p.shown))>1) p.shown=p.st[S(want)].from; const fresh=p.st.some(s=>s.from===p.shown)&&p.shown>0; if(now-p.last>(fresh?500:260)){ p.shown++; p.last=now; } }
    p.st.forEach(s=>{ const now1=p.shown>s.from&&p.shown<=s.to; cls(s.p,'now',now1); cls(s.p,'past',p.shown>s.to); s.sp.forEach((e,k)=>cls(e,'on',p.shown>s.from+k)); }); });
  /* scene rise and sink */
  if(I<5){ const rise=ss(o.r0,o.r1,u)*(1-ss(o.p1,o.s1,u)); setS(wrap,'visibility',rise>0?'visible':'hidden');
    if(RM){ const st=poems[I].st.find(s=>ln<s.to)||poems[I].st.at(-1); ln=ln<=0?.8:st.to; }
    if(rise>0){
      const fz=I===2&&poems[2].shown>=16; if(!RM&&!fz) t3+=dt; else if(RM) t3=clock; Sound.cut(fz&&u<o.p1+.4);
      if(RM&&rmLn!==I*100+ln){ if(rmLn>=0&&(rmLn/100|0)===I){ const c=old.getContext('2d'); c.drawImage(scene,0,0); old.classList.remove('go'); void old.offsetWidth; old.classList.add('go'); } rmLn=I*100+ln; }
      sx.setTransform(DPR,0,0,DPR,0,0); SC[I](sx,ln,clock);
      const q=crop(),k=RM?1:rise,z=lerp(q.s,1,k),r={x:lerp(q.f.x,0,k),y:lerp(q.f.y,0,k),w:lerp(q.f.w,W,k),h:lerp(q.f.h,H,k)},cw=Math.min(W,r.w/z),chh=Math.min(H,r.h/z),ox=clamp(lerp(q.x,0,k),0,W-cw),oy=clamp(lerp(q.y,0,k),0,H-chh);
      const drift=RM?0:Math.sin(rise*Math.PI)*-10; setS(wrap,'transform',k>=1?'none':`translate(${(r.x-ox*z).toFixed(2)}px,${(r.y-oy*z+drift).toFixed(2)}px) scale(${z.toFixed(4)})`); setS(wrap,'clipPath',k>=1?'none':`inset(${oy.toFixed(1)}px ${(W-ox-cw).toFixed(1)}px ${(H-oy-chh).toFixed(1)}px ${ox.toFixed(1)}px)`);
      setS(wrap,'opacity',(RM?rise:ss(0,.14,rise)).toFixed(3)); setS($('#scrim'),'opacity',ss(.6,1,rise).toFixed(3));
    } else Sound.cut(false);
    if(rise<=0||rise<.1) snap(I,u<o.p0?0.01:poems[I].n,u<o.p0?'a':'b');
    pieces.forEach((p,i)=>{ if(i===5) return; const a=i===I&&!p.got?pos[i][3]*ss(.92,1,rise):0; if(a>.03){ const v=pos[i]; if(!p.w){ p.w=p.b.offsetWidth; p.h=p.b.offsetHeight; } p.b.style.transform=`translate(${(v[0]-p.w/2).toFixed(1)}px,${(v[1]-p.h/2).toFixed(1)}px) rotate(${v[2].toFixed(1)}deg)`; p.b.style.opacity=a.toFixed(2); setS(p.b,'visibility','visible'); } else setS(p.b,'visibility','hidden'); });
  } else { setS(wrap,'visibility','hidden'); Sound.cut(false); }
  if(I<4&&u>o.s1) snap(I+1,.01,'a');
  /* send scene */
  const S=I===5?ss(T[5].r0,T[5].r1,u):0; setS($('#send'),'opacity',S.toFixed(3)); setS($('#send'),'visibility',S>0?'visible':'hidden'); if(!RM) setS($('#phone'),'transform',`translateY(${((1-S)*36).toFixed(1)}px)`); if(S>0) typeStep(ln,dt,now);
}

/* start */
history.scrollRestoration='manual'; scrollTo(0,0);
/* tap to open, music starts here, then the sound check */
document.documentElement.style.overflow='hidden';
let asked=0;
$('#tap').onclick=()=>{ asked=performance.now(); Sound.start(); $('#ask').hidden=true; $('#check').hidden=false; $('#yes').focus({preventScroll:true}); };
$('#yes').onclick=$('#skip').onclick=()=>{ if(begun||performance.now()-asked<700) return; begun=true; const g=$('#gate'); g.classList.add('gone'); setTimeout(()=>g.remove(),1500); document.documentElement.style.overflow=''; lastMix=-9; };
/* back to the start when she leaves and comes back */
const dark=v=>{ const s=$('#veil').style; s.transition='none'; s.zIndex=v?99:''; s.opacity=v?1:''; s.visibility=v?'visible':''; };
function comeBack(){
  if(document.hidden){ if(begun){ wentOut=true; dark(true); } return; }
  if(!wentOut) return;
  if(navigator.onLine===false){ wentOut=false; dark(false); Sound.hide(false); return; } /* no internet, stay here */
  location.reload();
}
document.addEventListener('visibilitychange',comeBack); addEventListener('pageshow',comeBack);
const begin=()=>{ layout(true); addEventListener('resize',()=>{ layout(); pieces.forEach(p=>p.w=0); }); document.fonts&&document.fonts.ready.then(()=>pieces.forEach(p=>p.w=0)); requestAnimationFrame(t=>{ last=t; requestAnimationFrame(frame); }); };
begin();
