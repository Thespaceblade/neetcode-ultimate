#!/usr/bin/env python3
"""Create the NeetCode Ultimate macOS app icon."""

from __future__ import annotations

import shutil
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont


ROOT = Path(__file__).resolve().parents[1]
DESKTOP = ROOT / "desktop"
ICONSET = DESKTOP / "neetcode-ultimate.iconset"
PNG = DESKTOP / "neetcode-ultimate.png"
ICNS = DESKTOP / "neetcode-ultimate.icns"


def font(size: int) -> ImageFont.FreeTypeFont:
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/System/Library/Fonts/Supplemental/Helvetica Bold.ttf",
        "/System/Library/Fonts/Supplemental/Arial.ttf",
    ]
    for candidate in candidates:
        path = Path(candidate)
        if path.exists():
            return ImageFont.truetype(str(path), size)
    return ImageFont.load_default()


def rounded_mask(size: int, radius: int) -> Image.Image:
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    draw.rounded_rectangle((0, 0, size, size), radius=radius, fill=255)
    return mask


def make_base(size: int = 1024) -> Image.Image:
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))

    shadow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    shadow_draw = ImageDraw.Draw(shadow)
    shadow_draw.rounded_rectangle((70, 86, 954, 970), radius=210, fill=(0, 0, 0, 126))
    shadow = shadow.filter(ImageFilter.GaussianBlur(34))
    img.alpha_composite(shadow)

    tile = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    pixels = tile.load()
    top = (47, 49, 54)
    bottom = (19, 24, 28)
    for y in range(size):
        t = y / (size - 1)
        for x in range(size):
            vignette = 1 - min(0.22, ((x - size / 2) ** 2 + (y - size / 2) ** 2) ** 0.5 / size * 0.22)
            r = int((top[0] * (1 - t) + bottom[0] * t) * vignette)
            g = int((top[1] * (1 - t) + bottom[1] * t) * vignette)
            b = int((top[2] * (1 - t) + bottom[2] * t) * vignette)
            pixels[x, y] = (r, g, b, 255)
    tile.putalpha(rounded_mask(size, 206))
    img.alpha_composite(tile)

    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle((86, 86, 938, 938), radius=190, outline=(255, 255, 255, 22), width=8)

    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)
    glow_draw.ellipse((168, 150, 856, 838), fill=(98, 126, 255, 60))
    glow = glow.filter(ImageFilter.GaussianBlur(86))
    img.alpha_composite(glow)

    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle((222, 214, 802, 810), radius=124, fill=(19, 24, 28, 230), outline=(98, 126, 255, 180), width=14)
    draw.rounded_rectangle((272, 710, 752, 744), radius=18, fill=(74, 222, 128, 235))
    draw.rounded_rectangle((272, 760, 604, 794), radius=18, fill=(98, 126, 255, 235))

    big_font = font(430)
    small_font = font(136)
    draw.text((512, 462), "N", anchor="mm", font=big_font, fill=(255, 255, 255, 255), stroke_width=5, stroke_fill=(255, 255, 255, 26))
    draw.text((270, 272), "<", anchor="mm", font=small_font, fill=(98, 126, 255, 235))
    draw.text((754, 272), ">", anchor="mm", font=small_font, fill=(98, 126, 255, 235))
    draw.text((512, 858), "ULT", anchor="mm", font=font(86), fill=(195, 203, 255, 245))

    return img


def save_iconset(base: Image.Image) -> None:
    if ICONSET.exists():
        shutil.rmtree(ICONSET)
    ICONSET.mkdir(parents=True)

    sizes = {
        "icon_16x16.png": 16,
        "icon_16x16@2x.png": 32,
        "icon_32x32.png": 32,
        "icon_32x32@2x.png": 64,
        "icon_128x128.png": 128,
        "icon_128x128@2x.png": 256,
        "icon_256x256.png": 256,
        "icon_256x256@2x.png": 512,
        "icon_512x512.png": 512,
        "icon_512x512@2x.png": 1024,
    }
    for name, size in sizes.items():
        base.resize((size, size), Image.Resampling.LANCZOS).save(ICONSET / name)


def main() -> int:
    DESKTOP.mkdir(parents=True, exist_ok=True)
    base = make_base()
    base.save(PNG)
    save_iconset(base)
    subprocess.run(["iconutil", "-c", "icns", str(ICONSET), "-o", str(ICNS)], check=True)
    print(f"Wrote {PNG}")
    print(f"Wrote {ICNS}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
