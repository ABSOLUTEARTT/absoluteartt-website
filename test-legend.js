const sharp = require('sharp');
async function analyze() {
    const img = sharp('public/assets/images/legend-new.png');
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    let top = -1, bottom = -1;
    for(let y = 0; y < info.height; y++) {
        for(let x = 0; x < info.width; x++) {
            const idx = (y * info.width + x) * info.channels;
            if(data[idx] < 240) {
                if(top === -1) top = y;
                bottom = y;
                break; // break inner loop
            }
        }
    }
    console.log(`Top content at Y=${top}, Bottom content at Y=${bottom}, Height=${info.height}`);
    console.log(`Top whitespace: ${top}px`);
    console.log(`Bottom whitespace: ${info.height - bottom - 1}px`);
}
analyze().catch(console.error);
