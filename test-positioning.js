const sharp = require('sharp');
async function analyze() {
    const img = sharp('C:/Users/Win 10/.gemini/antigravity/brain/46daf5dc-59ac-48a8-9478-0683060b3772/.user_uploaded/media_1791156457212.png');
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    const W = info.width;
    const CH = info.channels;
    const S = 1440 / W;

    function px(x, y) {
        const idx = (y * W + x) * CH;
        return { r: data[idx], g: data[idx+1], b: data[idx+2] };
    }
    
    // Find where the white box is in Newsletter area
    let boxY = Math.floor(869);
    
    console.log(`=== NEWSLETTER TEXT ALIGNMENTS ===`);
    // Find 'Stay close.' top
    let stayTop = -1;
    for(let y = 800; y < 900; y++) {
        for(let x = 10; x < W/2; x++) {
            const p = px(x,y);
            if(p.r > 200 && p.g > 200 && p.b > 200) {
                stayTop = y; break;
            }
        }
        if(stayTop > 0) break;
    }
    
    // Find 'Correspondence.' top
    let corrTop = -1;
    for(let y = 800; y < 900; y++) {
        for(let x = W/2; x < W; x++) {
            const p = px(x,y);
            if(p.r > 200 && p.g > 200 && p.b > 200) {
                corrTop = y; break;
            }
        }
        if(corrTop > 0) break;
    }
    
    console.log(`'Stay close.' Y=${Math.round(stayTop*S)}`);
    console.log(`'Correspondence.' Y=${Math.round(corrTop*S)}`);
    
    // Scan down from 'Stay close.' to find the input/button
    let formTop = -1;
    let formBottom = -1;
    for(let y = stayTop + 10; y < stayTop + 60; y++) {
        for(let x = 30; x < W/2; x++) {
            const p = px(x,y);
            if(p.r < 100 && p.r > 20 && p.g === p.r) {
                // it's a grey button box
                if(formTop === -1) formTop = y;
                formBottom = y;
            }
        }
    }
    
    // Scan right side for button
    let btnTop = -1;
    let btnBottom = -1;
    let btnLeft = -1;
    for(let y = corrTop + 10; y < corrTop + 60; y++) {
        for(let x = W/2; x < W; x++) {
            const p = px(x,y);
            if(p.r < 100 && p.r > 20 && p.g === p.r && p.b === p.r) {
                if(btnTop === -1) btnTop = y;
                if(btnLeft === -1) btnLeft = x;
                btnBottom = y;
            }
        }
    }
    
    console.log(`Left Form/Button Y=${Math.round(formTop*S)} to ${Math.round(formBottom*S)}`);
    console.log(`Right Button Y=${Math.round(btnTop*S)} to ${Math.round(btnBottom*S)}, Left X=${Math.round(btnLeft*S)}`);

}
analyze().catch(console.error);
