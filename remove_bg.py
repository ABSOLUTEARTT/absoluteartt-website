from PIL import Image
import numpy as np

def remove_black_background(input_path, output_path):
    img = Image.open(input_path).convert("RGB")
    data = np.array(img, dtype=np.float32)
    
    r, g, b = data[:,:,0], data[:,:,1], data[:,:,2]
    alpha = np.maximum(np.maximum(r, g), b)
    alpha_safe = np.where(alpha == 0, 1, alpha)
    
    out_r = np.clip((r / alpha_safe) * 255, 0, 255)
    out_g = np.clip((g / alpha_safe) * 255, 0, 255)
    out_b = np.clip((b / alpha_safe) * 255, 0, 255)
    
    rgba = np.zeros((data.shape[0], data.shape[1], 4), dtype=np.uint8)
    rgba[:,:,0] = out_r
    rgba[:,:,1] = out_g
    rgba[:,:,2] = out_b
    rgba[:,:,3] = alpha
    
    out_img = Image.fromarray(rgba, 'RGBA')
    out_img.save(output_path)

remove_black_background('public/assets/images/devmaya-title.png', 'public/assets/images/devmaya-title-trans.png')
remove_black_background('public/assets/images/devmaya-punchline.png', 'public/assets/images/devmaya-punchline-trans.png')
