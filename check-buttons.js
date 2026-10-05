const sharp = require('sharp');
async function analyze() {
    const img = sharp('C:/Users/Win 10/.gemini/antigravity/brain/46daf5dc-59ac-48a8-9478-0683060b3772/.user_uploaded/media_1791154730398.png');
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    // find buttons
    // The newsletter starts at Y=869 in the 1024px image
    const W = info.width;
    const CH = info.channels;
    function px(x, y) {
        const idx = (y * W + x) * CH;
        return { r: data[idx], g: data[idx+1], b: data[idx+2] };
    }
    
    // Scan for button shapes inside the newsletter area
    for(let y = 870; y < 950; y++) {
        for(let x = 30; x < 300; x++) {
            const p = px(x,y);
            // The button might be a grey/dark box with text
            if(p.r > 40 && p.r < 100 && p.g === p.r) {
                // console.log(`Possible button pixel at ${x},${y} - rgb(${p.r},${p.g},${p.b})`);
            }
        }
    }
}
analyze();
