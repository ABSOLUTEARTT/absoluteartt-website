const fs = require('fs');
let content = fs.readFileSync('src/components/Footer.astro', 'utf8');

content = content.replace(/#408 Cloud 9 Towers<br>[\s\S]*?<\/div>/, `#408 Cloud 9 Towers<br>
                    Vaishali Sector 1 Ghaziabad 201010
                </div>`);

fs.writeFileSync('src/components/Footer.astro', content, 'utf8');
console.log("Updated address block.");
