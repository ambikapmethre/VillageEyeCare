"""Web versions of the client's updated photos (Google Drive "VEC Website
images", kept in assets-src/drive/).

Run: python scripts/optimize_drive_images.py
"""
from pathlib import Path
from PIL import Image, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-src" / "drive"
OUT = ROOT / "public" / "images"


def load(name, mode="RGB"):
    return ImageOps.exif_transpose(Image.open(SRC / name)).convert(mode)


def save(im, rel, q=84):
    p = OUT / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    im.save(p, "WEBP", quality=q, method=6)
    print(f"{rel:38} {im.size} {p.stat().st_size // 1024} KB")


def cover(im, ratio, cy=.5, cx=.5):
    """Largest crop of the given w/h ratio, centred on cx, cy (0-1)."""
    w, h = im.size
    cw, ch = (w, round(w / ratio)) if w / h < ratio else (round(h * ratio), h)
    return im.crop((x := round((w - cw) * cx), y := round((h - ch) * cy), x + cw, y + ch))


def limit(im, w):
    return im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)


# Service cards + "Why choose us" photos: 356:205 like the cards, up to 2x
R = 356 / 205
for name, src, cy in [
    ("keratoconus", "keratoconus.jpg", .45), ("orthokeratology", "ortho.jpg", .5),
    ("dry-eye", "dry-eye.png", .35), ("advanced-testing-room", "advanced-testing.jpg", .45),
    # the source has a "Globally Independent / Prodesign Denmark" line at the bottom: keep the glasses only
    ("designer-sunglasses", "designer-eyewear.png", .385), ("premium-lens", "premium-lenses.jpg", .29),
    ("doctors-at-work", "our-doctors.jpg", .4), ("onsite-lab-machine", "onsite-lab.jpg", .5),
    ("community-eye-exam", "community.png", .5),
]:
    save(limit(cover(load(src), R, cy), 800), f"features/{name}.webp")

# Doctors: transparent cut-outs, cropped square so every face has a similar size.
# (left, top, side) in px of the 1080 px originals
for name, src, (x, y, s) in [
    ("sarai", "doc24.png", (115, 155, 734)), ("sood", "doc23.png", (72, 140, 824)),
    ("mathson", "doc26.png", (0, 0, 1080)), ("gonsalves", "doc25.png", (104, 130, 857)),
    ("casper", "doc22.png", (99, 216, 824)), ("windel", "doc27.png", (86, 76, 857)),
    ("lee", "doc21.png", (104, 94, 864)),
]:
    save(load(src, "RGBA").crop((x, y, x + s, y + s)).resize((640, 640), Image.LANCZOS),
         f"doctors/{name}-cutout.webp", 86)

# About pair, and the same exam photo for the hero options
exam = load("village-50.jpg")
save(limit(exam, 1400), "about/eye-exam-room.webp", 80)
save(limit(exam, 1920), "hero/eye-exam-room.webp", 80)
save(limit(cover(load("sood-sarai.jpg"), 1, .3), 900), "about/dr-sood-dr-sarai-2026.webp")

# Featured banners: photo part only, the text is real HTML now
for name, src in [("vision", "creative13.png"), ("contact-lens", "man-contact.png"),
                  ("locations", "opening010.png"), ("premium-lenses", "creative14.png"),
                  ("urgent", "creative15.png"), ("same-day", "creative12.png")]:
    save(load(src, "RGBA"), f"featured/{name}.webp", 88)
b8 = Image.open(ROOT / "assets-src/banners/VEC-Banner8.png").convert("RGB")  # no new photo supplied
save(b8.crop((526, 0, 891, 334)), "featured/insurance.webp", 90)
save(b8.crop((44, 245, 380, 294)), "featured/insurance-logos.webp", 95)


# Hero: sharp photo for inside the glasses + a soft-focus copy for the background
exam = load("keratoconus.jpg").resize((2400, 1600), Image.LANCZOS)
save(exam, "hero/exam-2400.webp", 80)
save(limit(exam, 1400), "hero/exam-1400.webp", 80)
save(exam.resize((960, 640), Image.LANCZOS).filter(ImageFilter.GaussianBlur(13)), "hero/exam-blur.webp", 92)
# Large keratoconus tile in Services
save(limit(cover(load("village-50.jpg"), 1.2, cx=.42), 1500), "features/keratoconus-exam.webp", 82)

# Welcome section: large photo of the owners, and the "Why choose us" photos
pair = load("sood-sarai.jpg")
save(limit(cover(load("onsite-lab.jpg"), 1.25, .5, .55), 1400), "about/why-lab.webp", 80)
c = cover(load("community.png"), 1.25, .55)
save(c.resize((1100, 880), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 60, 2)), "about/why-community.webp", 82)
