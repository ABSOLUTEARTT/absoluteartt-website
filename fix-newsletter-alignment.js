const fs = require('fs');
let content = fs.readFileSync('src/components/Newsletter.astro', 'utf8');

// Replace newsletter-content CSS
content = content.replace(/\.newsletter-content \{[\s\S]*?box-sizing: border-box;\s*\}/, `.newsletter-content {
        position: relative;
        z-index: 3;
        display: flex;
        height: 100%;
        padding-top: 80px;
        box-sizing: border-box;
    }`);

// Replace stay-close and correspondence CSS
content = content.replace(/\.stay-close \{[\s\S]*?\}/, `.stay-close, .correspondence {
        width: 50%;
        box-sizing: border-box;
        padding-left: 100px;
        padding-right: 40px;
    }`);

// Remove the old separate .correspondence rule
content = content.replace(/\.correspondence \{[\s\S]*?\}/, '');

fs.writeFileSync('src/components/Newsletter.astro', content, 'utf8');
console.log("Fixed newsletter alignment.");
