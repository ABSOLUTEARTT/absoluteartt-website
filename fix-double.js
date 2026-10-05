const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');

content = content.replace(/@ABSOLUTEARTT<span style="font-size: 0.6em; vertical-align: top;">&reg;<\/span><span style="font-size: 0.6em; vertical-align: top;">&reg;<\/span>/, '@ABSOLUTEARTT<span style="font-size: 0.6em; vertical-align: top;">&reg;</span>');

fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Fixed double reg");
