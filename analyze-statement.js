const sharp = require('sharp');
sharp('public/assets/images/mockup-latest.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    let yStart = 680; // approximate Y of Studio Statement in 1024px tall image
    // search for the white text
    let textX = -1;
    let textY = -1;
    for(let y=650; y<750; y++) {
        for(let x=10; x<100; x++) {
            let idx = (y * info.width + x) * 4;
            if(data[idx] > 200 && data[idx+1] > 200 && data[idx+2] > 200) {
                if (textX === -1) {
                    textY = y;
                    textX = x;
                }
            }
        }
        if (textX !== -1) break;
    }
    
    // Also find the left edge of the banner itself
    let bannerX = -1;
    for(let x=0; x<50; x++) {
        let idx = (textY * info.width + x) * 4;
        if (data[idx] < 50) {
            bannerX = x;
            break;
        }
    }

    console.log(`Text starts at X=${textX}, Y=${textY}`);
    console.log(`Banner starts at X=${bannerX}`);
    console.log(`Padding from left edge of banner: ${(textX - bannerX) / info.width * 1440}`);
});
