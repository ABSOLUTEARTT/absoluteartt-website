const fs = require('fs');
let content = fs.readFileSync('src/components/Legend.astro', 'utf8');

content = content.replace(/<div style="width: var\(--content-width\); height: 200px;">/, '<div style="width: var(--content-width);">');
content = content.replace(/height: 100%;/, 'height: auto;\n        object-fit: contain;');

fs.writeFileSync('src/components/Legend.astro', content, 'utf8');
console.log("Fixed legend stretching.");
