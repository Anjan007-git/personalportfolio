from PIL import Image

im = Image.open('cloned_site/_next/static/media/Anjan_Prajapati.png').convert('RGB')
w, h = im.size # 822, 1024

# Let's crop a square from the top-center:
# x: 0 to 822 (center is 411)
# y: 0 to 822 (head and shoulders)
square_size = min(w, h) # 822
crop_box = (0, 0, 822, 822)
cropped = im.crop(crop_box)
avatar = cropped.resize((320, 320), Image.Resampling.LANCZOS)
avatar.save('cloned_site/desktop/avatar.webp', format='WEBP', quality=95)
print('Saved square top-aligned avatar.webp (320x320)')
