const fs = require('fs');
let content = fs.readFileSync('src/components/Films.astro', 'utf8');

content = content.replace(/\.collab-content \{[\s\S]*?\}/, `.collab-content {
        position: absolute;
        top: 20%;
        left: 6%; /* Shifted to the left */
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        z-index: 5;
    }`);

fs.writeFileSync('src/components/Films.astro', content, 'utf8');
console.log("Shifted collab text left.");
