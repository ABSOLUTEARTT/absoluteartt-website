const sharp = require('sharp');
sharp('public/assets/images/promise-feature-pill.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    let outData = Buffer.from(data);
    for (let i = 0; i < outData.length; i += 4) {
        if (outData[i+3] > 0) {
            let r = outData[i];
            let g = outData[i+1];
            let b = outData[i+2];
            let lum = (r + g + b) / 3;
            // The original pill background is ~185. Text is ~0-50.
            // We want background to be ~160, and text to be 255.
            if (lum < 50) { 
                outData[i] = 255;
                outData[i+1] = 255;
                outData[i+2] = 255;
            } else if (lum > 170 && lum < 200) {
                // Background
                outData[i] = 160;
                outData[i+1] = 160;
                outData[i+2] = 160;
            } else {
                // Anti-aliasing edges
                // Let's invert the darkness.
                // A value of 100 is dark (close to text). We want it close to 255.
                // A value of 160 is light (close to background). We want it close to 160.
                let newVal = 255 - ((lum / 185) * (255 - 160));
                outData[i] = Math.min(255, newVal);
                outData[i+1] = Math.min(255, newVal);
                outData[i+2] = Math.min(255, newVal);
            }
        }
    }
    sharp(outData, { raw: { width: info.width, height: info.height, channels: 4 } })
        .toFile('public/assets/images/feature-pill-white.png')
        .then(() => console.log('Perfect white pill created!'));
});
