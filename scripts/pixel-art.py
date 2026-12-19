"""Generates the animated pixel-art stage previews (public/assets/images/pixel/*.svg).

Run:  python scripts/pixel-art.py
Each scene is a 64x36 pixel grid drawn with the site palette only. Frame 0 is the
base image; later frames are drawn as small overlays shown in turn by a CSS
steps() animation inside the SVG. Animation stops under prefers-reduced-motion.
"""
import math
import os

OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'assets', 'images', 'pixel')
W, H = 64, 36
PAL = {'K': '#000000', 'A': '#0B0C0E', 'S': '#15171B', 'W': '#2C3038', 'B': '#E6E4DD',
       'H': '#8B909A', 'L': '#C6FF00', 'R': '#E63926'}


class Canvas:
    def __init__(s):
        s.g = [['A'] * W for _ in range(H)]

    def px(s, x, y, c):
        if 0 <= x < W and 0 <= y < H and c != '.':
            s.g[y][x] = c

    def rect(s, x, y, w, h, c):
        for j in range(h):
            for i in range(w):
                s.px(x + i, y + j, c)

    def spr(s, x, y, rows):
        for j, r in enumerate(rows):
            for i, c in enumerate(r):
                s.px(x + i, y + j, c)


def runs(get, skip):
    """Yield (x, y, n, colour) horizontal runs, skipping cells where skip(x, y)."""
    for y in range(H):
        x = 0
        while x < W:
            if skip(x, y):
                x += 1
                continue
            c = get(x, y)
            n = 1
            while x + n < W and not skip(x + n, y) and get(x + n, y) == c:
                n += 1
            yield x, y, n, c
            x += n


def write(name, title, frames, duration):
    base = frames[0].g
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" shape-rendering="crispEdges" role="img">',
           f'<title>{title}</title>']
    n = len(frames)
    if n > 1:
        out.append('<style>.f{opacity:0;animation:show %ss steps(1,end) infinite}'
                   '@keyframes show{0%%{opacity:1}%.4f%%{opacity:0}100%%{opacity:0}}'
                   '@media (prefers-reduced-motion:reduce){.f{animation:none}}</style>' % (duration, 100 / n))
    out.append(f'<rect width="{W}" height="{H}" fill="{PAL["A"]}"/>')
    for x, y, w, c in runs(lambda x, y: base[y][x], lambda x, y: base[y][x] == 'A'):
        out.append(f'<rect x="{x}" y="{y}" width="{w}" height="1" fill="{PAL[c]}"/>')
    for i, f in enumerate(frames[1:], 1):
        g = f.g
        out.append(f'<g class="f" style="animation-delay:{duration * i / n:.3f}s">')
        for x, y, w, c in runs(lambda x, y: g[y][x], lambda x, y: g[y][x] == base[y][x]):
            out.append(f'<rect x="{x}" y="{y}" width="{w}" height="1" fill="{PAL[c]}"/>')
        out.append('</g>')
    out.append('</svg>')
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, name), 'w') as fh:
        fh.write('\n'.join(out))


def backdrop(c, floor=30):
    for y in range(0, floor, 2):  # faint scanlines
        c.rect(0, y, W, 1, 'S')
    c.rect(0, floor, W, 1, 'W')
    c.rect(0, floor + 1, W, H - floor - 1, 'S')


def tyre(c, x, y, f):
    """10x10 tyre with a lime hub; the gap in the grey rim ring turns with frame f."""
    c.spr(x, y, [
        "..KKKKKK..",
        ".KKKKKKKK.",
        "KKKWWWWKKK",
        "KKWKKKKWKK",
        "KKWKLLKWKK",
        "KKWKLLKWKK",
        "KKWKKKKWKK",
        "KKKWWWWKKK",
        ".KKKKKKKK.",
        "..KKKKKK..",
    ])
    gap = [(4, 2), (5, 2), (7, 4), (7, 5), (5, 7), (4, 7), (2, 5), (2, 4)]
    for dx, dy in gap[(f % 4) * 2:(f % 4) * 2 + 2]:
        c.px(x + dx, y + dy, 'K')


# ---------- 1. driver lifting the trophy (trophies) ----------
DRIVER = [
    "........LLLL........",
    "......LLBLLLLL......",
    "....LLLLLLLLLLLL....",
    "....L.LLLLLLLL.L....",
    ".....LLLLLLLLLL.....",
    ".......LLLLLL.......",
    "........LLLL........",
    ".........LL.........",
    "......KHHHHHHK......",
    ".....HHKKKKKKHH.....",
    ".....RR......RR.....",
    ".....RR.BBBB.RR.....",
    ".....RRBRRRRBRR.....",
    ".....RRBBBBBBRR.....",
    ".....RRKKKKKKRR.....",
    ".....RRKKKKKLRR.....",
    ".....RRBBBBBBRR.....",
    "....RRRRSSSSRRRR....",
    "....RRRRRRRRRRRR....",
    "....RRRRLLLLRRRR....",
    "....RRRRRRRRRRRR....",
    ".....KKKKKKKKKK.....",
    ".....RRRR..RRRR.....",
    ".....RRRR..RRRR.....",
    ".....RRRR..RRRR.....",
    "....KKKKK..KKKKK....",
]
DRIVER_UP = DRIVER[:11] + DRIVER[10:]  # arms one row longer: trophy lifted 1px
CONFETTI = [(3, 1, 'L'), (14, 5, 'R'), (9, 3, 'B'), (50, 0, 'L'), (58, 4, 'B'), (62, 6, 'L'),
            (46, 2, 'H'), (17, 7, 'L')]  # 8-row tile, repeated down the screen


def trophy(f):
    c = Canvas()
    backdrop(c, 30)
    for x, y, col in CONFETTI:  # falls 1px per frame; the 8-row tile makes the loop seamless
        for ty in range(0, 32, 8):
            yy = (y + f) % 8 + ty
            if yy < 28:
                c.px(x, yy, col)
    c.rect(20, 29, 24, 7, 'W')
    c.rect(20, 29, 24, 1, 'L')  # podium
    if f % 4 < 2:
        c.spr(22, 3, DRIVER)
    else:
        c.spr(22, 2, DRIVER_UP)
    c.spr(31, 30, ["LLL", "..L", "LLL", "L..", "LLL"])  # "2" on the podium
    return c


write('f1-trophy.svg', 'Pixel F1 driver lifting a trophy on the podium', [trophy(f) for f in range(8)], 1.6)

# ---------- 2. mechanic raising a spanner (loadout) ----------
MECH = [
    "......RRRRRRRR......",
    ".....RRLLRRRRRR.....",
    ".....RRRRRRRRRRRRR..",
    "......BBBBBBBB......",
    "......BKBBBBKB......",
    "......BBBBBBBB......",
    ".......BBKKBB.......",
    ".......BBBBBB.......",
    "....WWWWWWWWWWWW....",
    "...WWWWWWLLWWWWWW...",
    "...WW.WWWWWWWW.WW...",
    "...WW.WWLLLLWW.WW...",
    "...WW.WWWWWWWW.WW...",
    "...WW.WWWWWWWW.WW...",
    "...HH.KKKKKKKK.HH...",
    "......WWWW.WWWW.....",
    "......WWWW.WWWW.....",
    "......WWWW.WWWW.....",
    "......WWWW.WWWW.....",
    "......WWWW.WWWW.....",
    ".....KKKKK.KKKKK....",
]
SPANNER = [
    "HH..HH",
    "HH..HH",
    "HHHHHH",
    ".HHHH.",
    "..HH..",
    "..HH..",
    "..HH..",
    "..HH..",
    "..HH..",
    "..HH..",
    "..HH..",
    ".HHHH.",
]


def mechanic(f):
    c = Canvas()
    backdrop(c, 30)
    c.spr(24, 9, MECH)
    up = 0 if f == 0 else 2  # spanner taps down 2px
    c.spr(37, 1 + up, SPANNER)
    c.rect(38, 13 + up, 3, 6 - up, 'W')
    c.rect(38, 22, 3, 2, 'H')
    tyre(c, 4, 20, 0)
    tyre(c, 4, 10, 0)  # tyre stack
    c.rect(48, 22, 12, 8, 'R')
    c.rect(48, 22, 12, 1, 'K')
    c.rect(48, 25, 12, 1, 'K')  # toolbox
    c.rect(52, 20, 4, 2, 'K')
    c.rect(53, 20, 2, 1, 'A')
    c.rect(57, 23, 2, 1, 'H')
    if f == 1:  # spark where the spanner lands
        for x, y in [(43, 3), (44, 1), (45, 4), (33, 2), (35, 0)]:
            c.px(x, y, 'L')
    return c


write('f1-mechanic.svg', 'Pixel F1 mechanic holding a spanner', [mechanic(f) for f in range(2)], 0.9)


# ---------- 3. F1 car at speed (missions) ----------
def car(f):
    c = Canvas()
    backdrop(c, 27)
    for y, x0, n in [(6, 40, 12), (9, 48, 10), (12, 52, 9), (16, 44, 14), (20, 50, 10), (3, 20, 8), (23, 30, 6)]:
        for i in range(n):  # speed lines stream left
            c.px((x0 + i - f * 4) % W, y, 'W')
    for i in range(-4, W, 4):  # kerb scrolls left 1px per frame
        c.rect(i - f, 30, 2, 2, 'R')
        c.rect(i - f + 2, 30, 2, 2, 'B')
    x, y = 2, 9
    c.rect(x, y, 8, 2, 'R')
    c.rect(x, y + 2, 8, 1, 'L')  # rear wing
    c.rect(x + 1, y + 3, 2, 7, 'K')
    c.rect(x + 9, y + 3, 16, 3, 'R')  # engine cover
    c.rect(x + 20, y + 2, 4, 1, 'K')  # airbox
    c.rect(x + 7, y + 6, 46, 5, 'R')  # body
    c.rect(x + 10, y + 8, 40, 1, 'L')  # stripe
    c.rect(x + 53, y + 8, 6, 3, 'R')
    c.rect(x + 59, y + 9, 2, 2, 'R')  # nose
    c.rect(x + 50, y + 12, 11, 1, 'K')
    c.rect(x + 59, y + 10, 2, 3, 'L')  # front wing
    c.rect(x + 27, y + 2, 4, 4, 'B')
    c.rect(x + 29, y + 3, 2, 1, 'K')
    c.rect(x + 27, y + 4, 4, 1, 'L')  # helmet
    c.rect(x + 25, y + 1, 9, 1, 'K')
    c.rect(x + 33, y + 2, 1, 4, 'K')  # halo
    c.rect(x + 7, y + 11, 46, 1, 'K')  # floor
    tyre(c, x + 5, y + 7, f)
    tyre(c, x + 41, y + 7, f)
    c.rect(x + 18, y + 6, 1, 1, 'B')
    c.rect(x + 16, y + 7, 3, 3, 'B')
    c.rect(x + 17, y + 7, 1, 3, 'K')  # number plate
    c.px(x - 1, y + 4 + f % 2, 'R' if f % 2 else 'L')  # exhaust flicker
    return c


write('f1-car.svg', 'Pixel F1 car at speed', [car(f) for f in range(4)], 0.36)

# ---------- 4. race engineer on team radio (comms) ----------
ENG = [
    "......KKKKKKKK......",
    ".....KSSSSSSSSK.....",
    "....KSSLLSSSSSSK....",
    "...HHKSSSSSSSSKHH...",
    "...HHBBBBBBBBBBHH...",
    "...HHBKKBBBBKKBHH...",
    "...HHBBBBBBBBBBHH...",
    ".....BBBBBBBBBB.....",
    ".....BBBBKKBBBB.KK..",
    "......BBBBBBBBKKL...",
    ".......BBBBBB.......",
    ".....WWWWWWWWWW.....",
    "...WWWWWWWWWWWWWW...",
    "..WWWWWWLLWWWWWWWW..",
    "..WWWWWWWWWWWWWWWW..",
]
WAVES = [
    [2, 4, 7, 11, 8, 13, 9, 5, 10, 6, 3, 5, 2],
    [3, 6, 10, 7, 12, 9, 13, 8, 6, 9, 5, 3, 2],
    [2, 3, 5, 9, 13, 10, 7, 12, 8, 4, 7, 4, 3],
    [4, 7, 9, 13, 6, 11, 8, 10, 13, 7, 4, 2, 3],
]


def radio(f):
    c = Canvas()
    backdrop(c, 33)
    c.spr(4, 18, ENG)
    if f % 2:  # talking: mouth closes every other frame
        c.rect(13, 26, 2, 1, 'B')
    c.rect(30, 4, 30, 22, 'K')
    c.rect(31, 5, 28, 20, 'S')  # radio screen
    c.rect(31, 5, 28, 3, 'W')
    if f < 2:
        c.rect(32, 6, 2, 1, 'R')  # REC dot blinks
    c.rect(35, 6, 8, 1, 'H')
    for i, h in enumerate(WAVES[f]):
        c.rect(32 + i * 2, 16 - h // 2, 1, h, 'L')
    c.rect(32, 21, 26, 1, 'W')
    c.rect(32, 21, 7 + f * 6, 1, 'H')  # transmit progress
    c.rect(32, 23, 6, 1, 'R')
    c.rect(40, 23, 10, 1, 'H')
    c.rect(56, 1, 1, 4, 'H')
    c.rect(55, 0, 3, 1, 'L' if f % 2 == 0 else 'W')  # antenna light
    c.rect(26, 30, 34, 3, 'W')
    c.rect(28, 31, 2, 1, 'L')
    c.rect(32, 31, 2, 1, 'R')
    c.rect(36, 31, 2, 1, 'H')  # console
    for k, (x, y, w) in enumerate([(24, 12, 4), (22, 9, 6), (20, 6, 8)]):
        if k <= f % 4:  # signal arcs build up
            c.rect(x, y, w, 1, 'L')
    return c


write('f1-radio.svg', 'Pixel F1 race engineer on team radio', [radio(f) for f in range(4)], 0.8)


# ---------- 5. two cars racing wheel to wheel (diary) ----------
CROWD = [(x * 7 + (x * x) % 5) % W for x in range(40)]  # fixed seat pattern, no randomness


def wheel(c, x, y, f):
    """4x4 tyre; the light spot on it turns with frame f."""
    c.spr(x, y, [".KK.", "KKKK", "KKKK", ".KK."])
    c.px(*[(x + 1, y + 1), (x + 2, y + 1), (x + 2, y + 2), (x + 1, y + 2)][f % 4], 'H')


def mini_car(c, x, y, body, trim, helmet, f):
    """23x8 side-view car facing right."""
    c.rect(x, y, 3, 1, body)
    c.rect(x, y + 1, 3, 1, trim)  # rear wing
    c.rect(x + 1, y + 2, 1, 3, 'K')
    c.rect(x + 3, y + 3, 7, 1, body)  # engine cover
    c.rect(x + 3, y + 4, 17, 2, body)  # body
    c.rect(x + 5, y + 5, 13, 1, trim)  # stripe
    c.rect(x + 10, y + 1, 2, 2, helmet)
    c.rect(x + 9, y + 1, 4, 1, 'K')  # helmet + halo
    c.rect(x + 20, y + 5, 2, 1, body)
    c.rect(x + 21, y + 6, 2, 1, trim)  # nose + front wing
    c.rect(x + 3, y + 6, 17, 1, 'K')  # floor
    wheel(c, x + 2, y + 4, f)
    wheel(c, x + 16, y + 4, f)
    c.px(x - 1, y + 2 + f % 2, 'L' if f % 2 else 'R')  # exhaust flicker


def race(f):
    c = Canvas()
    for i, x in enumerate(CROWD):  # grandstand: rows of fans, a camera flash here and there
        c.px(x, 1 + (i % 3) * 3, 'W')
        c.px((x + 3) % W, 2 + (i % 3) * 3, 'H')
    for x, y in [(9, 1), (41, 4), (27, 7), (55, 2)][f % 4:f % 4 + 1]:
        c.px(x, y, 'B')
    for i in range(0, W + 8, 8):  # barrier boards stream past
        c.rect(i - (f * 4) % 8, 10, 4, 2, 'L')
        c.rect(i - (f * 4) % 8 + 4, 10, 4, 2, 'W')
    c.rect(0, 12, W, 1, 'K')
    c.rect(0, 13, W, 19, 'S')  # track
    for i in range(0, W + 8, 8):  # lane dashes
        c.rect(i - (f * 4) % 8, 22, 4, 1, 'W')
    for i in range(0, W + 4, 4):  # kerb
        c.rect(i - (f * 2) % 4, 32, 2, 2, 'R')
        c.rect(i - (f * 2) % 4 + 2, 32, 2, 2, 'B')
    for y, x0, n in [(15, 4, 6), (19, 50, 8), (26, 44, 7), (30, 10, 9)]:  # speed lines
        for i in range(n):
            c.px((x0 + i - f * 4) % W, y, 'W')
    t = 2 * math.pi * f / 8  # the two cars trade places and pull level, then drop back
    mini_car(c, 30 + round(4 * math.sin(t)), 13, 'R', 'B', 'L', f)
    mini_car(c, 24 + round(9 * math.sin(t + math.pi / 2)), 23, 'B', 'L', 'R', f)
    return c


write('f1-race.svg', 'Two pixel F1 cars racing wheel to wheel', [race(f) for f in range(8)], 0.8)
print('ok')
