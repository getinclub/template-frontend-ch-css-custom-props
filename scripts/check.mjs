import fs from 'fs';
const css = fs.readFileSync('styles.css','utf8');
if (!/:root\s*\{[^}]*--/s.test(css)) { console.error(':root vars'); process.exit(1); }
if (!/var\(\s*--/.test(css)) { console.error('var() usage'); process.exit(1); }
console.log('ok');
