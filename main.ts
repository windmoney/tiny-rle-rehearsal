const fs = require('fs');

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const name = fs.readdirSync(inDir)[0];
const [t, ...rows] = fs.readFileSync(inDir + '/' + name, 'utf8').split(/\r?\n/);
const rle = (s) => s.replace(/(.)\1*/g, (run) => run.length + run[0]);

fs.writeFileSync(
  outDir + '/' + name.replace(/\.in$/, '') + '.out',
  rows.slice(0, parseInt(t, 10)).map((s) => rle(s.trim()) + '\n').join('')
);
