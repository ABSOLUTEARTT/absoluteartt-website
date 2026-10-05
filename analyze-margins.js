const sharp = require('sharp');
sharp('public/assets/images/master-mockup.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    // Find the first dark row (the PROMISE banner)
    // Scan down the center
    let cx = Math.floor(info.width / 2);
    let promiseY = -1;
    for(let y=0; y<200; y++) {
        let idx = (y * info.width + cx) * 4;
        let r = data[idx], g = data[idx+1], b = data[idx+2];
        if(r < 100 && g < 100 && b < 100) { // Dark pixel
            promiseY = y;
            break;
        }
    }
    
    // Now scan left from center at promiseY to find the left edge of PROMISE
    let leftEdge = -1;
    for(let x = cx; x >= 0; x--) {
        let idx = (promiseY * info.width + x) * 4;
        let r = data[idx], g = data[idx+1], b = data[idx+2];
        if(r > 240 && g > 240 && b > 240) { // White background
            leftEdge = x;
            break;
        }
    }
    console.log("Mockup width:", info.width);
    console.log("Promise top Y:", promiseY);
    console.log("Promise left edge X:", leftEdge + 1); // +1 because we hit white
    console.log("Promise width:", info.width - 2 * (leftEdge + 1));
});
