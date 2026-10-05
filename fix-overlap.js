const fs = require('fs');
let content = fs.readFileSync('src/components/Films.astro', 'utf8');

content = content.replace(/\.eye-title \{[\s\S]*?\}/, `.eye-title {
        font-family: 'Lato', sans-serif;
        font-size: 26px;
        font-weight: 700;
        color: #FFFFFF;
        letter-spacing: 0.5px;
        display: block;
        line-height: 1.2;
        margin-bottom: 8px;
    }`);

content = content.replace(/\.eye-subtitle \{[\s\S]*?\}/, `.eye-subtitle {
        font-family: 'Lato', sans-serif;
        font-size: 18px;
        font-weight: 400;
        color: #999999;
        letter-spacing: 0.5px;
        display: block;
        line-height: 1.2;
        margin-top: 0;
    }`);

fs.writeFileSync('src/components/Films.astro', content, 'utf8');
console.log("Fixed eye text overlapping.");
