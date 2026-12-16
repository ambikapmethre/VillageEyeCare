"""Build optimized WebP/PNG assets for the homepage from the original
Village Eyecare files in assets-src/ (downloaded from villageeyecare.net).

Run: python scripts/optimize_images.py
"""
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-src"
OUT = ROOT / "public" / "images"


def save_webp(im, rel, q=82):
    p = OUT / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    im.save(p.with_suffix(".webp"), "WEBP", quality=q, method=6)
    print("wrote", p.with_suffix(".webp").relative_to(ROOT), im.size)


def upscale(im, factor):
    w, h = im.size
    im = im.resize((round(w * factor), round(h * factor)), Image.LANCZOS)
    return im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))


# Logo: trim surrounding white space and make the white background transparent
# (colours of the mark itself are untouched).
def logo(src, dst):
    im = Image.open(SRC / src).convert("RGB")
    bg = Image.new("RGB", im.size, (255, 255, 255))
    from PIL import ImageChops
    diff = ImageChops.difference(im, bg).convert("L").point(lambda v: 255 if v > 18 else 0)
    box = diff.getbbox()
    im = im.crop(box)
    rgba = im.convert("RGBA")
    px = rgba.load()
    for y in range(rgba.height):
        for x in range(rgba.width):
            r, g, b, _ = px[x, y]
            m = min(r, g, b)
            if m > 245:
                px[x, y] = (r, g, b, 0)
            elif m > 200:  # soften anti-aliased edge against white
                px[x, y] = (r, g, b, int(255 * (245 - m) / 45))
    p = OUT / "brand" / dst
    p.parent.mkdir(parents=True, exist_ok=True)
    rgba.save(p)
    print("wrote", p.relative_to(ROOT), rgba.size)


logo("brand/logo.jpg", "vce-logo.png")
logo("brand/logo-footer-2024.jpg", "vce-logo-lg.png")

# Favicon
fav = Image.open(SRC / "brand/favicon.png").convert("RGBA")
fav.resize((64, 64), Image.LANCZOS).save(OUT / "brand" / "favicon.png")

# Hero: eye-exam photograph from the "Your Vision, Our Priority" banner
b1 = Image.open(SRC / "banners/VEC-Banner1.png").convert("RGB").crop((330, 0, 891, 334))
save_webp(upscale(b1, 1.5), "hero/eye-exam.webp", q=86)

# Locations: storefront sign photograph from the "Our Five Locations" banner
b3 = Image.open(SRC / "banners/VEC-Banner3.png").convert("RGB").crop((470, 0, 891, 334))
save_webp(b3, "locations/storefront.webp", q=88)

# Promotional banners, kept at native size (text is embedded in the artwork)
for name in ["VEC-Banner3", "VEC-Banner1", "VEC-Banner5", "VEC-Banner2",
             "VEC-Banner7.1", "VEC-Banner8", "VEC-Banner9"]:
    im = Image.open(SRC / f"banners/{name}.png").convert("RGB")
    save_webp(im, f"banners/{name.lower().replace('.', '-')}.webp", q=90)

# Welcome photo (Dr. Sood & Dr. Sarai)
save_webp(Image.open(SRC / "brand/dr-sood-dr-sarai.jpg").convert("RGB"), "about/dr-sood-dr-sarai.webp", q=88)

# "Why choose us" photographs
for f in (SRC / "features").glob("*.jpg"):
    im = Image.open(f).convert("RGB")
    save_webp(im, f"features/{f.stem.lower()}.webp", q=88)

# Doctor portraits
for f in (SRC / "doctors").iterdir():
    im = Image.open(f).convert("RGB")
    if im.width > 700:
        im = im.resize((640, round(im.height * 640 / im.width)), Image.LANCZOS)
    save_webp(im, f"doctors/{f.stem}.webp", q=88)

# ---- Optilux-style layout additions ----
# Full-bleed hero photograph (highest-resolution VCE photo available)
save_webp(Image.open(SRC / "doctors/lee.jpeg").convert("RGB"), "hero/optical-shop.webp", q=84)
# About: small square crop of the Dr. Sood / Dr. Sarai portrait
_p = Image.open(SRC / "brand/dr-sood-dr-sarai.jpg").convert("RGB")
save_webp(_p.crop((0, 30, 500, 530)), "about/dr-sood-dr-sarai-square.webp", q=88)

# ---- Hero image options (photo part of each banner, upscaled 2x) ----
_B = lambda n: Image.open(SRC / f"banners/{n}").convert("RGB")
for name, src, box in [
    ("hero/option-eye-exam.webp", "VEC-Banner1.png", (360, 0, 891, 334)),
    ("hero/option-contact-lens.webp", "VEC-Banner2.png", (400, 0, 891, 334)),
    ("hero/option-urgent-care.webp", "VEC-Banner7.1.png", (440, 0, 891, 334)),
    ("hero/option-premium-lenses.webp", "VEC-Banner5.png", (520, 0, 891, 334)),
    ("hero/option-same-day.webp", "VEC-Banner9.png", (520, 0, 891, 334)),
]:
    save_webp(upscale(_B(src).crop(box), 2), name, q=86)

# Dr. Lee in the same 400:275 shape as the other doctor portraits (sharp, 2x)
_lee = Image.open(SRC / "doctors/lee.jpeg").convert("RGB")  # 1280x853
_w = round(853 * 400 / 275)                                  # 1241
_x = (1280 - _w) // 2 + 20                                   # keep her centred
save_webp(_lee.crop((_x, 0, _x + _w, 853)).resize((800, 550), Image.LANCZOS), "doctors/lee-card.webp", q=88)

# Locations background option "frames": shelf strip of the optical-shop photo (no person)
try:
    from PIL import Image as _I
    _s = _I.open('public/images/hero/optical-shop.webp').crop((0, 0, 450, 853)); from PIL import ImageOps as _O; _t = _I.new('RGB', (900, 853)); _t.paste(_s, (0, 0)); _t.paste(_O.mirror(_s), (450, 0)); _t.save('public/images/locations/frames-shelf.webp', quality=80)
except Exception as _e:
    print('frames-shelf skipped:', _e)
