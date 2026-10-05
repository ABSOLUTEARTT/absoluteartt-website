const fs = require('fs');
let content = fs.readFileSync('src/components/Header.astro', 'utf8');

// Replace the crazy filters with the bulletproof silhouette filter
content = content.replace(/filter: invert\(1\) brightness\(20\) contrast\(100\);/, 'filter: brightness(0) invert(1);');

fs.writeFileSync('src/components/Header.astro', content, 'utf8');
console.log("Fixed header logo filter.");
