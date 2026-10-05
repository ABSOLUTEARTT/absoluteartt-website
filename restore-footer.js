const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');

content = content.replace(/<div class="footer-bottom">[\s\S]*?<\/footer>/, `<div class="footer-bottom">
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
                Website designed @ABSOLUTEARTT<span style="font-size: 0.6em; vertical-align: top;">&reg;</span> &amp; handcrafted by KAVVV <span style="font-family: 'Segoe UI Symbol', 'Apple Symbols', sans-serif;">&#x2301;</span>
            </div>
            <div class="copyright-lang" style="text-align: right;">
                &copy; 2027 ABSOLUTEARTT<span style="font-size: 0.6em; vertical-align: top;">&reg;</span> . All rights reserved.
            </div>
        </div>
    </div>
</footer>`);

fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Restored footer block");
