'use strict';

/* helpers */
const $ = s => document.querySelector(s);
const el = (t,c,p) => { const e=document.createElement(t); if(c) e.className=c; if(p) p.appendChild(e); return e; };
const clamp = (v,a=0,b=1) => v<a?a:v>b?b:v;
const lerp = (a,b,t) => a+(b-a)*t;
const ss = (a,b,x) => { x=clamp((x-a)/(b-a)); return x*x*(3-2*x); };
const rng = s => () => { s=(s+0x6D2B79F5)|0; let t=Math.imul(s^s>>>15,1|s); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; };
const mix = (a,b,t) => `rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],t))).join(',')})`;
const TAU = Math.PI*2;
const setS = (e,k,v) => { const c=e._s||(e._s={}); if(c[k]!==v){ c[k]=v; e.style[k]=v; } };
const cls = (e,c,on) => { const k='c'+c, m=e._s||(e._s={}); if(m[k]!==on){ m[k]=on; e.classList.toggle(c,on); } };
const rmq = matchMedia('(prefers-reduced-motion: reduce)');
let RM = rmq.matches;
rmq.addEventListener('change',()=>{ RM=rmq.matches; });
const mkCanvas = (w,h) => { const c=document.createElement('canvas'); c.width=Math.max(1,Math.round(w)); c.height=Math.max(1,Math.round(h)); return c; };
