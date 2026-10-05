const fs = require('fs');
let content = fs.readFileSync('src/styles/global.css', 'utf8');

// 1. Dark Mode to Theatre Mode
content = content.replace(/\[data-theme="dark"\] \{\s*--bg-color: #[a-f0-9]+;\s*--text-color: #[a-f0-9]+;\s*\}/i, 
`[data-theme="dark"] {
    --bg-color: #030303; /* Theatre mode */
    --text-color: #f0ece6;
}`);

// 2. Reduce image zoom speed by 50% (Double the duration from slow to xslow)
content = content.replace(/--duration-slow: 1\.2s;/, '--duration-slow: 1.2s;\n    --duration-xslow: 2.4s;');
content = content.replace(/\.card-bg \{\s*transition: transform var\(--duration-slow\)/g, '.card-bg {\n        transition: transform var(--duration-xslow)');

// 3. Subtle glow around promise banner in theatre mode
content += `
/* Theatre Mode Subtle Glow on Promise Banner */
[data-theme="dark"] .promise-card {
    box-shadow: 0 0 45px rgba(255, 255, 255, 0.05); /* Extremely subtle */
    transition: box-shadow var(--duration-slow) var(--easing-cinematic);
}
[data-theme="dark"] .promise-card:hover {
    box-shadow: 0 0 65px rgba(255, 255, 255, 0.08); /* Slightly intensifies on hover */
}
`;

fs.writeFileSync('src/styles/global.css', content, 'utf8');
console.log("Updated global.css");
