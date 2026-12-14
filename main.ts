const fs = require('fs');
const name = fs.readdirSync('/input')[0];
const lines = fs.readFileSync('/input/' + name, 'utf8').split('\n').map(l => l.trim());
const T = parseInt(lines[0], 10);
const out = [];
for (let i = 1; i <= T; i++) {
  const s = lines[i] ?? '';
  let r = '';
  for (let j = 0; j < s.length;) {
    let k = j;
    while (k < s.length && s[k] === s[j]) k++;
    r += (k - j) + s[j];
    j = k;
  }
  out.push(r + '\n');
}
fs.writeFileSync('/output/' + name.replace(/\.in$/, '') + '.out', out.join(''));
