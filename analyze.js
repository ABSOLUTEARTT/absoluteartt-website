const sharp = require('sharp');
sharp('public/assets/images/late-title-spaced.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    let colSums = new Array(info.width).fill(0);
    for (let y = 0; y < info.height; y++) {
        for (let x = 0; x < info.width; x++) {
            let idx = (y * info.width + x) * info.channels;
            let alpha = data[idx + 3];
            colSums[x] += alpha;
        }
    }
    let s = "";
    for (let x = 0; x < info.width; x += 4) {
        let chunk = colSums.slice(x, x+4).reduce((a,b)=>a+b,0);
        s += chunk > 0 ? "X" : "-";
    }
    console.log(s);
}).catch(console.error);
