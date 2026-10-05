const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');
content = content.replace(/<h4>Shop.*?<\/h4>/g, '<h4>Shop ?</h4>');
content = content.replace(/KAVVV\.CUT.*?<\/a>/g, 'KAVVV.CUT ?</a>');
content = content.replace(/abso\..*?<\/a>/g, 'abso. ?</a>');
fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Replaced with correct utf-8 arrows.");
