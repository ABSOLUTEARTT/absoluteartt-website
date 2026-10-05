const fs = require('fs');
let content = fs.readFileSync('src/components/Legend.astro', 'utf8');
content = content.replace(/legend-new\.png/, 'legend-updated.png');
fs.writeFileSync('src/components/Legend.astro', content, 'utf8');
console.log("Updated legend image.");
