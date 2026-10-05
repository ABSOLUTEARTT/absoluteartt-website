const fs = require('fs');
let content = fs.readFileSync('src/styles/global.css', 'utf8');

const darkThemeFixes = `
[data-theme="dark"] .legend-image {
    filter: invert(1);
}
`;
content = content.replace(/\[data-theme="dark"\] \{[\s\S]*?\}/, match => match + '\n' + darkThemeFixes);
fs.writeFileSync('src/styles/global.css', content, 'utf8');
console.log("Added legend invert.");
