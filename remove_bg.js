const sharp = require('sharp');

async function processImage(input, output) {
    const { data, info } = await sharp(input).raw().toBuffer({ resolveWithObject: true });
    const numPixels = info.width * info.height;
    const outData = Buffer.alloc(numPixels * 4);
    for (let i = 0; i < numPixels; i++) {
        const r = data[i * info.channels];
        const g = data[i * info.channels + 1];
        const b = data[i * info.channels + 2];
        const alpha = Math.max(r, g, b);
        if (alpha === 0) {
            outData[i * 4] = 0; outData[i * 4 + 1] = 0; outData[i * 4 + 2] = 0; outData[i * 4 + 3] = 0;
        } else {
            outData[i * 4] = Math.min(255, Math.round((r / alpha) * 255));
            outData[i * 4 + 1] = Math.min(255, Math.round((g / alpha) * 255));
            outData[i * 4 + 2] = Math.min(255, Math.round((b / alpha) * 255));
            outData[i * 4 + 3] = alpha;
        }
    }
    await sharp(outData, { raw: { width: info.width, height: info.height, channels: 4 } }).toFile(output);
}
processImage('public/assets/images/devmaya-title.png', 'public/assets/images/devmaya-title-trans.png');
processImage('public/assets/images/devmaya-punchline.png', 'public/assets/images/devmaya-punchline-trans.png');
