const sharp = require('sharp');
sharp('public/assets/images/master-mockup.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    let logoFound = false;
    for (let y = 0; y < 40; y++) {
        for (let x = 0; x < info.width; x++) {
            let idx = (y * info.width + x) * 4;
            if (data[idx] < 100) { // dark pixel
                console.log(`First dark pixel in header: x=${x}, y=${y}`);
                logoFound = true;
                break;
            }
        }
        if (logoFound) break;
    }
});
