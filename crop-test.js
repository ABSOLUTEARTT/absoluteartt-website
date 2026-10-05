const fs = require('fs');
const sharp = require('sharp');
sharp('public/assets/images/master-mockup.png').extract({ left: 0, top: 40, width: 20, height: 20 }).toFile('test-crop.png').then(() => console.log('Cropped'));
