const fs = require('fs');
let content = fs.readFileSync('src/components/Header.astro', 'utf8');

// Fix Astro scoping for global data-theme attribute
content = content.replace(/\[data-theme="dark"\] \.logo-img/, ':global([data-theme="dark"]) .logo-img');
content = content.replace(/\[data-theme="dark"\] \.status-dot-img/g, ':global([data-theme="dark"]) .status-dot-img');

fs.writeFileSync('src/components/Header.astro', content, 'utf8');
console.log("Fixed Astro scoping for dark theme.");
