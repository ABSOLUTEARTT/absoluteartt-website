const fs = require('fs');

// --- 1. Footer Edits ---
let footer = fs.readFileSync('src/components/Footer.astro', 'utf8');

// Replace Handcrafted with link
footer = footer.replace(/Handcrafted by ABSOLUTEARTT<span style="font-size: 0.6em; vertical-align: top;">&reg;<\/span> \/ KAVVV <span style="font-family: 'Segoe UI Symbol', 'Apple Symbols', sans-serif;">&#x2301;<\/span>/, 
    '<a href="https://kavvv.absoluteartt.com" target="_blank" style="color: inherit; text-decoration: none;">Handcrafted by ABSOLUTEARTT<span style="font-size: 0.6em; vertical-align: top;">&reg;</span> / KAVVV <span style="font-family: \'Segoe UI Symbol\', \'Apple Symbols\', sans-serif;">&#x2301;</span></a>');

// Legal links
footer = footer.replace(/<a href="#">Privacy Policy<\/a>/, '<a href="https://absoluteartt.com/privacy" target="_blank">Privacy Policy</a>');
footer = footer.replace(/<a href="#">Terms<\/a>/, '<a href="https://absoluteartt.com/terms" target="_blank">Terms</a>');
footer = footer.replace(/<a href="#">FAQs<\/a>/, '<a href="https://absoluteartt.com/faqs" target="_blank">FAQs</a>');
footer = footer.replace(/<a href="#" style="text-decoration: underline;">Brand-kit<\/a>/, '<a href="https://absoluteartt.com/brand-kit" target="_blank" style="text-decoration: underline;">Brand-kit</a>');

// Copyright
footer = footer.replace(/&copy; 2027 ABSOLUTEARTT, All rights reserved./, '&copy; 2027 ABSOLUTEARTT<span style="font-size: 0.6em; vertical-align: top;">&reg;</span> | All rights reserved.');

// Address
footer = footer.replace(/#408 Cloud 9 Towers<br>\s*Vaishali Sector 1<br>\s*Ghaziabad 201010/m, '#408 Cloud 9 Towers<br>\n                    Vaishali Sector 1 Ghaziabad 201010');

// Social icons
let socialHtml = `<div class="social-icons" style="display: flex; gap: 18px;">
                    <a href="https://instagram.com/absoluteartt.ent" target="_blank" aria-label="Instagram">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    </a>
                    <a href="https://www.youtube.com/@ABSOLUTEARTT" target="_blank" aria-label="YouTube ABSOLUTEARTT">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                    </a>
                    <a href="https://www.youtube.com/@ARTTVERS3" target="_blank" aria-label="YouTube ARTTVERS3">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                    </a>
                    <a href="https://www.linkedin.com/company/absoluteartt/" target="_blank" aria-label="LinkedIn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                    </a>
                </div>`;
footer = footer.replace(/<div class="social-icons">[\s\S]*?<\/div>/, socialHtml);

// Add social icon css
if (!footer.includes('.social-icons a')) {
    footer = footer.replace(/\.social-icons \{/, `.social-icons a { color: #b3b3b3; transition: color 0.3s; } .social-icons a:hover { color: #fff; } .social-icons {`);
}

fs.writeFileSync('src/components/Footer.astro', footer, 'utf8');

// --- 2. Newsletter Edits ---
let newsletter = fs.readFileSync('src/components/Newsletter.astro', 'utf8');

// Make Stay close heading a link
newsletter = newsletter.replace(/<h2>Stay close\.<\/h2>/, '<h2><a href="mailto:info@absoluteartt.com" style="color: inherit; text-decoration: none;">Stay close.</a></h2>');

// Make Correspondence heading a link
newsletter = newsletter.replace(/<h2>Correspondence\.<\/h2>/, '<h2><a href="mailto:kavvv@absoluteartt.com" style="color: inherit; text-decoration: none;">Correspondence.</a></h2>');

// Also update the "Let's talk" button link in Correspondence to match the new email, just in case
newsletter = newsletter.replace(/href="mailto:info@absoluteartt.com"/, 'href="mailto:kavvv@absoluteartt.com"');

fs.writeFileSync('src/components/Newsletter.astro', newsletter, 'utf8');
console.log("Updated links and icons.");
