const fs = require('fs');

const files = [
    'src/components/Footer.astro',
    'src/components/StudioStatement.astro'
];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Replace ABSOLUTEARTT&reg;
    content = content.replace(/ABSOLUTEARTT&reg;/g, 'ABSOLUTEARTT<span style="font-size: 0.6em; vertical-align: top;">&reg;</span>');
    
    // Fix the alt tag typo just in case
    content = content.replace(/alt="ABSOLUTEARTTAr"/, 'alt="ABSOLUTEARTT"');
    
    fs.writeFileSync(file, content, 'utf8');
});
console.log("Updated reg sizing.");
