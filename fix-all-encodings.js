const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');

// Fix the corrupted symbols
content = content.replace(/Shop[^\n]*?<\/h4>/, 'Shop &#x2197;</h4>');
content = content.replace(/KAVVV[^\n]*?<\/a>/, 'KAVVV &#x2301;</a>');
content = content.replace(/kavvv\/UNCUT[^\n]*?<\/a>/, 'kavvv/UNCUT &#x2197;</a>');
content = content.replace(/abso\.[^\n]*?<\/a>/, 'abso. &#x2197;</a>');

// Fix footer bottom lines
content = content.replace(/Website designed @ABSOLUTEARTT.*? & handcrafted by KAVVV.*?<\/div>/, 'Website designed @ABSOLUTEARTT&reg; & handcrafted by KAVVV &#x2301;\n            </div>');
content = content.replace(/<div class="copyright"[\s\S]*?<\/div>/, '<div class="copyright" style="color: #999999; font-size: 12px;">\n                    &copy; 2027 ABSOLUTEARTT&reg; . All rights reserved.\n                </div>');

fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Fixed all encodings with safe HTML entities.");
