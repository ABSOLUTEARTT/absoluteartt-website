const fs = require('fs');
let text = fs.readFileSync('src/components/StudioStatement.astro', 'utf8');

text = text.replace('ABSOLUTEARTTAr', 'ABSOLUTEARTT&reg;');

text = text.replace('.statement-title {\r\n        font-family: var(--font-sans);', '.statement-title {\r\n        font-family: var(--font-serif);');
text = text.replace('.statement-title {\n        font-family: var(--font-sans);', '.statement-title {\n        font-family: var(--font-serif);');

text = text.replace('.statement-tagline {\r\n        font-family: var(--font-serif);\r\n        color: #FFFFFF;\r\n        font-size: 19px;\r\n        font-weight: 400;\r\n        font-style: italic;', '.statement-tagline {\r\n        font-family: var(--font-sans);\r\n        color: #FFFFFF;\r\n        font-size: 19px;\r\n        font-weight: 900;\r\n        font-style: normal;');
text = text.replace('.statement-tagline {\n        font-family: var(--font-serif);\n        color: #FFFFFF;\n        font-size: 19px;\n        font-weight: 400;\n        font-style: italic;', '.statement-tagline {\n        font-family: var(--font-sans);\n        color: #FFFFFF;\n        font-size: 19px;\n        font-weight: 900;\n        font-style: normal;');

fs.writeFileSync('src/components/StudioStatement.astro', text);
console.log("Done");
