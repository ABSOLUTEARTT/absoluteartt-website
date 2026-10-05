const fs = require('fs');
let content = fs.readFileSync('src/components/Header.astro', 'utf8');

// Replace the search button with an expanding search wrapper
const newSearchHtml = `
            <div class="search-wrapper">
                <button class="tool-btn search-btn" aria-label="Search" id="global-search-btn">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </button>
                <input type="text" class="search-input" id="global-search-input" placeholder="Search..." />
            </div>
`;
content = content.replace(/<button class="tool-btn search-btn"[\s\S]*?<\/button>/, newSearchHtml);

// Add CSS for expanding search
const expandCss = `
    .header-tools {
        display: flex;
        align-items: center;
        gap: 20px;
        margin-right: 10px;
    }

    .search-wrapper {
        display: flex;
        align-items: center;
        position: relative;
    }
    
    .search-input {
        width: 0;
        opacity: 0;
        padding: 0;
        border: none;
        border-bottom: 1px solid #1a1a1a;
        background: transparent;
        font-family: 'Lato', sans-serif;
        font-size: 13px;
        color: #1a1a1a;
        transition: width 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), padding 0.4s;
        outline: none;
    }
    
    .search-wrapper.expanded .search-input {
        width: 120px;
        opacity: 1;
        padding: 4px 8px;
        margin-left: 8px;
    }
`;

content = content.replace(/\.header-tools \{[\s\S]*?margin-right: 10px;\s*\}/, expandCss);

// Add JS for search expanding
const scriptStr = `
    // Search Expansion Logic
    const searchBtn = document.getElementById('global-search-btn');
    const searchWrapper = searchBtn.closest('.search-wrapper');
    const searchInput = document.getElementById('global-search-input');
    
    searchBtn.addEventListener('click', () => {
        searchWrapper.classList.toggle('expanded');
        if (searchWrapper.classList.contains('expanded')) {
            searchInput.focus();
        }
    });
    
    // Close search when clicking outside
    document.addEventListener('click', (e) => {
        if (!searchWrapper.contains(e.target)) {
            searchWrapper.classList.remove('expanded');
        }
    });
</script>`;

content = content.replace(/<\/script>/, scriptStr);

fs.writeFileSync('src/components/Header.astro', content, 'utf8');
console.log("Added expanding search.");
