from PIL import Image
import numpy as np

im_uploaded = Image.open(r'C:\Users\anjan\.gemini\antigravity\brain\5123f7b0-0f23-4a60-8be4-e5c0bb034c8e\.user_uploaded\media_1795867166261_2533b29d.jpg')
im_cache = Image.open('cloned_site/_next_image_cache/4acd175f5e5ad0fd.png')

# Compare resized version
resized_uploaded = im_uploaded.resize(im_cache.size)
diff = np.mean(np.abs(np.array(resized_uploaded.convert('RGB')) - np.array(im_cache.convert('RGB'))))
print("Diff between uploaded and cache:", diff)
