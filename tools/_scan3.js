const {execFileSync}=require('child_process');
const fs=require('fs');
const repl=(ch)=>ch; // noop
// 明确列出首轮扫描确认的乱码归档
const marks=String.fromCharCode(0x951b,0x9286,0x7ed4,0x935a,0x65b2,0x7228,0x52e4,0x9534,0x9425,0x93b4,0x93a6,0x6d55,0x58b3,0x6d6f,0x6b04,0x5b43,0x6f0f,0x7f2e,0x7f16,0x7f34,0x6fa2,0x9403,0x93c1);
function score(s){let n=0;for(const c of s) if(marks.includes(c))n++; return n;}
function walk(d,out){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=d+'/'+e.name;if(e.isDirectory())walk(p,out);else if(e.name.endsWith('.user.js'))out.push(p);}}
const all=[];walk('Local',all);walk('Author',all);
const bad=all.filter(p=>score(fs.readFileSync(p,'utf8'))>3);
console.log('乱码文件数',bad.length);
bad.forEach(p=>console.log(' ',p,score(fs.readFileSync(p,'utf8'))));
fs.writeFileSync('_badlist.json',JSON.stringify(bad,null,1));
