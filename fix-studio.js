const fs = require('fs');
let text = fs.readFileSync('src/components/StudioStatement.astro', 'utf8');
text = text.replace('ABSOLUTEARTTAr', 'ABSOLUTEARTT&reg;');
text = text.replace('worlds ?" beginning', 'worlds &mdash; beginning');
text = text.replace('padding-left: 100px;', 'padding-left: 80px;');
text = text.replace('padding-right: 50%;', 'padding-right: 45%;');
fs.writeFileSync('src/components/StudioStatement.astro', text);
