const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');

// Replace footer-bottom styles
content = content.replace(/\.footer-bottom \{[\s\S]*?align-items: center;/, `.footer-bottom {
        display: flex;
        justify-content: space-between;
        align-items: flex-end; /* Align to bottom so version and copyright line up nicely */`);

content = content.replace(/\.legal-links \{[\s\S]*?gap: 20px;\s*\}/, `.footer-bottom-left { flex: 1; display: flex; flex-direction: column; gap: 8px; }
    .footer-credits { flex: 1; text-align: center; }
    .copyright-lang { flex: 1; display: flex; justify-content: flex-end; align-items: flex-end; }
    .legal-links {
        display: flex;
        gap: 20px;
    }`);

fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Updated footer-bottom CSS.");
