const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');

const regex = /<div class="footer-credits">[\s\S]*?<\/div>[\s\S]*?<div class="copyright-lang">[\s\S]*?<div class="language">[\s\S]*?<\/div>[\s\S]*?<div class="copyright">[\s\S]*?<\/div>[\s\S]*?<\/div>/m;

const replacement = `<div class="footer-credits">
                <img src="/assets/images/absoluteartt-kavvv.png" alt="Website access is ABSOLUTEARTT. Associated by KAVVV ?" class="kavvv-img" />
            </div>
            <div class="copyright-lang">
                <div class="language">
                    <img src="/assets/images/globe-icon.png" alt="Language" class="lang-icon" />
                    <span>English</span>
                </div>
                <div class="copyright">
                    © 2024 ABSOLUTEARTT. All rights reserved.
                </div>
            </div>`;

content = content.replace(regex, replacement);
fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Fixed encoding manually via regex block replace.");
