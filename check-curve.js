const sharp = require('sharp');
async function analyze() {
    const img = sharp('C:/Users/Win 10/.gemini/antigravity/brain/46daf5dc-59ac-48a8-9478-0683060b3772/.user_uploaded/media_1791156027196.png');
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    
    // It's a black box. Let's see the corner radius.
    console.log(`Image size: ${info.width}x${info.height}`);
}
analyze().catch(console.error);
