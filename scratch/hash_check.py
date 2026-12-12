import hashlib

def md5(fname):
    h = hashlib.md5()
    with open(fname, 'rb') as f:
        for chunk in iter(lambda: f.read(4096), b""):
            h.update(chunk)
    return h.hexdigest()

f1 = 'cloned_site/_next/static/media/Blue Rim Light Portrait.c4a95cbb.png'
f2 = 'cloned_site/_next/static/media/Anjan_Prajapati.png'
f3 = r'C:\Users\anjan\.gemini\antigravity\brain\5123f7b0-0f23-4a60-8be4-e5c0bb034c8e\.user_uploaded\media_1795867166261_2533b29d.jpg'

print('Blue Rim Light:', md5(f1))
print('Anjan_Prajapati:', md5(f2))
print('Uploaded jpg:', md5(f3))
