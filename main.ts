const fs = require('fs');

const name = fs.readdirSync('/input')[0];
const [t, ...rows] = fs.readFileSync('/input/' + name, 'utf8').split(/\r?\n/);
const rle = (s) => s.replace(/(.)\1*/g, (run) => run.length + run[0]);

fs.writeFileSync(
  '/output/' + name.replace(/\.in$/, '') + '.out',
  rows.slice(0, parseInt(t, 10)).map((s) => rle(s.trim()) + '\n').join('')
);
