const fs = require('fs');
let content = fs.readFileSync('src/components/Header.astro', 'utf8');

const newTheatrePath = `<path d="M2 20h20 M4 4v4c0 4-2 8-2 10 M20 4v4c0 4 2 8 2 10 M2 4h20"></path>`;

content = content.replace(/<path d="M21 12\.79A9 9 0 1 1 11\.21 3 7 7 0 0 0 21 12\.79z"><\/path>/, newTheatrePath);
content = content.replace(/class="moon-icon"/, 'class="theme-icon"');

fs.writeFileSync('src/components/Header.astro', content, 'utf8');
console.log("Updated default SVG in HTML.");
