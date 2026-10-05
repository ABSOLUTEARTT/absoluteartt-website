const sharp = require('sharp');
sharp('public/assets/images/collab_banner.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    let y = 100, x = 100;
    let idx = (y * info.width + x) * info.channels;
    console.log(`Pixel at 100,100: R${data[idx]} G${data[idx+1]} B${data[idx+2]}`);
});
