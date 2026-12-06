#!/usr/bin/env python3
"""
Blender 4.0+ character asset generator for K-3D-Asset Halmae variants (A, C, D).
Imports Rogue.glb to inherit the exact 41-bone armature/bind space, models
stylized cartoon clothing, hair, shoes, and props with smooth skeletal skinning
and painted textures, and exports lightweight animation-free GLBs:
  - halmae-a.glb  (A 시장 패셔니스타)
  - halmae-c.glb  (C 로큰롤 농사 할매)
  - halmae-d.glb  (D 동네 양장점 할머니)
"""
import math
import os
import random
import tempfile
import bpy
import bmesh
from mathutils import Vector, Matrix, Euler
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
ROGUE_GLB = os.path.join(HERE, "Rogue.glb")
TEX_DIR = tempfile.mkdtemp(prefix="halmae_tex_")


# =============================================================================
# 1. TEXTURE PAINTING HELPERS (PIL)
# =============================================================================

def draw_flower(draw, cx, cy, r, petal_col, center_col, leaf_col, petals=5, angle_off=0.0):
    # Two leaves behind petals
    for s in (-1, 1):
        la = angle_off + s * 0.9 + 0.5
        lx = cx + math.cos(la) * r * 1.15
        ly = cy + math.sin(la) * r * 1.15
        draw.ellipse([lx - r * 0.48, ly - r * 0.28, lx + r * 0.48, ly + r * 0.28], fill=leaf_col)
    for k in range(petals):
        a = angle_off + k * (2 * math.pi / petals)
        px = cx + math.cos(a) * r * 0.62
        py = cy + math.sin(a) * r * 0.62
        pr = r * 0.46
        draw.ellipse([px - pr, py - pr, px + pr, py + pr], fill=petal_col)
    cr = r * 0.30
    draw.ellipse([cx - cr, cy - cr, cx + cr, cy + cr], fill=center_col)


def make_tex_a_windbreaker():
    """1024x1024 windbreaker texture for A (torso U in [0,1] wraps around angle -pi..pi,
    u=0.5 is front center (-Y), u=0/1 is back center (+Y); V=0 is bottom hem, V=1 is neck)."""
    W, H = 1024, 1024
    img = Image.new("RGB", (W, H), "#22b2ac")
    d = ImageDraw.Draw(img)

    teal = "#22b2ac"
    teal_dark = "#188a8c"
    teal_hem = "#1b9798"
    pink = "#ff429e"
    pink_hi = "#ff6cb4"
    pink_sh = "#d6297d"
    white = "#f7f1e6"
    seam = "#166d74"

    # PIL y=0 is top (neck, v=1), y=H is bottom (hem, v=0)
    # Base teal across whole body
    d.rectangle([0, 0, W, H], fill=teal)

    # Back panel seams (u in [0, 0.25] and [0.75, 1.0])
    # Slightly richer teal on back yoke + horizontal mid-back seam matching halmae-a-concept.webp
    d.rectangle([0, int(H * 0.48), int(W * 0.26), int(H * 0.90)], fill="#1fa7a6")
    d.rectangle([int(W * 0.74), int(H * 0.48), W, int(H * 0.90)], fill="#1fa7a6")
    d.line([(0, int(H * 0.48)), (int(W * 0.25), int(H * 0.48))], fill=seam, width=5)
    d.line([(int(W * 0.75), int(H * 0.48)), (W, int(H * 0.48))], fill=seam, width=5)
    # Back vertical panel seams
    for ux in (0.14, 0.86):
        d.line([(int(W * ux), int(H * 0.08)), (int(W * ux), int(H * 0.88))], fill=seam, width=4)

    # FRONT (u in [0.24, 0.76], center u=0.50)
    # 1. Horizontal hot-pink chest band across front (y = 0.44..0.56)
    d.rectangle([int(W * 0.23), int(H * 0.44), int(W * 0.77), int(H * 0.57)], fill=pink)
    d.line([(int(W * 0.23), int(H * 0.44)), (int(W * 0.77), int(H * 0.44))], fill=pink_hi, width=4)
    d.line([(int(W * 0.23), int(H * 0.57)), (int(W * 0.77), int(H * 0.57))], fill=pink_sh, width=5)

    # 2. Diagonal hot-pink V-chevron panels flanking center zipper (upper front)
    # Left of zipper (viewer's left, u < 0.5)
    d.polygon([
        (int(W * 0.435), int(H * 0.00)),
        (int(W * 0.500), int(H * 0.00)),
        (int(W * 0.500), int(H * 0.52)),
        (int(W * 0.375), int(H * 0.52)),
        (int(W * 0.405), int(H * 0.14)),
    ], fill=pink)
    # Right of zipper (viewer's right, u > 0.5)
    d.polygon([
        (int(W * 0.500), int(H * 0.00)),
        (int(W * 0.565), int(H * 0.00)),
        (int(W * 0.595), int(H * 0.14)),
        (int(W * 0.625), int(H * 0.52)),
        (int(W * 0.500), int(H * 0.52)),
    ], fill=pink)

    # Subtle diagonal seam edges between teal chest triangles and pink chevron
    d.line([(int(W * 0.42), int(H * 0.02)), (int(W * 0.375), int(H * 0.45))], fill=seam, width=5)
    d.line([(int(W * 0.58), int(H * 0.02)), (int(W * 0.625), int(H * 0.45))], fill=seam, width=5)

    # 3. White V-neck inner tee visible inside open collar (u=0.43..0.57, y=0..0.34)
    d.polygon([
        (int(W * 0.430), 0),
        (int(W * 0.570), 0),
        (int(W * 0.500), int(H * 0.34)),
    ], fill=white)
    # Crisp pink inner collar edge framing the white V-neck
    d.line([(int(W * 0.430), 0), (int(W * 0.500), int(H * 0.34))], fill=pink_sh, width=8)
    d.line([(int(W * 0.570), 0), (int(W * 0.500), int(H * 0.34))], fill=pink_sh, width=8)

    # 4. Teal center zipper seam from V-bottom down to hem
    d.rectangle([int(W * 0.492), int(H * 0.33), int(W * 0.508), H], fill=teal_dark)
    d.line([(int(W * 0.500), int(H * 0.33)), (int(W * 0.500), H)], fill=seam, width=3)

    # 5. Slanted side welt pockets on lower front teal panel
    for side in (-1, 1):
        x0 = int(W * (0.50 + side * 0.10))
        x1 = int(W * (0.50 + side * 0.20))
        y0 = int(H * 0.64)
        y1 = int(H * 0.80)
        d.line([(x0, y0), (x1, y1)], fill=seam, width=14)
        d.line([(x0, y0 + 6), (x1, y1 + 6)], fill=teal_dark, width=7)

    # 6. Ribbed elastic bottom waistband (y = 0.87..1.0)
    d.rectangle([0, int(H * 0.87), W, H], fill=teal_hem)
    d.line([(0, int(H * 0.87)), (W, int(H * 0.87))], fill=seam, width=6)
    for x in range(0, W, 14):
        d.line([(x, int(H * 0.875)), (x, H)], fill="#157c80", width=3)

    # Subtle fabric soft shading
    img = img.filter(ImageFilter.GaussianBlur(radius=0.6))
    path = os.path.join(TEX_DIR, "tex_a_windbreaker.png")
    img.save(path)
    return path


def make_tex_a_sleeve():
    """512x512 sleeve texture for A:
    V=0 at shoulder, V=1 at wrist; U wraps around sleeve circumference (U=0.5 is back/outer!)."""
    W, H = 512, 512
    img = Image.new("RGB", (W, H), "#ff429e")
    d = ImageDraw.Draw(img)
    teal = "#22b2ac"
    teal_dark = "#167d82"
    pink = "#ff429e"
    pink_sh = "#d6297d"

    # PIL y=0 is wrist (v=1), y=H is shoulder (v=0)
    d.rectangle([0, 0, W, H], fill=pink)
    # Teal shoulder cap (v in [0, 0.26] -> y in [0.74*H, H])
    d.rectangle([0, int(H * 0.74), W, H], fill=teal)
    d.line([(0, int(H * 0.74)), (W, int(H * 0.74))], fill=teal_dark, width=6)

    # Signature teal rectangular/trapezoid patch on back/outer forearm (u in [0.34, 0.66], y in [0.24, 0.56])
    d.polygon([
        (int(W * 0.34), int(H * 0.25)),
        (int(W * 0.66), int(H * 0.25)),
        (int(W * 0.69), int(H * 0.56)),
        (int(W * 0.31), int(H * 0.56)),
    ], fill=teal)
    d.line([
        (int(W * 0.34), int(H * 0.25)), (int(W * 0.66), int(H * 0.25)),
        (int(W * 0.69), int(H * 0.56)), (int(W * 0.31), int(H * 0.56)),
        (int(W * 0.34), int(H * 0.25))
    ], fill=teal_dark, width=4)

    # Subtle pink puff fold lines
    d.line([(0, int(H * 0.16)), (W, int(H * 0.16))], fill=pink_sh, width=4)

    # Ribbed teal wrist cuff (v in [0.87, 1.0] -> y in [0, 0.13*H])
    d.rectangle([0, 0, W, int(H * 0.13)], fill=teal)
    d.line([(0, int(H * 0.13)), (W, int(H * 0.13))], fill=teal_dark, width=5)
    for x in range(0, W, 12):
        d.line([(x, 0), (x, int(H * 0.13))], fill=teal_dark, width=3)

    img = img.filter(ImageFilter.GaussianBlur(radius=0.5))
    path = os.path.join(TEX_DIR, "tex_a_sleeve.png")
    img.save(path)
    return path


def make_tex_a_momppae():
    """1024x1024 vibrant tileable floral momppae pants texture matching halmae-a-concept.webp."""
    S = 1024
    img = Image.new("RGB", (S, S), "#942868")
    d = ImageDraw.Draw(img)

    # Subtle fabric gather striations
    for x in range(0, S, 32):
        d.rectangle([x, 0, x + 12, S], fill="#8a235f")

    rng = random.Random(42)
    petals = ["#c973d4", "#f068aa", "#da79c9", "#f488bd", "#b967cc"]
    centers = ["#ffd64f", "#f7a844", "#ffe375"]
    leaves = ["#6da64a", "#58913d", "#80b857"]

    # Place well-spaced crisp flowers in a jittered grid so they never clump awkwardly
    cols, rows = 6, 6
    cw, ch = S / cols, S / rows
    for gy in range(rows):
        for gx in range(cols):
            cx = (gx + 0.25 + rng.random() * 0.5) * cw
            cy = (gy + 0.25 + rng.random() * 0.5) * ch
            r = 34 + rng.random() * 16
            pcol = petals[(gx + gy * 2) % len(petals)]
            ccol = centers[(gx + gy) % len(centers)]
            lcol = leaves[(gx * 3 + gy) % len(leaves)]
            ang = rng.random() * math.pi * 2
            for ox in (-S, 0, S):
                for oy in (-S, 0, S):
                    draw_flower(d, cx + ox, cy + oy, r, pcol, ccol, lcol, petals=5, angle_off=ang)

    # Tiny secondary filler blossoms & dots
    for _ in range(42):
        cx = rng.random() * S
        cy = rng.random() * S
        r = 10 + rng.random() * 7
        col = rng.choice(["#f5a0cb", "#ffe07d", "#b973d4"])
        for ox in (-S, 0, S):
            for oy in (-S, 0, S):
                d.ellipse([cx + ox - r, cy + oy - r, cx + ox + r, cy + oy + r], fill=col)

    path = os.path.join(TEX_DIR, "tex_a_momppae.png")
    img.save(path)
    return path


def make_tex_c_denim():
    """1024x1024 washed blue denim jacket texture with crisp patches from halmae-c-concept.webp!
    U=0.5 is front center (-Y), U=0/1 is back center (+Y). PIL y=0 is neck, y=H is hem."""
    W, H = 1024, 1024
    img = Image.new("RGB", (W, H), "#567a94")
    d = ImageDraw.Draw(img)

    # Denim twill grain + subtle vertical wash
    for y in range(0, H, 4):
        shade = int(4 * math.sin(y * 0.08))
        col = (86 + shade, 122 + shade, 148 + shade)
        d.line([(0, y), (W, y)], fill=col, width=2)
    # Lighter wash highlight on chest & upper back
    for cx, cy, rx, ry in [(W * 0.34, H * 0.36, 130, 180), (W * 0.66, H * 0.36, 130, 180),
                           (W * 0.05, H * 0.36, 150, 180), (W * 0.95, H * 0.36, 150, 180)]:
        d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill="#6b8ea8")
    img = img.filter(ImageFilter.GaussianBlur(radius=28))
    d = ImageDraw.Draw(img)

    seam = "#375166"
    stitch = "#d9ae6a"
    dark_denim = "#3f5d75"

    # Back yoke horizontal seam & vertical princess seams (u near 0 and 1)
    d.line([(0, int(H * 0.24)), (int(W * 0.26), int(H * 0.24))], fill=seam, width=5)
    d.line([(int(W * 0.74), int(H * 0.24)), (W, int(H * 0.24))], fill=seam, width=5)
    d.line([(0, int(H * 0.252)), (int(W * 0.26), int(H * 0.252))], fill=stitch, width=2)
    d.line([(int(W * 0.74), int(H * 0.252)), (W, int(H * 0.252))], fill=stitch, width=2)

    for ux in (0.11, 0.22, 0.34, 0.66, 0.78, 0.89):
        x = int(W * ux)
        d.line([(x, int(H * 0.16)), (x, int(H * 0.90))], fill=seam, width=4)
        d.line([(x + 5, int(H * 0.16)), (x + 5, int(H * 0.90))], fill=stitch, width=2)

    # Bottom hem waistband + topstitching
    d.rectangle([0, int(H * 0.89), W, H], fill=dark_denim)
    d.line([(0, int(H * 0.89)), (W, int(H * 0.89))], fill=seam, width=5)
    d.line([(0, int(H * 0.905)), (W, int(H * 0.905))], fill=stitch, width=3)

    # Front chest pocket outlines (viewer's left u=0.38, viewer's right u=0.62)
    for ux in (0.375, 0.625):
        px = int(W * ux)
        d.rectangle([px - 44, int(H * 0.38), px + 44, int(H * 0.58)], outline=seam, width=4)
        d.polygon([(px - 46, int(H * 0.37)), (px + 46, int(H * 0.37)),
                   (px + 46, int(H * 0.45)), (px, int(H * 0.48)), (px - 46, int(H * 0.45))],
                  fill="#496a84", outline=seam)
        d.ellipse([px - 9, int(H * 0.435) - 9, px + 9, int(H * 0.435) + 9], fill="#d9ba7c", outline="#7a5e32")

    # ---- EXACT CONCEPT ART PATCHES (halmae-c-concept.webp) — bold & crisp! ----
    # 1. Red Chili Pepper Patch on character's right chest (viewer's left, u ~ 0.37, y ~ 0.25)
    cx, cy = int(W * 0.372), int(H * 0.25)
    d.ellipse([cx - 50, cy - 40, cx + 54, cy + 46], fill="#f7f0dd", outline="#283c4c", width=4)
    d.polygon([
        (cx - 32, cy - 16), (cx - 12, cy - 22), (cx + 14, cy - 4),
        (cx + 38, cy + 16), (cx + 26, cy + 30), (cx - 6, cy + 24), (cx - 30, cy + 6)
    ], fill="#e62d25", outline="#8f1410")
    d.line([(cx - 16, cy - 8), (cx + 16, cy + 14)], fill="#ff846b", width=6)
    d.polygon([(cx - 34, cy - 18), (cx - 16, cy - 32), (cx - 10, cy - 16)], fill="#39a844")

    # 2. Cute Orange Pig Badge below right pocket (u ~ 0.385, y ~ 0.56)
    px, py = int(W * 0.382), int(H * 0.56)
    d.rounded_rectangle([px - 32, py - 24, px + 32, py + 24], radius=12, fill="#f28444", outline="#6e3216", width=4)
    d.ellipse([px - 16, py - 8, px + 10, py + 10], fill="#ffba85")
    d.ellipse([px + 12, py - 8, px + 20, py], fill="#382218")

    # 3. Pink 5-Petal Flower Patch on character's left chest (viewer's right, u ~ 0.628, y ~ 0.25)
    fx, fy = int(W * 0.628), int(H * 0.25)
    d.ellipse([fx - 48, fy - 48, fx + 48, fy + 48], fill="#f7f0dd", outline="#283c4c", width=4)
    for k in range(5):
        a = k * (2 * math.pi / 5) - math.pi / 2
        qx = fx + math.cos(a) * 24
        qy = fy + math.sin(a) * 24
        d.ellipse([qx - 18, qy - 18, qx + 18, qy + 18], fill="#ff62a8", outline="#ad2666", width=3)
    d.ellipse([fx - 14, fy - 14, fx + 14, fy + 14], fill="#ffd94a", outline="#b88414", width=3)

    # 4. Cute Korean Rice Bowl Patch on lower left chest (viewer's right, u ~ 0.635, y ~ 0.68)
    rx, ry = int(W * 0.632), int(H * 0.68)
    d.ellipse([rx - 44, ry - 44, rx + 44, ry + 44], fill="#f7f0dd", outline="#283c4c", width=4)
    d.chord([rx - 28, ry - 30, rx + 28, ry + 16], 180, 360, fill="#ffffff", outline="#b5afa0", width=3)
    d.chord([rx - 30, ry - 14, rx + 30, ry + 34], 0, 180, fill="#4c88bf", outline="#264b70", width=4)
    d.line([(rx - 28, ry + 4), (rx + 28, ry + 4)], fill="#ffffff", width=4)

    path = os.path.join(TEX_DIR, "tex_c_denim.png")
    img.save(path)
    return path


def make_tex_c_apron():
    """1024x1024 olive-charcoal vintage dense floral apron texture matching halmae-c-concept.webp."""
    S = 1024
    img = Image.new("RGB", (S, S), "#4f4d3b")
    d = ImageDraw.Draw(img)

    # Subtle vertical cloth weave
    for x in range(0, S, 16):
        d.line([(x, 0), (x, S)], fill="#474534", width=2)

    rng = random.Random(108)
    petals = ["#f0844d", "#f5c64c", "#f6ebd2", "#e8788f", "#f2a452"]
    centers = ["#f7d659", "#c95b36", "#fff4c9"]
    leaves = ["#788746", "#647338", "#8fa154"]

    cols, rows = 8, 8
    cw, ch = S / cols, S / rows
    for gy in range(rows):
        for gx in range(cols):
            cx = (gx + 0.2 + rng.random() * 0.6) * cw
            cy = (gy + 0.2 + rng.random() * 0.6) * ch
            r = 22 + rng.random() * 14
            pcol = petals[(gx * 3 + gy) % len(petals)]
            ccol = centers[(gx + gy * 2) % len(centers)]
            lcol = leaves[(gx + gy) % len(leaves)]
            ang = rng.random() * math.pi * 2
            for ox in (-S, 0, S):
                for oy in (-S, 0, S):
                    draw_flower(d, cx + ox, cy + oy, r, pcol, ccol, lcol, petals=5, angle_off=ang)

    for _ in range(60):
        cx, cy = rng.random() * S, rng.random() * S
        r = 6 + rng.random() * 5
        col = rng.choice(["#f7d97e", "#f29a72", "#ffffff", "#8ca354"])
        for ox in (-S, 0, S):
            for oy in (-S, 0, S):
                d.ellipse([cx + ox - r, cy + oy - r, cx + ox + r, cy + oy + r], fill=col)

    path = os.path.join(TEX_DIR, "tex_c_apron.png")
    img.save(path)
    return path


def make_tex_c_tosi():
    """512x512 cheerful pink/yellow/green floral arm-warmer (팔토시) texture."""
    S = 512
    img = Image.new("RGB", (S, S), "#d85d7e")
    d = ImageDraw.Draw(img)
    rng = random.Random(77)
    petals = ["#ffcf48", "#fff0cf", "#ff8c73", "#56c4b8", "#f7a4be"]
    centers = ["#eb6534", "#ffd94a", "#c9385b"]
    leaves = ["#5fa34b", "#4b8c3b", "#78ba5f"]
    cols, rows = 5, 5
    cw, ch = S / cols, S / rows
    for gy in range(rows):
        for gx in range(cols):
            cx = (gx + 0.25 + rng.random() * 0.5) * cw
            cy = (gy + 0.25 + rng.random() * 0.5) * ch
            r = 22 + rng.random() * 11
            for ox in (-S, 0, S):
                for oy in (-S, 0, S):
                    draw_flower(d, cx + ox, cy + oy, r,
                                petals[(gx + gy * 2) % len(petals)],
                                centers[(gx + gy) % len(centers)],
                                leaves[(gx + gy) % len(leaves)],
                                petals=5, angle_off=rng.random() * 6.28)
    path = os.path.join(TEX_DIR, "tex_c_tosi.png")
    img.save(path)
    return path


def make_tex_c_straw():
    """512x512 concentric woven straw texture."""
    S = 512
    img = Image.new("RGB", (S, S), "#e8c474")
    d = ImageDraw.Draw(img)
    for y in range(0, S, 10):
        c1 = "#e4bc68" if (y // 10) % 2 == 0 else "#f0d086"
        d.rectangle([0, y, S, y + 10], fill=c1)
        d.line([(0, y), (S, y)], fill="#c29546", width=2)
        for x in range((y // 10 % 2) * 10, S, 20):
            d.line([(x, y), (x + 8, y + 9)], fill="#cfa352", width=2)
    path = os.path.join(TEX_DIR, "tex_c_straw.png")
    img.save(path)
    return path


def make_tex_c_bandana():
    """512x512 red paisley bandana texture."""
    S = 512
    img = Image.new("RGB", (S, S), "#b82d29")
    d = ImageDraw.Draw(img)
    d.line([(0, 26), (S, 26)], fill="#f6e7dc", width=6)
    d.line([(0, S - 26), (S, S - 26)], fill="#f6e7dc", width=6)
    for x in range(16, S, 64):
        for y in range(64, S - 48, 80):
            ox = x + ((y // 80) % 2) * 32
            d.ellipse([ox - 12, y - 16, ox + 12, y + 16], outline="#f6e7dc", width=3)
            d.ellipse([ox - 5, y - 4, ox + 5, y + 6], fill="#f6e7dc")
            d.ellipse([ox + 22, y - 3, ox + 28, y + 3], fill="#f6e7dc")
    path = os.path.join(TEX_DIR, "tex_c_bandana.png")
    img.save(path)
    return path


def make_tex_d_cardigan():
    """1024x1024 rich wine-burgundy knit cardigan texture matching tailor-D.webp."""
    W, H = 1024, 1024
    col_img = Image.new("RGB", (W, H), "#8d294a")
    dc = ImageDraw.Draw(col_img)

    wales = 40
    rows = 48
    cw = W / wales
    rh = H / rows
    for c in range(wales):
        x = c * cw
        cable = (c % 4 in (1, 2))
        if cable:
            dc.rectangle([x, 0, x + cw, H], fill="#962e50")
        else:
            dc.rectangle([x, 0, x + cw * 0.3, H], fill="#7a203e")
        for r in range(rows):
            y = r * rh
            dc.line([(x + 3, y + 2), (x + cw * 0.5, y + rh - 2), (x + cw - 3, y + 2)],
                    fill="#6b1a35", width=3)
            dc.line([(x + 3, y + 1), (x + cw * 0.5, y + rh - 4), (x + cw - 3, y + 1)],
                    fill="#ab3f62", width=2)

    hem_y = int(H * 0.85)
    dc.rectangle([0, hem_y, W, H], fill="#7c2240")
    dc.line([(0, hem_y), (W, hem_y)], fill="#59152b", width=5)
    for x in range(0, W, 16):
        dc.rectangle([x, hem_y + 3, x + 6, H], fill="#5e172e")
        dc.rectangle([x + 7, hem_y + 3, x + 13, H], fill="#9c3556")

    col_img = col_img.filter(ImageFilter.GaussianBlur(radius=0.5))
    path = os.path.join(TEX_DIR, "tex_d_cardigan.png")
    col_img.save(path)
    return path


def make_tex_d_rib():
    """256x256 vertical ribbed burgundy knit for cuffs & button plackets."""
    S = 256
    img = Image.new("RGB", (S, S), "#7d2341")
    d = ImageDraw.Draw(img)
    for x in range(0, S, 16):
        d.rectangle([x, 0, x + 6, S], fill="#5c162d")
        d.rectangle([x + 7, 0, x + 13, S], fill="#9e3658")
    path = os.path.join(TEX_DIR, "tex_d_rib.png")
    img.save(path)
    return path


def make_tex_d_tape():
    """1024x128 crisp mint measuring tape with cm tick marks."""
    W, H = 1024, 128
    img = Image.new("RGB", (W, H), "#8fd2b8")
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, W, 7], fill="#76ba9f")
    d.rectangle([0, H - 7, W, H], fill="#76ba9f")
    step = 16
    for i in range(W // step):
        x = i * step + 4
        cm = (i % 5 == 0)
        ln = 42 if cm else 22
        w = 4 if cm else 2
        d.rectangle([x, 7, x + w, 7 + ln], fill="#245746")
        d.rectangle([x, H - 7 - int(ln * 0.6), x + w, H - 7], fill="#245746")
    path = os.path.join(TEX_DIR, "tex_d_tape.png")
    img.save(path)
    return path


def make_tex_d_gingham():
    """256x256 crisp red-and-cream gingham check for tailor D pincushion."""
    S = 256
    img = Image.new("RGB", (S, S), "#faf0de")
    d = ImageDraw.Draw(img)
    cell = 16
    for x in range(0, S, cell * 2):
        d.rectangle([x, 0, x + cell, S], fill="#eb736a")
    for y in range(0, S, cell * 2):
        d.rectangle([0, y, S, y + cell], fill="#eb736a")
    for x in range(0, S, cell * 2):
        for y in range(0, S, cell * 2):
            d.rectangle([x, y, x + cell, y + cell], fill="#c82d2a")
    path = os.path.join(TEX_DIR, "tex_d_gingham.png")
    img.save(path)
    return path


def make_tex_d_hair():
    """512x512 calm combed warm-grey/silver-taupe hair bands matching tailor-angles.webp."""
    W, H = 512, 512
    img = Image.new("RGB", (W, H), "#857c7a")
    d = ImageDraw.Draw(img)
    for y in range(H):
        t = y / H
        band = math.sin(t * math.pi * 10.0)
        hi = 0.5 + 0.5 * band
        r = int(116 + hi * 42)
        g = int(109 + hi * 40)
        b = int(107 + hi * 38)
        d.line([(0, y), (W, y)], fill=(r, g, b))
    path = os.path.join(TEX_DIR, "tex_d_hair.png")
    img.save(path)
    return path


# =============================================================================
# 2. BLENDER SCENE, MATERIAL & SKINNING UTILITIES
# =============================================================================

def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_rgba(h):
    h = h.lstrip("#")
    r = srgb_to_linear(int(h[0:2], 16) / 255.0)
    g = srgb_to_linear(int(h[2:4], 16) / 255.0)
    b = srgb_to_linear(int(h[4:6], 16) / 255.0)
    return (r, g, b, 1.0)


def make_material(name, color_hex="#ffffff", roughness=0.82, metallic=0.0, tex_path=None, double_sided=False):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    mat.use_backface_culling = not double_sided
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = 0.25 if metallic == 0 else 0.5
    if tex_path:
        img = bpy.data.images.load(tex_path, check_existing=True)
        img.pack()
        tex = nt.nodes.new("ShaderNodeTexImage")
        tex.image = img
        nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    else:
        bsdf.inputs["Base Color"].default_value = hex_rgba(color_hex)
    return mat


def make_vcol_material(name, roughness=0.86, metallic=0.0, attr_name="Col"):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = 0.20
    vc = nt.nodes.new("ShaderNodeAttribute")
    vc.attribute_name = attr_name
    nt.links.new(vc.outputs["Color"], bsdf.inputs["Base Color"])
    return mat


def apply_bmesh_vcol(bm, mesh, attr_name="Col"):
    """Writes bmesh loop float_color layer cleanly into Blender 4.0 mesh.color_attributes so glTF exports COLOR_0."""
    bm.to_mesh(mesh)
    col_layer = bm.loops.layers.float_color.get(attr_name) or bm.loops.layers.color.get(attr_name)
    if col_layer is not None:
        ca = mesh.color_attributes.get(attr_name)
        if ca is None:
            ca = mesh.color_attributes.new(name=attr_name, type="FLOAT_COLOR", domain="CORNER")
        mesh.color_attributes.active_color_index = list(mesh.color_attributes).index(ca)
        mesh.color_attributes.render_color_index = mesh.color_attributes.active_color_index
        idx = 0
        for f in bm.faces:
            for loop in f.loops:
                ca.data[idx].color = loop[col_layer]
                idx += 1


def load_rogue_rig():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=ROGUE_GLB)
    rig = bpy.data.objects.get("Rig")
    assert rig is not None and rig.type == "ARMATURE", "Rig armature not found in Rogue.glb"
    for obj in list(bpy.data.objects):
        if obj != rig:
            bpy.data.objects.remove(obj, do_unlink=True)
    for act in list(bpy.data.actions):
        bpy.data.actions.remove(act)
    for pb in rig.pose.bones:
        pb.location = (0, 0, 0)
        pb.rotation_quaternion = (1, 0, 0, 0)
        pb.rotation_euler = (0, 0, 0)
        pb.scale = (1, 1, 1)
    return rig


def smoothstep(edge0, edge1, x):
    t = max(0.0, min(1.0, (x - edge0) / (edge1 - edge0)))
    return t * t * (3.0 - 2.0 * t)


def bind_to_rig(obj, rig, weight_fn):
    """Binds a mesh object to the Rogue armature using an analytic smooth weight function."""
    obj.parent = rig
    mod = obj.modifiers.new(name="Armature", type="ARMATURE")
    mod.object = rig

    vgroups = {}
    def get_vg(name):
        if name not in vgroups:
            vgroups[name] = obj.vertex_groups.new(name=name)
        return vgroups[name]

    for v in obj.data.vertices:
        weights = weight_fn(v.co)
        total = sum(w for _, w in weights if w > 1e-5)
        if total <= 1e-5:
            get_vg("hips").add([v.index], 1.0, "REPLACE")
        else:
            for bname, w in weights:
                if w > 1e-5:
                    get_vg(bname).add([v.index], w / total, "REPLACE")


def torso_weights(co):
    """Smooth weights for torso garments spanning hips (z=0.45) -> spine (z=0.72) -> chest (z=1.05)."""
    z = co.z
    w_hips = 1.0 - smoothstep(0.49, 0.68, z)
    w_chest = smoothstep(0.78, 1.02, z)
    w_spine = max(0.0, 1.0 - w_hips - w_chest)
    return [("hips", w_hips), ("spine", w_spine), ("chest", w_chest)]


def sleeve_weights(side):
    """Smooth weights for an arm sleeve spanning chest -> upperarm -> lowerarm -> wrist."""
    def fn(co):
        ax = co.x * side
        w_chest = 1.0 - smoothstep(0.22, 0.36, ax)
        w_lower = smoothstep(0.39, 0.52, ax)
        w_wrist = smoothstep(0.67, 0.74, ax)
        w_upper = max(0.0, (1.0 - w_chest) * (1.0 - w_lower))
        w_lo = max(0.0, w_lower * (1.0 - w_wrist))
        s = "l" if side > 0 else "r"
        return [("chest", w_chest), (f"upperarm.{s}", w_upper),
                (f"lowerarm.{s}", w_lo), (f"wrist.{s}", w_wrist)]
    return fn


def pants_weights(co):
    """Smooth weights for continuous balloon/tailored pants spanning hips -> upperleg -> lowerleg."""
    z = co.z
    w_hips = smoothstep(0.37, 0.50, z)
    crotch = 1.0 - smoothstep(0.02, 0.09, abs(co.x))
    w_hips = max(w_hips, crotch * smoothstep(0.28, 0.38, z))
    w_leg = 1.0 - w_hips
    s = "l" if co.x >= 0 else "r"
    w_lower = smoothstep(0.345, 0.235, z)
    w_upper = 1.0 - w_lower
    return [("hips", w_hips), (f"upperleg.{s}", w_leg * w_upper), (f"lowerleg.{s}", w_leg * w_lower)]


def set_smooth(obj, smooth=True):
    for p in obj.data.polygons:
        p.use_smooth = smooth


def create_loft_mesh(name, rings, uvs=None, closed_u=True, cap_bottom=False, cap_top=False,
                     mat=None, smooth=True, flip=False):
    """Builds a clean quad mesh from a list of vertex rings (each ring = list of Vector(x,y,z))."""
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    rows = len(rings)
    cols = len(rings[0])
    verts = [[bm.verts.new(p) for p in ring] for ring in rings]

    n_cols = cols if closed_u else cols - 1
    for r in range(rows - 1):
        for c in range(n_cols):
            cn = (c + 1) % cols
            v00 = verts[r][c]
            v01 = verts[r][cn]
            v11 = verts[r + 1][cn]
            v10 = verts[r + 1][c]
            fverts = (v00, v10, v11, v01) if flip else (v00, v01, v11, v10)
            try:
                face = bm.faces.new(fverts)
            except ValueError:
                continue
            face.smooth = smooth
            u0 = c / float(cols if closed_u else max(1, cols - 1))
            u1 = (c + 1) / float(cols if closed_u else max(1, cols - 1))
            v0 = r / float(max(1, rows - 1))
            v1 = (r + 1) / float(max(1, rows - 1))
            if uvs is not None:
                uv00 = uvs[r][c]
                uv01 = uvs[r][cn] if c + 1 < cols else (uvs[r][c][0] + (1.0 / cols), uvs[r][c][1])
                uv11 = uvs[r + 1][cn] if c + 1 < cols else (uvs[r + 1][c][0] + (1.0 / cols), uvs[r + 1][c][1])
                uv10 = uvs[r + 1][c]
            else:
                uv00, uv01, uv11, uv10 = (u0, v0), (u1, v0), (u1, v1), (u0, v1)
            fuvs = (uv00, uv10, uv11, uv01) if flip else (uv00, uv01, uv11, uv10)
            for loop, uv in zip(face.loops, fuvs):
                loop[uv_layer].uv = uv

    if cap_bottom and closed_u:
        center = sum(rings[0], Vector((0, 0, 0))) / cols
        cv = bm.verts.new(center)
        for c in range(cols):
            cn = (c + 1) % cols
            fverts = (cv, verts[0][c], verts[0][cn]) if flip else (cv, verts[0][cn], verts[0][c])
            try:
                face = bm.faces.new(fverts)
                face.smooth = smooth
                for loop in face.loops:
                    loop[uv_layer].uv = (0.5, 0.02)
            except ValueError:
                pass

    if cap_top and closed_u:
        center = sum(rings[-1], Vector((0, 0, 0))) / cols
        cv = bm.verts.new(center)
        for c in range(cols):
            cn = (c + 1) % cols
            fverts = (cv, verts[-1][cn], verts[-1][c]) if flip else (cv, verts[-1][c], verts[-1][cn])
            try:
                face = bm.faces.new(fverts)
                face.smooth = smooth
                for loop in face.loops:
                    loop[uv_layer].uv = (0.5, 0.98)
            except ValueError:
                pass

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    if mat:
        obj.data.materials.append(mat)
    return obj


def join_objects(objs, name):
    """Joins a list of mesh objects into a single clean mesh object."""
    objs = [o for o in objs if o is not None]
    if not objs:
        return None
    if len(objs) == 1:
        objs[0].name = name
        return objs[0]
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    res = bpy.context.view_layer.objects.active
    res.name = name
    return res


def add_uv_sphere(name, loc, scale, segs=16, rings=10, mat=None, smooth=True, uv_scale=(1.0, 1.0)):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=1.0)
    uv_l = bm.loops.layers.uv.new("UVMap")
    for f in bm.faces:
        f.smooth = smooth
        for loop in f.loops:
            p = loop.vert.co
            u = (0.5 + math.atan2(p.y, p.x) / (2.0 * math.pi)) * uv_scale[0]
            v = (0.5 + math.asin(max(-1.0, min(1.0, p.z))) / math.pi) * uv_scale[1]
            loop[uv_l].uv = (u, v)
    for v in bm.verts:
        v.co.x = v.co.x * scale[0] + loc[0]
        v.co.y = v.co.y * scale[1] + loc[1]
        v.co.z = v.co.z * scale[2] + loc[2]
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    if mat:
        obj.data.materials.append(mat)
    return obj


def add_tube(name, points, radius, segs=8, mat=None, smooth=True, cap=True):
    """Builds a smooth 3D tube along a list of Vector points."""
    rings = []
    n = len(points)
    for i, p in enumerate(points):
        prev_p = points[max(0, i - 1)]
        next_p = points[min(n - 1, i + 1)]
        tang = (next_p - prev_p)
        if tang.length < 1e-6:
            tang = Vector((0, 0, 1))
        tang.normalize()
        ref = Vector((0, 0, 1)) if abs(tang.z) < 0.9 else Vector((1, 0, 0))
        side = tang.cross(ref).normalized()
        up = side.cross(tang).normalized()
        r = radius(i / max(1, n - 1)) if callable(radius) else radius
        ring = []
        for s in range(segs):
            a = 2 * math.pi * s / segs
            ring.append(p + (side * math.cos(a) + up * math.sin(a)) * r)
        rings.append(ring)
    return create_loft_mesh(name, rings, closed_u=True, cap_bottom=cap, cap_top=cap, mat=mat, smooth=smooth)


# =============================================================================
# 3. VARIANT A: 시장 패셔니스타 (halmae-a-concept.webp)
# =============================================================================

def build_a_hair(rig):
    """Sculpted cartoon spiral-coil perm halo with silver-grey highlight streaks!
    Built in world/armature space around head origin (0, 0, 1.241), skinned 100% to 'head'."""
    HEAD_Z = 1.241
    bm = bmesh.new()
    col_layer = bm.loops.layers.float_color.new("Col")

    # Palette (linear RGB — rich dark charcoal-brown with natural silvery-grey highlight streaks!)
    c_dark = hex_rgba("#211b1e")
    c_base = hex_rgba("#3b3438")
    c_mid = hex_rgba("#585056")
    c_silver_dk = hex_rgba("#5a565d")
    c_silver_hi = hex_rgba("#9c98a1")

    def lerp_col(a, b, t):
        t = max(0.0, min(1.0, t))
        return tuple(a[i] + (b[i] - a[i]) * t for i in range(4))

    center = Vector((0.0, 0.055, HEAD_Z + 0.505))
    rx, ry, rz = 0.545, 0.515, 0.425

    def hairline_polar(angle):
        a = math.atan2(math.sin(angle), math.cos(angle))
        front = max(0.0, math.cos(a))
        temple = abs(math.sin(a)) ** 8
        temple_dip = 0.16 * (front ** 0.45) * (math.sin(a) ** 2)
        hem_z = 0.145 + 0.415 * (front ** 0.55) + 0.180 * temple - temple_dip
        return math.acos(max(-0.96, min(0.96, (hem_z - 0.505) / rz)))

    def dome_pos(ang, pol, u):
        sp, cp = math.sin(pol), math.cos(pol)
        horiz = sp if pol <= math.pi * 0.5 else max(sp, 0.90 - 0.12 * smoothstep(math.pi * 0.5, 2.6, pol))
        x = math.sin(ang) * horiz
        y = -math.cos(ang) * horiz
        z = cp
        nape = smoothstep(0.0, 0.75, y) * smoothstep(0.55, 1.0, u)
        behind_ear = smoothstep(-0.15, 0.15, y) * (1.0 - smoothstep(0.35, 0.78, y)) * smoothstep(0.55, 1.0, u)
        drop = nape * 0.105 + behind_ear * 0.140
        return Vector((rx * x, center.y + ry * y, center.z + rz * z - drop)), x, y, z

    u_segs, v_rows = 40, 14
    dome_verts = []
    for r in range(v_rows + 2):
        u = min(1.0, max(0.02, r / v_rows))
        ring = []
        for s in range(u_segs):
            ang = 2 * math.pi * s / u_segs
            hem = hairline_polar(ang)
            pol = u * hem
            pt, x, y, z = dome_pos(ang, pol, u)
            if r > v_rows:
                pt.x *= 0.78
                pt.y = center.y + (pt.y - center.y) * 0.78
                pt.z -= 0.04
            ring.append(bm.verts.new(pt))
        dome_verts.append(ring)

    for r in range(len(dome_verts) - 1):
        for s in range(u_segs):
            sn = (s + 1) % u_segs
            f = bm.faces.new((dome_verts[r][s], dome_verts[r][sn], dome_verts[r + 1][sn], dome_verts[r + 1][s]))
            f.smooth = True
            for loop in f.loops:
                loop[col_layer] = c_dark

    under_v = bm.verts.new((0.0, center.y, HEAD_Z + 0.34))
    for s in range(u_segs):
        sn = (s + 1) % u_segs
        f = bm.faces.new((dome_verts[-1][sn], dome_verts[-1][s], under_v))
        f.smooth = True
        for loop in f.loops:
            loop[col_layer] = c_dark

    # Sculpted 3D Spiral-Curl Rosettes arranged in crisp cartoon halo rings!
    bands = [
        (0.04, 1, 0.146, set()),
        (0.24, 7, 0.140, {1, 4}),
        (0.47, 12, 0.136, {0, 2, 5, 9, 11}),
        (0.71, 16, 0.130, {1, 4, 12, 15}),
        (0.92, 18, 0.116, {2, 14}),
    ]
    c_segs, c_rings = 14, 5
    rng = random.Random(17)

    for b_idx, (u_val, count, radius, silver_set) in enumerate(bands):
        for j in range(count):
            ang = 2 * math.pi * (j + (0.2 if b_idx % 2 == 0 else 0.55)) / count + (0.07 * math.sin(j * 3.7 + b_idx))
            hem = hairline_polar(ang)
            pol = u_val * hem
            hub, nx, ny, nz = dome_pos(ang, pol, u_val)

            normal = Vector((nx / rx, ny / ry, nz / rz)).normalized()
            ref = Vector((0, 0, 1)) if abs(normal.z) < 0.92 else Vector((0, -1, 0))
            tang = normal.cross(ref).normalized()
            bitang = normal.cross(tang).normalized()

            rad = radius * (0.94 + 0.12 * rng.random())
            relief = rad * 0.72
            is_silver = (j in silver_set) and (ny < 0.35)
            phase_off = rng.random() * 6.28
            spiral_dir = 1.0 if (j % 2 == 0) else -1.0

            curl_rings = []
            curl_cols = []
            for rr in range(c_rings + 2):
                buried = rr > c_rings
                frac = 0.76 if rr == c_rings + 1 else (0.0 if rr == c_rings + 2 else rr / c_rings)
                ring_v = []
                ring_c = []
                for k in range(c_segs):
                    th = 2 * math.pi * k / c_segs
                    sp_wave = 0.5 + 0.5 * math.cos(spiral_dir * th - 11.0 * frac + phase_off)
                    sp_sharp = sp_wave ** 2.6
                    dome_h = math.sqrt(max(0.0, 1.0 - frac * frac))
                    groove = frac * dome_h * (sp_sharp - 0.30)
                    out_h = -0.10 if buried else (-0.015 + relief * dome_h + 0.068 * groove)
                    pt = hub + tang * (rad * frac * math.cos(th)) + bitang * (rad * 0.94 * frac * math.sin(th)) + normal * out_h
                    ring_v.append(bm.verts.new(pt))
                    if buried:
                        col = c_dark
                    elif is_silver:
                        # Subtle grey-streaked ridge on dark charcoal curl (matches halmae-a-concept.webp!)
                        col = lerp_col(c_dark, c_silver_dk, 0.40 + 0.50 * dome_h)
                        streak = sp_sharp * (0.45 + 0.55 * math.sin(th + phase_off) ** 2)
                        col = lerp_col(col, c_silver_hi, streak * (0.35 + 0.65 * dome_h) * min(1.0, frac * 3.0))
                    else:
                        col = lerp_col(c_dark, c_base, 0.45 + 0.55 * dome_h)
                        col = lerp_col(col, c_mid, sp_sharp * (0.28 + 0.72 * dome_h) * min(1.0, frac * 2.8))
                    ring_c.append(col)
                curl_rings.append(ring_v)
                curl_cols.append(ring_c)

            for rr in range(len(curl_rings) - 1):
                for k in range(c_segs):
                    kn = (k + 1) % c_segs
                    f = bm.faces.new((curl_rings[rr][k], curl_rings[rr + 1][k], curl_rings[rr + 1][kn], curl_rings[rr][kn]))
                    f.smooth = True
                    fcols = (curl_cols[rr][k], curl_cols[rr + 1][k], curl_cols[rr + 1][kn], curl_cols[rr][kn])
                    for loop, fc in zip(f.loops, fcols):
                        loop[col_layer] = fc

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("A_Hair")
    apply_bmesh_vcol(bm, mesh, "Col")
    bm.free()
    obj = bpy.data.objects.new("A_Hair", mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(make_vcol_material("Mat_A_Hair", roughness=0.84))
    bind_to_rig(obj, rig, lambda co: [("head", 1.0)])
    return obj


def build_a_windbreaker(rig):
    """Skinned puffy color-blocked windbreaker + standing collar + gold chain for A."""
    tex_torso = make_tex_a_windbreaker()
    tex_sleeve = make_tex_a_sleeve()
    mat_torso = make_material("Mat_A_Windbreaker", tex_path=tex_torso, roughness=0.82)
    mat_sleeve = make_material("Mat_A_Sleeve", tex_path=tex_sleeve, roughness=0.82)
    mat_pink = make_material("Mat_A_CollarPink", "#ff429e", roughness=0.80, double_sided=True)
    mat_teal = make_material("Mat_A_CollarTeal", "#1faea8", roughness=0.80, double_sided=True)
    mat_gold = make_material("Mat_A_Gold", "#e8b63a", roughness=0.30, metallic=0.68)
    mat_zip = make_material("Mat_A_Zipper", "#177d82", roughness=0.55, metallic=0.25)

    # 1. Torso shell with cinch at ribbed waist & sealed bottom underside!
    # Profile: (z, rx, ry_front, ry_back)
    profile = [
        (0.455, 0.300, 0.250, 0.240),  # inner tucked bottom rim (seals underside!)
        (0.468, 0.398, 0.340, 0.320),  # ribbed hem bottom
        (0.545, 0.418, 0.365, 0.345),  # ribbed hem top
        (0.610, 0.478, 0.412, 0.388),  # bloused windbreaker belly puff!
        (0.750, 0.470, 0.405, 0.380),
        (0.900, 0.445, 0.380, 0.362),
        (1.040, 0.408, 0.345, 0.335),
        (1.135, 0.338, 0.292, 0.290),
        (1.195, 0.245, 0.225, 0.225),
        (1.230, 0.175, 0.170, 0.170),  # neck opening
    ]
    segs = 44
    rings = []
    uvs = []
    z_min, z_max = 0.468, 1.230
    for r_idx, (z, rx, ryf, ryb) in enumerate(profile):
        ring = []
        uv_row = []
        v = max(0.0, min(1.0, (z - z_min) / (z_max - z_min)))
        for s in range(segs):
            # s=0 -> u=0 (back +Y), s=segs/2 -> u=0.5 (front -Y)
            u = s / float(segs)
            ang = (u - 0.5) * 2.0 * math.pi  # ang=0 at front (-Y)
            sx = math.sin(ang)
            cy = -math.cos(ang)  # -1 at front, +1 at back
            ry = ryf if cy < 0 else ryb
            # Gentle windbreaker fabric blousing fold above waistband
            puff = 0.015 * math.cos(6 * ang + 0.4) * math.exp(-((z - 0.61) ** 2) / 0.010)
            x = (rx + puff) * sx
            y = 0.020 + (ry + puff) * cy
            ring.append(Vector((x, y, z)))
            uv_row.append((u, v))
        rings.append(ring)
        uvs.append(uv_row)

    torso = create_loft_mesh("A_Windbreaker_Torso", rings, uvs=uvs, closed_u=True,
                             cap_bottom=True, cap_top=True, mat=mat_torso, smooth=True)
    bind_to_rig(torso, rig, torso_weights)

    # 2. Sculpted Standing V-Open Collar (bright pink inside, teal outside, thick lip!)
    col_rings = []
    c_steps = 28
    # Arc from front-left (+0.28 rad) around back to front-right (-0.28 rad)
    for row_z, dr, dz_front in [(1.170, 0.010, -0.10), (1.225, 0.028, -0.05),
                                (1.290, 0.056, 0.00), (1.298, 0.042, 0.00),
                                (1.225, 0.008, -0.04), (1.170, -0.004, -0.09)]:
        ring = []
        for i in range(c_steps + 1):
            t = i / c_steps
            ang = -0.26 - t * (2 * math.pi - 0.52)  # sweeps around back from right lapel to left lapel
            sx = math.sin(ang)
            cy = -math.cos(ang)
            front_w = max(0.0, -cy)
            z_cur = row_z + dz_front * (front_w ** 1.6)
            r_base = 0.215 if z_cur > 1.20 else 0.265
            rad = r_base + dr + 0.035 * front_w
            ring.append(Vector((rad * sx, 0.025 + rad * 0.94 * cy, z_cur)))
        col_rings.append(ring)
    # Outer faces teal, inner faces pink -> make collar pink with teal outer trim!
    collar = create_loft_mesh("A_Collar", col_rings, closed_u=False, mat=mat_pink, smooth=True)
    # Add teal outer standing collar rim & lapel piping
    rim_pts = [col_rings[2][i] + Vector((0, 0, 0.005)) for i in range(c_steps + 1)]
    rim_tube = add_tube("A_CollarRim", rim_pts, 0.015, segs=8, mat=mat_teal, smooth=True)
    # Center zipper pull tab
    zpull = add_uv_sphere("A_ZipPull", (0.015, -0.365, 0.945), (0.016, 0.014, 0.034), segs=10, rings=8, mat=mat_zip)
    # 3. Chunky 3D Gold Chain Necklace resting on white V-neck!
    chain_parts = []
    for i in range(15):
        t = i / 14.0
        ang = (-0.65 + 1.30 * t)
        z_c = 1.185 - 0.115 * math.sin(math.pi * t)
        rx_c = 0.255 + 0.08 * math.sin(math.pi * t)
        ry_c = 0.235 + 0.10 * math.sin(math.pi * t)
        pt = Vector((rx_c * math.sin(ang), 0.015 - ry_c * math.cos(ang), z_c))
        bm = bmesh.new()
        bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=6, radius=1.0)
        # Sculpt flattened oval chain link
        rot = Euler((0.35, 0.45 * (t - 0.5), ang + (0.5 if i % 2 else -0.5))).to_matrix()
        for v in bm.verts:
            lv = Vector((v.co.x * 0.024, v.co.y * 0.013, v.co.z * 0.016))
            v.co = pt + rot @ lv
        for f in bm.faces:
            f.smooth = True
        m = bpy.data.meshes.new(f"link_{i}")
        bm.to_mesh(m)
        bm.free()
        o = bpy.data.objects.new(f"link_{i}", m)
        bpy.context.collection.objects.link(o)
        o.data.materials.append(mat_gold)
        chain_parts.append(o)

    collar_all = join_objects([collar, rim_tube, zpull] + chain_parts, "A_Collar_Chain")
    bind_to_rig(collar_all, rig, lambda co: [("chest", 1.0)])

    # 4. Puffy Color-Blocked Windbreaker Sleeves (one per arm, smoothly skinned!)
    sleeves = []
    for side, sname in ((1, "L"), (-1, "R")):
        # Stations along X from shoulder inside torso (0.20) to wrist cuff (0.745)
        stations = [
            (0.200, 0.155, 0.165, 0.00),  # embedded in chest
            (0.295, 0.195, 0.198, 0.14),  # teal shoulder cap
            (0.395, 0.202, 0.205, 0.30),  # upper puffy pink
            (0.515, 0.214, 0.216, 0.52),  # extra puffy bloused windbreaker elbow/forearm!
            (0.625, 0.206, 0.208, 0.72),  # bloused above cuff
            (0.680, 0.172, 0.175, 0.84),  # gather into cuff
            (0.692, 0.138, 0.140, 0.88),  # ribbed teal cuff start
            (0.742, 0.132, 0.134, 0.98),  # ribbed teal cuff end
            (0.744, 0.088, 0.090, 1.00),  # closed cuff lip around wrist!
        ]
        s_segs = 24
        s_rings, s_uvs = [], []
        for ax, ry, rz, v_coord in stations:
            ring, uvr = [], []
            for k in range(s_segs):
                u = k / float(s_segs)
                # u=0.5 -> +Y (back of arm, where the teal elbow patch sits!)
                ang = (u - 0.5) * 2.0 * math.pi  # ang=0 -> +Y
                cy = math.cos(ang)
                cz = math.sin(ang)
                # Slight windbreaker crease
                wr = 1.0 + 0.03 * math.sin(ang * 4 + ax * 8) * (0.25 < v_coord < 0.82)
                ring.append(Vector((side * ax, cy * ry * wr, 1.106 + cz * rz * wr)))
                uvr.append((u, v_coord))
            s_rings.append(ring)
            s_uvs.append(uvr)
        slv = create_loft_mesh(f"A_Sleeve_{sname}", s_rings, uvs=s_uvs, closed_u=True,
                               cap_bottom=True, cap_top=False, mat=mat_sleeve, smooth=True, flip=(side < 0))
        bind_to_rig(slv, rig, sleeve_weights(side))
        sleeves.append(slv)

    return [torso, collar_all] + sleeves


def build_a_pants(rig):
    """Continuous gathered puffy balloon floral momppae pants skinned seamlessly across hips & legs!"""
    tex_pants = make_tex_a_momppae()
    mat_pants = make_material("Mat_A_Momppae", tex_path=tex_pants, roughness=0.88)
    mat_cuff = make_material("Mat_A_AnkleCuff", "#7e2258", roughness=0.86)

    # Full rounded seat/pelvis + two puffy balloon legs that blend smoothly into the seat
    parts = []
    # Seat / hip gather volume
    seat_prof = [
        (0.370, 0.255, 0.215),
        (0.415, 0.345, 0.285),
        (0.485, 0.390, 0.320),
        (0.555, 0.382, 0.312),
        (0.610, 0.340, 0.280),
    ]
    s_segs = 28
    s_rings, s_uvs = [], []
    for r_i, (z, rx, ry) in enumerate(seat_prof):
        ring, uvr = [], []
        for k in range(s_segs):
            u = k / float(s_segs)
            a = u * 2 * math.pi
            pleat = 1.0 + 0.025 * math.cos(a * 8)
            ring.append(Vector((rx * pleat * math.sin(a), 0.015 - ry * pleat * math.cos(a), z)))
            uvr.append((u * 1.4, r_i / 4.0 * 0.5))
        s_rings.append(ring)
        s_uvs.append(uvr)
    seat = create_loft_mesh("A_Pants_Seat", s_rings, uvs=s_uvs, closed_u=True, cap_bottom=True, cap_top=True,
                            mat=mat_pants, smooth=True)
    parts.append(seat)

    # Two puffy gathered balloon momppae legs (zero knee break — one continuous mesh per leg!)
    for side, sname in ((1, "L"), (-1, "R")):
        xc = side * 0.172
        leg_prof = [
            (0.155, 0.118, 0.122),  # ankle cuff base
            (0.195, 0.145, 0.150),  # gathered cinch above cuff
            (0.245, 0.205, 0.210),  # puffy balloon calf!
            (0.325, 0.222, 0.226),  # widest balloon knee/mid-thigh!
            (0.415, 0.216, 0.220),  # full upper thigh
            (0.505, 0.195, 0.200),  # blends cleanly into seat
            (0.565, 0.158, 0.165),
        ]
        l_segs = 24
        l_rings, l_uvs = [], []
        for r_i, (z, rx, ry) in enumerate(leg_prof):
            ring, uvr = [], []
            v = (z - 0.155) / (0.565 - 0.155)
            for k in range(l_segs):
                u = k / float(l_segs)
                a = u * 2 * math.pi
                # Soft momppae fabric gathers
                gather = 1.0 + 0.042 * math.sin(a * 5 + side) * math.sin(v * math.pi)
                # Slightly flatten inner thigh so left & right balloons don't clash sharply
                sx = math.sin(a)
                inner_squash = 0.86 if (sx * side < -0.2) else 1.0
                x = xc + rx * gather * inner_squash * sx
                y = 0.010 - ry * gather * math.cos(a)
                ring.append(Vector((x, y, z)))
                uvr.append((u * 0.95, v * 0.85))
            l_rings.append(ring)
            l_uvs.append(uvr)
        leg = create_loft_mesh(f"A_Pants_Leg_{sname}", l_rings, uvs=l_uvs, closed_u=True,
                               cap_bottom=True, cap_top=True, mat=mat_pants, smooth=True)
        parts.append(leg)

        # Cinched elastic ankle cuff
        cuff_prof = [(0.148, 0.110), (0.160, 0.130), (0.188, 0.132), (0.200, 0.118)]
        c_rings = [[Vector((xc + r * math.sin(2 * math.pi * k / 18),
                            0.010 - r * math.cos(2 * math.pi * k / 18), z))
                    for k in range(18)] for z, r in cuff_prof]
        cuff = create_loft_mesh(f"A_AnkleCuff_{sname}", c_rings, closed_u=True, cap_bottom=True, mat=mat_cuff, smooth=True)
        parts.append(cuff)

    pants = join_objects(parts, "A_Momppae")
    bind_to_rig(pants, rig, pants_weights)
    return pants


def build_a_sneakers(rig):
    """Chunky retro white/teal/purple/coral/yellow dad sneakers matching halmae-a-concept.webp!"""
    mat_outsole = make_material("Mat_A_Outsole", "#453e47", roughness=0.88)
    mat_midsole = make_material("Mat_A_Midsole", "#f5f0e7", roughness=0.72)
    mat_upper = make_material("Mat_A_ShoeUpper", "#eee8df", roughness=0.78)
    mat_teal = make_material("Mat_A_ShoeTeal", "#22b2ac", roughness=0.72)
    mat_purple = make_material("Mat_A_ShoePurple", "#8e4a9e", roughness=0.74)
    mat_coral = make_material("Mat_A_ShoeCoral", "#ee645b", roughness=0.74)
    mat_yellow = make_material("Mat_A_ShoeYellow", "#f0c84b", roughness=0.72)
    mat_lace = make_material("Mat_A_Lace", "#ffffff", roughness=0.85)

    shoes = []
    for side, sname in ((1, "L"), (-1, "R")):
        xc = side * 0.171
        parts = []

        # Helper: rounded shoe footprint ring at height z (grounded strictly at z=0.000!)
        def shoe_ring(z, rx, y_front, y_back, n=24):
            ring = []
            for k in range(n):
                a = 2 * math.pi * k / n
                sx = math.sin(a)
                cy = -math.cos(a)  # -1 is front toe (-Y), +1 is heel (+Y)
                y = (y_front * (-cy)) if cy < 0 else (y_back * cy)
                # Slightly fuller forefoot & rounded toe
                w = rx * (1.02 if cy < -0.2 else 0.94)
                ring.append(Vector((xc + w * sx, y, z)))
            return ring

        # 1. Dark rubber outsole (z = 0.000 .. 0.024)
        out_rings = [shoe_ring(0.000, 0.140, -0.275, 0.132), shoe_ring(0.024, 0.148, -0.285, 0.138)]
        parts.append(create_loft_mesh(f"os_{sname}", out_rings, cap_bottom=True, cap_top=True, mat=mat_outsole))

        # 2. Chunky sculpted white midsole (z = 0.022 .. 0.082)
        mid_rings = [
            shoe_ring(0.022, 0.148, -0.285, 0.138),
            shoe_ring(0.048, 0.156, -0.296, 0.144),
            shoe_ring(0.078, 0.144, -0.278, 0.136),
        ]
        parts.append(create_loft_mesh(f"ms_{sname}", mid_rings, cap_bottom=True, cap_top=True, mat=mat_midsole))

        # 3. White chunky sneaker upper (z = 0.072 .. 0.195)
        up_rings = [
            shoe_ring(0.072, 0.142, -0.274, 0.134),
            shoe_ring(0.115, 0.134, -0.240, 0.128),
            shoe_ring(0.155, 0.118, -0.150, 0.120),
            shoe_ring(0.190, 0.104, -0.095, 0.108),
        ]
        parts.append(create_loft_mesh(f"up_{sname}", up_rings, cap_top=True, mat=mat_upper))

        # 4. Purple heel counter (prominent in back view!)
        parts.append(add_uv_sphere(f"heel_{sname}", (xc, 0.082, 0.118), (0.128, 0.068, 0.056), mat=mat_purple))
        # 5. Yellow collar trim band around ankle
        col_pts = [Vector((xc + 0.108 * math.sin(a), -0.01 + 0.110 * math.cos(a), 0.172))
                   for a in [(-0.7 + 1.4 * i / 12.0) * math.pi for i in range(13)]]
        parts.append(add_tube(f"ycol_{sname}", col_pts, 0.018, segs=8, mat=mat_yellow))

        # 6. Teal side wave accents on both sides of shoe
        for s2 in (-1, 1):
            parts.append(add_uv_sphere(f"teal_{sname}_{s2}", (xc + s2 * 0.124, -0.105, 0.095),
                                       (0.032, 0.095, 0.034), mat=mat_teal))
        # 7. Coral-red padded tongue tab
        parts.append(add_uv_sphere(f"tng_{sname}", (xc, -0.112, 0.188), (0.062, 0.044, 0.042), mat=mat_coral))
        # 8. Crisp white laces across forefoot
        for i in range(3):
            y_l = -0.135 - i * 0.032
            z_l = 0.168 - i * 0.018
            pts = [Vector((xc - 0.062, y_l, z_l - 0.010)), Vector((xc, y_l - 0.012, z_l + 0.008)),
                   Vector((xc + 0.062, y_l, z_l - 0.010))]
            parts.append(add_tube(f"lc_{sname}_{i}", pts, 0.011, segs=6, mat=mat_lace))

        shoe = join_objects(parts, f"A_Shoe_{sname}")
        bname = "foot.l" if side > 0 else "foot.r"
        bind_to_rig(shoe, rig, lambda co, bn=bname: [(bn, 1.0)])
        shoes.append(shoe)
    return shoes


def build_a_fan():
    """Sculpted pleated accordion cream-and-bamboo paper fan for A's nap scene!
    Exported at origin (centered at pivot) so halmae.js positions it cleanly on A's chest."""
    mat_paper = make_material("Mat_A_FanPaper", "#f5e7c6", roughness=0.88, double_sided=True)
    mat_rib = make_material("Mat_A_FanRib", "#a87e4c", roughness=0.72)

    bm = bmesh.new()
    pleats = 16
    r_in, r_out = 0.065, 0.280
    span = math.pi * 0.86
    ring_in, ring_out = [], []
    for i in range(pleats + 1):
        a = -span * 0.5 + span * (i / pleats)
        z_pleat = 0.014 if (i % 2 == 0) else -0.014
        ring_in.append(bm.verts.new((r_in * math.sin(a), z_pleat * 0.4, r_in * math.cos(a))))
        ring_out.append(bm.verts.new((r_out * math.sin(a), z_pleat, r_out * math.cos(a))))
    for i in range(pleats):
        f = bm.faces.new((ring_in[i], ring_out[i], ring_out[i + 1], ring_in[i + 1]))
        f.smooth = False
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    m = bpy.data.meshes.new("fan_paper")
    bm.to_mesh(m)
    bm.free()
    paper = bpy.data.objects.new("fan_paper", m)
    bpy.context.collection.objects.link(paper)
    paper.data.materials.append(mat_paper)

    ribs = []
    for i in (0, pleats // 4, pleats // 2, 3 * pleats // 4, pleats):
        a = -span * 0.5 + span * (i / pleats)
        p0 = Vector((0, 0, -0.02))
        p1 = Vector((r_out * 0.96 * math.sin(a), 0.008 if i % 2 == 0 else -0.008, r_out * 0.96 * math.cos(a)))
        ribs.append(add_tube(f"rib_{i}", [p0, p1], 0.009 if i in (0, pleats) else 0.004, segs=6, mat=mat_rib))

    fan = join_objects([paper] + ribs, "A_PaperFan")
    return fan


# =============================================================================
# 4. VARIANT C: 로큰롤 농사 할매 (halmae-c-concept.webp)
# =============================================================================

def build_c_hair(rig):
    """Fluffy silver-white wavy curls for C!
    Splits cleanly into:
      - C_HairBase (always visible under hat/bandana around temples, forehead curl, ears, nape)
      - C_HairTop  (full silver curly crown revealed when straw hat comes off in nap!)"""
    HEAD_Z = 1.241
    c_sh = hex_rgba("#646875")
    c_mid = hex_rgba("#a4a8b4")
    c_hi = hex_rgba("#dfe1ea")

    def lerp_col(a, b, t):
        t = max(0.0, min(1.0, t))
        return tuple(a[i] + (b[i] - a[i]) * t for i in range(4))

    def build_curl_group(name, curl_specs, include_dome=False):
        bm = bmesh.new()
        col_layer = bm.loops.layers.float_color.new("Col")
        if include_dome:
            center = Vector((0.0, 0.055, HEAD_Z + 0.500))
            rx, ry, rz = 0.515, 0.495, 0.395
            u_segs, v_rows = 36, 12
            dome_v = []
            for r in range(v_rows + 2):
                u = min(1.0, r / v_rows)
                ring = []
                for s in range(u_segs):
                    ang = 2 * math.pi * s / u_segs
                    a = math.atan2(math.sin(ang), math.cos(ang))
                    front = max(0.0, math.cos(a))
                    temple = abs(math.sin(a)) ** 8
                    hem_z = 0.170 + 0.410 * (front ** 0.55) + 0.185 * temple - 0.21 * (front ** 0.45) * (math.sin(a) ** 2)
                    hem = math.acos(max(-0.96, min(0.96, (hem_z - 0.500) / rz)))
                    pol = u * hem
                    sp, cp = math.sin(pol), math.cos(pol)
                    horiz = sp if pol <= math.pi * 0.5 else max(sp, 0.88 - 0.10 * smoothstep(math.pi * 0.5, 2.6, pol))
                    x, y, z = math.sin(ang) * horiz, -math.cos(ang) * horiz, cp
                    nape = smoothstep(0.0, 0.75, y) * smoothstep(0.55, 1.0, u)
                    drop = nape * 0.11
                    px, py, pz = rx * x, center.y + ry * y, center.z + rz * z - drop
                    if r > v_rows:
                        px *= 0.80
                        py = center.y + (py - center.y) * 0.80
                        pz -= 0.04
                    ring.append(bm.verts.new((px, py, pz)))
                dome_v.append(ring)
            for r in range(len(dome_v) - 1):
                for s in range(u_segs):
                    sn = (s + 1) % u_segs
                    f = bm.faces.new((dome_v[r][s], dome_v[r][sn], dome_v[r + 1][sn], dome_v[r + 1][s]))
                    f.smooth = True
                    for loop in f.loops:
                        loop[col_layer] = c_mid
            uv = bm.verts.new((0.0, center.y, HEAD_Z + 0.34))
            for s in range(u_segs):
                sn = (s + 1) % u_segs
                f = bm.faces.new((dome_v[-1][sn], dome_v[-1][s], uv))
                for loop in f.loops:
                    loop[col_layer] = c_sh

        for (px, py, pz, r_rad, sx, sy, sz) in curl_specs:
            c_bm = bmesh.new()
            bmesh.ops.create_uvsphere(c_bm, u_segments=12, v_segments=8, radius=r_rad)
            for v in c_bm.verts:
                a = math.atan2(v.co.y, v.co.x)
                w = 1.0 + 0.11 * math.sin(a * 3.0 + v.co.z * 14.0)
                v.co.x = px + v.co.x * sx * w
                v.co.y = py + v.co.y * sy * w
                v.co.z = pz + v.co.z * sz * w
            vmap = {}
            for v in c_bm.verts:
                vmap[v.index] = bm.verts.new(v.co)
            for f in c_bm.faces:
                nf = bm.faces.new([vmap[v.index] for v in f.verts])
                nf.smooth = True
                for loop in nf.loops:
                    h_t = smoothstep(HEAD_Z + 0.22, HEAD_Z + 0.86, loop.vert.co.z)
                    out_t = smoothstep(0.32, 0.56, Vector((loop.vert.co.x, loop.vert.co.y - 0.05, 0)).length)
                    col = lerp_col(c_sh, c_mid, 0.30 + 0.70 * max(h_t, out_t))
                    col = lerp_col(col, c_hi, 0.58 * h_t * out_t)
                    loop[col_layer] = col
            c_bm.free()

        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        mesh = bpy.data.meshes.new(name)
        apply_bmesh_vcol(bm, mesh, "Col")
        bm.free()
        obj = bpy.data.objects.new(name, mesh)
        bpy.context.collection.objects.link(obj)
        obj.data.materials.append(make_vcol_material(f"Mat_{name}", roughness=0.82))
        return obj

    # Cute wavy silver curls hugging temples, forehead & nape (tidier than snowball puffs!)
    base_curls = [
        (0.02, -0.440, HEAD_Z + 0.555, 0.072, 1.30, 0.65, 0.72),
        (-0.15, -0.422, HEAD_Z + 0.540, 0.068, 1.15, 0.68, 0.76),
        (0.18, -0.410, HEAD_Z + 0.538, 0.068, 1.15, 0.68, 0.76),
    ]
    for i in range(16):
        ang = 0.52 + (2 * math.pi - 1.04) * (i / 15.0)
        x = math.sin(ang) * 0.468
        y = 0.055 - math.cos(ang) * 0.448
        z = HEAD_Z + (0.43 if abs(x) > 0.35 else 0.31) + 0.03 * math.sin(i * 2.1)
        base_curls.append((x, y, z, 0.106, 0.96, 0.96, 0.90))
    for i in range(9):
        ang = 1.45 + (2 * math.pi - 2.90) * (i / 8.0)
        x = math.sin(ang) * 0.432
        y = 0.062 - math.cos(ang) * 0.425
        z = HEAD_Z + 0.220
        base_curls.append((x, y, z, 0.102, 1.02, 0.92, 0.85))

    hair_base = build_curl_group("C_HairBase", base_curls, include_dome=True)
    bind_to_rig(hair_base, rig, lambda co: [("head", 1.0)])

    top_curls = [(0.0, 0.04, 0.84, 0.155, 1.15, 1.10, 0.85)]
    for ring_r, z_off, cnt, rad in [(0.23, 0.78, 7, 0.135), (0.39, 0.64, 11, 0.125)]:
        for i in range(cnt):
            a = 2 * math.pi * (i + 0.25) / cnt
            top_curls.append((ring_r * math.sin(a), 0.055 - ring_r * math.cos(a), z_off, rad, 1.0, 1.0, 0.88))
    top_curls_world = [(x, y, HEAD_Z + z, r, sx, sy, sz) for (x, y, z, r, sx, sy, sz) in top_curls]
    hair_top = build_curl_group("C_HairTop", top_curls_world, include_dome=False)
    for v in hair_top.data.vertices:
        v.co.z -= HEAD_Z
    return hair_base, hair_top


def build_c_straw_hat():
    """Organic wavy woven straw hat with notched brim & sculpted big red back bow (halmae-c-concept.webp)."""
    tex_straw = make_tex_c_straw()
    mat_straw = make_material("Mat_C_Straw", tex_path=tex_straw, roughness=0.86, double_sided=True)
    mat_band = make_material("Mat_C_HatBand", "#c8352d", roughness=0.72)

    segs = 44
    brim_prof = [
        (0.47, 0.040, 0.00),
        (0.58, 0.018, 0.25),
        (0.73, -0.032, 0.55),
        (0.86, -0.082, 0.85),
        (0.90, -0.095, 0.98),
        (0.88, -0.112, 1.00),
        (0.70, -0.058, 0.55),
        (0.49, 0.010, 0.00),
    ]
    b_rings, b_uvs = [], []
    for r_rad, z_base, v_uv in brim_prof:
        ring, uvr = [], []
        for s in range(segs):
            u = s / float(segs)
            a = u * 2 * math.pi
            wave = 0.038 * (r_rad ** 2) * math.sin(2 * a + 0.5)
            notch = -0.055 * math.exp(-((a - 2.35) ** 2) / 0.008) * smoothstep(0.65, 0.90, r_rad)
            rr = r_rad + notch
            ring.append(Vector((rr * math.sin(a), -rr * math.cos(a), z_base + wave)))
            uvr.append((u * 3.0, v_uv * 0.8))
        b_rings.append(ring)
        b_uvs.append(uvr)
    brim = create_loft_mesh("hat_brim", b_rings, uvs=b_uvs, closed_u=True, mat=mat_straw, smooth=True)

    crown_prof = [
        (0.538, -0.010, 0.00),
        (0.525, 0.120, 0.24),
        (0.488, 0.250, 0.48),
        (0.418, 0.355, 0.70),
        (0.292, 0.430, 0.86),
        (0.132, 0.470, 0.96),
        (0.015, 0.480, 1.00),
    ]
    c_rings, c_uvs = [], []
    for r_rad, z_c, v_uv in crown_prof:
        ring, uvr = [], []
        for s in range(32):
            u = s / 32.0
            a = u * 2 * math.pi
            ring.append(Vector((r_rad * math.sin(a), -r_rad * math.cos(a), z_c)))
            uvr.append((u * 2.5, v_uv))
        c_rings.append(ring)
        c_uvs.append(uvr)
    crown = create_loft_mesh("hat_crown", c_rings, uvs=c_uvs, closed_u=True, cap_top=True, mat=mat_straw, smooth=True)

    band_prof = [(0.550, 0.015), (0.546, 0.068), (0.532, 0.145), (0.518, 0.162)]
    band_rings = [[Vector((r * math.sin(2 * math.pi * s / 32), -r * math.cos(2 * math.pi * s / 32), z))
                   for s in range(32)] for r, z in band_prof]
    band = create_loft_mesh("hat_band", band_rings, closed_u=True, mat=mat_band, smooth=True)

    bow_parts = [brim, crown, band]
    bow_parts.append(add_uv_sphere("bow_knot", (0.0, 0.555, 0.095), (0.075, 0.055, 0.070), mat=mat_band))
    for sd in (-1, 1):
        lp = add_uv_sphere(f"bow_loop_{sd}", (sd * 0.155, 0.568, 0.118), (0.135, 0.048, 0.072), mat=mat_band)
        for v in lp.data.vertices:
            v.co = Vector((0, 0.555, 0.095)) + Euler((0.0, sd * -0.22, -sd * 0.25)).to_matrix() @ (v.co - Vector((0, 0.555, 0.095)))
        bow_parts.append(lp)
        tl = add_uv_sphere(f"bow_tail_{sd}", (sd * 0.125, 0.615, 0.005), (0.060, 0.024, 0.155), mat=mat_band)
        for v in tl.data.vertices:
            p = v.co - Vector((sd * 0.125, 0.615, 0.005))
            v.co = Vector((sd * 0.125, 0.615, 0.005)) + Euler((-0.42, sd * 0.45, -sd * 0.18)).to_matrix() @ p
        bow_parts.append(tl)

    return join_objects(bow_parts, "C_StrawHat")


def build_c_bandana():
    """Red paisley bandana wrapping forehead + two cute knotted tails behind right ear/nape!"""
    tex_band = make_tex_c_bandana()
    mat_band = make_material("Mat_C_Bandana", tex_path=tex_band, roughness=0.80, double_sided=True)
    mat_red = make_material("Mat_C_BandanaTail", "#b82d29", roughness=0.80)

    segs = 26
    b_rings, b_uvs = [], []
    for r_i, (z, rad_x, rad_y) in enumerate([(0.545, 0.468, 0.455), (0.625, 0.482, 0.468), (0.710, 0.458, 0.445)]):
        ring, uvr = [], []
        for s in range(segs + 1):
            t = s / float(segs)
            ang = (-1.75 + 3.50 * t)
            ring.append(Vector((rad_x * math.sin(ang), 0.055 - rad_y * math.cos(ang), z + 0.018 * math.cos(ang))))
            uvr.append((t * 2.0, r_i / 2.0))
        b_rings.append(ring)
        b_uvs.append(uvr)
    band = create_loft_mesh("bandana_wrap", b_rings, uvs=b_uvs, closed_u=False, mat=mat_band, smooth=True)

    # Knotted red bandana tails peeking cleanly behind character's right ear (-X, viewer's left!)
    parts = [band]
    parts.append(add_uv_sphere("band_knot", (-0.495, 0.145, 0.255), (0.058, 0.052, 0.054), mat=mat_red))
    for k, (dx, dz, rot_y) in enumerate([(-0.095, 0.028, 0.22), (-0.075, -0.078, 0.92)]):
        tail = add_uv_sphere(f"band_tail_{k}", (-0.505 + dx, 0.160, 0.245 + dz), (0.115, 0.028, 0.048), mat=mat_red)
        for v in tail.data.vertices:
            p = v.co - Vector((-0.495, 0.145, 0.255))
            v.co = Vector((-0.495, 0.145, 0.255)) + Euler((0.0, rot_y, 0.18)).to_matrix() @ p
        parts.append(tail)

    return join_objects(parts, "C_Bandana")


def build_c_outfit(rig):
    """Skinned washed blue denim jacket with concept patches + floral arm-warmers (팔토시)
    + layered 3D vintage floral apron with front & back bow ties + work pants + red boots."""
    tex_denim = make_tex_c_denim()
    tex_apron = make_tex_c_apron()
    tex_tosi = make_tex_c_tosi()

    mat_denim = make_material("Mat_C_Denim", tex_path=tex_denim, roughness=0.86, double_sided=True)
    mat_denim_solid = make_material("Mat_C_DenimSolid", "#547791", roughness=0.86)
    mat_denim_cuff = make_material("Mat_C_DenimCuff", "#8ea6b5", roughness=0.84)
    mat_apron = make_material("Mat_C_Apron", tex_path=tex_apron, roughness=0.88, double_sided=True)
    mat_tosi = make_material("Mat_C_Tosi", tex_path=tex_tosi, roughness=0.84)
    mat_tie = make_material("Mat_C_ApronTie", "#c49b6c", roughness=0.84)
    mat_tee = make_material("Mat_C_InnerTee", "#ede3ce", roughness=0.88)
    mat_pants = make_material("Mat_C_Pants", "#4d6d71", roughness=0.88)
    mat_pcuff = make_material("Mat_C_PantsCuff", "#8da2a6", roughness=0.86)
    mat_boot = make_material("Mat_C_RedBoot", "#bd312c", roughness=0.36)
    mat_bsole = make_material("Mat_C_BootSole", "#7a5233", roughness=0.78)
    mat_flag_r = make_material("Mat_C_FlagRed", "#d93b2e", roughness=0.82)
    mat_flag_g = make_material("Mat_C_FlagGreen", "#3e8f48", roughness=0.82)

    # 1. Inner cream shirt & sealed torso base (visible at open collar & behind apron bib)
    inner_prof = [
        (0.455, 0.300, 0.250), (0.500, 0.375, 0.315), (0.700, 0.395, 0.335),
        (0.950, 0.375, 0.315), (1.140, 0.295, 0.255), (1.225, 0.175, 0.165),
    ]
    in_rings = [[Vector((rx * math.sin(2 * math.pi * s / 28), 0.020 - ry * math.cos(2 * math.pi * s / 28), z))
                 for s in range(28)] for z, rx, ry in inner_prof]
    inner_shirt = create_loft_mesh("C_InnerShirt", in_rings, closed_u=True, cap_bottom=True, cap_top=True, mat=mat_tee)
    bind_to_rig(inner_shirt, rig, torso_weights)

    # 2. Open-front Washed Blue Denim Jacket (leaves open front gap so 3D floral apron bib shows!)
    # Sweeps from front-left edge (u=0.555) around back to front-right edge (u=0.445)
    j_prof = [
        (0.495, 0.432, 0.368, 0.352),
        (0.560, 0.456, 0.388, 0.372),
        (0.710, 0.460, 0.392, 0.374),
        (0.870, 0.445, 0.376, 0.360),
        (1.020, 0.415, 0.348, 0.338),
        (1.135, 0.340, 0.292, 0.290),
        (1.205, 0.238, 0.220, 0.220),
    ]
    j_steps = 40
    j_rings, j_uvs = [], []
    for z, rx, ryf, ryb in j_prof:
        v = (z - 0.495) / (1.205 - 0.495)
        # Open front gap widens slightly near collar
        open_half = 0.068 + 0.025 * smoothstep(0.65, 1.0, v)
        ring, uvr = [], []
        for i in range(j_steps + 1):
            t = i / float(j_steps)
            # Wrap from right-front edge (u=0.5 - open_half) -> back (u=0 / 1) -> left-front edge (u=0.5 + open_half)
            u_raw = (0.5 + open_half) + t * (1.0 - 2.0 * open_half)
            u = u_raw % 1.0
            ang = (u_raw - 0.5) * 2.0 * math.pi  # ang=0 is front (-Y)
            sx = math.sin(ang)
            cy = -math.cos(ang)
            ry = ryf if cy < 0 else ryb
            ring.append(Vector((rx * sx, 0.022 + ry * cy, z)))
            # Keep UV continuous across back by using u_raw directly (wrapping texture smoothly)
            uvr.append((u_raw, v))
        j_rings.append(ring)
        j_uvs.append(uvr)
    # Wait: to avoid texture seam at back when u_raw crosses 1.0, let's build TWO symmetric open-front halves
    # or map u cleanly in [0, 1] with u=0.5 front! Even simpler: build full loop with front-open cutout
    # by simply setting u from (0.5 - open_half) going backwards? Wait: PIL wraps if Repeat!
    # Yes! In Blender Image Texture defaults to REPEAT, so u_raw in [0.57, 1.43] samples [0.57..1.0] (left+back)
    # and [0.0..0.43] (back+right) SEAMLESSLY with ZERO seam!
    jacket = create_loft_mesh("C_DenimJacket", j_rings, uvs=j_uvs, closed_u=False, mat=mat_denim, smooth=True)
    # Add folded 3D denim collar around neck
    col_parts = []
    for side in (-1, 1):
        c_pts = [
            Vector((side * 0.14, -0.22, 1.15)),
            Vector((side * 0.25, -0.18, 1.21)),
            Vector((side * 0.26, 0.04, 1.24)),
            Vector((side * 0.12, 0.22, 1.24)),
            Vector((0.0, 0.24, 1.24)),
        ]
        col_parts.append(add_tube(f"dcol_{side}", c_pts, 0.036, segs=10, mat=mat_denim_solid))
    collar_j = join_objects(col_parts, "C_DenimCollar")
    jacket_all = join_objects([jacket, collar_j], "C_Jacket_Body")
    bind_to_rig(jacket_all, rig, torso_weights)

    # 3. Denim Upper Sleeves + Rolled-Up Light Denim Cuffs + Bright Floral Arm-Warmers (팔토시)!
    arm_objs = []
    for side, sname in ((1, "L"), (-1, "R")):
        # Upper denim sleeve (x = 0.20 .. 0.48)
        u_stat = [(0.20, 0.150), (0.30, 0.178), (0.43, 0.172), (0.47, 0.162)]
        u_rings = [[Vector((side * ax, r * math.cos(2 * math.pi * k / 18), 1.106 + r * math.sin(2 * math.pi * k / 18)))
                    for k in range(18)] for ax, r in u_stat]
        u_slv = create_loft_mesh(f"C_UpSleeve_{sname}", u_rings, closed_u=True, cap_bottom=True,
                                 mat=mat_denim_solid, smooth=True, flip=(side < 0))
        # Rolled-up light-denim elbow cuff (x = 0.44 .. 0.51)
        rc_stat = [(0.440, 0.166), (0.455, 0.188), (0.500, 0.186), (0.512, 0.160)]
        rc_rings = [[Vector((side * ax, r * math.cos(2 * math.pi * k / 18), 1.106 + r * math.sin(2 * math.pi * k / 18)))
                     for k in range(18)] for ax, r in rc_stat]
        rc_mesh = create_loft_mesh(f"C_RollCuff_{sname}", rc_rings, closed_u=True,
                                   mat=mat_denim_cuff, smooth=True, flip=(side < 0))
        # Right upper sleeve red/green square patch matching concept!
        patch_parts = [u_slv, rc_mesh]
        if side < 0:
            p1 = add_uv_sphere("flag_r", (-0.34, -0.174, 1.125), (0.032, 0.012, 0.036), mat=mat_flag_r)
            p2 = add_uv_sphere("flag_g", (-0.39, -0.172, 1.125), (0.032, 0.012, 0.036), mat=mat_flag_g)
            patch_parts.extend([p1, p2])
        up_arm = join_objects(patch_parts, f"C_DenimArm_{sname}")
        bind_to_rig(up_arm, rig, sleeve_weights(side))
        arm_objs.append(up_arm)

        # Bright Floral Arm-Warmers (팔토시, x = 0.48 .. 0.74)
        t_stat = [(0.475, 0.145, 0.0), (0.545, 0.168, 0.30), (0.640, 0.164, 0.68),
                  (0.715, 0.132, 0.94), (0.742, 0.105, 1.0)]
        t_rings, t_uvs = [], []
        for ax, r, vv in t_stat:
            ring, uvr = [], []
            for k in range(20):
                u = k / 20.0
                a = u * 2 * math.pi
                wr = 1.0 + 0.03 * math.sin(a * 4 + vv * 5)
                ring.append(Vector((side * ax, r * wr * math.cos(a), 1.106 + r * wr * math.sin(a))))
                uvr.append((u * 1.4, vv * 0.9))
            t_rings.append(ring)
            t_uvs.append(uvr)
        tosi = create_loft_mesh(f"C_Tosi_{sname}", t_rings, uvs=t_uvs, closed_u=True,
                                mat=mat_tosi, smooth=True, flip=(side < 0))
        bind_to_rig(tosi, rig, sleeve_weights(side))
        arm_objs.append(tosi)

    # 4. Layered 3D Vintage Floral Apron (Bib behind open denim + pleated front skirt + waist belt & front/back bows!)
    # Bib (z = 0.56 .. 1.08, sitting cleanly between inner shirt and open denim front!)
    bib_rings, bib_uvs = [], []
    for r_i, (z, rx, ry) in enumerate([(0.56, 0.425, 0.376), (0.72, 0.435, 0.382),
                                       (0.90, 0.415, 0.362), (1.06, 0.360, 0.320)]):
        ring, uvr = [], []
        for i in range(13):
            t = i / 12.0
            a = (-0.52 + 1.04 * t)  # front arc
            ring.append(Vector((rx * math.sin(a), 0.020 - ry * math.cos(a), z)))
            uvr.append((0.25 + 0.50 * t, 0.5 + 0.5 * (r_i / 3.0)))
        bib_rings.append(ring)
        bib_uvs.append(uvr)
    apron_bib = create_loft_mesh("C_ApronBib", bib_rings, uvs=bib_uvs, closed_u=False, mat=mat_apron, smooth=True)
    bind_to_rig(apron_bib, rig, torso_weights)

    # Apron Skirt (z = 0.31 .. 0.58, overlapping over the pants front!)
    sk_rings, sk_uvs = [], []
    for r_i, (z, rx, ry) in enumerate([(0.305, 0.470, 0.410), (0.385, 0.468, 0.408),
                                       (0.485, 0.452, 0.392), (0.575, 0.440, 0.384)]):
        ring, uvr = [], []
        for i in range(21):
            t = i / 20.0
            a = (-1.15 + 2.30 * t)
            pleat = 0.015 * math.sin(t * math.pi * 6) * (1.0 - r_i / 3.0)
            ring.append(Vector(((rx + pleat) * math.sin(a), 0.022 - (ry + pleat) * math.cos(a), z)))
            uvr.append((t * 1.15, (r_i / 3.0) * 0.55))
        sk_rings.append(ring)
        sk_uvs.append(uvr)
    apron_skirt = create_loft_mesh("C_ApronSkirt", sk_rings, uvs=sk_uvs, closed_u=False, mat=mat_apron, smooth=True)

    # Waist tie belt hugging jacket waist tightly + cute FRONT bow AND BACK bow (matching concept!)
    belt_pts = [Vector((0.448 * math.sin(2 * math.pi * i / 36), 0.022 - 0.382 * math.cos(2 * math.pi * i / 36), 0.562))
                for i in range(37)]
    belt = add_tube("C_ApronBelt", belt_pts, 0.020, segs=8, mat=mat_tie)
    bow_objs = [apron_skirt, belt]
    for y_sign in (-1, 1):  # front (-Y) and back (+Y)
        yb = 0.022 + y_sign * 0.386
        bow_objs.append(add_uv_sphere(f"ab_k_{y_sign}", (0, yb, 0.558), (0.042, 0.032, 0.040), mat=mat_tie))
        for sd in (-1, 1):
            lp_pts = [Vector((0, yb, 0.558)), Vector((sd * 0.088, yb + y_sign * 0.028, 0.588)),
                      Vector((sd * 0.082, yb + y_sign * 0.026, 0.530)), Vector((0, yb, 0.558))]
            bow_objs.append(add_tube(f"ab_lp_{y_sign}_{sd}", lp_pts, 0.015, segs=6, mat=mat_tie))
            tl_pts = [Vector((0, yb, 0.555)), Vector((sd * 0.042, yb + y_sign * 0.024, 0.465)),
                      Vector((sd * 0.056, yb + y_sign * 0.026, 0.395))]
            bow_objs.append(add_tube(f"ab_tl_{y_sign}_{sd}", tl_pts, 0.014, segs=6, mat=mat_tie))
    apron_lower = join_objects(bow_objs, "C_Apron_Lower")
    bind_to_rig(apron_lower, rig, lambda co: [("hips", 0.85), ("spine", 0.15)])

    # 5. Slate-Teal Work Pants with Rolled-Up Cuffs!
    p_parts = []
    seat_r = [[Vector((rx * math.sin(2 * math.pi * k / 24), 0.015 - ry * math.cos(2 * math.pi * k / 24), z))
               for k in range(24)] for z, rx, ry in [(0.365, 0.25, 0.21), (0.43, 0.34, 0.28), (0.52, 0.37, 0.31), (0.59, 0.34, 0.28)]]
    p_parts.append(create_loft_mesh("C_Seat", seat_r, cap_bottom=True, cap_top=True, mat=mat_pants))
    for side, sname in ((1, "L"), (-1, "R")):
        xc = side * 0.172
        lp = [(0.195, 0.145), (0.265, 0.192), (0.355, 0.205), (0.465, 0.196), (0.555, 0.162)]
        l_rings = [[Vector((xc + r * math.sin(2 * math.pi * k / 20), 0.012 - r * math.cos(2 * math.pi * k / 20), z))
                    for k in range(20)] for z, r in lp]
        p_parts.append(create_loft_mesh(f"C_Leg_{sname}", l_rings, cap_bottom=True, cap_top=True, mat=mat_pants))
        cp = [(0.185, 0.142), (0.195, 0.166), (0.242, 0.168), (0.252, 0.150)]
        c_rings = [[Vector((xc + r * math.sin(2 * math.pi * k / 20), 0.012 - r * math.cos(2 * math.pi * k / 20), z))
                    for k in range(20)] for z, r in cp]
        p_parts.append(create_loft_mesh(f"C_PCuff_{sname}", c_rings, cap_bottom=True, mat=mat_pcuff))
    pants = join_objects(p_parts, "C_Pants")
    bind_to_rig(pants, rig, pants_weights)

    # 6. Glossy Red Rubber Farm Boots (grounded cleanly at z = 0.000!)
    boots = []
    for side, sname in ((1, "L"), (-1, "R")):
        xc = side * 0.171
        bparts = []
        def boot_ring(z, rx, yf, yb, n=22):
            return [Vector((xc + rx * math.sin(2 * math.pi * k / n),
                            yf * math.cos(2 * math.pi * k / n) if math.cos(2 * math.pi * k / n) > 0 else -yb * math.cos(2 * math.pi * k / n),
                            z)) for k in range(n)]
        bparts.append(create_loft_mesh(f"bs_{sname}", [
            boot_ring(0.000, 0.138, -0.268, 0.132), boot_ring(0.032, 0.146, -0.278, 0.138)
        ], cap_bottom=True, cap_top=True, mat=mat_bsole))
        bparts.append(create_loft_mesh(f"bf_{sname}", [
            boot_ring(0.030, 0.144, -0.275, 0.136),
            boot_ring(0.075, 0.140, -0.262, 0.132),
            boot_ring(0.118, 0.128, -0.185, 0.126),
            boot_ring(0.155, 0.122, -0.125, 0.122),
            boot_ring(0.220, 0.126, -0.124, 0.126),
            boot_ring(0.245, 0.130, -0.128, 0.130),
            boot_ring(0.242, 0.108, -0.105, 0.108),
        ], cap_top=True, mat=mat_boot))
        boot = join_objects(bparts, f"C_Boot_{sname}")
        bname = "foot.l" if side > 0 else "foot.r"
        bind_to_rig(boot, rig, lambda co, bn=bname: [(bn, 1.0)])
        boots.append(boot)

    return [inner_shirt, jacket_all, apron_bib, apron_lower, pants] + arm_objs + boots


def build_c_hoe():
    """Crisp readable wooden-handled Korean hoe (호미) matching halmae-c-concept.webp!"""
    mat_wood = make_material("Mat_C_HoeWood", "#9b6b3e", roughness=0.78)
    mat_iron = make_material("Mat_C_HoeIron", "#545963", roughness=0.45, metallic=0.62)
    mat_edge = make_material("Mat_C_HoeEdge", "#d6dce6", roughness=0.26, metallic=0.82)

    parts = []
    h_prof = [(-0.22, 0.030), (-0.18, 0.044), (0.0, 0.042), (0.44, 0.038), (0.64, 0.036), (0.67, 0.026)]
    h_rings = [[Vector((r * math.sin(2 * math.pi * k / 12), r * math.cos(2 * math.pi * k / 12), z))
                for k in range(12)] for z, r in h_prof]
    parts.append(create_loft_mesh("hoe_handle", h_rings, cap_bottom=True, cap_top=True, mat=mat_wood))
    f_rings = [[Vector((0.043 * math.sin(2 * math.pi * k / 12), 0.043 * math.cos(2 * math.pi * k / 12), z))
                for k in range(12)] for z in (0.58, 0.66)]
    parts.append(create_loft_mesh("hoe_ferrule", f_rings, cap_bottom=True, cap_top=True, mat=mat_iron))

    tang_pts = [Vector((0, 0, 0.64)), Vector((0, -0.06, 0.68)), Vector((0, -0.14, 0.65)), Vector((0, -0.19, 0.58))]
    parts.append(add_tube("hoe_tang", tang_pts, 0.018, segs=8, mat=mat_iron))

    bm = bmesh.new()
    front_v = [
        bm.verts.new((-0.070, -0.170, 0.61)),
        bm.verts.new((0.070, -0.170, 0.61)),
        bm.verts.new((0.088, -0.285, 0.39)),
        bm.verts.new((0.000, -0.315, 0.30)),
        bm.verts.new((-0.088, -0.285, 0.39)),
    ]
    back_v = [bm.verts.new((v.co.x, v.co.y + 0.020, v.co.z)) for v in front_v]
    bm.faces.new(front_v)
    bm.faces.new(list(reversed(back_v)))
    for i in range(len(front_v)):
        inext = (i + 1) % len(front_v)
        bm.faces.new((front_v[i], back_v[i], back_v[inext], front_v[inext]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    m = bpy.data.meshes.new("hoe_blade")
    bm.to_mesh(m)
    bm.free()
    blade = bpy.data.objects.new("hoe_blade", m)
    bpy.context.collection.objects.link(blade)
    blade.data.materials.append(mat_iron)
    parts.append(blade)

    edge_pts = [Vector((-0.086, -0.288, 0.39)), Vector((0.0, -0.320, 0.296)), Vector((0.086, -0.288, 0.39))]
    parts.append(add_tube("hoe_edge", edge_pts, 0.009, segs=6, mat=mat_edge))

    return join_objects(parts, "C_Hoe")


# =============================================================================
# 5. VARIANT D: 동네 양장점 할머니 (tailor-D.webp & tailor-angles.webp)
# =============================================================================

def build_d_hair(rig):
    """Clean, calm, sculpted low-poly faceted warm-grey/silver-taupe swept hair & sleek low chignon bun!
    Full skull-hugging volume below the equator so ZERO Rogue_Head scalp ever pokes through!"""
    HEAD_Z = 1.241
    tex_hair = make_tex_d_hair()
    mat_hair = make_material("Mat_D_Hair", tex_path=tex_hair, roughness=0.84)
    mat_tie = make_material("Mat_D_BunTie", "#453d3d", roughness=0.86)

    center = Vector((0.0, 0.032, HEAD_Z + 0.515))
    rx, ry, rz = 0.595, 0.568, 0.505

    def hairline_d(angle):
        a = math.atan2(math.sin(angle), math.cos(angle))
        front = max(0.0, math.cos(a))
        temple = abs(math.sin(a)) ** 8
        part = (0.145 * math.exp(-((a - 0.22) ** 2) / 0.24) - 0.065 * math.exp(-((a + 0.85) ** 2) / 0.24)) * front
        temple_dip = 0.195 * (front ** 0.45) * (math.sin(a) ** 2)
        hem_z = part + 0.115 + 0.425 * (front ** 0.55) + 0.155 * temple - temple_dip
        return math.acos(max(-0.96, min(0.96, (hem_z - 0.515) / rz)))

    u_segs, v_rows = 28, 12
    rings, uvs = [], []
    for r in range(v_rows + 2):
        # Non-zero start ring (u=0.035) avoids north-pole zero-area triangles that invert recalc_face_normals!
        u = 0.035 + 0.965 * min(1.0, r / v_rows)
        ring, uvr = [], []
        for s in range(u_segs):
            ang = 2 * math.pi * s / u_segs
            a = math.atan2(math.sin(ang), math.cos(ang))
            hem = hairline_d(ang)
            pol = u * hem
            sp, cp = math.sin(pol), math.cos(pol)
            horiz = sp if pol <= math.pi * 0.5 else max(sp, 0.96 - 0.08 * smoothstep(math.pi * 0.5, 2.55, pol))
            x, y, z = math.sin(ang) * horiz, -math.cos(ang) * horiz, cp

            # Calm sculpted broad side-part waves matching tailor-angles.webp!
            lobe_l = math.exp(-((a + 0.58) ** 2) / 0.44) * math.exp(-((pol - 0.85) ** 2) / 0.30)
            lobe_r = math.exp(-((a - 0.82) ** 2) / 0.40) * math.exp(-((pol - 0.90) ** 2) / 0.30)
            part_dip = math.exp(-((a - 0.22) ** 2) / 0.06) * math.exp(-((pol - 0.72) ** 2) / 0.24)
            disp = 0.075 * lobe_l + 0.048 * lobe_r - 0.040 * part_dip

            nape = smoothstep(0.0, 0.72, y) * smoothstep(0.55, 1.0, u)
            behind_ear = smoothstep(-0.08, 0.20, y) * (1.0 - smoothstep(0.45, 0.80, y)) * smoothstep(0.55, 1.0, u)
            drop = nape * 0.095 + behind_ear * 0.130
            side_full = 0.032 * abs(x) * horiz
            nape_tuck = 1.0 - 0.085 * smoothstep(0.75, 1.0, u) * smoothstep(-0.05, 0.65, y)

            px = (rx + disp + side_full) * x * nape_tuck
            py = center.y + (ry + disp) * y * nape_tuck
            pz = center.z + (rz + disp * 0.65) * z - drop
            if r > v_rows:
                px *= 0.76
                py = center.y + (py - center.y) * 0.76
                pz -= 0.035
            ring.append(Vector((px, py, pz)))
            uv_v = 0.5 + 0.48 * (0.55 * x + 0.62 * z - 0.32 * y)
            uvr.append((s / float(u_segs), max(0.02, min(0.98, uv_v))))
        rings.append(ring)
        uvs.append(uvr)

    hair_cap = create_loft_mesh("D_HairCap", rings, uvs=uvs, closed_u=True, cap_bottom=True, cap_top=True,
                                mat=mat_hair, smooth=False)
    # Guarantee outward-facing normals on the entire hair dome (prevents backface culling on back of head!)
    bm_fix = bmesh.new()
    bm_fix.from_mesh(hair_cap.data)
    bm_fix.faces.ensure_lookup_table()
    # Check average dot product of outer dome faces against radial vector from head center
    out_score = 0.0
    for f in bm_fix.faces:
        fc = f.calc_center_median()
        if fc.z > HEAD_Z + 0.35:
            out_score += f.normal.dot(fc - center)
    if out_score < 0:
        bmesh.ops.reverse_faces(bm_fix, faces=bm_fix.faces)
    bm_fix.to_mesh(hair_cap.data)
    bm_fix.free()

    # Clean, smooth-faceted round low chignon bun nestled into the nape (tailor-angles.webp!)
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=14, v_segments=9, radius=1.0)
    uv_l = bm.loops.layers.uv.new("UVMap")
    bun_center = Vector((0.048, 0.535, HEAD_Z + 0.255))
    bun_rot = Euler((0.10, 0.10, -0.06)).to_matrix()
    for v in bm.verts:
        p = Vector((v.co.x * 0.295, v.co.y * 0.245, v.co.z * 0.235))
        v.co = bun_center + bun_rot @ p
    for f in bm.faces:
        f.smooth = False
        for loop in f.loops:
            lv = loop.vert.co - bun_center
            loop[uv_l].uv = (0.5 + lv.x, 0.5 + lv.z * 1.4 + lv.x * 0.5)
    bm_m = bpy.data.meshes.new("D_Bun")
    bm.to_mesh(bm_m)
    bm.free()
    bun = bpy.data.objects.new("D_Bun", bm_m)
    bpy.context.collection.objects.link(bun)
    bun.data.materials.append(mat_hair)

    tie_pts = [Vector((0.048 + 0.175 * math.sin(2 * math.pi * i / 16), 0.445,
                       HEAD_Z + 0.255 + 0.155 * math.cos(2 * math.pi * i / 16))) for i in range(17)]
    tie = add_tube("D_BunTie", tie_pts, 0.022, segs=6, mat=mat_tie, smooth=False)

    hair_all = join_objects([hair_cap, bun, tie], "D_Hair")
    bind_to_rig(hair_all, rig, lambda co: [("head", 1.0)])
    return hair_all


def build_d_outfit(rig):
    """Skinned wine-burgundy knit cardigan (sealed waist -> ZERO hollow Lie_StandUp gap!),
    cream blouse with 3D scalloped Peter Pan collar, draped printed mint measuring tape,
    pockets + gingham pincushion + 3 pins, tailored charcoal slacks, plum horsebit loafers."""
    tex_card = make_tex_d_cardigan()
    tex_rib = make_tex_d_rib()
    tex_tape = make_tex_d_tape()
    tex_ging = make_tex_d_gingham()

    mat_card = make_material("Mat_D_Cardigan", tex_path=tex_card, roughness=0.88, double_sided=True)
    mat_rib = make_material("Mat_D_Rib", tex_path=tex_rib, roughness=0.88, double_sided=True)
    mat_blouse = make_material("Mat_D_Blouse", "#f2e5cf", roughness=0.84)
    mat_collar = make_material("Mat_D_Collar", "#f8eedc", roughness=0.82)
    mat_gold = make_material("Mat_D_Gold", "#e0af48", roughness=0.30, metallic=0.62)
    mat_silver = make_material("Mat_D_Silver", "#d2d7de", roughness=0.28, metallic=0.75)
    mat_tape = make_material("Mat_D_Tape", tex_path=tex_tape, roughness=0.76, double_sided=True)
    mat_ging = make_material("Mat_D_Gingham", tex_path=tex_ging, roughness=0.86)
    mat_pin_r = make_material("Mat_D_PinRed", "#e0483e", roughness=0.32)
    mat_pin_y = make_material("Mat_D_PinGold", "#f0c858", roughness=0.32)
    mat_slacks = make_material("Mat_D_Slacks", "#4b423f", roughness=0.88)
    mat_liner = make_material("Mat_D_Liner", "#3d2d34", roughness=0.92)
    mat_loafer = make_material("Mat_D_Loafer", "#733052", roughness=0.52)
    mat_lsole = make_material("Mat_D_LoaferSole", "#4d2139", roughness=0.74)

    bl_prof = [
        (0.455, 0.340, 0.285), (0.510, 0.408, 0.348), (0.680, 0.422, 0.362),
        (0.860, 0.405, 0.352), (1.030, 0.355, 0.320), (1.160, 0.255, 0.240), (1.230, 0.175, 0.170),
    ]
    bl_rings = [[Vector((rx * math.sin(2 * math.pi * s / 32), 0.025 - ry * math.cos(2 * math.pi * s / 32), z))
                 for s in range(32)] for z, rx, ry in bl_prof]
    blouse = create_loft_mesh("D_Blouse", bl_rings, closed_u=True, cap_bottom=True, cap_top=True, mat=mat_blouse)

    bl_extras = [blouse]
    for side in (-1, 1):
        c_pts = []
        for i in range(13):
            t = i / 12.0
            a = side * (0.06 + 0.62 * t)
            sc = 0.018 * abs(math.sin(t * math.pi * 3))
            z = 1.135 + 0.035 * t - sc
            c_pts.append(Vector((0.265 * math.sin(a), 0.025 - 0.260 * math.cos(a), z)))
        bl_extras.append(add_tube(f"pp_{side}", c_pts, 0.026, segs=8, mat=mat_collar))
    for yb in (0.58, 0.74, 0.90, 1.05):
        bl_extras.append(add_uv_sphere(f"pbtn_{yb}", (0.0, -0.345 + 0.04 * (yb - 0.6), yb), (0.014, 0.008, 0.014), mat=mat_collar))
    blouse_all = join_objects(bl_extras, "D_Blouse_Full")
    bind_to_rig(blouse_all, rig, torso_weights)

    def card_pt(ang, z, off=0.0):
        i = 1
        while i < len(bl_prof) - 1 and bl_prof[i][0] < z:
            i += 1
        z0, rx0, ry0 = bl_prof[i - 1]
        z1, rx1, ry1 = bl_prof[i]
        t = max(0.0, min(1.0, (z - z0) / max(1e-4, z1 - z0)))
        rx = rx0 + (rx1 - rx0) * t + 0.034 + off
        ry = ry0 + (ry1 - ry0) * t + 0.034 + off
        return Vector((rx * math.sin(ang), 0.025 - ry * math.cos(ang), z))

    opening = [
        (0.495, 0.13), (0.575, 0.13), (0.680, 0.135), (0.790, 0.17),
        (0.900, 0.27), (1.010, 0.42), (1.115, 0.58), (1.195, 0.72),
    ]
    c_steps = 44
    c_rings, c_uvs = [], []
    for r_i, (z, a_op) in enumerate([(0.495, 0.13)] + opening):
        off = -0.024 if r_i == 0 else 0.0
        v = (z - 0.495) / (1.195 - 0.495)
        ring, uvr = [], []
        for s in range(c_steps + 1):
            t = s / float(c_steps)
            ang = a_op + t * (2 * math.pi - 2 * a_op)
            ring.append(card_pt(ang, z, off))
            uvr.append((t * 1.4, v))
        c_rings.append(ring)
        c_uvs.append(uvr)
    card_body = create_loft_mesh("D_Cardigan_Body", c_rings, uvs=c_uvs, closed_u=False, mat=mat_card, smooth=True)

    c_extras = [card_body]
    for side in (-1, 1):
        p_pts = [card_pt(side * (a + 0.04), z, 0.010) for z, a in opening]
        c_extras.append(add_tube(f"plk_{side}", p_pts, 0.024, segs=8, mat=mat_rib))
    for z_b, a_b in [(0.565, 0.17), (0.715, 0.18), (0.865, 0.25)]:
        pt = card_pt(a_b, z_b, 0.022)
        c_extras.append(add_uv_sphere(f"gbtn_{z_b}", pt, (0.028, 0.014, 0.028), mat=mat_gold))
    for side in (-1, 1):
        a_c = side * 0.64
        pk_rings, pk_uvs = [], []
        for r_i, z_p in enumerate([0.555, 0.615, 0.700]):
            ring, uvr = [], []
            for k in range(9):
                t = k / 8.0
                ang = a_c + (t - 0.5) * 0.44
                ring.append(card_pt(ang, z_p, 0.024))
                uvr.append((t * 0.3, r_i * 0.15))
            pk_rings.append(ring)
            pk_uvs.append(uvr)
        c_extras.append(create_loft_mesh(f"pkt_{side}", pk_rings, uvs=pk_uvs, closed_u=False, mat=mat_card))
        top_pts = [card_pt(a_c + (k / 8.0 - 0.5) * 0.45, 0.705, 0.026) for k in range(9)]
        c_extras.append(add_tube(f"pkt_rib_{side}", top_pts, 0.016, segs=8, mat=mat_rib))

    # Plump gingham pincushion tucked into left pocket (+X, viewer's right) with crisp gingham UVs!
    pc_pt = card_pt(0.64, 0.735, 0.016)
    c_extras.append(add_uv_sphere("D_Pincushion", pc_pt, (0.082, 0.056, 0.062), segs=18, rings=12,
                                  mat=mat_ging, uv_scale=(2.4, 1.8)))
    for ang_p, z_p, dx_p, m_head in [(0.54, 0.805, -0.032, mat_pin_y),
                                     (0.64, 0.822, 0.0, mat_pin_r),
                                     (0.74, 0.805, 0.032, mat_pin_y)]:
        p_bot = card_pt(ang_p, 0.735, 0.020)
        p_top = card_pt(ang_p, z_p, 0.024) + Vector((dx_p, 0, 0))
        c_extras.append(add_tube(f"pin_s_{ang_p}", [p_bot, p_top], 0.004, segs=6, mat=mat_gold))
        c_extras.append(add_uv_sphere(f"pin_h_{ang_p}", p_top, (0.016, 0.016, 0.016), mat=m_head))

    # 3. Draped Printed Mint Measuring Tape around neck & chest + silver metal ferrules!
    tape_ctrl = [
        (-0.58, 0.72), (-0.64, 0.90), (-0.68, 1.07), (-0.82, 1.175),
        (-1.35, 1.210), (-math.pi, 1.218), (-2 * math.pi + 1.35, 1.210),
        (-2 * math.pi + 0.82, 1.175), (-2 * math.pi + 0.68, 1.07),
        (-2 * math.pi + 0.50, 0.92), (-2 * math.pi + 0.42, 0.80),
    ]
    # Catmull-like smooth sampling along control points
    t_samples = 48
    t_pts, t_norms = [], []
    for i in range(t_samples + 1):
        u_f = i / float(t_samples) * (len(tape_ctrl) - 1)
        idx = min(len(tape_ctrl) - 2, int(u_f))
        frac = u_f - idx
        # Smoothstep interpolation between adjacent pairs using neighbors
        p0 = tape_ctrl[max(0, idx - 1)]
        p1 = tape_ctrl[idx]
        p2 = tape_ctrl[idx + 1]
        p3 = tape_ctrl[min(len(tape_ctrl) - 1, idx + 2)]
        # Catmull-Rom
        f2, f3 = frac * frac, frac * frac * frac
        a = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * frac + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * f2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * f3)
        z = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * frac + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * f2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * f3)
        pt = card_pt(a, z, 0.024)
        nrm = (card_pt(a, z, 0.074) - pt).normalized()
        t_pts.append(pt)
        t_norms.append(nrm)

    half_w = 0.044
    bm = bmesh.new()
    uv_l = bm.loops.layers.uv.new("UVMap")
    left_v, right_v = [], []
    for i in range(len(t_pts)):
        prev_p = t_pts[max(0, i - 1)]
        next_p = t_pts[min(len(t_pts) - 1, i + 1)]
        tang = (next_p - prev_p).normalized()
        side_v = t_norms[i].cross(tang).normalized()
        left_v.append(bm.verts.new(t_pts[i] - side_v * half_w + t_norms[i] * 0.006))
        right_v.append(bm.verts.new(t_pts[i] + side_v * half_w + t_norms[i] * 0.006))
    for i in range(len(t_pts) - 1):
        f = bm.faces.new((left_v[i], right_v[i], right_v[i + 1], left_v[i + 1]))
        f.smooth = True
        u0 = (i / float(len(t_pts) - 1)) * 2.2
        u1 = ((i + 1) / float(len(t_pts) - 1)) * 2.2
        for loop, uv in zip(f.loops, [(u0, 0.0), (u0, 1.0), (u1, 1.0), (u1, 0.0)]):
            loop[uv_l].uv = uv
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    tm = bpy.data.meshes.new("D_Tape")
    bm.to_mesh(tm)
    bm.free()
    tape_obj = bpy.data.objects.new("D_Tape", tm)
    bpy.context.collection.objects.link(tape_obj)
    tape_obj.data.materials.append(mat_tape)
    c_extras.append(tape_obj)
    for e_i in (0, len(t_pts) - 1):
        c_extras.append(add_uv_sphere(f"ferr_{e_i}", t_pts[e_i] + t_norms[e_i] * 0.008, (0.044, 0.014, 0.016), mat=mat_silver))

    card_all = join_objects(c_extras, "D_Cardigan")
    bind_to_rig(card_all, rig, torso_weights)

    # 4. Skinned Knit Sleeves + Chunky Ribbed Burgundy Wrist Cuffs
    sleeves = []
    for side, sname in ((1, "L"), (-1, "R")):
        sl_stat = [(0.20, 0.155, 0.0), (0.35, 0.168, 0.35), (0.50, 0.162, 0.70), (0.58, 0.152, 0.90)]
        sl_rings, sl_uvs = [], []
        for ax, r, vv in sl_stat:
            ring, uvr = [], []
            for k in range(20):
                u = k / 20.0
                a = u * 2 * math.pi
                ring.append(Vector((side * ax, r * math.cos(a), 1.106 + r * math.sin(a))))
                uvr.append((u * 1.2, vv * 0.7))
            sl_rings.append(ring)
            sl_uvs.append(uvr)
        slv = create_loft_mesh(f"D_Slv_{sname}", sl_rings, uvs=sl_uvs, closed_u=True, cap_bottom=True,
                               mat=mat_card, smooth=True, flip=(side < 0))
        # Chunky ribbed wrist cuff (x = 0.56 .. 0.72)
        cf_stat = [(0.56, 0.156, 0.0), (0.63, 0.162, 0.5), (0.71, 0.154, 1.0), (0.715, 0.105, 1.0)]
        cf_rings, cf_uvs = [], []
        for ax, r, vv in cf_stat:
            ring, uvr = [], []
            for k in range(24):
                u = k / 24.0
                a = u * 2 * math.pi
                rib = 1.0 + 0.025 * math.cos(18 * a)
                ring.append(Vector((side * ax, r * rib * math.cos(a), 1.106 + r * rib * math.sin(a))))
                uvr.append((u * 2.0, vv))
            cf_rings.append(ring)
            cf_uvs.append(uvr)
        cuff = create_loft_mesh(f"D_Cuff_{sname}", cf_rings, uvs=cf_uvs, closed_u=True,
                                mat=mat_rib, smooth=True, flip=(side < 0))
        s_all = join_objects([slv, cuff], f"D_Sleeve_{sname}")
        bind_to_rig(s_all, rig, sleeve_weights(side))
        sleeves.append(s_all)

    # 5. Tailored Charcoal-Brown Wool Slacks (continuous skinned hips + legs + turned cuffs!)
    sl_parts = []
    seat_r = [[Vector((rx * math.sin(2 * math.pi * k / 24), 0.020 - ry * math.cos(2 * math.pi * k / 24), z))
               for k in range(24)] for z, rx, ry in [(0.36, 0.25, 0.21), (0.43, 0.35, 0.29), (0.53, 0.38, 0.32), (0.60, 0.35, 0.29)]]
    sl_parts.append(create_loft_mesh("D_Seat", seat_r, cap_bottom=True, cap_top=True, mat=mat_slacks))
    for side, sname in ((1, "L"), (-1, "R")):
        xc = side * 0.172
        lp = [(0.130, 0.148), (0.140, 0.164), (0.195, 0.166), (0.205, 0.156), (0.295, 0.174), (0.420, 0.184), (0.555, 0.165)]
        l_rings = [[Vector((xc + r * math.sin(2 * math.pi * k / 20), 0.012 - r * math.cos(2 * math.pi * k / 20), z))
                    for k in range(20)] for z, r in lp]
        sl_parts.append(create_loft_mesh(f"D_Leg_{sname}", l_rings, cap_bottom=True, cap_top=True, mat=mat_slacks))
    slacks = join_objects(sl_parts, "D_Slacks")
    bind_to_rig(slacks, rig, pants_weights)

    # 6. Sculpted Plum Leather Horsebit Loafers (grounded strictly at z = 0.000!)
    loafers = []
    for side, sname in ((1, "L"), (-1, "R")):
        xc = side * 0.171
        lparts = []
        def lf_ring(z, rx, yf, yb, n=22):
            return [Vector((xc + rx * math.sin(2 * math.pi * k / n),
                            yf * math.cos(2 * math.pi * k / n) if math.cos(2 * math.pi * k / n) > 0 else -yb * math.cos(2 * math.pi * k / n),
                            z)) for k in range(n)]
        lparts.append(create_loft_mesh(f"ls_{sname}", [
            lf_ring(0.000, 0.122, -0.258, 0.126), lf_ring(0.036, 0.128, -0.266, 0.132)
        ], cap_bottom=True, cap_top=True, mat=mat_lsole))
        lparts.append(create_loft_mesh(f"lu_{sname}", [
            lf_ring(0.034, 0.126, -0.262, 0.130),
            lf_ring(0.082, 0.120, -0.242, 0.124),
            lf_ring(0.118, 0.104, -0.160, 0.112),
            lf_ring(0.142, 0.092, -0.095, 0.100),
        ], cap_top=True, mat=mat_loafer))
        # Dark ankle stocking plug bridging cleanly into trouser cuff
        ank_r = [[Vector((xc + r * math.sin(2 * math.pi * k / 14), -0.005 + r * math.cos(2 * math.pi * k / 14), z))
                  for k in range(14)] for z, r in [(0.11, 0.082), (0.21, 0.086)]]
        lparts.append(create_loft_mesh(f"lank_{sname}", ank_r, cap_top=True, mat=mat_liner))
        # Crisp Gold Horsebit hardware across instep!
        lparts.append(add_tube(f"bit_bar_{sname}", [Vector((xc - 0.052, -0.156, 0.126)),
                                                    Vector((xc + 0.052, -0.156, 0.126))], 0.009, segs=8, mat=mat_gold))
        for s2 in (-1, 1):
            lparts.append(add_uv_sphere(f"bit_ring_{sname}_{s2}", (xc + s2 * 0.058, -0.154, 0.126),
                                        (0.018, 0.018, 0.014), mat=mat_gold))
        loafer = join_objects(lparts, f"D_Loafer_{sname}")
        bname = "foot.l" if side > 0 else "foot.r"
        bind_to_rig(loafer, rig, lambda co, bn=bname: [(bn, 1.0)])
        loafers.append(loafer)

    return [blouse_all, card_all, slacks] + sleeves + loafers


# =============================================================================
# 6. EXPORT DRIVER
# =============================================================================

def export_variant(name, build_fn):
    rig = load_rogue_rig()
    build_fn(rig)

    out_path = os.path.join(HERE, f"halmae-{name}.glb")
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_yup=True,
        export_apply=False,
        export_animations=False,
        export_skins=True,
        export_image_format="AUTO",
        export_texcoords=True,
        export_normals=True,
        export_attributes=True,
    )
    tris = sum(sum(len(p.vertices) - 2 for p in o.data.polygons)
               for o in bpy.data.objects if o.type == "MESH")
    size_kb = os.path.getsize(out_path) / 1024.0
    print(f"[OK] {out_path}: {tris:,} tris, {size_kb:.1f} KB")


def main():
    export_variant("a", lambda rig: (build_a_hair(rig), build_a_windbreaker(rig), build_a_pants(rig), build_a_sneakers(rig), build_a_fan()))
    export_variant("c", lambda rig: (build_c_hair(rig), build_c_straw_hat(), build_c_bandana(), build_c_outfit(rig), build_c_hoe()))
    export_variant("d", lambda rig: (build_d_hair(rig), build_d_outfit(rig)))


if __name__ == "__main__":
    main()
