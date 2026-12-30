'use strict';

/* page pictures */
function crop(){
  const f={x:page.x+page.w*.08+5,y:page.y+page.h*.06+5,w:page.w*.84-10,h:page.h*PH-10};
  const s=Math.max(f.w/W,f.h/V),w=f.w/s,h=f.h/s; return {f,s,w,h,x:clamp(F.x-w/2,0,W-w),y:clamp((P?V*.385:V*.5)-h/2,0,H-h)};
}
let tmp;
function snap(i,ln,key){
  const l=leaves[i]; if(l.snap===key||!l.cv.width) return; l.snap=key; shot(i,ln,l.cv);
}
/* draw one scene into a small picture */
function shot(i,ln,cv){
  const k=.75; if(!tmp||tmp.width!==Math.round(W*k*DPR)) tmp=mkCanvas(W*k*DPR,H*k*DPR);
  const c=tmp.getContext('2d'); c.setTransform(k*DPR,0,0,k*DPR,0,0); SC[i](c,ln,clock); const q=crop(),z=k*DPR; cv.getContext('2d').drawImage(tmp,q.x*z,q.y*z,q.w*z,q.h*z,0,0,cv.width,cv.height);
}
