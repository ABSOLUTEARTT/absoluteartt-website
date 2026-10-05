const fs = require('fs');
let content = fs.readFileSync('src/components/StudioStatement.astro', 'utf8');

content = content.replace(/padding-right: 45%; \/\* Keep it constrained to the left half \*\//, 'padding-right: 80px; /* Allow text to flow across the card to hit the 2-line target */');

content = content.replace(/max-width: 500px;/, 'max-width: 950px; /* Increased massively to ensure 2 lines */');

fs.writeFileSync('src/components/StudioStatement.astro', content, 'utf8');
console.log("Updated statement layout.");
