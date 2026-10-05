const fs = require('fs');
let content = fs.readFileSync('src/components/Films.astro', 'utf8');

content = content.replace(/\.fpro-icon \{[\s\S]*?\}/, `.fpro-icon {
        width: 120px;
        height: 120px;
        border-radius: 24px;
        box-shadow: 0 10px 20px rgba(0,0,0,0.5);
    }`);

content = content.replace(/\.fpro-divider \{[\s\S]*?\}/, `.fpro-divider {
        height: 70px; /* Scaled up to match new icon size */
        width: auto;
    }`);

fs.writeFileSync('src/components/Films.astro', content, 'utf8');
console.log("Increased fpro-icon size again.");
