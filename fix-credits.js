const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');

content = content.replace(/Website designed.*?<\/div>/, 'Website designed @ABSOLUTEARTT&reg; & handcrafted by KAVVV &#x2301;\n            </div>');

fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Fixed footer credits.");
