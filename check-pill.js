const sharp = require('sharp');
sharp('public/assets/images/promise-feature-pill.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    let maxLum = 0;
    for (let i = 0; i < data.length; i += 4) {
        let lum = (data[i] + data[i+1] + data[i+2]) / 3;
        if (lum > maxLum) maxLum = lum;
    }
    console.log("Max brightness in feature pill:", maxLum);
});
