const {execFileSync}=require('child_process');
const badRe=/[锛銆绔鍚鏂鐨勬锟鈥]/;
function hist(p){
  let revs=[];
  try{revs=execFileSync('git',['log','--format=%H','--',p],{maxBuffer:1e8}).toString().trim().split('\n').filter(Boolean);}catch(e){}
  const map=new Map();
  for(const r of revs){
    let buf; try{buf=execFileSync('git',['cat-file','blob',r+':'+p],{maxBuffer:2e8});}catch(e){continue;}
    const s=buf.toString('utf8');
    const v=(s.match(/^\/\/ @version\s+(\S+)/m)||[])[1]; if(!v)continue;
    const bad=(s.match(badRe)||[]).length;
    const cur=map.get(v);
    if(!cur||cur.bad>bad) map.set(v,{bad,buf,rev:r.slice(0,8)});
  }
  return map;
}
for(const p of ['Local/video-episode-info/video-episode-info-mobile.user.js','Local/video-subtitle-adjust/video-subtitle-adjust-mobile.user.js']){
  const m=hist(p);
  console.log(p);
  console.log('  历史版本数='+m.size+' 版本='+[...m.keys()].slice(0,30).join(','));
  const dirty=[...m.entries()].filter(([v,x])=>x.bad>3).map(([v])=>v);
  console.log('  历史中本身乱码的版本:', dirty.slice(0,20).join(',')||'无');
}
