const fs = require('fs');
let content = fs.readFileSync('src/styles/global.css', 'utf8');

content = content.replace(/opacity: 0\.05; \/\* Only 5% glow at rest \*\//, 'opacity: 0.01; /* Extremely minimal */');
content = content.replace(/opacity: 0\.15; \/\* Gradually increases on hover \*\//, 'opacity: 0.03; /* Extremely minimal */');

fs.writeFileSync('src/styles/global.css', content, 'utf8');
console.log("Reduced glow opacity heavily.");
