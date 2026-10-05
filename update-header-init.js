const fs = require('fs');
let content = fs.readFileSync('src/components/Header.astro', 'utf8');

const newInit = `
    // Init theme icon state based on the global attribute set by Layout.astro
    updateThemeIcon();
</script>`;

content = content.replace(/\/\/ Init theme[\s\S]*?<\/script>/, newInit);
fs.writeFileSync('src/components/Header.astro', content, 'utf8');
console.log("Updated Header theme init.");
