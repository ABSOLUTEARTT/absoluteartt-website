const fs = require('fs');
let content = fs.readFileSync('src/components/Films.astro', 'utf8');

// The LATE banner uses 'in development_icon copy 4.png'
content = content.replace(/<img src="\/assets\/images\/in development_icon copy 4\.png" class="status-dot" alt="In Development" \/>/, '<img src="/assets/images/devmaya-status-dot.png" class="status-dot" alt="In Development" />');

fs.writeFileSync('src/components/Films.astro', content, 'utf8');
console.log("Updated late banner dot.");
