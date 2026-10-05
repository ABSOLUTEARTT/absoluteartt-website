const fs = require('fs');
let content = fs.readFileSync('src/components/Newsletter.astro', 'utf8');

content = content.replace(/<p>For inquiries email ABSOLUTEARTT\. #business<\/p>/, '<p>For inquiries email ABSOLUTEARTT.<br/>#business</p>');

fs.writeFileSync('src/components/Newsletter.astro', content, 'utf8');
console.log("Updated newsletter business text.");
