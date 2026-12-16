"""Pictures for the sliding hero (src/optionB/HeroSlides.jsx), made from the
client's photos in assets-src/drive. Run: python scripts/make_hero_slides.py"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageChops

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "assets-src" / "drive", ROOT / "public" / "images" / "hero"


PAGE = (254, 246, 238)  # .hs background


def scene(im, name):
    for w, tag in ((1900, ""), (1000, "-sm")):
        o = im.resize((w, round(w * im.height / im.width)), Image.LANCZOS) if im.width > w else im
        f = OUT / f"scene-{name}{tag}.webp"
        o.save(f, quality=82, method=6)
        print(f.name, o.size, f.stat().st_size // 1024, "KB")


def neutral(im, amount):
    """Blue cast / blue clothes towards grey; skin and warm colours stay."""
    px = np.asarray(im.convert("RGB")).astype(float)
    blue = np.clip((px[..., 2] - px[..., 0]) / 30, 0, 1)[..., None] * amount
    return Image.fromarray((px * (1 - blue) + px.mean(axis=2, keepdims=True) * blue).astype("uint8"))


def wall(w, h):
    """Studio wall in the logo orange: light falls in from the upper left."""
    y, x = np.mgrid[0:h, 0:w]
    x, y = x / w, y / h
    t = np.clip(.10 + .62 * x ** 1.3 + .42 * y ** 1.5 - .25 * np.exp(-(((x - .45) / .3) ** 2 + ((y - .3) / .35) ** 2)), 0, 1)[..., None]
    c = np.array(PAGE) * (1 - t) + np.array([243, 139, 32]) * t
    return Image.fromarray((c + np.random.default_rng(1).normal(0, 1.6, (h, w, 1))).clip(0, 255).astype("uint8"))


def studio(cut, name, height, cx, bottom=0, W=2000, H=1450):
    """Cut-out standing in front of the wall with a soft shadow on it."""
    k = height / cut.height
    cut = cut.resize((round(cut.width * k), height), Image.LANCZOS)
    rgb = cut.convert("RGB").filter(ImageFilter.UnsharpMask(2, 70, 2))
    rgb.putalpha(cut.getchannel("A"))
    at = (round(W * cx - cut.width / 2), H - height - bottom)
    sh = Image.new("L", (W, H), 0)
    sh.paste(cut.getchannel("A").point(lambda v: v * .34), (at[0] + 46, at[1] + 34))
    bg = wall(W, H)
    bg.paste((120, 70, 25), (0, 0), sh.filter(ImageFilter.GaussianBlur(34)))
    bg.paste(rgb, at, rgb)
    scene(bg, name)


# full photos
im = Image.open(SRC / "keratoconus.jpg")
scene(neutral(im.crop((0, 190, im.width, im.height)), .8), "vision")
scene(neutral(Image.open(SRC / "village-50.jpg"), .8), "urgent")

studio(Image.open(SRC / "creative14.png").convert("RGBA"), "look", 1250, .65)

# close-up that already runs off the top, right and bottom edges
cut = Image.open(SRC / "man-contact.png").convert("RGBA")
cut = cut.resize((round(cut.width * 1450 / cut.height), 1450), Image.LANCZOS)
# forehead melts into the wall so the menu above it stays readable
ramp = np.clip((np.arange(cut.height) - 20) / 230, 0, 1)[:, None] ** 1.4
cut.putalpha(Image.fromarray((np.asarray(cut.getchannel("A")) * ramp).astype("uint8")))
bg = wall(2000, 1450)
bg.paste(cut, (2000 - cut.width, 95), cut)
scene(bg.filter(ImageFilter.UnsharpMask(2, 60, 2)), "contact")

# couple on pure white: remove the white that is connected to the edges
im = Image.open(SRC / "creative12.png").convert("RGB")
fill = im.copy()
for xy in [(0, 0), (im.width - 1, 0), (0, im.height - 1), (im.width - 1, im.height - 1)]:
    ImageDraw.floodfill(fill, xy, (255, 0, 255), thresh=14)
r, g, b = fill.split()
bg = ImageChops.darker(ImageChops.darker(r.point(lambda v: 255 * (v == 255)), g.point(lambda v: 255 * (v == 0))), b.point(lambda v: 255 * (v == 255)))
# white fringe around the hair (top part only: the knitwear is cream)
light = np.asarray(im).min(axis=2)
grow = np.asarray(bg) > 0
grow[:330, :240] |= light[:330, :240] > 232
for _ in range(7):
    near = np.asarray(Image.fromarray((grow * 255).astype("uint8")).filter(ImageFilter.MaxFilter(3))) > 0
    near[330:] = False
    grow |= near & (light > 150)
bg = Image.fromarray((grow * 255).astype("uint8"))
alpha = ImageChops.invert(bg).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.7))
im.putalpha(alpha)
studio(im.crop(alpha.getbbox()), "same-day", 1220, .65)

# the shop sign, cut out by hand (coordinates on a 1168 x 870 copy)
im = Image.open(SRC / "opening010.png").convert("RGB")
W, H = 1168, 870
im = neutral(im, .9)  # blue sky reflections in the metal
m = Image.new("L", (W * 2, H * 2), 0)
d = ImageDraw.Draw(m)
poly = lambda pts, v: d.polygon([(x * 2, y * 2) for x, y in pts], fill=v)
poly([(245, 70), (262, 65), (330, 72), (420, 94), (520, 132), (600, 177), (650, 205), (700, 217), (780, 228), (860, 252), (940, 287),
      (984, 320), (991, 345), (988, 376), (974, 394), (963, 440), (944, 498), (925, 528), (908, 541), (900, 558), (956, 575),
      (957, 682), (868, 720), (192, 555), (200, 437), (242, 402), (235, 385), (187, 215), (174, 200), (172, 155), (182, 136)], 255)
poly([(333, 222), (395, 241), (450, 266), (488, 294), (501, 318), (499, 345), (491, 372), (455, 370), (415, 356), (380, 332), (352, 294), (337, 255)], 0)
poly([(712, 341), (765, 354), (810, 376), (833, 400), (837, 430), (831, 486), (803, 475), (770, 451), (742, 419), (722, 378)], 0)
poly([(528, 441), (583, 406), (592, 430), (618, 472)], 0)
m = m.filter(ImageFilter.GaussianBlur(2)).resize(im.size, Image.LANCZOS)
im.putalpha(m)
studio(im.crop(m.getbbox()), "sign", 900, .655, bottom=270)

# insurance: only exists as the live banner artwork
im = Image.open(ROOT / "assets-src/banners/VEC-Banner8.png").convert("RGB").crop((541, 0, 875, 334))
im = im.resize((1180, 1180), Image.LANCZOS).filter(ImageFilter.UnsharpMask(3, 90, 2))
edge = np.minimum.outer(np.minimum(np.arange(1180), np.arange(1180)[::-1]), np.full(1180, 9999)).clip(0, 150) / 150
edge = edge * (np.arange(1180)[::-1].clip(0, 60) / 60) * (np.arange(1180).clip(0, 60) / 60)
bg = Image.new("RGB", (2000, 1450), "white")
bg.paste(im, (720, 180), Image.fromarray((edge * 255).astype("uint8")))
scene(Image.fromarray((np.asarray(bg) / 255 * np.array(PAGE)).astype("uint8")), "insurance")

# insurance logos: white background removed
px = np.asarray(Image.open(ROOT / "assets-src/banners/VEC-Banner8.png").convert("RGB").crop((44, 245, 380, 294)).resize((672, 98), Image.LANCZOS)).astype(float)
a = np.clip((250 - px.min(axis=2)) / 250, 0, 1)[..., None]
rgb = np.where(a > 0, (px - 255 * (1 - a)) / np.maximum(a, .004), 255).clip(0, 255)
Image.fromarray(np.dstack([rgb, a * 255]).astype("uint8"), "RGBA").save(OUT / "slide-insurance-logos.webp", quality=92, method=6)
