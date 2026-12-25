const tok = process.env.T;
const h = { Authorization: 'token ' + tok, 'User-Agent': 'node', Accept: 'application/vnd.github+json' };
const j = await (await fetch('https://api.github.com/repos/Jimmy88666888/Script-updated/contents/Local/html5-video/html5-video-PC.user.js?ref=main', { headers: h })).json();
console.log('远端 size:', j.size, j.sha && j.sha.slice(0, 8));
const c = await (await fetch('https://api.github.com/repos/Jimmy88666888/Script-updated/commits?per_page=3', { headers: h })).json();
for (const x of c) console.log(x.sha.slice(0, 8), x.commit.message.split('\n')[0]);
