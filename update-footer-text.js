const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');

// 1. Remove ver0.1_alpha
content = content.replace(/<div class="version"[\s\S]*?ver0\.1_alpha<\/div>/, '');

// 2. Update Handcrafted by ABSOLUTEARTT® / KAVVV ?
// Just replace everything inside footer-credits
content = content.replace(/<div class="footer-credits"[\s\S]*?>[\s\S]*?<\/div>/, <div class=\"footer-credits\" style=\"text-align: center; color: #b3b3b3; font-size: 12px; letter-spacing: 0.02em;\">\n                Handcrafted by ABSOLUTEARTT<span style=\"font-size: 0.6em; vertical-align: top;\">&reg;</span> / KAVVV <span style=\"font-family: 'Segoe UI Symbol', 'Apple Symbols', sans-serif;\">&#x2301;</span>\n            </div>);

// 3. Update © 2027 ABSOLUTEARTT, All rights reserved.
// Just replace everything inside copyright-lang
content = content.replace(/<div class="copyright-lang"[\s\S]*?>[\s\S]*?<\/div>/, <div class=\"copyright-lang\" style=\"text-align: right;\">\n                &copy; 2027 ABSOLUTEARTT, All rights reserved.\n            </div>);

fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Updated footer text.");
