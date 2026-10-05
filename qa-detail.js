const sharp = require('sharp');

async function analyze() {
    const img = sharp('C:/Users/Win 10/.gemini/antigravity/brain/46daf5dc-59ac-48a8-9478-0683060b3772/.user_uploaded/media_1791154730398.png');
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    const W = info.width;
    const H = info.height;
    const CH = info.channels;
    const S = 1440 / W; // scale factor

    function px(x, y) {
        if (x < 0 || x >= W || y < 0 || y >= H) return { r: 0, g: 0, b: 0 };
        const idx = (y * W + x) * CH;
        return { r: data[idx], g: data[idx+1], b: data[idx+2] };
    }

    // Header - scan y=5 to find the logo (a dark mark on white)
    console.log('=== HEADER DETAILED ===');
    for (let row = 2; row < 15; row++) {
        let leftMostDark = -1;
        let rightMostDark = -1;
        for (let x = 0; x < W; x++) {
            const p = px(x, row);
            if (p.r < 100 && p.g < 100 && p.b < 100) {
                if (leftMostDark === -1) leftMostDark = x;
                rightMostDark = x;
            }
        }
        if (leftMostDark >= 0) {
            console.log(`Row ${row} (Y=${Math.round(row*S)}px): leftDark=${Math.round(leftMostDark*S)}, rightDark=${Math.round(rightMostDark*S)}`);
        }
    }

    // Studio Statement section - find where it starts  
    console.log('\n=== STUDIO STATEMENT AREA ===');
    // In the mockup, the "ABSOLUTEARTT is an" section appears around y ~630-700 in the 1024px image
    // Let's scan for it - it's a dark card with white text
    for (let y = Math.floor(580/S); y < Math.floor(700/S); y++) {
        let leftEdge = -1;
        for (let x = 0; x < W/2; x++) {
            const p = px(x, y);
            if (p.r < 40 && p.g < 40 && p.b < 40) {
                leftEdge = x;
                break;
            }
        }
        if (leftEdge >= 0) {
            // Find the first white text pixel in this row
            let firstWhite = -1;
            for (let x = leftEdge; x < W/2; x++) {
                const p = px(x, y);
                if (p.r > 180 && p.g > 180 && p.b > 180) {
                    firstWhite = x;
                    break;
                }
            }
            if (firstWhite > 0) {
                console.log(`Y=${Math.round(y*S)}: cardLeft=${Math.round(leftEdge*S)}, textLeft=${Math.round(firstWhite*S)}, textPadding=${Math.round((firstWhite-leftEdge)*S)}px`);
                break;
            }
        }
    }

    // Scan for Eye banner text positioning  
    console.log('\n=== EYE BANNER ===');
    for (let y = Math.floor(530/S); y < Math.floor(580/S); y++) {
        for (let x = 0; x < Math.floor(W/3); x++) {
            const p = px(x, y);
            if (p.r > 200 && p.g > 200 && p.b > 200) {
                // Check if it's on a dark background
                const bg = px(x - 3 >= 0 ? x - 3 : 0, y);
                if (bg.r < 80) {
                    console.log(`White text at (${Math.round(x*S)}, ${Math.round(y*S)}): rgb(${p.r},${p.g},${p.b})`);
                    y = Math.floor(580/S); // break outer
                    break;
                }
            }
        }
    }

    // Legend area
    console.log('\n=== LEGEND AREA ===');
    for (let y = Math.floor(700/S); y < Math.floor(760/S); y++) {
        let hasContent = false;
        for (let x = Math.floor(W*0.1); x < Math.floor(W*0.9); x++) {
            const p = px(x, y);
            if (p.r < 200 || p.g < 200 || p.b < 200) {
                hasContent = true;
                break;
            }
        }
        if (hasContent) {
            console.log(`Legend content at Y=${Math.round(y*S)}`);
            break;
        }
    }

    // Newsletter box - find white outline on black  
    console.log('\n=== NEWSLETTER BOX ===');
    let blackStart = -1;
    for (let y = Math.floor(780/S); y < H; y++) {
        let allBlack = true;
        for (let x = 10; x < W-10; x += 5) {
            const p = px(x, y);
            if (p.r > 40 || p.g > 40 || p.b > 40) { allBlack = false; break; }
        }
        if (allBlack) { blackStart = y; break; }
    }
    console.log(`Black zone starts at Y=${Math.round(blackStart*S)}`);

    // Find the white outline box inside the black zone
    if (blackStart > 0) {
        for (let y = blackStart + 5; y < blackStart + Math.floor(100/S); y++) {
            for (let x = Math.floor(20/S); x < W/2; x++) {
                const p = px(x, y);
                if (p.r > 180 && p.g > 180 && p.b > 180) {
                    console.log(`Box outline at (${Math.round(x*S)}, ${Math.round(y*S)}): rgb(${p.r},${p.g},${p.b})`);
                    // Find right edge
                    for (let rx = W - Math.floor(20/S); rx > W/2; rx--) {
                        const rp = px(rx, y);
                        if (rp.r > 180 && rp.g > 180 && rp.b > 180) {
                            console.log(`Box right edge at X=${Math.round(rx*S)}, width=${Math.round((rx-x)*S)}px`);
                            break;
                        }
                    }
                    y = blackStart + Math.floor(100/S); // break
                    break;
                }
            }
        }
        
        // Find "Stay close." text
        for (let y = blackStart + Math.floor(20/S); y < blackStart + Math.floor(80/S); y++) {
            for (let x = Math.floor(30/S); x < Math.floor(W*0.4); x++) {
                const p = px(x, y);
                if (p.r > 200 && p.g > 170 && p.b > 100 && p.r > p.b + 30) {
                    console.log(`Gold/warm text at (${Math.round(x*S)}, ${Math.round(y*S)}): rgb(${p.r},${p.g},${p.b})`);
                    y = blackStart + Math.floor(80/S);
                    break;
                }
            }
        }
    }

    // Shorts row gap analysis
    console.log('\n=== SHORTS ROW CARDS ===');
    let shortsY = Math.floor(350/S);
    let cardEdges = [];
    let inCard = false;
    for (let x = 0; x < W; x++) {
        const p = px(x, shortsY);
        const dark = (p.r + p.g + p.b) / 3 < 120;
        if (dark && !inCard) {
            cardEdges.push({ left: x });
            inCard = true;
        } else if (!dark && inCard) {
            cardEdges[cardEdges.length-1].right = x;
            inCard = false;
        }
    }
    if (inCard) cardEdges[cardEdges.length-1].right = W;
    for (const e of cardEdges) {
        console.log(`Card: left=${Math.round(e.left*S)}, right=${Math.round(e.right*S)}, width=${Math.round((e.right-e.left)*S)}px`);
    }

    // Check gaps between shorts cards
    for (let i = 1; i < cardEdges.length; i++) {
        const gap = cardEdges[i].left - cardEdges[i-1].right;
        console.log(`Gap ${i-1}->${i}: ${Math.round(gap*S)}px`);
    }
}

analyze().catch(console.error);
