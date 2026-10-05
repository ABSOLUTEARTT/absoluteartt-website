const fs = require('fs');
let text = fs.readFileSync('src/components/StudioStatement.astro', 'utf8');
text = text.replace(/ABSOLUTEARTTAr/g, 'ABSOLUTEARTT&reg;');
fs.writeFileSync('src/components/StudioStatement.astro', text);
console.log("Replaced");
