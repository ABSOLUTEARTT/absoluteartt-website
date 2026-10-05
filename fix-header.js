const fs = require('fs');
let content = fs.readFileSync('src/components/Header.astro', 'utf8');

// Fix status text
content = content.replace(/<span class="status-text">.*?<\/span>/, '<span class="status-text">website under-development &middot; ver 0.1 alpha</span>');

// Fix status-text CSS
content = content.replace(/\.status-text \{[\s\S]*?text-transform/m, `.status-text {
        font-family: 'Lato', sans-serif;
        font-weight: 700;
        font-size: 11px;
        color: #1a1a1a;
        letter-spacing: 0.05em; 
        text-transform`);

// Insert the icons before menu-toggle
const iconsHtml = `
        <div class="header-tools">
            <button class="tool-btn search-btn" aria-label="Search" id="global-search-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </button>
            <button class="tool-btn theme-btn" aria-label="Toggle Theme" id="theme-toggle-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="moon-icon"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            </button>
        </div>
        
        <!-- Combined Toggle Button -->`;
content = content.replace(/<!-- Combined Toggle Button -->/, iconsHtml);

// Add CSS for the new tools
const newCss = `
    .header-right {
        display: flex;
        align-items: center;
        gap: 30px;
    }

    .header-tools {
        display: flex;
        align-items: center;
        gap: 20px;
        margin-right: 10px;
    }
    
    .tool-btn {
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
        color: #1a1a1a;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: color 0.3s ease, transform 0.3s ease;
    }
    
    .tool-btn:hover {
        color: #000;
        transform: scale(1.05);
    }
`;

content = content.replace(/\.header-right \{[\s\S]*?gap: 30px;\s*\}/, newCss);

fs.writeFileSync('src/components/Header.astro', content, 'utf8');
console.log("Added icons and fixed status text.");
