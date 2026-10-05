const sharp = require('sharp');
sharp('public/assets/images/arttvers3-banner.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    // just looking at the top left corner (e.g. at x=100, y=100) to see if it's dark
    let y = 100, x = 100;
    let idx = (y * info.width + x) * info.channels;
    console.log(`Pixel at 100,100: R${data[idx]} G${data[idx+1]} B${data[idx+2]}`);
});
