const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');

// Fix encoding issues manually
content = content.replace(/Shop \?/, 'Shop ?');
content = content.replace(/Â©/, '©');
content = content.replace(/Ac 2024/, '© 2024');

// Improve font sizes and colors
content = content.replace(/font-size: 12px;/g, 'font-size: 14px;');
content = content.replace(/font-size: 11px;/g, 'font-size: 13px;');
content = content.replace(/font-size: 10px;/g, 'font-size: 12px;');

content = content.replace(/color: #cccccc;/g, 'color: #e6e6e6;');
content = content.replace(/color: #999999;/g, 'color: #b3b3b3;');
content = content.replace(/color: #777777;/g, 'color: #a3a3a3;');
content = content.replace(/color: #666666;/g, 'color: #999999;');
content = content.replace(/color: #888;/g, 'color: #b3b3b3;');

fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Updated Footer.astro for readability and encoding.");
