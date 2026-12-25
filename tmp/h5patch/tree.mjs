const tok = process.env.T;
const h = { Authorization: 'token ' + tok, 'User-Agent': 'node', Accept: 'application/vnd.github+json' };
const c = await (await fetch('https://api.github.com/repos/Jimmy88666888/Script-updated/commits/main', { headers: h })).json();
const sha = c.commit.tree.sha;
const t = await (await fetch('https://api.github.com/repos/Jimmy88666888/Script-updated/git/trees/' + sha + '?recursive=1', { headers: h })).json();
const hits = (t.tree || []).filter(x => x.path.startsWith('tmp/'));
console.log('commit:', c.sha.slice(0, 8), c.commit.message.split('\n')[0]);
console.log('tmp/ 下的远端文件数:', hits.length);
hits.slice(0, 20).forEach(x => console.log('  ', x.path, x.size));
