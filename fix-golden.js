const fs = require('fs');
let content = fs.readFileSync('src/styles/global.css', 'utf8');

const oldGrad = /background:\s*radial-gradient\(circle at 0% 0%[\s\S]*?transparent 35%\);/m;

const newGrad = `background: 
        radial-gradient(ellipse at 0% 0%, rgba(255, 175, 50, 0.25) 0%, rgba(255, 200, 80, 0.05) 30%, transparent 50%),
        radial-gradient(ellipse at 100% 0%, rgba(255, 170, 40, 0.2) 0%, rgba(255, 190, 70, 0.05) 30%, transparent 50%);`;

content = content.replace(oldGrad, newGrad);
fs.writeFileSync('src/styles/global.css', content, 'utf8');
console.log("Updated golden glow gradient.");
