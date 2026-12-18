#!/usr/bin/env python3
"""Slice the 3x3 Kavi department badge sheet into transparent 512px badges."""
from pathlib import Path
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
SRC = HERE / "source" / "kavi-departments-master.jpg"
OUT = HERE / "departments"
OUT.mkdir(exist_ok=True)

names = [
    ["admin", "development", "management"],
    ["testing", "marketing", "recruitment"],
    ["training", "operations", "general"],
]
# Circle centres measured from the 2000x2000 master sheet (666px grid).
CX = [348, 999, 1650]
CY = [349, 1000, 1650]
RADIUS = 305
SIZE = 512
SUPER = 4

src = Image.open(SRC).convert("RGBA")
mask_hi = Image.new("L", (SIZE * SUPER, SIZE * SUPER), 0)
draw = ImageDraw.Draw(mask_hi)
draw.ellipse((0, 0, SIZE * SUPER - 1, SIZE * SUPER - 1), fill=255)
mask = mask_hi.resize((SIZE, SIZE), Image.LANCZOS)

for r in range(3):
    for c in range(3):
        cx, cy = CX[c], CY[r]
        crop = src.crop((cx - RADIUS, cy - RADIUS, cx + RADIUS, cy + RADIUS))
        # 610px square crop -> 512px badge; slight overscan keeps the ring intact.
        crop = crop.resize((SIZE, SIZE), Image.LANCZOS)
        badge = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
        badge.paste(crop, (0, 0), mask)
        name = names[r][c]
        badge.save(OUT / f"{name}.png", optimize=True, compress_level=9)
        badge.save(OUT / f"{name}.webp", quality=92, method=6)
        print("wrote", name)

# QA contact sheet on a neutral dark + light split background
sheet = Image.new("RGB", (SIZE * 3 // 2, SIZE * 3 // 2), (241, 245, 249))
for r in range(3):
    for c in range(3):
        b = Image.open(OUT / f"{names[r][c]}.png").resize((SIZE // 2, SIZE // 2), Image.LANCZOS)
        sheet.paste(b, (c * SIZE // 2, r * SIZE // 2), b)
sheet.save(HERE / "preview-departments.png", quality=90)
print("done")
