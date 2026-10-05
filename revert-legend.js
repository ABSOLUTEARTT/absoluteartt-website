const fs = require('fs');
let content = fs.readFileSync('src/components/Legend.astro', 'utf8');

content = content.replace(/legend-updated\.png/, 'legend-new.png');

fs.writeFileSync('src/components/Legend.astro', content, 'utf8');
console.log("Reverted legend image.");
