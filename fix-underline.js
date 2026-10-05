const fs = require('fs');
let content = fs.readFileSync('src/components/Header.astro', 'utf8');

content = content.replace(/background-color: #e61919;\s*\/\*?.*?\*?\/?/g, 'background-color: #888888;');

fs.writeFileSync('src/components/Header.astro', content, 'utf8');
console.log("Updated underline color to grey.");
