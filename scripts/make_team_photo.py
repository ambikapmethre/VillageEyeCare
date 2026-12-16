"""Team photo for the closing "personal attention" section (Option B).
Source: assets-src/doctors/IMG_1257.JPG (client photo). Crop and a little more light only."""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageOps

ROOT = Path(__file__).resolve().parent.parent
im = ImageOps.exif_transpose(Image.open(ROOT / "assets-src/doctors/IMG_1257.JPG")).convert("RGB")
im = im.crop((250, 440, 5470, 3540))          # all seven doctors, no floor
im = im.point([min(255, round(255 * (v / 255) ** .86)) for v in range(256)] * 3)
im = ImageEnhance.Color(im).enhance(.92)
for w in (2000, 1000):
    out = ROOT / f"public/images/about/team-{w}.webp"
    i = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    i.save(out, quality=84, method=6)
    print(out.name, i.size, out.stat().st_size // 1024, "KB")
