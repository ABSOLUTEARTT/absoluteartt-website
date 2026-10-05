const fs = require('fs');
let content = fs.readFileSync('src/layouts/Layout.astro', 'utf8');

const oldScript = `
        <script is:inline>
            // Apply theme immediately to prevent Flash of Unstyled Content (FOUC)
            const theme = localStorage.getItem('theme');
            if (theme === 'dark') {
                document.documentElement.setAttribute('data-theme', 'dark');
            }
        </script>
`;

const newScript = `
        <script is:inline>
            // Theatre Mode is the default experience
            let theme = localStorage.getItem('theme');
            if (!theme) {
                theme = 'dark';
                localStorage.setItem('theme', 'dark');
            }
            if (theme === 'dark') {
                document.documentElement.setAttribute('data-theme', 'dark');
            }
        </script>
`;

content = content.replace(oldScript.trim(), newScript.trim());
fs.writeFileSync('src/layouts/Layout.astro', content, 'utf8');
console.log("Updated Layout for Theatre Mode default.");
