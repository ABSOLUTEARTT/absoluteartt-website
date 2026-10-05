const sharp = require('sharp');
sharp('public/assets/images/devmaya-feature-pill.png').raw().toBuffer({ resolveWithObject: true }).then(({ data, info }) => {
    let r = data[0], g = data[1], b = data[2], a = data[3];
    console.log(`Top-left pixel: R${r} G${g} B${b} A${a}`);
    let cx = Math.floor(info.width/2), cy = Math.floor(info.height/2);
    let idx = (cy * info.width + cx) * 4;
    console.log(`Center pixel (Text?): R${data[idx]} G${data[idx+1]} B${data[idx+2]} A${data[idx+3]}`);
    let countWhite = 0, countBlack = 0, countGrey = 0;
    for(let i=0; i<data.length; i+=4){
        if(data[i+3] > 10) {
            let lum = (data[i]+data[i+1]+data[i+2])/3;
            if(lum > 220) countWhite++;
            else if(lum < 50) countBlack++;
            else countGrey++;
        }
    }
    console.log(`Whitepx: ${countWhite}, Blackpx: ${countBlack}, Greypx: ${countGrey}`);
});
