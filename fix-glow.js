const fs = require('fs');
let content = fs.readFileSync('src/styles/global.css', 'utf8');

const oldGrad = /background:\s*radial-gradient\(ellipse at 15% 0%, rgba\(215, 180, 120, 0\.25\) 0%, transparent 40%\),\s*radial-gradient\(ellipse at 85% 0%, rgba\(200, 150, 100, 0\.2\) 0%, transparent 45%\);/m;

const newGrad = `background: 
        radial-gradient(circle at 0% 0%, rgba(240, 220, 130, 0.15) 0%, transparent 35%),
        radial-gradient(circle at 100% 0%, rgba(230, 210, 120, 0.12) 0%, transparent 35%);`;

content = content.replace(oldGrad, newGrad);
fs.writeFileSync('src/styles/global.css', content, 'utf8');
console.log("Updated internal glow colors and position.");
