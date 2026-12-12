from PIL import Image
import io
import base64

im = Image.open('cloned_site/_next/static/media/Anjan_Prajapati.png')
# Resize to 6x8
im_small = im.resize((6, 8), Image.Resampling.LANCZOS)
# Convert to P (palette mode) with adaptive palette
im_p = im_small.convert('P', palette=Image.Palette.ADAPTIVE, colors=8)

buf = io.BytesIO()
im_p.save(buf, format='PNG', optimize=True)
b64 = base64.b64encode(buf.getvalue()).decode('utf-8')
data_url = f"data:image/png;base64,{b64}"
print('Generated indexed blurDataURL (len', len(data_url), '):')
print(data_url)
print('Base64 only (len', len(b64), '):')
print(b64)
