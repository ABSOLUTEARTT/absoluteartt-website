const sharp = require('sharp');
sharp('public/assets/images/mockup-latest.png').extract({ left: 15, top: 650, width: 300, height: 100 }).toFile('test-studio.png').then(() => console.log('Extracted Studio crop'));
