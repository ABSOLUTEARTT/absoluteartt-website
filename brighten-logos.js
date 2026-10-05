const fs = require('fs');
let content = fs.readFileSync('src/components/Header.astro', 'utf8');
content = content.replace(/filter: invert\(1\) brightness\(1\.5\) contrast\(1\.2\);/, 'filter: invert(1) brightness(20) contrast(100);');
fs.writeFileSync('src/components/Header.astro', content, 'utf8');

let footer = fs.readFileSync('src/components/Footer.astro', 'utf8');
// For footer, it's always inverted currently: filter: brightness(0) invert(1);
// Wait, footer logo is ALWAYS inverted? Let me check footer CSS.
