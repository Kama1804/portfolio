"""Generates public/og-image.png (1200x630): the link-preview image for Google, LinkedIn, WhatsApp, etc.

Run:  python scripts/og-image.py   (needs Pillow and `npm install` for the fonts)
Uses the first frame of the F1 car pixel art + the site's fonts and palette.
"""
import os
import re
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), '..')
FONTS = os.path.join(ROOT, 'node_modules', '@fontsource')
ASPHALT, STEEL, WIRE, BONE, ASH, LIME = '#0B0C0E', '#15171B', '#2C3038', '#E6E4DD', '#8B909A', '#C6FF00'

img = Image.new('RGB', (1200, 630), ASPHALT)
d = ImageDraw.Draw(img)

# faint grid, like the site background
for x in range(0, 1200, 40):
    d.line([(x, 0), (x, 630)], fill=STEEL)
for y in range(0, 630, 40):
    d.line([(0, y), (1200, y)], fill=STEEL)

# F1 car: base frame of the animated SVG (everything before the first frame overlay)
svg = open(os.path.join(ROOT, 'public', 'assets', 'images', 'pixel', 'f1-car.svg')).read()
base = svg.split('<g class="f"')[0]
S, OX, OY = 8, 652, 170  # pixel scale and position (64x36 grid -> 512x288)
d.rectangle([OX - 6, OY - 6, OX + 64 * S + 5, OY + 36 * S + 5], outline=WIRE, width=2)
for x, y, w, h, fill in re.findall(r'<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)" fill="(#[0-9A-F]+)"/>', base):
    x, y, w, h = int(x), int(y), int(w), int(h)
    d.rectangle([OX + x * S, OY + y * S, OX + (x + w) * S - 1, OY + (y + h) * S - 1], fill=fill)


def font(pkg, file, size):
    return ImageFont.truetype(os.path.join(FONTS, pkg, 'files', file), size)


display = font('archivo-black', 'archivo-black-latin-400-normal.woff', 80)
pixel = font('silkscreen', 'silkscreen-latin-400-normal.woff', 22)
pixel_b = font('silkscreen', 'silkscreen-latin-700-normal.woff', 24)

d.text((64, 150), '// PLAYER 1 · PRESS START', font=pixel, fill=LIME)
d.text((60, 196), 'KAMAPUTRA', font=display, fill=BONE)
lines = ['DATA ANALYTICS', 'MACHINE LEARNING', 'BACKEND DEVELOPER']
for i, t in enumerate(lines):
    d.text((64, 320 + i * 38), '> ' + t, font=pixel_b, fill=BONE if i else LIME)
d.text((64, 470), 'COMPUTER SCIENCE (HONS.) · UNISEL', font=pixel, fill=ASH)

# lime bar + url, like the HUD control strip
d.rectangle([0, 560, 1200, 630], fill=STEEL)
d.line([(0, 560), (1200, 560)], fill=WIRE, width=2)
d.rectangle([64, 584, 84, 604], fill=LIME)
d.text((100, 580), 'KAMAPUTRA.SITE', font=pixel_b, fill=BONE)

img.save(os.path.join(ROOT, 'public', 'og-image.png'), optimize=True)
print('ok')
