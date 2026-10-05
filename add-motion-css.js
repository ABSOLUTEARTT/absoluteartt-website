const fs = require('fs');
let content = fs.readFileSync('src/styles/global.css', 'utf8');

const motionSystem = `
    /* Motion System */
    --easing-cinematic: cubic-bezier(0.25, 0.1, 0.25, 1);
    --easing-reveal: cubic-bezier(0.2, 0, 0, 1);
    --duration-fast: 0.3s;
    --duration-medium: 0.6s;
    --duration-slow: 1.2s;
`;

content = content.replace(/    \/\* Colors \*\//, motionSystem + '\n    /* Colors */');

const revealCss = `
/* --- MOTION SYSTEM RULES --- */
@media (prefers-reduced-motion: no-preference) {
    /* Base reveal for cards/sections */
    .subtle-reveal {
        opacity: 0;
        transform: translateY(8px);
        transition: opacity var(--duration-slow) var(--easing-reveal),
                    transform var(--duration-slow) var(--easing-reveal);
        will-change: opacity, transform;
    }
    
    .subtle-reveal[data-revealed="true"] {
        opacity: 1;
        transform: translateY(0);
    }
    
    /* Film Card Hover: Extremely subtle scale */
    .card {
        transition: transform var(--duration-medium) var(--easing-cinematic);
    }
    .card:hover .card-bg {
        transform: scale(1.015);
    }
    .card-bg {
        transition: transform var(--duration-slow) var(--easing-cinematic);
        will-change: transform;
    }
    
    /* Film Title Hover: Subtle opacity */
    .card:hover .promise-logo,
    .card:hover .devmaya-title,
    .card:hover .late-composite-img,
    .card:hover .eye-title {
        opacity: 0.9;
        transform: translate(-50%, -50%) scale(0.995);
        transition: opacity var(--duration-medium) var(--easing-cinematic),
                    transform var(--duration-medium) var(--easing-cinematic);
    }
    .promise-logo, .devmaya-title, .late-composite-img, .eye-title {
        transition: opacity var(--duration-medium) var(--easing-cinematic),
                    transform var(--duration-medium) var(--easing-cinematic);
        will-change: opacity, transform;
    }

    /* Keep indicators quiet, just transition them */
    .status-dot, .pill-icon, .type-icon {
        transition: opacity var(--duration-fast) var(--easing-cinematic);
    }
    .card:hover .status-dot, 
    .card:hover .pill-icon, 
    .card:hover .type-icon {
        opacity: 0.85;
    }
    
    /* Ecosystem modules subtle hover */
    .card:hover .fpro-icon,
    .card:hover .collab-logo {
        transform: scale(1.01);
        transition: transform var(--duration-medium) var(--easing-cinematic);
    }
    .fpro-icon, .collab-logo {
        transition: transform var(--duration-medium) var(--easing-cinematic);
        will-change: transform;
    }
}
`;

content += '\n' + revealCss;
fs.writeFileSync('src/styles/global.css', content, 'utf8');
console.log("Added global motion CSS.");
