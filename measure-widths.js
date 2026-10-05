const sharp = require('sharp');
sharp('public/assets/images/master-mockup.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    // Search row y=50 for the Promise image left edge and right edge
    let y = 50;
    let left = -1, right = -1;
    for (let x = 0; x < info.width; x++) {
        let idx = (y * info.width + x) * 4;
        let r = data[idx];
        if (r < 240) { left = x; break; }
    }
    for (let x = info.width - 1; x >= 0; x--) {
        let idx = (y * info.width + x) * 4;
        let r = data[idx];
        if (r < 240) { right = x; break; }
    }
    let width = right - left;
    console.log(`Mockup width: ${info.width}`);
    console.log(`Promise left: ${left}, right: ${right}, width: ${width}`);
    
    // Check DEVMAYA width (y=100)
    y = 100;
    let devLeft = -1, devRight = -1;
    for (let x = 0; x < info.width; x++) {
        let idx = (y * info.width + x) * 4;
        let r = data[idx];
        if (r < 240) { devLeft = x; break; }
    }
    for (let x = info.width - 1; x >= 0; x--) {
        let idx = (y * info.width + x) * 4;
        let r = data[idx];
        if (r < 240) { devRight = x; break; }
    }
    let devWidth = devRight - devLeft;
    console.log(`Devmaya left: ${devLeft}, right: ${devRight}, width: ${devWidth}`);
});
