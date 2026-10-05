const fs = require('fs');
let content = fs.readFileSync('src/styles/global.css', 'utf8');

// Replace the old subtle glow with a cinematic theatre glow
const oldGlow = `
/* Theatre Mode Subtle Glow on Promise Banner */
[data-theme="dark"] .promise-card {
    box-shadow: 0 0 45px rgba(255, 255, 255, 0.05); /* Extremely subtle */
    transition: box-shadow var(--duration-slow) var(--easing-cinematic);
}
[data-theme="dark"] .promise-card:hover {
    box-shadow: 0 0 65px rgba(255, 255, 255, 0.08); /* Slightly intensifies on hover */
}
`;

const newGlow = `
/* Theatre Mode Cinematic Glow on Promise Banner */
[data-theme="dark"] .promise-card {
    box-shadow: 0 0 120px rgba(255, 255, 255, 0.15), 0 0 40px rgba(255, 255, 255, 0.05); /* Ambient theatre bleed */
    transition: box-shadow var(--duration-slow) var(--easing-cinematic);
}
[data-theme="dark"] .promise-card:hover {
    box-shadow: 0 0 160px rgba(255, 255, 255, 0.25), 0 0 60px rgba(255, 255, 255, 0.1); /* Screen illuminates on hover */
}
`;

content = content.replace(oldGlow.trim(), newGlow.trim());

fs.writeFileSync('src/styles/global.css', content, 'utf8');
console.log("Updated cinematic glow.");
