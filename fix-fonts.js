const fs = require('fs');

const files = [
    'src/components/Footer.astro'
];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Ensure all &#x2301; have the fallback font so they render on Windows
    content = content.replace(/KAVVV &#x2301;/g, 'KAVVV <span style="font-family: \'Segoe UI Symbol\', \'Apple Symbols\', sans-serif;">&#x2301;</span>');
    content = content.replace(/kavvv\/UNCUT &#x2197;/g, 'kavvv/UNCUT <span style="font-family: \'Segoe UI Symbol\', \'Apple Symbols\', sans-serif;">&#x2197;</span>');
    content = content.replace(/abso\. &#x2197;/g, 'abso. <span style="font-family: \'Segoe UI Symbol\', \'Apple Symbols\', sans-serif;">&#x2197;</span>');
    content = content.replace(/Shop &#x2197;/g, 'Shop <span style="font-family: \'Segoe UI Symbol\', \'Apple Symbols\', sans-serif;">&#x2197;</span>');

    // Also fix any literal ? that might have gotten stuck
    content = content.replace(/handcrafted by KAVVV \?/, 'handcrafted by KAVVV <span style="font-family: \'Segoe UI Symbol\', \'Apple Symbols\', sans-serif;">&#x2301;</span>');
    content = content.replace(/@ABSOLUTEARTT\?/, '@ABSOLUTEARTT<span style="font-size: 0.6em; vertical-align: top;">&reg;</span>');
    content = content.replace(/@ABSOLUTEARTT/, '@ABSOLUTEARTT<span style="font-size: 0.6em; vertical-align: top;">&reg;</span>');

    fs.writeFileSync(file, content, 'utf8');
});
console.log("Updated font fallbacks for unicodes in Footer.");
