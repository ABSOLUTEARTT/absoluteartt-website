const fs = require('fs');
let content = fs.readFileSync('src/styles/global.css', 'utf8');

// Change pure black dark mode to warm tinted dark grey
content = content.replace(/--bg-color: #0d0d0d;/, '--bg-color: #1a1918;');
content = content.replace(/--text-color: #ffffff;/, '--text-color: #f0ece6;');

fs.writeFileSync('src/styles/global.css', content, 'utf8');
console.log("Updated global.css with warm dark theme.");
