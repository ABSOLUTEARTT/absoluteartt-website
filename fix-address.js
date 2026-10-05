const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');

content = content.replace('Vaishali Sector 1 Ghaziabad 201010', 'Vaishali Sector 1 Ghaziabad 201010 NCR India');

fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Updated footer address.");
