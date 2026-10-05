const fs = require('fs');
let content = fs.readFileSync('src/components/Header.astro', 'utf8');

// Add brightness to the inverted header logo
content = content.replace(/\[data-theme="dark"\] \.logo-img,/, `[data-theme="dark"] .logo-img {
        filter: invert(1) brightness(1.5) contrast(1.2);
    }
    [data-theme="dark"] .status-dot-img,`);

fs.writeFileSync('src/components/Header.astro', content, 'utf8');
console.log("Brightened header logo in dark mode.");
