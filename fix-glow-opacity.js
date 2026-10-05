const fs = require('fs');
let content = fs.readFileSync('src/styles/global.css', 'utf8');

content = content.replace(/opacity: 0\.8; \/\* Warm light diffuses into the room \*\//, 'opacity: 0.4; /* Halved intensity */');
content = content.replace(/opacity: 1; \/\* Very subtly intensifies on hover \*\//, 'opacity: 0.5; /* Halved intensity */');

fs.writeFileSync('src/styles/global.css', content, 'utf8');
console.log("Reduced glow intensity.");
