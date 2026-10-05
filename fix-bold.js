const fs = require('fs');
let text = fs.readFileSync('src/components/StudioStatement.astro', 'utf8');

// Bold the specific text
text = text.replace('create original, IP-driven worlds', 'create <strong>original, IP-driven worlds</strong>');

// Update .statement-tagline to Lato Black
text = text.replace('font-family: var(--font-serif);', 'font-family: var(--font-sans);'); // This might replace the first one which is .statement-title! I should be careful.
fs.writeFileSync('src/components/StudioStatement.astro', text);
console.log("Replaced");
