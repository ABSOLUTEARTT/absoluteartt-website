const fs = require('fs');
let content = fs.readFileSync('src/components/Newsletter.astro', 'utf8');

// The file got messed up. Let's find the string from .newsletter-content { to .stay-close h2
content = content.replace(/\.newsletter-content \{[\s\S]*?\.stay-close h2/, `.newsletter-content {
        position: relative;
        z-index: 3;
        display: flex;
        height: 100%;
        padding-top: 80px;
        box-sizing: border-box;
    }

    .stay-close, .correspondence {
        width: 50%;
        box-sizing: border-box;
        padding-left: 100px;
        padding-right: 40px;
    }

    .stay-close h2`);

fs.writeFileSync('src/components/Newsletter.astro', content, 'utf8');
console.log("Fixed CSS correctly.");
