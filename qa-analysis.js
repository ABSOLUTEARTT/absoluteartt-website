const sharp = require('sharp');
const path = require('path');

async function analyze() {
    const img = sharp('C:/Users/Win 10/.gemini/antigravity/brain/46daf5dc-59ac-48a8-9478-0683060b3772/.user_uploaded/media_1791154730398.png');
    const meta = await img.metadata();
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    
    const W = info.width;
    const H = info.height;
    const CH = info.channels;
    const scale = 1440 / W;
    
    console.log(`Image: ${W}x${H}, channels=${CH}, scale=${scale.toFixed(4)}`);
    
    function px(x, y) {
        const idx = (y * W + x) * CH;
        return { r: data[idx], g: data[idx+1], b: data[idx+2], a: CH > 3 ? data[idx+3] : 255 };
    }
    
    // Find header logo left edge (dark pixels on white bg in first ~50px height)
    let logoLeft = -1;
    for (let x = 0; x < W/4; x++) {
        const p = px(x, Math.floor(25 / scale));
        if (p.r < 50 && p.g < 50 && p.b < 50) {
            logoLeft = x;
            break;
        }
    }
    
    // Find hamburger right edge
    let burgerRight = -1;
    for (let x = W - 1; x > W * 3/4; x--) {
        const p = px(x, Math.floor(25 / scale));
        if (p.r < 50 && p.g < 50 && p.b < 50) {
            burgerRight = x;
            break;
        }
    }
    
    console.log(`\n=== HEADER ===`);
    console.log(`Logo left edge: X=${logoLeft} => ${Math.round(logoLeft * scale)}px`);
    console.log(`Burger right edge: X=${burgerRight} => ${Math.round(burgerRight * scale)}px`);
    console.log(`Left padding: ${Math.round(logoLeft * scale)}px`);
    console.log(`Right padding: ${Math.round((W - burgerRight) * scale)}px`);
    
    // Find PROMISE banner top edge
    let promiseTop = -1;
    for (let y = Math.floor(40 / scale); y < Math.floor(200 / scale); y++) {
        const mid = Math.floor(W / 2);
        const p = px(mid, y);
        if (p.r < 100 && p.g < 100 && p.b < 100) {
            promiseTop = y;
            break;
        }
    }
    console.log(`\n=== PROMISE ===`);
    console.log(`Top edge: Y=${promiseTop} => ${Math.round(promiseTop * scale)}px`);
    
    // Find Promise banner edges (left/right)
    if (promiseTop > 0) {
        let promiseY = promiseTop + 20;
        let pLeft = -1, pRight = -1;
        for (let x = 0; x < W; x++) {
            const p = px(x, promiseY);
            if (p.r < 200 && pLeft === -1) { pLeft = x; }
        }
        for (let x = W - 1; x > 0; x--) {
            const p = px(x, promiseY);
            if (p.r < 200) { pRight = x; break; }
        }
        console.log(`Left edge: X=${pLeft} => ${Math.round(pLeft * scale)}px`);
        console.log(`Right edge: X=${pRight} => ${Math.round(pRight * scale)}px`);
        console.log(`Width: ${Math.round((pRight - pLeft) * scale)}px`);
    }
    
    // Scan the vertical gaps between dark cards after PROMISE
    console.log(`\n=== VERTICAL GAPS ===`);
    let darkBands = [];
    let inDark = false;
    let darkStart = 0;
    for (let y = Math.floor(100 / scale); y < H; y++) {
        const mid = Math.floor(W / 2);
        const p = px(mid, y);
        const isDark = (p.r + p.g + p.b) / 3 < 80;
        if (isDark && !inDark) {
            darkStart = y;
            inDark = true;
        } else if (!isDark && inDark) {
            darkBands.push({ startY: Math.round(darkStart * scale), endY: Math.round(y * scale), height: Math.round((y - darkStart) * scale) });
            inDark = false;
        }
    }
    if (inDark) {
        darkBands.push({ startY: Math.round(darkStart * scale), endY: Math.round(H * scale), height: Math.round((H - darkStart) * scale) });
    }
    
    // Print only first 15
    for (let i = 0; i < Math.min(darkBands.length, 15); i++) {
        const b = darkBands[i];
        console.log(`Band ${i}: Y=${b.startY}-${b.endY} (h=${b.height}px)`);
    }
    
    // Scan for white gaps between bands
    console.log(`\n=== WHITE GAPS ===`);
    for (let i = 1; i < Math.min(darkBands.length, 15); i++) {
        const gap = darkBands[i].startY - darkBands[i-1].endY;
        console.log(`Gap ${i-1}->${i}: ${gap}px`);
    }
    
    // Newsletter / footer area - find where the solid black bottom zone starts
    console.log(`\n=== BOTTOM BLACK ZONE ===`);
    let blackZoneStart = -1;
    for (let y = Math.floor(H * 0.7); y < H; y++) {
        let allDark = true;
        for (let x = 10; x < W - 10; x += 20) {
            const p = px(x, y);
            if (p.r > 30 || p.g > 30 || p.b > 30) {
                allDark = false;
                break;
            }
        }
        if (allDark) {
            blackZoneStart = y;
            break;
        }
    }
    console.log(`Black zone starts: Y=${blackZoneStart} => ${Math.round(blackZoneStart * scale)}px`);
    
    // Sample specific text colors from the newsletter area
    if (blackZoneStart > 0) {
        // "Stay close" title - scan for white text in the left portion
        let stayCloseY = blackZoneStart + Math.floor(40 / scale);
        let leftQuarter = Math.floor(W / 4);
        console.log(`\n=== NEWSLETTER TEXT COLORS ===`);
        for (let y = blackZoneStart + Math.floor(20 / scale); y < blackZoneStart + Math.floor(120 / scale); y++) {
            for (let x = Math.floor(30 / scale); x < leftQuarter; x++) {
                const p = px(x, y);
                if (p.r > 200 && p.g > 200 && p.b > 200) {
                    console.log(`White text at (${Math.round(x * scale)}, ${Math.round(y * scale)}): rgb(${p.r},${p.g},${p.b})`);
                    y = blackZoneStart + Math.floor(120 / scale); // break outer
                    break;
                }
            }
        }
    }
    
    // Footer text sampling
    console.log(`\n=== FOOTER COLORS ===`);
    let footerMid = Math.floor(H * 0.9);
    // sample a row of pixels across the footer
    for (let x = Math.floor(W * 0.1); x < W; x += Math.floor(W / 10)) {
        const p = px(x, footerMid);
        if (p.r > 30 || p.g > 30 || p.b > 30) {
            console.log(`Footer text at X=${Math.round(x * scale)}: rgb(${p.r},${p.g},${p.b})`);
        }
    }
}

analyze().catch(console.error);
