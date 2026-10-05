const sharp = require('sharp');
sharp('public/assets/images/mockup-latest.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    let textX = -1;
    let textY = -1;
    for(let y=650; y<750; y++) {
        for(let x=0; x<100; x++) {
            let idx = (y * info.width + x) * 4;
            if(data[idx] > 200 && data[idx+1] > 200 && data[idx+2] > 200) {
                if (textX === -1 || x < textX) {
                    textX = x;
                    textY = y;
                }
            }
        }
    }
    
    // Find banner left edge at textY
    let bannerX = -1;
    for(let x=0; x<50; x++) {
        let idx = (textY * info.width + x) * 4;
        if (data[idx] < 50) { // dark pixel
            bannerX = x;
            break;
        }
    }
    
    console.log(`Banner left edge X: ${bannerX}`);
    console.log(`Text leftmost X: ${textX}`);
    
    let scale = 1440 / info.width;
    console.log(`Padding in scaled pixels: ${(textX - bannerX) * scale}`);
});
