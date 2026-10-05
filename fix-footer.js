const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');

// Replace the garbled line exactly
content = content.replace(/Website designed @ABSOLUTEARTT[^\w]+handcrafted by KAVVV[^\w]+/, 
  'Website designed @ABSOLUTEARTT<span style="font-size: 0.6em; vertical-align: top;">&reg;</span> & handcrafted by KAVVV &#x2301;');

// But wait, the file actually contains `ABSOLUTEARTT & handcrafted by KAVVV ?`
// Let's just use a more robust regex that grabs the whole inner text of the div
content = content.replace(/<div class="footer-credits"[\s\S]*?>[\s\S]*?<\/div>/, `<div class="footer-credits" style="text-align: center; color: #b3b3b3; font-size: 12px; letter-spacing: 0.02em;">
                Website designed @ABSOLUTEARTT<span style="font-size: 0.6em; vertical-align: top;">&reg;</span> &amp; handcrafted by KAVVV &#x2301;
            </div>`);

fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Fixed footer garbled text.");
