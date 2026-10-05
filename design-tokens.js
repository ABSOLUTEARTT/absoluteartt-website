const sharp = require('sharp');
sharp('public/assets/images/master-mockup.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    let scale = 1440 / info.width;
    console.log("Scale to real pixels: ", scale);
    
    // 1. Margins:
    // Scan middle of header (y=10) to find logo
    let leftMargin = -1;
    let rightMargin = -1;
    for (let x=0; x<info.width; x++) {
        let idx = (10 * info.width + x) * 4;
        let r = data[idx];
        if (r < 250) { leftMargin = x; break; }
    }
    for (let x=info.width-1; x>=0; x--) {
        let idx = (10 * info.width + x) * 4;
        let r = data[idx];
        if (r < 250) { rightMargin = info.width - x; break; }
    }
    
    console.log(`Logo left margin (mockup px): ${leftMargin} -> Real: ${leftMargin * scale}px`);
    console.log(`Burger right margin (mockup px): ${rightMargin} -> Real: ${rightMargin * scale}px`);
    
    // Find gaps between sections:
    // We will scan vertically down the center and find the white gaps
    let gaps = [];
    let inGap = false;
    let gapStart = 0;
    let cx = Math.floor(info.width / 2);
    
    // Start scanning from y=40 (below promise)
    for(let y=40; y<info.height; y++) {
        let idx = (y * info.width + cx) * 4;
        let r = data[idx], g = data[idx+1], b = data[idx+2];
        let isWhite = r > 250 && g > 250 && b > 250;
        
        if (isWhite && !inGap) {
            inGap = true;
            gapStart = y;
        } else if (!isWhite && inGap) {
            inGap = false;
            let gapHeight = y - gapStart;
            // Ignore tiny gaps (e.g., inside an image)
            if (gapHeight > 2) {
                gaps.push({ start: gapStart * scale, height: gapHeight * scale });
            }
        }
    }
    console.log("Vertical Gaps (Real px):");
    gaps.forEach(g => console.log(`Gap height: ${g.height.toFixed(1)}px`));
});
