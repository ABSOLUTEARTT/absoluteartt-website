const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');

// Wrap the contents in a span so flex doesn't break up the text nodes
content = content.replace(/<div class="copyright-lang" style="text-align: right;">[\s\S]*?<\/div>/, `<div class="copyright-lang" style="text-align: right;">
                <span>&copy; 2027 ABSOLUTEARTT<span style="font-size: 0.6em; vertical-align: top;">&reg;</span> | All rights reserved.</span>
            </div>`);

// Remove the second .copyright-lang rule entirely since it's breaking things
content = content.replace(/\.copyright-lang \{\s*display: flex;\s*align-items: center;\s*gap: 30px;\s*\}/, '');

fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Fixed copyright line break.");
