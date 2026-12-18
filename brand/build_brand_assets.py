#!/usr/bin/env python3
"""Generate Kavi brand assets from the master logo (2000x2000 transparent PNG).

Outputs into ../ (kavi-ui/brand plus each consumer copies from here):
  kavi-logo.png / .webp                 full mark + KAVI SOLUTIONS (light surfaces)
  kavi-logo-on-dark.png / .webp         brightened gradient variant for dark UI
  kavi-mark.png / .webp                 sprout mark only (transparent)
  kavi-mark-on-dark.png                 brightened mark for dark surfaces
  favicon-32.png, favicon-48.png, icon-192.png, icon-512.png, apple-touch-icon.png
  preview-on-light.png, preview-on-dark.png (QA only, not shipped)
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import colorsys

HERE = Path(__file__).resolve().parent
SRC = HERE / "source" / "kavi-logo-master.png"
OUT = HERE

im = Image.open(SRC).convert("RGBA")
alpha = im.getchannel("A")
bbox = alpha.getbbox()
full = im.crop(bbox)

# Mark = sprout + arc. Prefer the dedicated high-res favicon master when
# present (the mark-only upload used for the main site favicon).
FAV_SRC = HERE / "source" / "kavi-favicon-master.png"
if FAV_SRC.exists():
    fim = Image.open(FAV_SRC).convert("RGBA")
    mark = fim.crop(fim.getchannel("A").getbbox())
else:
    mark_bbox = alpha.crop((0, 0, im.width, 930)).getbbox()
    mark = im.crop(mark_bbox)


def with_padding(img: Image.Image, pad_ratio: float = 0.06) -> Image.Image:
    pad = int(max(img.width, img.height) * pad_ratio)
    canvas = Image.new("RGBA", (img.width + pad * 2, img.height + pad * 2), (0, 0, 0, 0))
    canvas.alpha_composite(img, (pad, pad))
    return canvas


def brighten_for_dark(img: Image.Image) -> Image.Image:
    """Keep the Kavi blue→teal gradient but lift dark navy so it reads on dark UI."""
    out = Image.new("RGBA", img.size)
    px_in = img.load()
    px_out = out.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b, a = px_in[x, y]
            if a == 0:
                px_out[x, y] = (0, 0, 0, 0)
                continue
            h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
            # Lift low values, slightly raise saturation, keep hue.
            v2 = min(1.0, 0.42 + 0.66 * v)
            s2 = min(1.0, s * 1.08 + 0.04)
            r2, g2, b2 = colorsys.hsv_to_rgb(h, s2, v2)
            px_out[x, y] = (int(r2 * 255), int(g2 * 255), int(b2 * 255), a)
    return out


full_dark = brighten_for_dark(full)
mark_dark = brighten_for_dark(mark)

full_p = with_padding(full, 0.05)
full_dark_p = with_padding(full_dark, 0.05)
mark_p = with_padding(mark, 0.08)
mark_dark_p = with_padding(mark_dark, 0.08)


def save_pair(img: Image.Image, name: str, max_w: int | None = None):
    to_save = img
    if max_w and img.width > max_w:
        ratio = max_w / img.width
        to_save = img.resize((max_w, round(img.height * ratio)), Image.LANCZOS)
    to_save.save(OUT / f"{name}.png", optimize=True, compress_level=9)
    to_save.save(OUT / f"{name}.webp", quality=92, method=6)


save_pair(full_p, "kavi-logo", max_w=1600)
save_pair(full_dark_p, "kavi-logo-on-dark", max_w=1600)
save_pair(mark_p, "kavi-mark", max_w=800)
save_pair(mark_dark_p, "kavi-mark-on-dark", max_w=800)


def icon(size: int, rounded: bool = True, pad_ratio: float = 0.2) -> Image.Image:
    """App icon: dark Kavi navy rounded square with the brightened sprout mark."""
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if rounded:
        d.rounded_rectangle((0, 0, size - 1, size - 1), radius=int(size * 0.22), fill=(7, 12, 22, 255))
    else:
        d.rectangle((0, 0, size, size), fill=(7, 12, 22, 255))
    inner = int(size * (1 - 2 * pad_ratio))
    m = mark_dark_p.copy()
    m.thumbnail((inner, inner), Image.LANCZOS)
    img.alpha_composite(m, ((size - m.width) // 2, (size - m.height) // 2))
    return img


icon(180, rounded=True).save(OUT / "apple-touch-icon.png", optimize=True)
icon(192, rounded=True).save(OUT / "icon-192.png", optimize=True)
icon(512, rounded=True).save(OUT / "icon-512.png", optimize=True)

# Favicons: sprout mark on a white rounded tile so it stays visible on both
# light and dark browser tabs.
def favicon_tile(size: int) -> Image.Image:
    scale = 4
    S = size * scale
    canvas = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    draw = ImageDraw.Draw(canvas)
    draw.rounded_rectangle((0, 0, S - 1, S - 1), radius=int(S * 0.22), fill=(255, 255, 255, 255))
    m = mark_p.copy()
    inner = int(S * 0.76)
    m.thumbnail((inner, inner), Image.LANCZOS)
    canvas.alpha_composite(m, ((S - m.width) // 2, (S - m.height) // 2))
    return canvas.resize((size, size), Image.LANCZOS)


for size in (32, 48, 96):
    favicon_tile(size).save(OUT / f"favicon-{size}.png", optimize=True)

# Small SVG wrapper around the mark for favicon/icon metadata that wants SVG.
mark_b64_img = mark_p.copy()
mark_b64_img.thumbnail((512, 512), Image.LANCZOS)
mark_b64_img.save(OUT / "kavi-mark-512.png", optimize=True, compress_level=9)

# QA previews (light and dark backgrounds) - not needed in apps
def preview(bg, img, name):
    base = Image.new("RGBA", (1200, 600), bg)
    logo = img.copy()
    logo.thumbnail((900, 480), Image.LANCZOS)
    base.alpha_composite(logo, ((1200 - logo.width) // 2, (600 - logo.height) // 2))
    base.convert("RGB").save(OUT / name, quality=90)

preview((248, 250, 252, 255), full_p, "preview-on-light.png")
preview((15, 23, 42, 255), full_dark_p, "preview-on-dark.png")

# Horizontal logo lockup (mark left of KAVI SOLUTIONS) - used by the main site.
H_SRC = HERE / "source" / "kavi-logo-horizontal-master.png"
if H_SRC.exists():
    him = Image.open(H_SRC).convert("RGBA")
    hbbox = him.getchannel("A").getbbox()
    hfull = with_padding(him.crop(hbbox), 0.04)
    hdark = with_padding(brighten_for_dark(him.crop(hbbox)), 0.04)
    save_pair(hfull, "kavi-logo-horizontal", max_w=1400)
    save_pair(hdark, "kavi-logo-horizontal-on-dark", max_w=1400)

    def hpreview(bg, img, name):
        base = Image.new("RGBA", (1200, 420), bg)
        logo = img.copy()
        logo.thumbnail((1000, 320), Image.LANCZOS)
        base.alpha_composite(logo, ((1200 - logo.width) // 2, (420 - logo.height) // 2))
        base.convert("RGB").save(OUT / name, quality=90)

    hpreview((248, 250, 252, 255), hfull, "preview-horizontal-light.png")
    hpreview((15, 23, 42, 255), hdark, "preview-horizontal-dark.png")

print("brand assets written to", OUT)
