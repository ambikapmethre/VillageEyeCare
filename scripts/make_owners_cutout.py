"""Cut-out of the two owners (client photo sood-sarai.jpg) for the Welcome section.
A hand-drawn outline gives sure inside / outside; the band between them (hair, cloth
edge) is solved from the colours on both sides. Run: python scripts/make_owners_cutout.py"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
K = 2000 / 1400          # outline is drawn on a 1400 px wide copy
BOTTOM = 1200            # the photo is used down to here (1400 px copy)
OUTLINE = [(0, 1300), (0, 1046), (10, 1012), (28, 962), (57, 920), (100, 895), (150, 872), (178, 860), (158, 842), (143, 815), (140, 790),
           (150, 760), (163, 722), (179, 690), (176, 645), (175, 600), (192, 560), (190, 528), (198, 496), (214, 458), (237, 420),
           (266, 390), (301, 365), (346, 348), (392, 342), (432, 346), (471, 359), (506, 383), (536, 416), (561, 456), (576, 492),
           (586, 532), (592, 582), (597, 640), (597, 692), (591, 722), (586, 752), (602, 746), (652, 724), (702, 702), (747, 675), (772, 642),
           (752, 618), (735, 585), (722, 545), (714, 510), (706, 470), (688, 440), (674, 424), (665, 390), (660, 350), (664, 310),
           (674, 275), (689, 236), (710, 205), (741, 181), (781, 166), (821, 156), (856, 150), (891, 154), (926, 166), (961, 183),
           (990, 206), (1014, 236), (1030, 270), (1042, 310), (1051, 350), (1057, 395), (1056, 425), (1045, 457), (1038, 492),
           (1029, 522), (1021, 548), (1019, 582), (1030, 604), (1060, 630), (1110, 661), (1170, 686), (1230, 706), (1290, 731),
           (1325, 753), (1347, 793), (1363, 843), (1377, 893), (1398, 946), (1400, 1000), (1400, 1300)]


def blur(a, r):
    """Gaussian blur of a float array (H, W[, C])."""
    if a.ndim == 3:
        return np.dstack([blur(a[..., i], r) for i in range(a.shape[2])])
    n = int(r * 3) + 1
    k = np.exp(-np.arange(-n, n + 1) ** 2 / (2 * r * r))
    k = (k / k.sum()).astype("float32")
    for axis in (0, 1):
        p = np.pad(a, [(n, n) if i == axis else (0, 0) for i in (0, 1)], mode="edge")
        a = sum(w * (p[i:i + a.shape[0]] if axis == 0 else p[:, i:i + a.shape[1]]) for i, w in enumerate(k))
    return a


src = Image.open(ROOT / "assets-src/drive/sood-sarai.jpg").convert("RGB")
src = src.resize((2000, round(2000 * src.height / src.width)), Image.LANCZOS).crop((0, 0, 2000, round(BOTTOM * K)))
I = np.asarray(src).astype("float32")
H, W = I.shape[:2]
pad = 60                  # so the outline can run past the picture edge
m = Image.new("L", (W + 2 * pad, H + 2 * pad), 0)
pts = [(x * K + pad + (-pad if x <= 0 else pad if x >= 1400 else 0), y * K + pad) for x, y in OUTLINE]
ImageDraw.Draw(m).polygon(pts, fill=255)
hair = Image.new("L", m.size, 0)   # wider band round the hair
hd = ImageDraw.Draw(hair)
for box in [(110, 300, 640, 838), (630, 120, 1090, 640)]:
    hd.rectangle([v * K + pad for v in box], fill=255)


def grow(im, r):
    return np.asarray(im.filter(ImageFilter.GaussianBlur(r / 1.3))).astype("float32") / 255


crop = lambda a: a[pad:-pad, pad:-pad]
is_hair = crop(np.asarray(hair)) > 0
wide, thin = crop(grow(m, 15)), crop(grow(m, 4))
inside = np.where(is_hair, wide > .96, thin > .95)
outside = np.where(is_hair, wide < .015, thin < .05)
band = ~(inside | outside)
est = lambda mask, r: blur(I * mask[..., None], r) / np.maximum(blur(mask.astype("float32"), r), 1e-4)[..., None]
F, B = est(inside, 12), est(outside, 16)
d = F - B
n = (d ** 2).sum(2)
a = np.clip(((I - B) * d).sum(2) / np.maximum(n, 1), 0, 1)
soft = crop(grow(m, 5))
trust = np.clip((n - 600) / 2500, 0, 1)           # too similar on both sides: follow the outline
a = a * trust + soft * (1 - trust)
a = np.clip((a - .12) / .76, 0, 1)
a = np.where(inside, 1, np.where(outside, 0, a * np.clip(wide * 3.2, 0, 1)))
a = blur(a.astype("float32"), .7)
C = np.where((band & (a < .98))[..., None], np.clip((I - (1 - a[..., None]) * B) / np.maximum(a, .25)[..., None], 0, 255) * .5 + F * .5, I)
# navy suits towards the logo grey, skin untouched
blue = np.clip((C[..., 2] - C[..., 0]) / 30, 0, 1)[..., None] * .75
C = C * (1 - blue) + C.mean(axis=2, keepdims=True) * blue
out = Image.fromarray(np.dstack([C, a * 255]).clip(0, 255).astype("uint8"), "RGBA")
for w in (1700, 900):
    o = out.resize((w, round(w * H / W)), Image.LANCZOS)
    f = ROOT / f"public/images/about/owners-cutout-{w}.webp"
    o.save(f, quality=84, alpha_quality=92, method=6)
    print(f.name, o.size, f.stat().st_size // 1024, "KB")
