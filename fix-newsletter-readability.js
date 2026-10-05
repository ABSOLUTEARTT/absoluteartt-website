const fs = require('fs');
let content = fs.readFileSync('src/components/Newsletter.astro', 'utf8');

// Newsletter text colors and sizes
content = content.replace(/color: #525252;/g, 'color: #b3b3b3;'); // Main paragraphs
content = content.replace(/color: #3d3d3d;/g, 'color: #999999;'); // Privacy note

content = content.replace(/font-size: 11px;/g, 'font-size: 13px;'); // Privacy note
content = content.replace(/font-size: 13px;/g, 'font-size: 15px;'); // Action buttons
content = content.replace(/font-size: 14px;/g, 'font-size: 15px;'); // Paragraphs and inputs

fs.writeFileSync('src/components/Newsletter.astro', content, 'utf8');
console.log("Updated Newsletter.astro for readability.");
