// Makes the referee copy of a room: index.html without the three.js library.
// Usage: node strip-three.js <roomDir>
// Writes <roomDir>/index.referee.html. The original index.html is not touched.
const fs = require('fs');
const path = require('path');

const roomDir = path.resolve(process.argv[2] || '.');
const src = fs.readFileSync(path.join(roomDir, 'index.html'), 'utf8');

const re = /(<script\b[^>]*\bid=["']three-lib["'][^>]*>)([\s\S]*?)(<\/script>)/i;
const m = src.match(re);
if (!m) {
  console.log('No <script id="three-lib"> tag found. The room breaks deliverable 1 of the brief; nothing written.');
  process.exit(1);
}

const out = src.replace(re, `$1/* three.js library removed for review: ${m[2].length} characters */$3`);
fs.writeFileSync(path.join(roomDir, 'index.referee.html'), out);
console.log(`index.html ${src.length} chars -> index.referee.html ${out.length} chars`);
