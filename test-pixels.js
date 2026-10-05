const sharp = require('sharp');
sharp('public/assets/images/master-mockup.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    for (let x = 0; x < 10; x++) {
        let idx = (50 * info.width + x) * 4;
        console.log(`x=${x}, R=${data[idx]} G=${data[idx+1]} B=${data[idx+2]}`);
    }
});
