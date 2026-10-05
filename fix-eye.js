const fs = require('fs');
let content = fs.readFileSync('src/components/Films.astro', 'utf8');

// Fix encoding in the eye title
content = content.replace(/See beyond the frame.*?<\/span>/, 'See beyond the frame &#x2197;</span>');

// Change position
content = content.replace(/\.eye-content \{[\s\S]*?\}/, `.eye-content {
        position: absolute;
        top: 25%; /* Shifted way up per user request */
        left: 4%; /* Shifted a little left */
        transform: translateY(-50%);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        z-index: 5;
    }`);

fs.writeFileSync('src/components/Films.astro', content, 'utf8');
console.log("Updated eye content position.");
