const fs = require('fs');
let content = fs.readFileSync('src/layouts/Layout.astro', 'utf8');

const headScript = `
        <script is:inline>
            // Apply theme immediately to prevent Flash of Unstyled Content (FOUC)
            const theme = localStorage.getItem('theme');
            if (theme === 'dark') {
                document.documentElement.setAttribute('data-theme', 'dark');
            }
        </script>
    </head>`;

content = content.replace(/<\/head>/, headScript);
fs.writeFileSync('src/layouts/Layout.astro', content, 'utf8');
console.log("Added global theme script to Layout.");
