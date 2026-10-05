const fs = require('fs');
let content = fs.readFileSync('src/components/Header.astro', 'utf8');

// Replace hardcoded colors with CSS variables in Header
content = content.replace(/color: #1a1a1a;/g, 'color: var(--text-color);');
content = content.replace(/color: #000;/g, 'color: var(--text-color);');
content = content.replace(/color: #000000;/g, 'color: var(--text-color);');
content = content.replace(/background-color: #000000;/g, 'background-color: var(--text-color);');
content = content.replace(/border-bottom: 1px solid #1a1a1a;/g, 'border-bottom: 1px solid var(--text-color);');

// Invert logos in dark mode
const darkStyles = `
    [data-theme="dark"] .logo-img,
    [data-theme="dark"] .status-dot-img {
        filter: invert(1);
    }
</style>
`;
content = content.replace(/<\/style>/, darkStyles);

// Add JS for Theme Toggle
const themeScript = `
    // Theme Toggle Logic
    const themeBtn = document.getElementById('theme-toggle-btn');
    const htmlEl = document.documentElement;
    
    // SVG paths
    const moonPath = "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z";
    const sunPath = "M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0z";
    
    function updateThemeIcon() {
        const isDark = htmlEl.getAttribute('data-theme') === 'dark';
        const svg = themeBtn.querySelector('svg');
        if (isDark) {
            svg.innerHTML = \`<path d="\${sunPath}"></path>\`;
        } else {
            svg.innerHTML = \`<path d="\${moonPath}"></path>\`;
        }
    }
    
    themeBtn.addEventListener('click', () => {
        const currentTheme = htmlEl.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            htmlEl.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        } else {
            htmlEl.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
        updateThemeIcon();
    });
    
    // Init theme
    if (localStorage.getItem('theme') === 'dark') {
        htmlEl.setAttribute('data-theme', 'dark');
        updateThemeIcon();
    }
</script>
`;

content = content.replace(/<\/script>/, themeScript);

fs.writeFileSync('src/components/Header.astro', content, 'utf8');
console.log("Wired up theme toggle.");
