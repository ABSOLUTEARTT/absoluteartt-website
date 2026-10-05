const fs = require('fs');
let text = fs.readFileSync('src/components/StudioStatement.astro', 'utf8');
text = text.replace(/worlds .* beginning/, 'worlds &mdash; beginning');
fs.writeFileSync('src/components/StudioStatement.astro', text);
console.log("Done");
