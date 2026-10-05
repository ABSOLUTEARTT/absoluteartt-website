const fs = require('fs');
let content = fs.readFileSync('src/components/Header.astro', 'utf8');

const newAperturePath = `<circle cx="12" cy="12" r="10"></circle><path d="m14.31 8 5.74 9.94"></path><path d="M9.69 8h11.48"></path><path d="m7.38 12 5.74-9.94"></path><path d="M9.69 16 3.95 6.06"></path><path d="M14.31 16H2.83"></path><path d="m16.62 12-5.74 9.94"></path><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"></circle>`;

const newTheatrePath = `<path d="M2 20h20 M4 4v4c0 4-2 8-2 10 M20 4v4c0 4 2 8 2 10 M2 4h20"></path>`;

// Replace the moonPath definition
content = content.replace(/const moonPath = "[^"]+";/, `const theatrePath = \`${newTheatrePath}\`;`);

// Replace the sunPath definition
content = content.replace(/const sunPath = "[^"]+";/, `const aperturePath = \`${newAperturePath}\`;`);

// Update the innerHTML assignments
content = content.replace(/svg\.innerHTML = \`<path d="\$\{sunPath\}"><\/path>\`;/, `svg.innerHTML = aperturePath;`);
content = content.replace(/svg\.innerHTML = \`<path d="\$\{moonPath\}"><\/path>\`;/, `svg.innerHTML = theatrePath;`);

fs.writeFileSync('src/components/Header.astro', content, 'utf8');
console.log("Updated toggle icons.");
