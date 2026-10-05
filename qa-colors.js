const sharp = require('sharp');

async function analyze() {
    const img = sharp('C:/Users/Win 10/.gemini/antigravity/brain/46daf5dc-59ac-48a8-9478-0683060b3772/.user_uploaded/media_1791154730398.png');
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    const W = info.width;
    const H = info.height;
    const CH = info.channels;
    const S = 1440 / W;

    function px(x, y) {
        if (x < 0 || x >= W || y < 0 || y >= H) return { r: 0, g: 0, b: 0, a: 0 };
        const idx = (y * W + x) * CH;
        return { r: data[idx], g: data[idx+1], b: data[idx+2], a: CH>3?data[idx+3]:255 };
    }

    // Header: scan first 20 rows more carefully with a lower threshold
    console.log('=== HEADER ===');
    for (let row = 0; row < 20; row++) {
        let leftDark = -1, rightDark = -1;
        for (let x = 0; x < W; x++) {
            const p = px(x, row);
            if (p.a > 128 && p.r < 150 && p.g < 150 && p.b < 150) {
                if (leftDark === -1) leftDark = x;
                rightDark = x;
            }
        }
        if (leftDark >= 0) {
            console.log(`Y=${Math.round(row*S)}: left=${Math.round(leftDark*S)}, right=${Math.round(rightDark*S)}, rightPad=${Math.round((W-rightDark)*S)}`);
        }
    }

    // Newsletter text colors - scan a wider range
    console.log('\n=== NEWSLETTER TEXT COLORS ===');
    const blackStartY = Math.floor(804); // from previous analysis
    // "Stay close." text - it appears as a warm/gold serif heading
    for (let y = Math.floor(810); y < Math.floor(860); y++) {
        if (y >= H) break;
        for (let x = 10; x < Math.floor(W * 0.5); x++) {
            const p = px(x, y);
            // Look for white or warm text
            if ((p.r > 180 && p.g > 180 && p.b > 180) || (p.r > 150 && p.g > 100 && p.b < 80)) {
                console.log(`Text at (${Math.round(x*S)}, ${Math.round(y*S)}): rgb(${p.r},${p.g},${p.b})`);
                y = 860; // break
                break;
            }
        }
    }
    
    // "Correspondence." text - right half
    for (let y = Math.floor(810); y < Math.floor(860); y++) {
        if (y >= H) break;
        for (let x = Math.floor(W * 0.5); x < W; x++) {
            const p = px(x, y);
            if ((p.r > 180 && p.g > 180 && p.b > 180) || (p.r > 150 && p.g > 100)) {
                console.log(`Right text at (${Math.round(x*S)}, ${Math.round(y*S)}): rgb(${p.r},${p.g},${p.b})`);
                y = 860;
                break;
            }
        }
    }
    
    // Sub text color (the grey description text)
    for (let y = Math.floor(830); y < Math.floor(870); y++) {
        if (y >= H) break;
        for (let x = 10; x < Math.floor(W * 0.5); x++) {
            const p = px(x, y);
            if (p.r > 80 && p.r < 160 && p.g > 80 && p.g < 160 && p.b > 80 && p.b < 160) {
                console.log(`Grey subtext at (${Math.round(x*S)}, ${Math.round(y*S)}): rgb(${p.r},${p.g},${p.b})`);
                y = 870;
                break;
            }
        }
    }

    // Footer text columns - scan deeper
    console.log('\n=== FOOTER TEXT COLUMNS ===');
    for (let y = Math.floor(900); y < Math.min(Math.floor(970), H); y++) {
        let textPixels = [];
        for (let x = 0; x < W; x++) {
            const p = px(x, y);
            if (p.r > 100 && p.g > 100 && p.b > 100) {
                textPixels.push({ x: Math.round(x * S), r: p.r, g: p.g, b: p.b });
            }
        }
        if (textPixels.length > 5) {
            console.log(`Y=${Math.round(y*S)}: ${textPixels.length} light pixels. First: rgb(${textPixels[0].r},${textPixels[0].g},${textPixels[0].b}) at X=${textPixels[0].x}`);
            break;
        }
    }

    // Bottom row - copyright, legal links
    console.log('\n=== FOOTER BOTTOM ===');
    for (let y = Math.max(0, H - 30); y < H; y++) {
        let textPx = [];
        for (let x = 0; x < W; x++) {
            const p = px(x, y);
            if (p.r > 60 && p.r < 200) {
                textPx.push({ x: Math.round(x * S), r: p.r, g: p.g, b: p.b });
            }
        }
        if (textPx.length > 3) {
            console.log(`Y=${Math.round(y*S)}: ${textPx.length} grey pixels. Sample: rgb(${textPx[0].r},${textPx[0].g},${textPx[0].b}) at X=${textPx[0].x}`);
        }
    }

    // Studio Statement text colors
    console.log('\n=== STUDIO STATEMENT COLORS ===');
    // Around Y=580/S in the mockup
    let ssY = Math.floor(580 / S);
    // Title text
    for (let y = ssY - 5; y < ssY + 30; y++) {
        if (y >= H) break;
        for (let x = Math.floor(30/S); x < Math.floor(W*0.5); x++) {
            const p = px(x, y);
            if (p.r > 200 && p.g > 200 && p.b > 200) {
                console.log(`Title text at Y=${Math.round(y*S)}: rgb(${p.r},${p.g},${p.b})`);
                y = ssY + 30;
                break;
            }
        }
    }
    // Body text
    for (let y = ssY + 20; y < ssY + 50; y++) {
        if (y >= H) break;
        for (let x = Math.floor(30/S); x < Math.floor(W*0.5); x++) {
            const p = px(x, y);
            if (p.r > 100 && p.r < 220 && p.g > 100 && p.g < 220 && Math.abs(p.r - p.g) < 10) {
                console.log(`Body text at Y=${Math.round(y*S)}: rgb(${p.r},${p.g},${p.b})`);
                y = ssY + 50;
                break;
            }
        }
    }
}

analyze().catch(console.error);
