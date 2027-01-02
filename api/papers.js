'use strict';

/* saves which papers were read, only the number and the date */
const URL_=process.env.KV_REST_API_URL||process.env.UPSTASH_REDIS_REST_URL,KEY=process.env.KV_REST_API_TOKEN||process.env.UPSTASH_REDIS_REST_TOKEN;
const PAGES='https://jethro25.github.io',MOST=200,START=Date.UTC(2026,11,1);
async function db(...cmd){
  const r=await fetch(URL_,{method:'POST',headers:{Authorization:`Bearer ${KEY}`,'Content-Type':'application/json'},body:JSON.stringify(cmd),signal:AbortSignal.timeout(5000)});
  const j=await r.json(); if(!r.ok||j.error) throw new Error('database'); return j.result;
}
const list=a=>{ const o=[]; for(let i=0;i<(a||[]).length;i+=2) o.push([+a[i],+a[i+1]]); return o; };
module.exports=async(req,res)=>{
  res.setHeader('Cache-Control','no-store'); res.setHeader('Vary','Origin');
  if(req.headers.origin===PAGES) res.setHeader('Access-Control-Allow-Origin',PAGES);
  const q=new URL(req.url,'http://x').searchParams,jar=q.get('jar');
  if(jar!=='hers'&&jar!=='test') return res.status(400).json({error:'jar'});
  if(!URL_||!KEY) return res.status(503).json({error:'no database yet'});
  const name='papers:'+jar;
  try{
    if(req.method==='POST'){
      let b; try{ b=typeof req.body==='string'?JSON.parse(req.body):req.body; }catch(e){ return res.status(400).json({error:'body'}); }
      /* only the test jar can be emptied */
      if(b&&b.empty===true){ if(jar!=='test') return res.status(403).json({error:'not this jar'}); await db('DEL',name); return res.status(200).json({papers:[]}); }
      const now=Date.now(),p=b&&b.papers;
      if(!Array.isArray(p)||p.length>MOST||!p.every(k=>Array.isArray(k)&&Number.isInteger(k[0])&&k[0]>=0&&k[0]<MOST&&Number.isFinite(k[1]))) return res.status(400).json({error:'papers'});
      /* the first date stays */
      await Promise.all(p.map(([i,t])=>db('HSETNX',name,String(i),String(Math.round(t>START&&t<=now?t:now)))));
    } else if(req.method!=='GET') return res.status(405).json({error:'method'});
    return res.status(200).json({papers:list(await db('HGETALL',name))});
  }catch(e){ return res.status(502).json({error:'database'}); }
};
