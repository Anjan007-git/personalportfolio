from PIL import Image
import io
import base64

im = Image.open('cloned_site/_next/static/media/Anjan_Prajapati.png')
# Convert to RGB, remove metadata/ICC
tiny = im.convert('RGB').resize((6, 8), Image.Resampling.LANCZOS)
buf = io.BytesIO()
# Save with optimize=True, no ICC profile
tiny.save(buf, format='PNG', optimize=True)
b64 = base64.b64encode(buf.getvalue()).decode('utf-8')
data_url = f"data:image/png;base64,{b64}"
print('Length of compact base64:', len(b64))
print(data_url)

with open('scratch/anjan_compact_b64.txt', 'w') as f:
    f.write(b64)
