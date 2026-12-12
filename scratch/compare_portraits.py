import os
from PIL import Image

f1 = 'cloned_site/_next/static/media/Blue Rim Light Portrait.c4a95cbb.png'
im1 = Image.open(f1)
print('Blue Rim Light Portrait:', im1.size, im1.format, im1.mode)

f2 = r'C:\Users\anjan\.gemini\antigravity\brain\5123f7b0-0f23-4a60-8be4-e5c0bb034c8e\.user_uploaded\media_1795867166261_2533b29d.jpg'
im2 = Image.open(f2)
print('Uploaded image:', im2.size, im2.format, im2.mode)
