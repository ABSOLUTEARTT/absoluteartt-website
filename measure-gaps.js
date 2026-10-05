const sharp = require('sharp');
async function analyze() {
    const img = sharp('C:/Users/Win 10/.gemini/antigravity/brain/46daf5dc-59ac-48a8-9478-0683060b3772/.user_uploaded/media_1791154730398.png');
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    const W = info.width;
    const H = info.height;
    const CH = info.channels;
    const S = 1440 / W;

    function px(x, y) {
        if (x < 0 || x >= W || y < 0 || y >= H) return { r: 255, g: 255, b: 255 };
        const idx = (y * W + x) * CH;
        return { r: data[idx], g: data[idx+1], b: data[idx+2] };
    }

    // Studio Statement is at ~Y=600 in the 1024px image
    let ssBottom = -1;
    for(let y = 600; y < H; y++) {
        const p = px(Math.floor(W/2), y);
        if(p.r > 200 && p.g > 200 && p.b > 200) { 
            ssBottom = y;
            break;
        }
    }
    
    let legendTop = -1;
    for(let y = ssBottom; y < H; y++) {
        let isContent = false;
        for(let x=Math.floor(W*0.1); x<Math.floor(W*0.9); x++) {
            const p = px(x, y);
            if(p.r < 240 || p.g < 240 || p.b < 240) {
                isContent = true;
                break;
            }
        }
        if(isContent) {
            legendTop = y;
            break;
        }
    }

    let legendBottom = -1;
    if(legendTop > 0) {
        for(let y = legendTop + 5; y < H; y++) {
            let isContent = false;
            for(let x=Math.floor(W*0.1); x<Math.floor(W*0.9); x++) {
                const p = px(x, y);
                if(p.r < 240 || p.g < 240 || p.b < 240) {
                    isContent = true;
                    break;
                }
            }
            if(!isContent) {
                let reallyEmpty = true;
                for(let yy = y; yy < y + 10 && yy < H; yy++) {
                    for(let x=Math.floor(W*0.1); x<Math.floor(W*0.9); x++) {
                        const pp = px(x, yy);
                        if(pp.r < 240 || pp.g < 240 || pp.b < 240) {
                            reallyEmpty = false;
                            break;
                        }
                    }
                    if(!reallyEmpty) break;
                }
                if(reallyEmpty) {
                    legendBottom = y;
                    break;
                }
            }
        }
    }

    let blackTop = -1;
    if(legendBottom > 0) {
        for(let y = legendBottom; y < H; y++) {
            const p = px(Math.floor(W/2), y);
            if(p.r < 20 && p.g < 20 && p.b < 20) {
                blackTop = y;
                break;
            }
        }
    }

    console.log(`Studio Statement Bottom: Y=${Math.round(ssBottom*S)}px`);
    console.log(`Legend Top: Y=${Math.round(legendTop*S)}px`);
    console.log(`Legend Bottom: Y=${Math.round(legendBottom*S)}px`);
    console.log(`Black Zone Top: Y=${Math.round(blackTop*S)}px`);
    console.log(`\nGap 1 (StudioStatement -> Legend): ${Math.round((legendTop - ssBottom)*S)}px`);
    console.log(`Gap 2 (Legend -> Black Zone): ${Math.round((blackTop - legendBottom)*S)}px`);
}
analyze().catch(console.error);
