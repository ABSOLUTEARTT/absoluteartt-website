const fs = require('fs');
let content = fs.readFileSync('src/styles/global.css', 'utf8');

// Strip out the broken hover rule
content = content.replace(/\.card:hover \.promise-logo,[\s\S]*?will-change: opacity, transform;\n    \}/, '');

const correctHover = `
    /* Title Hover: Subtle opacity only, no transform to avoid breaking layouts */
    .card:hover .promise-logo,
    .card:hover .devmaya-title,
    .card:hover .late-composite-img,
    .card:hover .eye-title {
        opacity: 0.9;
    }
    .promise-logo, .devmaya-title, .late-composite-img, .eye-title {
        transition: opacity var(--duration-medium) var(--easing-cinematic);
        will-change: opacity;
    }
`;

content = content.replace(/\/\* Keep indicators quiet/, correctHover + '\n    /* Keep indicators quiet');
fs.writeFileSync('src/styles/global.css', content, 'utf8');
console.log("Fixed hover transforms.");
