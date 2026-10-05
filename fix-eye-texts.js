const fs = require('fs');
let content = fs.readFileSync('src/components/Films.astro', 'utf8');

// Update text to AInative / Hybrid
content = content.replace(/AI-Native \/ Hybrid/, 'AInative / Hybrid');

// Change spans to divs just in case they were rendering inline somehow
content = content.replace(/<span class="eye-title">(.*?)<\/span>/, '<div class="eye-title">$1</div>');
content = content.replace(/<span class="eye-subtitle">(.*?)<\/span>/, '<div class="eye-subtitle">$1</div>');

fs.writeFileSync('src/components/Films.astro', content, 'utf8');
console.log("Updated eye texts.");
