from PIL import Image
import io
import base64

# Open Anjan's portrait
im = Image.open('cloned_site/_next/static/media/Anjan_Prajapati.png')
print('Anjan portrait size:', im.size)

# Resize to tiny 6x8 image for blur placeholder
tiny = im.resize((6, 8), Image.Resampling.LANCZOS)
buf = io.BytesIO()
tiny.save(buf, format='PNG')
b64 = base64.b64encode(buf.getvalue()).decode('utf-8')
data_url = f"data:image/png;base64,{b64}"
print('Generated blurDataURL:')
print(data_url)

with open('scratch/anjan_blur.txt', 'w') as f:
    f.write(data_url)
