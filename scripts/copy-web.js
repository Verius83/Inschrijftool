// Kopieert de webbestanden naar www/ (de map die Capacitor in de app stopt).
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const f of fs.readdirSync(root)) {
  if (/\.(html|css|js)$/.test(f)) fs.copyFileSync(path.join(root, f), path.join(out, f));
}
console.log('Webbestanden gekopieerd naar www/');
