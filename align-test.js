const sharp = require('sharp');
sharp('public/assets/images/master-mockup.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    let logoX = -1;
    for(let x=0; x<info.width; x++) {
        let idx = (7 * info.width + x) * 4;
        let r = data[idx], g = data[idx+1], b = data[idx+2];
        if (r < 200) { logoX = x; break; }
    }
    
    let promiseX = -1;
    for(let x=0; x<info.width; x++) {
        let idx = (50 * info.width + x) * 4;
        let r = data[idx], g = data[idx+1], b = data[idx+2];
        if (r < 200) { promiseX = x; break; }
    }
    
    console.log("Logo X:", logoX);
    console.log("Promise X:", promiseX);
});
