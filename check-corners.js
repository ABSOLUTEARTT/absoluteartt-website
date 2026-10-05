const sharp = require('sharp');
sharp('public/assets/images/master-mockup.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    console.log("Pixels down the left edge:");
    for (let y = 30; y < 50; y++) {
        let idx = (y * info.width + 0) * 4; // x = 0
        console.log(`y=${y}, R=${data[idx]} G=${data[idx+1]} B=${data[idx+2]}`);
    }
});
