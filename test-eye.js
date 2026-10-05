const sharp = require('sharp');
sharp('public/assets/images/master-mockup.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    let eyeY = 600; // approximate Y for Eye banner
    // scan down to find the dark pixels of Eye banner
    let foundY = -1;
    for(let y = 500; y < 800; y++) {
        let idx = (y * info.width + 169) * 4; // middle
        if (data[idx] < 50 && data[idx+1] < 50) { 
            foundY = y;
            break; 
        }
    }
    
    if (foundY !== -1) {
        console.log("Eye banner found at Y:", foundY);
        // check left and right edges at foundY + 20
        let checkY = foundY + 20;
        let leftIdx = (checkY * info.width + 0) * 4;
        let rightIdx = (checkY * info.width + info.width - 1) * 4;
        
        console.log(`Left pixel (0, ${checkY}): R=${data[leftIdx]}`);
        console.log(`Right pixel (337, ${checkY}): R=${data[rightIdx]}`);
    }
});
