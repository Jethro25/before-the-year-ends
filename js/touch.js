'use strict';

/* scrolling with a finger, one swipe moves a few lines and stops on a line */
const Swipe=(()=>{
  let on=false,moved=false,y0=0,last=0,dir=0,rev=0,at=0,stops=[],b=0,lo=0,hi=0,trail=[],g=null,put=-1;
  const GAP=.5,MOST=2,PULL=1;
  function places(){ /* window, page, each line, note */
    const s=[0]; T.forEach((o,i)=>{ s.push(o.start+.1); for(let k=0;k<poems[i].n;k++) s.push(o.p0+(k+(i<5?.5:.7))*o.L); s.push(i<5?o.s1+.4:total); }); return s;
  }
  const near=u=>stops.reduce((m,s,i)=>Math.abs(s-u)<Math.abs(stops[m]-u)?i:m,0);
  /* how far one swipe can go */
  function reach(d){ let j=b; for(let n=0;n<MOST&&stops[j+d]!==undefined;n++){ const big=Math.abs(stops[j+d]-stops[j])>GAP; if(big&&n) break; j+=d; if(big) break; } return j; }
  const set=u=>{ at=u; put=u*U; scrollTo(0,put); };
  function glide(to){
    if(RM||Math.abs(to-at)<.002){ set(to); g=null; return; }
    const me=g={to},a=at,t0=performance.now(),ms=260+Math.min(1.8,Math.abs(to-a))*800;
    const step=now=>{ if(g!==me) return; if(going||sent||Math.abs(scrollY-put)>4){ g=null; return; } const k=clamp((now-t0)/ms); set(lerp(a,to,1-Math.pow(1-k,2.4))); k<1?requestAnimationFrame(step):g=null; };
    requestAnimationFrame(step);
  }
  const free=e=>!begun||going||sent||e.touches.length>1||(window.visualViewport&&visualViewport.scale>1.02)||(e.target.closest&&e.target.closest('#box.free,#go.ready,#collection,#keep,#slip'));
  addEventListener('touchstart',e=>{
    if(free(e)){ on=false; return; }
    on=true; moved=false; dir=rev=0; y0=last=e.touches[0].clientY; trail=[[e.timeStamp,y0]]; stops=places();
    const aim=g?g.to:scrollY/U; at=scrollY/U; put=scrollY; b=near(aim); lo=stops[reach(-1)]; hi=stops[reach(1)]; g=g&&{to:g.to};
  },{passive:true});
  addEventListener('touchmove',e=>{
    if(!on) return; if(free(e)){ on=false; return; } if(e.cancelable) e.preventDefault();
    const y=e.touches[0].clientY; if(!moved){ if(Math.abs(y-y0)<8) return; moved=true; last=y; dir=y<y0?1:-1; }
    const d=last-y; last=y; trail.push([e.timeStamp,y]); if(trail.length>6) trail.shift();
    /* a small wobble back is ignored */
    if(d*dir<0){ rev+=Math.abs(d); if(rev<16) return; dir=-dir; } if(d) rev=0;
    set(clamp(at+d*PULL/U,Math.min(lo,at),Math.max(hi,at)));
  },{passive:false});
  function end(e){
    if(!on) return; on=false; if(!moved){ if(g) glide(g.to); return; }
    const p=trail[0],q=trail[trail.length-1],v=Math.max(0,(p[1]-q[1])*dir/Math.max(16,q[0]-p[0])),still=e.timeStamp-q[0]>120;
    let j=near(at); if((stops[j]-at)*dir<-.001) j+=dir;
    if((j-b)*dir<=0) j=b+dir;
    if(!still) for(let n=v>1.5?2:v>.6?1:0;n>0;n--){ const k=stops[j+dir]; if(k===undefined||Math.abs(k-stops[j])>GAP) break; j+=dir; }
    const end1=reach(dir); if((j-end1)*dir>0) j=end1; glide(stops[clamp(j,0,stops.length-1)]);
  }
  addEventListener('touchend',end,{passive:true}); addEventListener('touchcancel',end,{passive:true});
  return {places};
})();
