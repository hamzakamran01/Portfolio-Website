// Reads the dumped DOM on stdin, writes frame/core/both .webp next to this script.
const fs = require('fs'), path = require('path');
const html = fs.readFileSync(0, 'utf8');
const m = html.match(/<pre id="out">([\s\S]*?)<\/pre>/);
if (!m || !m[1].trim()) { console.error('no output'); process.exit(1); }
const data = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
for (const k of Object.keys(data)) {
  const b = Buffer.from(data[k].split(',')[1], 'base64');
  fs.writeFileSync(path.join(__dirname, k + '.webp'), b);
  console.log(k, b.length);
}
