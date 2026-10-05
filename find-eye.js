const sharp = require('sharp');
sharp('public/assets/images/master-mockup.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    let checkY = 604;
    for(let x=0; x<info.width; x++) {
        let idx = (checkY * info.width + x) * 4;
        if(data[idx] < 240) {
            console.log("Left edge of Eye:", x);
            break;
        }
    }
});
