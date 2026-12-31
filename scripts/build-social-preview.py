"""Render the social card with Pillow. The generated PNG is committed for Pages."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math
import random

S = 2
W, H = 1200, 630
ROOT = Path(__file__).resolve().parents[1]
FONT = Path('/usr/share/fonts/truetype/dejavu')


def font(name, size):
    return ImageFont.truetype(str(FONT / name), round(size*S))


def xy(points):
    return [(round(x*S), round(y*S)) for x, y in points]


def line(draw, points, fill, width=1):
    draw.line(xy(points), fill=fill, width=round(width*S), joint='curve')


def diamond(draw, x, y, r, color, outline=False):
    pts = xy([(x, y-r), (x+r*.68, y), (x, y+r), (x-r*.68, y)])
    if outline:
        draw.line(pts+[pts[0]], fill=color, width=2*S, joint='curve')
    else:
        draw.polygon(pts, fill=color)


def text(draw, pos, value, face, size, color):
    draw.text(xy([pos])[0], value, font=font(face, size), fill=color, anchor='lt')


def card(w, h, accent, layout):
    im = Image.new('RGBA', (w*S, h*S))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, w*S-1, h*S-1), radius=14*S,
                        fill='#19263b', outline=accent, width=2*S)
    # Original geometric artwork suggests the card designs.
    if layout == 'portrait':
        d.polygon(xy([(12, 12), (w*.48, 12), (w*.40, h-12), (12, h-12)]), fill='#28516a')
        diamond(d, w*.25, h*.45, 30, '#77c8e7', True)
        diamond(d, w*.25, h*.45, 17, '#77c8e7')
        x = w*.51
        for i, length in enumerate([w*.40, w*.30, w*.34, w*.24]):
            line(d, [(x, h*.28+i*13), (x+length, h*.28+i*13)],
                 accent if i == 0 else '#8295ab', 3 if i == 0 else 2)
    else:
        d.rectangle((12*S, 12*S, (w-12)*S, round(h*.55*S)), fill='#28516a')
        diamond(d, w*.5, h*.29, 29, '#77c8e7', True)
        for i, length in enumerate([w*.55, w*.76, w*.42]):
            line(d, [(18, h*.67+i*12), (18+length, h*.67+i*12)],
                 accent if i == 0 else '#8295ab', 3 if i == 0 else 2)
    return im


def main():
    im = Image.new('RGB', (W*S, H*S))
    pix = im.load()
    for y in range(H*S):
        for x in range(W*S):
            u, v = x/(W*S), y/(H*S)
            glow = max(0, 1-math.hypot((u-.79)*1.7, (v-.35)*1.1))**2
            pix[x, y] = (int(15+12*glow+5*v), int(22+30*glow+4*v), int(38+39*glow+8*v))
    d = ImageDraw.Draw(im, 'RGBA')
    for x in range(690, 1450, 54):
        line(d, [(x, 0), (x-250, H)], (113, 176, 208, 24))
    for r in (145, 205, 265, 325):
        d.arc(((940-r)*S, (275-r)*S, (940+r)*S, (275+r)*S), 190, 350,
              fill=(132, 197, 223, 37), width=S)
    random.seed(42)
    for _ in range(65):
        x, y = random.randint(18, W-18), random.randint(18, H-18)
        if x < 600 and 130 < y < 500:
            continue
        r = random.choice([1, 1, 2])
        d.ellipse(((x-r)*S, (y-r)*S, (x+r)*S, (y+r)*S), fill=(151, 205, 229, 110))
    d.rounded_rectangle((32*S, 32*S, (W-32)*S, (H-32)*S), radius=20*S,
                        outline=(102, 150, 179, 95), width=S)
    diamond(d, 86, 102, 26, '#7fcdee', True)
    diamond(d, 86, 102, 14, '#7fcdee')
    text(d, (126, 89), 'AETHERCARD', 'DejaVuSans-Bold.ttf', 20, '#a4d9ec')
    text(d, (74, 180), 'Aethercard', 'DejaVuSerif-Bold.ttf', 64, '#f3f1e9')
    line(d, [(76, 270), (530, 270)], '#bc9b60', 2)
    text(d, (76, 304), 'FFXIV character', 'DejaVuSans-Bold.ttf', 35, '#e5edf6')
    text(d, (76, 353), 'card maker', 'DejaVuSans-Bold.ttf', 35, '#e5edf6')
    text(d, (77, 433), 'Design and share your character cards.', 'DejaVuSans.ttf', 19, '#aabbd0')
    text(d, (77, 523), '6 designs  /  4 languages', 'DejaVuSans.ttf', 18, '#83c8e5')
    layers = [(card(320, 180, '#a98b62', 'landscape'), -12, (775, 112)),
              (card(300, 170, '#81c5e4', 'landscape'), 9, (816, 295)),
              (card(176, 252, '#d1ae72', 'portrait'), -5, (705, 245))]
    for layer, angle, (x, y) in layers:
        layer = layer.rotate(angle, Image.Resampling.BICUBIC, expand=True)
        shadow = Image.new('RGBA', layer.size, (0, 0, 0, 0))
        shadow.putalpha(layer.getchannel('A').filter(ImageFilter.GaussianBlur(9*S)).point(lambda a: int(a*.5)))
        im.paste(shadow, (x*S+5*S, y*S+8*S), shadow)
        im.paste(layer, (x*S, y*S), layer)
    out = ROOT / 'public/assets/social-preview-v1.png'
    im.resize((W, H), Image.Resampling.LANCZOS).save(out, optimize=True)
    print(out)


if __name__ == '__main__':
    main()
