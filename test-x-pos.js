const sharp = require('sharp');
async function analyze() {
    const img = sharp('C:/Users/Win 10/.gemini/antigravity/brain/46daf5dc-59ac-48a8-9478-0683060b3772/.user_uploaded/media_1791156457212.png');
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    const W = info.width;
    const CH = info.channels;

    function px(x, y) {
        const idx = (y * W + x) * CH;
        return { r: data[idx], g: data[idx+1], b: data[idx+2] };
    }
    
    // Scan middle of image to find "Correspondence."
    // Find 'Correspondence.' top
    let corrLeft = -1;
    for(let x = Math.floor(W/2); x < W; x++) {
        let found = false;
        for(let y = 820; y < 850; y++) {
            const p = px(x,y);
            if(p.r > 200 && p.g > 200 && p.b > 200) {
                found = true;
                break;
            }
        }
        if(found) {
            corrLeft = x;
            break;
        }
    }
    
    // Find 'Stay close.' left
    let stayLeft = -1;
    for(let x = 10; x < Math.floor(W/2); x++) {
        let found = false;
        for(let y = 820; y < 850; y++) {
            const p = px(x,y);
            if(p.r > 200 && p.g > 200 && p.b > 200) {
                found = true;
                break;
            }
        }
        if(found) {
            stayLeft = x;
            break;
        }
    }
    
    console.log(`Stay close Left: X=${stayLeft} (scaled: ${Math.round(stayLeft * 1440 / W)})`);
    console.log(`Correspondence Left: X=${corrLeft} (scaled: ${Math.round(corrLeft * 1440 / W)})`);
    console.log(`Newsletter box width: 1440 (scaled)`);
}
analyze().catch(console.error);
