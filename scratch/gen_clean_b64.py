from PIL import Image
import io
import base64

im = Image.open('cloned_site/_next/static/media/Anjan_Prajapati.png')
im_small = im.resize((6, 8), Image.Resampling.LANCZOS)
im_p = im_small.convert('P', palette=Image.Palette.ADAPTIVE, colors=8)

# Strip metadata / icc
im_p.info.pop('icc_profile', None)

buf = io.BytesIO()
im_p.save(buf, format='PNG', optimize=True)
b64 = base64.b64encode(buf.getvalue()).decode('utf-8')
data_url = f"data:image/png;base64,{b64}"
print('Base64 without ICC profile (len', len(b64), '):')
print(data_url)

with open('scratch/anjan_clean_b64.txt', 'w') as f:
    f.write(data_url)
