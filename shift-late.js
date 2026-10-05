const fs = require('fs');
let content = fs.readFileSync('src/components/Films.astro', 'utf8');

content = content.replace(/\.late-composite-img \{[\s\S]*?\}/, `.late-composite-img {
        position: absolute;
        top: 25%;
        left: 80%; /* Shifted right to sit on the dark background */
        transform: translate(-50%, -50%);
        width: 500px;
        height: auto;
        z-index: 5;
        pointer-events: none;
    }`);

fs.writeFileSync('src/components/Films.astro', content, 'utf8');
console.log("Shifted LATE logo right.");
