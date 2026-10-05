const fs = require('fs');
let content = fs.readFileSync('src/components/Legend.astro', 'utf8');

content = content.replace(/<div style="width: var\(--content-width\);">/, '<div style="width: var(--content-width); height: 200px;">');
content = content.replace(/height: auto;\s*object-fit: contain;/, 'height: 100%;');

fs.writeFileSync('src/components/Legend.astro', content, 'utf8');
console.log("Reverted legend styling.");
