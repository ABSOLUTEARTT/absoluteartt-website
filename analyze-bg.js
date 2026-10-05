const sharp = require('sharp');
sharp('public/assets/images/late-banner-original.jpg')
  .resize(1296, 347)
  .raw()
  .toBuffer({ resolveWithObject: true })
  .then(({ data, info }) => {
      // Sample a horizontal strip at top: 25% (y = 86)
      let y = Math.floor(347 * 0.25);
      let s = "";
      for (let x = 0; x < info.width; x += 10) {
          let idx = (y * info.width + x) * info.channels;
          let r = data[idx];
          let g = data[idx+1];
          let b = data[idx+2];
          let lum = (r + g + b) / 3;
          if (lum < 50) s += "#"; // very dark
          else if (lum < 100) s += "x"; // dark
          else if (lum < 150) s += "-"; // mid
          else if (lum < 200) s += "."; // light
          else s += " "; // very light
      }
      console.log("Brightness at Y=25% (each char = 10px):");
      console.log(s);
  });
