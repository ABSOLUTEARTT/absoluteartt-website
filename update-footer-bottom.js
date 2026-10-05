const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');

const regex = /<div class="footer-bottom">[\s\S]*?<\/footer>/m;

const replacement = `<div class="footer-bottom">
            <div class="footer-bottom-left">
                <div class="legal-links">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms</a>
                    <a href="#">FAQs</a>
                    <a href="#" style="text-decoration: underline;">Brand-kit</a>
                </div>
                <div class="version" style="margin-top: 6px; font-size: 11px; color: #8c8c8c; letter-spacing: 0.05em;">ver0.1_alpha</div>
            </div>
            <div class="footer-credits" style="text-align: center; color: #b3b3b3; font-size: 12px; letter-spacing: 0.02em;">
                Website designed @ABSOLUTEARTT® & handcrafted by KAVVV ?
            </div>
            <div class="copyright-lang" style="text-align: right;">
                <div class="copyright" style="color: #999999; font-size: 12px;">
                    © 2027 ABSOLUTEARTT® . All rights reserved.
                </div>
            </div>
        </div>
    </div>
</footer>

<style>`;

content = content.replace(/<div class="footer-bottom">[\s\S]*?<\/footer>[\s\S]*?<style>/m, replacement);
fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Updated last lines.");
