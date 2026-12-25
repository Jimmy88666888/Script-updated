const fs = require('fs');
const crypto = require('crypto');
const buf = fs.readFileSync('D:/script/Local/html5-video/html5-video-PC.user.js');
const sha = crypto.createHash('sha1').update('blob ' + buf.length + '\0').update(buf).digest('hex');
console.log('本地 git blob sha:', sha);
console.log('远端 sha 前 8 位应为: 21dae809');
console.log('一致:', sha.startsWith('21dae809'));
