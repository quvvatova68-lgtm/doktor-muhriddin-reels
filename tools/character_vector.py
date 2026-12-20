"""Big-head / big-eye cartoon version of the doctor (flat 2D). Same look: patterned grey cap, thick dark brows,
light stubble, black scrubs with light piping. Parametric for animation."""
from PIL import Image, ImageDraw, ImageFilter
import math, random

SS = 2
SKIN = (238, 192, 164); SKIN_SH = (214, 160, 132); SKIN_DK = (190, 132, 108)
HAIR = (40, 30, 28); CAP = (120, 127, 136); CAP_DK = (90, 96, 105); CAP_PAT = (186, 212, 232); CAP_RED = (214, 66, 78)
SCRUB = (32, 34, 40); SCRUB_HI = (48, 50, 58); PIPE = (200, 202, 210)
LIP = (200, 104, 98); MOUTH_IN = (100, 34, 40); TEETH = (252, 250, 245); TONGUE = (226, 104, 108)
EYE_W = (255, 255, 255); IRIS = (96, 62, 40); IRIS2 = (60, 38, 26); OUTL = (44, 28, 26)

def P(pts): return [(x * SS, y * SS) for x, y in pts]
def ell(d, cx, cy, rx, ry, **kw): d.ellipse([(cx - rx) * SS, (cy - ry) * SS, (cx + rx) * SS, (cy + ry) * SS], **kw)
def bez(p0, p1, p2, n=28):
    return [((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1])
            for t in [i / n for i in range(n + 1)]]
def clip_to(layer, poly_pts, size):
    m = Image.new("L", size, 0); ImageDraw.Draw(m).polygon(P(poly_pts), fill=255)
    layer.putalpha(Image.composite(layer.split()[3], Image.new("L", size, 0), m)); return layer

def draw(mouth=0.0, smile=0.5, blink=0.0, brow=0.0, look=(0, 0), tilt=0.0, arm=0.0, size=(1000, 1300)):
    Wc, Hc = size; S2 = (Wc * SS, Hc * SS)
    im = Image.new("RGBA", S2, (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    # ---------------- body (small, rounded) ----------------
    body = bez((235, 1300), (225, 860), (500, 835)) + bez((500, 835), (775, 860), (765, 1300))
    d.polygon(P(body), fill=SCRUB)
    for side in (-1, 1):
        d.line(P(bez((500 + side * 110, 846), (500 + side * 235, 860), (500 + side * 252, 1000)) + [(500 + side * 262, 1300)]), fill=PIPE, width=9 * SS)
    d.line(P([(500, 880), (500, 1300)]), fill=(24, 25, 30), width=4 * SS)
    for y in (925, 1015, 1105, 1195): ell(d, 500, y, 10, 10, fill=(240, 240, 242))
    d.rounded_rectangle([555 * SS, 990 * SS, 625 * SS, 1010 * SS], 4 * SS, fill=(156, 122, 72))
    d.rounded_rectangle([525 * SS, 975 * SS, 548 * SS, 1015 * SS], 5 * SS, fill=(14, 14, 16), outline=(80, 80, 86), width=2 * SS)
    # arms: sleeves curve in front of the belly; arm=1 raises the right hand in an explaining gesture
    def sleeve(pts, w0, w1):
        n = len(pts)
        for k in range(n - 1):
            w = w0 + (w1 - w0) * k / (n - 1)
            d.line(P([pts[k], pts[k + 1]]), fill=(20, 21, 26), width=int((w + 8) * SS))
        for k in range(n - 1):
            w = w0 + (w1 - w0) * k / (n - 1)
            d.line(P([pts[k], pts[k + 1]]), fill=SCRUB_HI, width=int(w * SS))
        for x, y in pts[1:-1]: ell(d, x, y, (w0 + w1) / 4, (w0 + w1) / 4, fill=SCRUB_HI)
    for side in (-1, 1):
        lift = arm if side == 1 else 0.0
        if lift < 0.5:
            pts = bez((500 + side * 222, 905), (500 + side * 250, 1110), (500 + side * 95, 1150), 12)
            sleeve(pts, 70, 58); hx, hy = 500 + side * 78, 1148
            ell(d, hx, hy, 42, 36, fill=SKIN); d.arc([(hx - 30) * SS, (hy - 16) * SS, (hx + 30) * SS, (hy + 20) * SS], 200, 340, fill=SKIN_SH, width=5 * SS)
        else:
            pts = bez((500 + side * 222, 905), (500 + side * 300, 1060), (500 + side * 320, 880), 12)
            sleeve(pts, 70, 56); hx, hy = 500 + side * 322, 840
            ell(d, hx, hy, 40, 48, fill=SKIN)
            for k, (fx, fy) in enumerate(((-22, -44), (-6, -52), (10, -50), (25, -40))):
                ell(d, hx + fx, hy + fy, 11, 22, fill=SKIN)
            ell(d, hx - 40, hy + 4, 12, 22, fill=SKIN)
    # neck
    d.polygon(P([(455, 780), (545, 780), (550, 850), (450, 850)]), fill=SKIN_SH)
    d.line(P(bez((432, 842), (500, 880), (568, 842))), fill=(20, 21, 25), width=24 * SS)

    # ---------------- head ----------------
    hd = Image.new("RGBA", S2, (0, 0, 0, 0)); h = ImageDraw.Draw(hd)
    for side in (-1, 1):  # ears
        ell(h, 500 + side * 268, 545, 42, 58, fill=SKIN); ell(h, 500 + side * 272, 545, 20, 34, fill=SKIN_SH)
    head = bez((222, 470), (220, 700), (360, 790)) + bez((360, 790), (500, 850), (640, 790)) + bez((640, 790), (780, 700), (778, 470)) \
        + bez((778, 470), (500, 180), (222, 470))
    h.polygon(P(head), fill=SKIN)
    # stubble (soft)
    st = Image.new("RGBA", S2, (0, 0, 0, 0)); sd = ImageDraw.Draw(st)
    sd.polygon(P(bez((300, 690), (360, 800), (500, 838)) + bez((500, 838), (640, 800), (700, 690)) + bez((700, 690), (500, 760), (300, 690))), fill=(130, 96, 84, 55))
    hd.alpha_composite(st.filter(ImageFilter.GaussianBlur(12 * SS)))
    # hair at temples + sideburns
    for side in (-1, 1):
        h.polygon(P([(500 + side * 262, 430), (500 + side * 258, 560), (500 + side * 236, 575), (500 + side * 228, 440)]), fill=HAIR)
    # cap
    capd = bez((214, 468), (190, 150), (500, 130)) + bez((500, 130), (810, 150), (786, 468)) + bez((786, 468), (500, 405), (214, 468))
    h.polygon(P(capd), fill=CAP)
    pat = Image.new("RGBA", S2, (0, 0, 0, 0)); pd = ImageDraw.Draw(pat); rnd = random.Random(4)
    for gy, yv in enumerate(range(175, 470, 70)):
        for xv in range(220 + (gy % 2) * 60, 800, 120):
            x, y = xv + rnd.uniform(-10, 10), yv + rnd.uniform(-8, 8); a = rnd.choice([0.55, -0.55, 0.95, -0.95]); L = 30
            dx, dy = math.cos(a) * L, math.sin(a) * L
            pd.line(P([(x - dx, y - dy), (x + dx, y + dy)]), fill=CAP_PAT, width=20 * SS)
            pd.line(P([(x - dx * .5, y - dy * .5), (x + dx * .5, y + dy * .5)]), fill=(246, 248, 251), width=5 * SS)
            ell(pd, x + 42, y + 26, 6, 6, fill=CAP_RED)
    hd.alpha_composite(clip_to(pat, capd, S2)); h = ImageDraw.Draw(hd)
    # cap shading + band
    sh = Image.new("RGBA", S2, (0, 0, 0, 0)); ImageDraw.Draw(sh).ellipse([300 * SS, 120 * SS, 900 * SS, 520 * SS], fill=(0, 0, 0, 40))
    hd.alpha_composite(clip_to(sh.filter(ImageFilter.GaussianBlur(30 * SS)), capd, S2)); h = ImageDraw.Draw(hd)
    h.line(P(bez((216, 460), (500, 396), (784, 460))), fill=CAP_DK, width=24 * SS)
    # brows (thick)
    by = 478 - 20 * brow
    for side in (-1, 1):
        tilt_in = 10 * (-brow if brow < 0 else 0)
        pts = [(500 + side * 52, by + 12 + tilt_in), (500 + side * 110, by - 10), (500 + side * 175, by - 2), (500 + side * 178, by + 16),
               (500 + side * 112, by + 10), (500 + side * 54, by + 34 + tilt_in)]
        h.polygon(P(pts), fill=HAIR)
    # big eyes
    ey = 575
    for side in (-1, 1):
        cx = 500 + side * 112; op = max(0.04, 1 - blink)
        rx, ry = 64, 74 * op
        if op > 0.15:
            ell(h, cx, ey, rx, ry, fill=EYE_W, outline=OUTL, width=6 * SS)
            ir = Image.new("RGBA", S2, (0, 0, 0, 0)); idr = ImageDraw.Draw(ir)
            ix, iy = cx + look[0] * 16 - side * 4, ey + 6 + look[1] * 10
            ell(idr, ix, iy, 44, 48, fill=IRIS); ell(idr, ix, iy + 6, 34, 36, fill=IRIS2); ell(idr, ix, iy + 4, 20, 22, fill=(14, 10, 8))
            ell(idr, ix + 16, iy - 18, 13, 13, fill=(255, 255, 255)); ell(idr, ix - 14, iy + 18, 6, 6, fill=(255, 255, 255, 220))
            m = Image.new("L", S2, 0); ImageDraw.Draw(m).ellipse([(cx - rx + 3) * SS, (ey - ry + 3) * SS, (cx + rx - 3) * SS, (ey + ry - 3) * SS], fill=255)
            ir.putalpha(Image.composite(ir.split()[3], Image.new("L", S2, 0), m)); hd.alpha_composite(ir); h = ImageDraw.Draw(hd)
            # upper lid line (thicker)
            h.arc([(cx - rx) * SS, (ey - ry) * SS, (cx + rx) * SS, (ey + ry) * SS], 200, 340, fill=OUTL, width=10 * SS)
        else:  # closed: happy arc
            h.arc([(cx - 50) * SS, (ey - 30) * SS, (cx + 50) * SS, (ey + 30) * SS], 200, 340, fill=OUTL, width=10 * SS)
    # small nose
    h.polygon(P(bez((485, 650), (500, 690), (530, 668)) + [(500, 660)]), fill=SKIN_SH)
    ell(h, 506, 668, 16, 11, fill=SKIN_SH)
    # cheeks
    ch = Image.new("RGBA", S2, (0, 0, 0, 0)); cd = ImageDraw.Draw(ch)
    for side in (-1, 1): ell(cd, 500 + side * 170, 680, 44, 26, fill=(240, 120, 120, 60))
    hd.alpha_composite(ch.filter(ImageFilter.GaussianBlur(10 * SS))); h = ImageDraw.Draw(hd)
    # mouth
    my = 730; mw = 46 + 22 * smile; mo = 90 * mouth
    if mo < 5:
        h.line(P(bez((500 - mw, my - 8 * smile), (500, my + 14 + 26 * smile), (500 + mw, my - 8 * smile))), fill=LIP, width=11 * SS)
    else:
        top = bez((500 - mw, my - 8 * smile), (500, my - 10 + 6 * smile), (500 + mw, my - 8 * smile))
        bot = bez((500 + mw, my - 8 * smile), (500, my + mo + 30 * smile), (500 - mw, my - 8 * smile))
        h.polygon(P(top + bot), fill=MOUTH_IN)
        tl = Image.new("RGBA", S2, (0, 0, 0, 0)); td = ImageDraw.Draw(tl)
        td.rectangle([(500 - mw) * SS, (my - 14) * SS, (500 + mw) * SS, (my + 4 + mo * 0.12) * SS], fill=TEETH)
        ell(td, 500, my + mo * 0.55 + 18 * smile + 4, mw * 0.55, mo * 0.28 + 6, fill=TONGUE)
        hd.alpha_composite(clip_to(tl, top + bot, S2)); h = ImageDraw.Draw(hd)
        h.line(P(top + bot + [top[0]]), fill=OUTL, width=6 * SS)
    if tilt: hd = hd.rotate(tilt, center=(500 * SS, 800 * SS), resample=Image.BICUBIC)
    im.alpha_composite(hd)
    return im.resize((Wc, Hc), Image.LANCZOS)

if __name__ == "__main__":
    from PIL import ImageFont
    S = "/tmp/claude-0/s/870219760820/scratchpad"
    F = f"{S}/fonts/m3.ttf"
    poses = [("Gapirmoqda", dict(mouth=0.6, smile=0.4)), ("Hayron", dict(mouth=1.0, smile=0.0, brow=1.0)),
             ("Jilmaygan", dict(smile=1.0, mouth=0.35)), ("Ko'z pirpiratish", dict(blink=1.0, smile=0.9)),
             ("Jiddiy", dict(mouth=0.2, brow=-1.0, smile=0.0, tilt=-6, look=(-1, 0))), ("Tushuntirmoqda", dict(mouth=0.5, smile=0.5, arm=1.0, look=(1, 0)))]
    sh = Image.new("RGBA", (400 * len(poses), 640), (58, 28, 96, 255)); dd = ImageDraw.Draw(sh)
    for k, (n, p) in enumerate(poses):
        sh.alpha_composite(draw(**p).resize((400, 520), Image.LANCZOS), (400 * k, 20))
        dd.text((400 * k + 200, 590), n, font=ImageFont.truetype(F, 32), fill=(255, 214, 64), anchor="mm")
    sh.convert("RGB").save("/home/user/multfilm_qahramon_eskiz_v2.png")
