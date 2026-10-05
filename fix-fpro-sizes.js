const fs = require('fs');
let content = fs.readFileSync('src/components/Films.astro', 'utf8');

content = content.replace(/\.fpro-icon \{[\s\S]*?\}/, `.fpro-icon {
        width: 86px;
        height: 86px;
        border-radius: 18px;
        box-shadow: 0 10px 20px rgba(0,0,0,0.5);
    }`);

content = content.replace(/\.fpro-divider \{[\s\S]*?\}/, `.fpro-divider {
        height: 64px;
        width: auto;
    }`);

content = content.replace(/\.fpro-slate \{[\s\S]*?\}/, `.fpro-slate {
        font-size: 20px;
        font-style: italic;
    }`);

content = content.replace(/\.fpro-reimagined \{[\s\S]*?\}/, `.fpro-reimagined {
        font-size: 24px;
        font-weight: 700;
    }`);

fs.writeFileSync('src/components/Films.astro', content, 'utf8');
console.log("Updated FPRO sizes.");
