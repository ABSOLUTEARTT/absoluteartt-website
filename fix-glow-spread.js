const fs = require('fs');
let content = fs.readFileSync('src/styles/global.css', 'utf8');

const oldGrad = /background:\s*radial-gradient\(ellipse at 0% 0%[\s\S]*?transparent 80%\);/m;

const newGrad = `background: 
        radial-gradient(ellipse at 0% 0%, rgba(255, 180, 70, 1) 0%, rgba(255, 180, 70, 0.1) 15%, transparent 35%),
        radial-gradient(ellipse at 100% 0%, rgba(255, 180, 70, 1) 0%, rgba(255, 180, 70, 0.1) 15%, transparent 35%);`;

content = content.replace(oldGrad, newGrad);
fs.writeFileSync('src/styles/global.css', content, 'utf8');
console.log("Reduced glow spread.");
