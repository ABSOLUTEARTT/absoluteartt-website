const fs = require('fs');
let content = fs.readFileSync('src/components/Films.astro', 'utf8');

// Replace HTML
content = content.replace(/<div class="late-text-group">[\s\S]*?<\/div>/, '<img src="/assets/images/late-logo-composited.png" alt="LATE" class="late-composite-img" />');

// Replace CSS
content = content.replace(/\/\* Late specific content \*\/[\s\S]*?\/\* Badges styles \*\//, `/* Late specific content */
    .late-composite-img {
        position: absolute;
        top: 25%;
        left: 65%;
        transform: translate(-50%, -50%);
        width: 500px;
        height: auto;
        z-index: 5;
        pointer-events: none;
    }

    /* Badges styles */`);

fs.writeFileSync('src/components/Films.astro', content, 'utf8');
console.log("Updated Late banner with composited logo.");
