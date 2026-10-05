const fs = require('fs');
let content = fs.readFileSync('src/components/Films.astro', 'utf8');

content = content.replace(/<div class="card" style="width: 1440px; height: 741px;">/, '<div class="card promise-card" style="width: 1440px; height: 741px;">');

fs.writeFileSync('src/components/Films.astro', content, 'utf8');
console.log("Added promise-card class.");
