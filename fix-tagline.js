const fs = require('fs');
let content = fs.readFileSync('src/components/StudioStatement.astro', 'utf8');

content = content.replace(/\.statement-tagline \{[\s\S]*?margin: 0 0 16px 0;\s*\}/, `.statement-tagline {
        font-family: var(--font-sans);
        color: #f3efd4;
        font-size: 19px;
        font-weight: 900;
        font-style: normal;
        margin: 0 0 16px 0;
        opacity: 0.65; /* Faded per user request */
    }`);

fs.writeFileSync('src/components/StudioStatement.astro', content, 'utf8');
console.log("Faded tagline.");
