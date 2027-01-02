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
      const now=Date.now(),p=b&&b.papers;
      /* every paper goes back, phones with older papers see the new number and let go of them */
      if(b&&b.empty===true){ await db('SET',name+':emptied',String(now)); await db('DEL',name); return res.status(200).json({papers:[],emptied:now}); }
      /* some papers go back */
      if(b&&Array.isArray(b.back)){ if(!b.back.length||b.back.length>MOST||!b.back.every(i=>Number.isInteger(i)&&i>=0&&i<MOST)) return res.status(400).json({error:'back'});
        await db('SET',name+':emptied',String(now)); await db('HDEL',name,...b.back.map(String)); return res.status(200).json({papers:list(await db('HGETALL',name)),emptied:now}); }
      if(!Array.isArray(p)||p.length>MOST||!p.every(k=>Array.isArray(k)&&Number.isInteger(k[0])&&k[0]>=0&&k[0]<MOST&&Number.isFinite(k[1]))) return res.status(400).json({error:'papers'});
      /* the first date stays */
      if((+b.since||0)===(+await db('GET',name+':emptied')||0)) await Promise.all(p.map(([i,t])=>db('HSETNX',name,String(i),String(Math.round(t>START&&t<=now?t:now)))));
    } else if(req.method!=='GET') return res.status(405).json({error:'method'});
    const [all,e]=await Promise.all([db('HGETALL',name),db('GET',name+':emptied')]);
    return res.status(200).json({papers:list(all),emptied:+e||0});
  }catch(e){ return res.status(502).json({error:'database'}); }
};
