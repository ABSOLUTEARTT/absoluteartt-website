const sharp = require('sharp');
sharp('public/assets/images/master-mockup.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    let rows = [80, 220, 310, 500, 600, 700]; 
    for(let y of rows) {
        let left = -1, right = -1;
        for(let x=0; x<info.width; x++) {
            let idx = (y * info.width + x) * 4;
            if(data[idx] < 240) { left = x; break; }
        }
        for(let x=info.width-1; x>=0; x--) {
            let idx = (y * info.width + x) * 4;
            if(data[idx] < 240) { right = x; break; }
        }
        console.log(`Row Y=${y}, Left=${left}, Right=${right}`);
    }
});
