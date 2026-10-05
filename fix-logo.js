const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');

content = content.replace(/\.footer-logo \{[\s\S]*?\}/, `.footer-logo {
        height: 22px; /* Subtly increased */
        margin-bottom: 30px;
        filter: brightness(0) invert(1);
        opacity: 0.75; /* Subtle transparency */
    }`);

fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Updated footer logo transparency.");
