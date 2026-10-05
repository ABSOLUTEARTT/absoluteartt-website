const fs = require('fs');
let content = fs.readFileSync('src/styles/global.css', 'utf8');

// Remove the external box-shadow glow
content = content.replace(/\/\* Theatre Mode Cinematic Glow on Promise Banner \*\/[\s\S]*?\}\n/g, '');

const internalGlow = `
/* Theatre Mode: Photographic Internal Glow on Promise Banner */
[data-theme="dark"] .promise-card {
    position: relative;
    box-shadow: none; /* Remove any external glow */
}

/* Base state for the glow layer so it exists in both modes, but is only visible in dark mode */
.promise-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    pointer-events: none;
    z-index: 2; /* Above the image, below the text/logos */
    opacity: 0;
    transition: opacity var(--duration-medium) var(--easing-cinematic);
    background: 
        radial-gradient(ellipse at 15% 0%, rgba(215, 180, 120, 0.25) 0%, transparent 40%),
        radial-gradient(ellipse at 85% 0%, rgba(200, 150, 100, 0.2) 0%, transparent 45%);
    mix-blend-mode: screen; /* Makes it act like real light */
}

[data-theme="dark"] .promise-card::after {
    opacity: 0.8; /* Warm light diffuses into the room */
}

[data-theme="dark"] .promise-card:hover::after {
    opacity: 1; /* Very subtly intensifies on hover */
}
`;

content += '\n' + internalGlow;
fs.writeFileSync('src/styles/global.css', content, 'utf8');
console.log("Updated promise glow to be internal and photographic.");
