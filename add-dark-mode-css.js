const fs = require('fs');
let content = fs.readFileSync('src/styles/global.css', 'utf8');

// Add dark theme variables
const darkTheme = `
[data-theme="dark"] {
    --bg-color: #0d0d0d;
    --text-color: #ffffff;
}
`;
content = content.replace(/:root \{[\s\S]*?\}/, match => match + '\n' + darkTheme);

// Replace hardcoded whites with CSS vars in desktop-master
content = content.replace(/background: #ffffff;/g, 'background: var(--bg-color);');

fs.writeFileSync('src/styles/global.css', content, 'utf8');
console.log("Added dark theme to global.css");
