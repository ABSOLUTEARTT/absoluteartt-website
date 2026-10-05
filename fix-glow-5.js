const fs = require('fs');
let content = fs.readFileSync('src/styles/global.css', 'utf8');

const oldGrad = /background:\s*radial-gradient\(ellipse at 0% 0%[\s\S]*?transparent 50%\);/m;

const newGrad = `background: 
        radial-gradient(ellipse at 0% 0%, rgba(255, 180, 70, 1) 0%, rgba(255, 180, 70, 0.3) 40%, transparent 80%),
        radial-gradient(ellipse at 100% 0%, rgba(255, 180, 70, 1) 0%, rgba(255, 180, 70, 0.3) 40%, transparent 80%);`;

// Replace the gradient
content = content.replace(oldGrad, newGrad);

// Replace opacity
content = content.replace(/opacity: 0\.4; \/\* Halved intensity \*\//, 'opacity: 0.05; /* Only 5% glow at rest */');
content = content.replace(/opacity: 0\.5; \/\* Halved intensity \*\//, 'opacity: 0.15; /* Gradually increases on hover */');
content = content.replace(/transition: opacity var\(--duration-medium\) var\(--easing-cinematic\);/, 'transition: opacity var(--duration-xslow) var(--easing-cinematic); /* Very gradual increase */');

fs.writeFileSync('src/styles/global.css', content, 'utf8');
console.log("Updated glow to 5% with gradual increase.");
