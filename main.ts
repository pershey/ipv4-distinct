// Count the distinct IPv4 addresses in /input/<id>.in and write the count to /output/<id>.out.
// The input holds only digits, dots and LFs; each line is empty or one canonical address.
// Plain JavaScript with no import line, so Node.js 22 runs this file as CommonJS.
const fs = require('fs');

const inDir = process.argv[2] || '/input';
const outDir = process.argv[3] || '/output';
const name = fs.readdirSync(inDir)[0];
const buf = fs.readFileSync(inDir + '/' + name);
const len = buf.length;

// An address takes at least 8 bytes with its LF, so this bounds the distinct count.
const maxKeys = (len >>> 3) + 1;
let size = 1024;
while (size < maxKeys * 2) size <<= 1;
const mask = size - 1;
const table = new Int32Array(size); // 0 marks an empty slot; 0.0.0.0 is tracked apart

let count = 0;
let sawZero = 0;
let v = 0;
let n = 0;
let inLine = 0;

for (let i = 0; i < len; i++) {
  const c = buf[i];
  if (c === 10) {
    if (inLine) {
      const key = (v << 8) | n;
      if (key === 0) {
        sawZero = 1;
      } else {
        let h = Math.imul(key, 0x9e3779b1) >>> 0;
        h = (h ^ (h >>> 15)) & mask;
        for (;;) {
          const s = table[h];
          if (s === 0) { table[h] = key; count++; break; }
          if (s === key) break;
          h = (h + 1) & mask;
        }
      }
      v = 0; n = 0; inLine = 0;
    }
  } else if (c === 46) {
    v = (v << 8) | n;
    n = 0;
  } else {
    n = n * 10 + c - 48;
    inLine = 1;
  }
}

// The last line may end without an LF.
if (inLine) {
  const key = (v << 8) | n;
  if (key === 0) {
    sawZero = 1;
  } else {
    let h = Math.imul(key, 0x9e3779b1) >>> 0;
    h = (h ^ (h >>> 15)) & mask;
    for (;;) {
      const s = table[h];
      if (s === 0) { table[h] = key; count++; break; }
      if (s === key) break;
      h = (h + 1) & mask;
    }
  }
}

fs.writeFileSync(outDir + '/' + name.replace(/\.in$/, '') + '.out', (count + sawZero) + '\n');
