"""Storefront photos for the location cards (Option B).
The client's file names do not match the shops, so each photo is placed by the address
or phone number that can be read in it (checked against the live locations page):
  "Hyde Park.JPG"          -> University Village (sign: 1116 W. Taylor, 312.829.6173)
  "Wicker Park.JPG"        -> Hyde Park          (house number 1613)
  "University Village.JPG" -> Wicker Park        (door: 773-697-7370)
  "Edgewater.JPG"          -> Edgewater          (house number 6200)
  "South Loop.JPG" shows the Wicker Park shop too, so it is not used."""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "assets-src/location images", ROOT / "public/images/locations"
JOBS = [  # source, output, crop (of 6000 x 4000)
    ("Hyde Park", "university-village", (0, 0, 6000, 4000)),
    ("Wicker Park", "hyde-park", (250, 500, 5500, 4000)),
    ("University Village", "wicker-park", (0, 500, 5100, 3900)),
    ("Edgewater", "edgewater", (1000, 1520, 4400, 3787)),
]
for src, name, box in JOBS:
    im = ImageOps.exif_transpose(Image.open(SRC / f"{src}.JPG")).convert("RGB").crop(box)
    im = im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS)
    o = OUT / f"{name}.webp"
    im.save(o, quality=80, method=6)
    print(o.name, im.size, o.stat().st_size // 1024, "KB")
