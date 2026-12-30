'use strict';

/* sound */
const Sound=(()=>{
  let A,m,mg,tag,ch={},on=true,cut=false,buf,iv;
  /* music, looped where the join is blended */
  const FILE='audio/music.mp3',LOOP=[3.9082,53.4],LOUD=.42;
  const raw=fetch(FILE).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
  function music(){
    mg=A.createGain(); mg.gain.value=0; mg.connect(A.destination);
    raw.then(b=>b?A.decodeAudioData(b):Promise.reject()).then(b=>{ const s=A.createBufferSource(); s.buffer=b; s.loop=true; s.loopStart=LOOP[0]; s.loopEnd=LOOP[1]; s.connect(mg); s.start(); })
      .catch(()=>{ tag=new Audio(FILE); tag.loop=true; level(); });
  }
  function init(){
    A=new (window.AudioContext||window.webkitAudioContext)(); m=A.createGain(); m.gain.value=0; m.connect(A.destination); music();
    buf=A.createBuffer(1,A.sampleRate*4,A.sampleRate); const d=buf.getChannelData(0); let b=0; for(let i=0;i<d.length;i++){ const w=Math.random()*2-1; b=b*.96+w*.04; d[i]=b*3+w*.12; }
    const src=(type,f,q,out,rate=1)=>{ const s=A.createBufferSource(); s.buffer=buf; s.loop=true; s.playbackRate.value=rate; const fl=A.createBiquadFilter(); fl.type=type; fl.frequency.value=f; fl.Q.value=q; const g=A.createGain(); s.connect(fl); fl.connect(g); g.connect(out); s.start(0,Math.random()*3); return g; };
    for(const k of ['cafe','rain','sea','space']){ ch[k]=A.createGain(); ch[k].gain.value=0; ch[k].connect(m); }
    const mur=[320,520,780,1150].map((f,i)=>src('bandpass',f,5,ch.cafe,.8+i*.13)); src('lowpass',240,.5,ch.cafe).gain.value=.5;
    src('highpass',1500,.4,ch.rain,1.6).gain.value=1.5; src('bandpass',600,.6,ch.rain).gain.value=.4;
    const sea=src('lowpass',520,.5,ch.sea,.7),lfo=A.createOscillator(),lg=A.createGain(); sea.gain.value=.9; lfo.frequency.value=.1; lg.gain.value=.6; lfo.connect(lg); lg.connect(sea.gain); lfo.start();
    for(const f of [55,82.6,110.4]){ const o=A.createOscillator(),g=A.createGain(); o.frequency.value=f; g.gain.value=.12; o.connect(g); g.connect(ch.space); o.start(); }
    iv=setInterval(()=>{ if(!on||A.state!=='running') return; mur.forEach(g=>g.gain.setTargetAtTime(Math.random()*1.3,A.currentTime,.13)); if(Math.random()<.035){ const o=A.createOscillator(),g=A.createGain(),t=A.currentTime; o.frequency.value=2100+Math.random()*1500; g.gain.setValueAtTime(.05,t); g.gain.exponentialRampToValueAtTime(.0001,t+.5); o.connect(g); g.connect(ch.cafe); o.start(); o.stop(t+.55); } },240);
  }
  const level=()=>{ if(!A) return; const v=on?(cut?.1:LOUD):0; m.gain.setTargetAtTime(on&&!cut?.26:0,A.currentTime,cut?.015:.4); mg.gain.setTargetAtTime(v,A.currentTime,cut?.25:.7);
    if(tag){ tag.volume=v; on&&!document.hidden?tag.play().catch(()=>{}):tag.pause(); } };
  return {
    start(){ if(!A) init(); A.resume(); level(); },
    toggle(){ on=!on; if(on) this.start(); else level(); return on; },
    mix(o){ if(!A||!on) return; for(const k in ch) ch[k].gain.setTargetAtTime(o[k]||0,A.currentTime,.9); },
    cut(v){ if(v!==cut){ cut=v; level(); } },
    boom(){ if(!A||!on||cut) return; const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime+.25; s.buffer=buf; f.type='lowpass'; f.frequency.value=170; g.gain.setValueAtTime(.7,t); g.gain.exponentialRampToValueAtTime(.001,t+1); s.connect(f); f.connect(g); g.connect(m); s.start(t,Math.random()*2,1.1); },
    hide(h){ if(!A||!on) return; h?A.suspend():A.resume(); if(tag) h?tag.pause():level(); }
  };
})();
$('#snd').onclick=e=>{ e.currentTarget.setAttribute('aria-pressed',Sound.toggle()); lastMix=-9; };
document.addEventListener('visibilitychange',()=>Sound.hide(document.hidden));
let lastMix=-9;
const MIX=[{sea:.8,cafe:.05},{cafe:.12,rain:.02},{space:.7},{rain:.38},{cafe:.2},{cafe:.03}];
