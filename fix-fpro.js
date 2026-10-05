const fs = require('fs');
let content = fs.readFileSync('src/components/Films.astro', 'utf8');

content = content.replace(/\.fpro-icon \{[\s\S]*?\}/, `.fpro-icon {
        width: 100px;
        height: 100px;
        border-radius: 20px;
        box-shadow: 0 10px 20px rgba(0,0,0,0.5);
    }`);

fs.writeFileSync('src/components/Films.astro', content, 'utf8');
console.log("Increased fpro-icon size.");
