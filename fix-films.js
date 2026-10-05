const fs = require('fs');
let content = fs.readFileSync('src/components/Films.astro', 'utf8');

content = content.replace(/See beyond the frame &#x2197;/g, 'See beyond the frame <span style="font-family: \'Segoe UI Symbol\', \'Apple Symbols\', sans-serif;">&#x2197;</span>');

fs.writeFileSync('src/components/Films.astro', content, 'utf8');
console.log("Updated Films arrow.");
