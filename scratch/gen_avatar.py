from PIL import Image

im = Image.open('cloned_site/_next/static/media/Anjan_Prajapati.png')
print('Anjan portrait dimensions:', im.size) # 822 x 1024

# Let's crop centered head and shoulders
# width: 822. Face is in upper center
# let crop square: left 50, top 20, right 772, bottom 742 (size 722x722)
crop_box = (50, 40, 772, 762)
cropped = im.crop(crop_box)
avatar = cropped.resize((320, 320), Image.Resampling.LANCZOS)
avatar.save('cloned_site/desktop/avatar.webp', format='WEBP', quality=95)
print('Successfully generated new desktop/avatar.webp from Anjan portrait!')
