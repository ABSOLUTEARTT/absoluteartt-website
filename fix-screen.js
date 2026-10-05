const fs = require('fs');
let content = fs.readFileSync('src/components/Header.astro', 'utf8');

const newCinemaPath = `<path d="M2 7 Q12 9 22 7 V17 Q12 15 2 17 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>`;

// Replace the old theatrePath (which was the stage) with the new cinema screen
content = content.replace(/const theatrePath = `[^`]+`;/, `const theatrePath = \`${newCinemaPath}\`;`);
// Also update the default HTML svg
content = content.replace(/<path d="M2 20h20 M4 4v4c0 4-2 8-2 10 M20 4v4c0 4 2 8 2 10 M2 4h20"><\/path>/, newCinemaPath);

fs.writeFileSync('src/components/Header.astro', content, 'utf8');
console.log("Updated toggle icon to cinemascope screen.");
