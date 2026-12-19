#!/usr/bin/env python3
"""Generate crisp 16:9 SVG UI mock-ups for the portfolio project cards.

Run:  python3 tools/gen_project_images.py
Writes images/projects/<project-id>.svg

All names and numbers in these mock-ups are illustrative placeholders.
"""
from pathlib import Path
from xml.sax.saxutils import escape

W, H = 1600, 900
OUT = Path(__file__).resolve().parent.parent / "images" / "projects"

# Theme palette (matches the site)
BG = "#0a0f06"
PANEL = "#121a0c"
PANEL2 = "#18220f"
LINE = "#ffffff14"
LIME = "#b1f800"
TEXT = "#e6ecd8"
MUTED = "#8c977a"
DIM = "#5b6450"
CYAN = "#5ee6c8"
RED = "#ff6b6b"
GOLD = "#f5c542"
SANS = "Sora, 'Segoe UI', Inter, Arial, sans-serif"
MONO = "'JetBrains Mono', 'Fira Code', Consolas, monospace"


# ---------------------------------------------------------------- primitives
def rect(x, y, w, h, r=10, fill=PANEL, stroke=LINE, sw=1, extra=""):
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}"{s} {extra}/>'


def text(x, y, s, size=16, fill=TEXT, weight=400, family=SANS, anchor="start", extra=""):
    return (f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" font-weight="{weight}" '
            f'fill="{fill}" text-anchor="{anchor}" {extra}>{escape(str(s))}</text>')


def circle(cx, cy, r, fill, stroke=None, sw=1, extra=""):
    s = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}"{s} {extra}/>'


def chip(x, y, label, color=LIME, size=13, pad=12, h=28, filled=False):
    w = int(len(label) * size * 0.62) + pad * 2
    fill = color if filled else color + "1f"
    fg = BG if filled else color
    return (rect(x, y, w, h, h / 2, fill, color + "66") +
            text(x + w / 2, y + h / 2 + size * 0.36, label, size, fg, 700, MONO, "middle")), w


def bar(x, y, w, h, pct, color=LIME, bg="#ffffff10"):
    return rect(x, y, w, h, h / 2, bg, None) + rect(x, y, max(h, w * pct), h, h / 2, color, None)


def panel(x, y, w, h, title=None, accent=False):
    out = rect(x, y, w, h, 14, PANEL, LIME + "55" if accent else LINE)
    if title:
        out += text(x + 22, y + 36, title, 15, MUTED, 700, MONO)
    return out


def path_from(points):
    return "M" + " L".join(f"{px:.1f},{py:.1f}" for px, py in points)


def line_chart(x, y, w, h, data, color=LIME, gid="g", grid=True):
    lo, hi = min(data), max(data)
    span = (hi - lo) or 1
    pts = [(x + i * w / (len(data) - 1), y + h - (v - lo) / span * h * 0.85 - h * 0.05) for i, v in enumerate(data)]
    out = ""
    if grid:
        for i in range(5):
            gy = y + i * h / 4
            out += f'<line x1="{x}" y1="{gy}" x2="{x + w}" y2="{gy}" stroke="{LINE}" stroke-dasharray="4 6"/>'
    area = path_from(pts) + f" L{x + w},{y + h} L{x},{y + h} Z"
    out += (f'<defs><linearGradient id="{gid}" x1="0" y1="0" x2="0" y2="1">'
            f'<stop offset="0" stop-color="{color}" stop-opacity=".35"/><stop offset="1" stop-color="{color}" stop-opacity="0"/>'
            f'</linearGradient></defs>')
    out += f'<path d="{area}" fill="url(#{gid})"/>'
    out += f'<path d="{path_from(pts)}" fill="none" stroke="{color}" stroke-width="3" stroke-linejoin="round" filter="url(#glow)"/>'
    lx, ly = pts[-1]
    out += circle(lx, ly, 6, color) + circle(lx, ly, 12, color + "33")
    return out


def window(url, body, app_name, nav, active=0, sidebar=None):
    """Browser frame + app top bar; body is drawn in the content area."""
    fx, fy, fw, fh = 70, 60, W - 140, H - 120
    out = rect(fx, fy, fw, fh, 18, "#0e1509", LIME + "40", 1.5, 'filter="url(#shadow)"')
    # chrome
    out += f'<path d="M{fx} {fy + 18} a18 18 0 0 1 18 -18 h{fw - 36} a18 18 0 0 1 18 18 v34 h-{fw} z" fill="#151e0e"/>'
    for i, c in enumerate(["#ff6b6b99", "#f5c54299", LIME + "99"]):
        out += circle(fx + 28 + i * 22, fy + 26, 6.5, c)
    out += rect(fx + 120, fy + 12, 520, 28, 14, "#0a0f06", LINE)
    out += text(fx + 140, fy + 31, "🔒  " + url, 13, MUTED, 400, MONO)
    out += f'<line x1="{fx}" y1="{fy + 52}" x2="{fx + fw}" y2="{fy + 52}" stroke="{LINE}"/>'
    # app bar
    ay = fy + 52
    out += text(fx + 30, ay + 42, app_name, 22, TEXT, 800)
    nx = fx + 320
    for i, n in enumerate(nav):
        col = LIME if i == active else MUTED
        out += text(nx, ay + 41, n, 15, col, 600)
        if i == active:
            out += rect(nx, ay + 54, len(n) * 8.6, 3, 1.5, LIME, None)
        nx += len(n) * 9 + 44
    out += circle(fx + fw - 40, ay + 35, 16, PANEL2, LINE) + text(fx + fw - 40, ay + 41, "CS", 12, LIME, 700, MONO, "middle")
    out += f'<line x1="{fx}" y1="{ay + 64}" x2="{fx + fw}" y2="{ay + 64}" stroke="{LINE}"/>'
    content_y = ay + 64
    if sidebar:
        out += rect(fx + 1, content_y, 220, fy + fh - content_y - 1, 0, "#0c1208", None)
        for i, (icon, label) in enumerate(sidebar):
            sy = content_y + 30 + i * 52
            if i == 0:
                out += rect(fx + 14, sy - 6, 192, 42, 10, LIME + "1a", LIME + "55")
            out += rect(fx + 30, sy + 6, 18, 18, 5, LIME if i == 0 else "#ffffff1a", None)
            out += text(fx + 62, sy + 21, label, 15, LIME if i == 0 else MUTED, 600)
        cx = fx + 245
    else:
        cx = fx + 30
    return out + body(cx, content_y + 24, fx + fw - 30 - cx, fy + fh - content_y - 48)


def svg(content, seed_label):
    grid = "".join(f'<line x1="{gx}" y1="0" x2="{gx}" y2="{H}" stroke="#ffffff06"/>' for gx in range(0, W, 40))
    grid += "".join(f'<line x1="0" y1="{gy}" x2="{W}" y2="{gy}" stroke="#ffffff06"/>' for gy in range(0, H, 40))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="{escape(seed_label)} interface mock-up">
<defs>
  <radialGradient id="bgGlow" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#1b2a0a"/><stop offset="1" stop-color="{BG}"/></radialGradient>
  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="20" stdDeviation="25" flood-color="{LIME}" flood-opacity=".12"/></filter>
</defs>
<rect width="{W}" height="{H}" fill="url(#bgGlow)"/>
{grid}
{content}
</svg>
'''


# ---------------------------------------------------------------- projects
def sobaa(x, y, w, h):
    o = ""
    # scoreboard hero
    o += panel(x, y, w, 150, accent=True)
    o += chip(x + 24, y + 22, "● LIVE", RED)[0]
    o += text(x + 120, y + 43, "Final · Southern Cup 2026", 15, MUTED, 600, MONO)
    o += text(x + 24, y + 108, "Lions", 30, TEXT, 800) + text(x + 150, y + 110, "164/5", 46, LIME, 800, extra='filter="url(#glow)"')
    o += text(x + 330, y + 108, "(18.3 ov)", 18, MUTED, 500, MONO)
    o += text(x + w - 24, y + 80, "Target 196", 20, TEXT, 700, SANS, "end")
    o += text(x + w - 24, y + 112, "RR 8.87  ·  REQ 21.3", 16, MUTED, 500, MONO, "end")
    o += bar(x + 24, y + 128, w - 48, 8, 164 / 196)
    # this over
    cy = y + 172
    lw = w * 0.58
    o += panel(x, cy, lw, 130, "THIS OVER")
    balls = [("1", MUTED), ("4", LIME), ("•", DIM), ("W", RED), ("6", LIME), ("2", MUTED)]
    for i, (b, c) in enumerate(balls):
        bx = x + 50 + i * 82
        o += circle(bx, cy + 86, 28, c + "22", c, 2) + text(bx, cy + 94, b, 22, c if c != DIM else MUTED, 800, MONO, "middle")
    # run worm
    o += panel(x, cy + 150, lw, h - 322, "RUN RATE · OVERS 1–18")
    worm = [6, 14, 19, 27, 33, 41, 46, 55, 63, 70, 78, 86, 95, 108, 120, 131, 147, 158, 164]
    o += line_chart(x + 30, cy + 205, lw - 60, h - 420, worm, LIME, "worm")
    # feed
    fx = x + lw + 22
    fw = w - lw - 22
    o += panel(fx, cy, fw, h - 172, "BALL-BY-BALL")
    feed = [("18.3", "FOUR — driven through covers", LIME), ("18.2", "1 run, worked to mid-wicket", MUTED),
            ("18.1", "WICKET — caught at long-on", RED), ("17.6", "SIX — over deep square", LIME),
            ("17.5", "Dot ball, beaten outside off", MUTED), ("17.4", "2 runs, pushed to point", MUTED)]
    for i, (ov, txt, c) in enumerate(feed):
        ry = cy + 60 + i * 64
        o += rect(fx + 20, ry, fw - 40, 52, 10, PANEL2 if i else LIME + "14", c + "55" if i == 0 else LINE)
        o += text(fx + 38, ry + 32, ov, 15, c, 700, MONO) + text(fx + 100, ry + 32, txt, 15, TEXT if i == 0 else MUTED, 500)
    return o


def sanction(x, y, w, h):
    o = ""
    o += rect(x, y, w, 64, 14, PANEL2, LIME + "66")
    o += circle(x + 34, y + 30, 10, "none", LIME, 2.5) + f'<line x1="{x + 41}" y1="{y + 37}" x2="{x + 49}" y2="{y + 45}" stroke="{LIME}" stroke-width="2.5"/>'
    o += text(x + 66, y + 40, "Screen entity:  “Alexander J. Morrow”", 20, TEXT, 500)
    o += chip(x + w - 160, y + 18, "SCREEN ▸", LIME, 14, filled=True)[0]
    # stat tiles
    ty = y + 86
    tiles = [("Lists synced", "6"), ("Screened today", "1,248"), ("Potential matches", "14"), ("Avg response", "120 ms")]
    tw = (w - 3 * 18) / 4
    for i, (k, v) in enumerate(tiles):
        tx = x + i * (tw + 18)
        o += panel(tx, ty, tw, 100, accent=i == 2)
        o += text(tx + 22, ty + 38, k.upper(), 13, MUTED, 600, MONO) + text(tx + 22, ty + 80, v, 32, LIME if i == 2 else TEXT, 800)
    # results table
    ry = ty + 120
    o += panel(x, ry, w, h - (ry - y), "MATCH RESULTS")
    cols = [("NAME", 0), ("LIST", 0.34), ("SCORE", 0.55), ("STATUS", 0.82)]
    for c, f in cols:
        o += text(x + 24 + f * (w - 48), ry + 74, c, 13, DIM, 700, MONO)
    rows = [("Alexander J. Morrow", "OFAC SDN", 0.97, "MATCH", RED), ("Alex Morrow-Reyes", "UN Consolidated", 0.86, "REVIEW", GOLD),
            ("A. J. Morrowe", "EU Financial", 0.78, "REVIEW", GOLD), ("Alexandra Moro", "UK HMT", 0.41, "CLEAR", LIME)]
    for i, (n, l, s, st, c) in enumerate(rows):
        yy = ry + 96 + i * 58
        o += f'<line x1="{x + 20}" y1="{yy}" x2="{x + w - 20}" y2="{yy}" stroke="{LINE}"/>'
        o += text(x + 24, yy + 37, n, 17, TEXT, 600) + text(x + 24 + 0.34 * (w - 48), yy + 37, l, 15, MUTED, 500, MONO)
        sx = x + 24 + 0.55 * (w - 48)
        o += bar(sx, yy + 24, 200, 10, s, c) + text(sx + 216, yy + 35, f"{int(s * 100)}%", 15, c, 700, MONO)
        o += chip(x + 24 + 0.82 * (w - 48), yy + 14, st, c, 13)[0]
    return o


def tourism(x, y, w, h):
    o = ""
    hh = 300
    o += f'<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d3a1a"/><stop offset="1" stop-color="#0f1a0a"/></linearGradient><clipPath id="heroClip"><rect x="{x}" y="{y}" width="{w}" height="{hh}" rx="16"/></clipPath></defs>'
    o += f'<g clip-path="url(#heroClip)"><rect x="{x}" y="{y}" width="{w}" height="{hh}" fill="url(#sky)"/>'
    o += circle(x + w * 0.78, y + 90, 46, GOLD + "cc") + circle(x + w * 0.78, y + 90, 80, GOLD + "1a")
    o += f'<path d="M{x} {y + hh} L{x + w * .18} {y + 140} L{x + w * .3} {y + 200} L{x + w * .46} {y + 110} L{x + w * .62} {y + 210} L{x + w * .76} {y + 160} L{x + w} {y + 230} L{x + w} {y + hh} Z" fill="#1f3d16"/>'
    o += f'<path d="M{x} {y + hh} L{x + w * .1} {y + 230} L{x + w * .28} {y + 260} L{x + w * .5} {y + 205} L{x + w * .7} {y + 255} L{x + w * .88} {y + 225} L{x + w} {y + 250} L{x + w} {y + hh} Z" fill="#2c5a1c"/>'
    for i in range(7):
        tx = x + 60 + i * 150
        o += f'<path d="M{tx} {y + hh} l14 -60 l14 60 z" fill="#3f7a22"/>'
    o += '</g>'
    o += text(x + 44, y + 92, "Discover Sri Lanka", 44, TEXT, 800)
    o += text(x + 46, y + 132, "Hand-crafted tours · tailored itineraries", 18, MUTED, 500)
    o += chip(x + 46, y + 158, "PLAN MY TRIP ▸", LIME, 14, filled=True)[0]
    # itinerary
    iy = y + hh + 24
    days = [("DAY 1", "Colombo", "City tour & Galle Face"), ("DAY 2", "Sigiriya", "Lion Rock climb"),
            ("DAY 3", "Kandy", "Temple of the Tooth"), ("DAY 4", "Ella", "Nine Arch Bridge")]
    dw = (w - 3 * 18) / 4
    for i, (d, place, act) in enumerate(days):
        dx = x + i * (dw + 18)
        o += panel(dx, iy, dw, h - hh - 24, accent=i == 1)
        o += chip(dx + 20, iy + 20, d, LIME, 13)[0]
        o += text(dx + 20, iy + 100, place, 26, TEXT, 800) + text(dx + 20, iy + 130, act, 15, MUTED, 500)
        o += rect(dx + 20, iy + 156, dw - 40, 1, 0, LINE, None)
        o += text(dx + 20, iy + 190, "◷ " + ["Half day", "Full day", "Full day", "Full day"][i], 14, DIM, 500, MONO)
        if i < 3:
            o += f'<path d="M{dx + dw - 6} {iy + 60} h30" stroke="{LIME}" stroke-width="2" stroke-dasharray="4 5"/>'
    return o


def ticketing(x, y, w, h):
    o = ""
    lw = w * 0.62
    o += panel(x, y, lw, h, "SCREEN 2 · 7:30 PM", accent=True)
    o += f'<path d="M{x + 80} {y + 92} Q{x + lw / 2} {y + 60} {x + lw - 80} {y + 92}" fill="none" stroke="{LIME}" stroke-width="4" filter="url(#glow)"/>'
    o += text(x + lw / 2, y + 118, "SCREEN", 12, DIM, 700, MONO, "middle")
    rows, cols = 7, 14
    sw = (lw - 120) / cols
    taken = {(0, 3), (0, 4), (1, 6), (1, 7), (1, 8), (2, 2), (2, 11), (3, 5), (3, 6), (4, 9), (4, 10), (5, 1), (5, 12), (6, 7), (2, 5), (3, 12)}
    picked = {(3, 7), (3, 8)}
    for r in range(rows):
        o += text(x + 40, y + 168 + r * 52, "ABCDEFG"[r], 13, DIM, 700, MONO, "middle")
        for c in range(cols):
            gap = 18 if c >= 7 else 0
            sx = x + 60 + c * sw + gap
            sy = y + 146 + r * 52
            if (r, c) in picked:
                fill, st = LIME, LIME
            elif (r, c) in taken:
                fill, st = "#ffffff14", "#ffffff10"
            else:
                fill, st = "none", LIME + "55"
            o += rect(sx, sy, sw - 10, 34, 7, fill, st, 1.5)
    ly = y + h - 46
    for i, (lab, f, s) in enumerate([("Available", "none", LIME + "88"), ("Booked", "#ffffff14", "#ffffff22"), ("Selected", LIME, LIME)]):
        lx = x + 60 + i * 170
        o += rect(lx, ly - 16, 22, 20, 5, f, s, 1.5) + text(lx + 34, ly, lab, 14, MUTED, 500)
    # side
    sx = x + lw + 22
    swd = w - lw - 22
    o += panel(sx, y, swd, 200, "TICKET POOL")
    o += text(sx + 22, y + 100, "312", 48, LIME, 800) + text(sx + 120, y + 100, "/ 500 sold", 18, MUTED, 500, MONO)
    o += bar(sx + 22, y + 130, swd - 44, 12, 0.624)
    o += text(sx + 22, y + 172, "4 vendors · 6 customers active", 14, DIM, 500, MONO)
    o += panel(sx, y + 222, swd, h - 222, "THREAD LOG")
    logs = [("vendor-1", "+5 tickets released", LIME), ("cust-3", "booked C8, C9", CYAN), ("vendor-2", "+5 tickets released", LIME),
            ("cust-1", "booked E10", CYAN), ("cust-5", "waiting… pool locked", GOLD), ("vendor-4", "+5 tickets released", LIME)]
    for i, (who, what, c) in enumerate(logs):
        ly2 = y + 282 + i * 40
        o += text(sx + 22, ly2, f"[{who}]", 14, c, 700, MONO) + text(sx + 130, ly2, what, 14, MUTED, 500, MONO)
    return o


def gold(x, y, w, h):
    o = ""
    lw = w * 0.64
    o += panel(x, y, lw, h * 0.62, accent=True)
    o += text(x + 24, y + 42, "GOLD · 24K PER GRAM", 14, MUTED, 700, MONO)
    o += text(x + 24, y + 96, "32,450.00", 44, GOLD, 800, extra='filter="url(#glow)"')
    o += chip(x + 300, y + 68, "▲ 1.24%", LIME, 14)[0]
    for i, r in enumerate(["1D", "1W", "1M", "6M", "1Y"]):
        o += chip(x + lw - 300 + i * 56, y + 24, r, LIME, 12, 10, 26, filled=(i == 2))[0]
    series = [30.1, 30.4, 30.2, 30.8, 31.1, 30.9, 31.4, 31.2, 31.6, 31.9, 31.7, 32.0, 31.8, 32.2, 32.1, 32.45]
    o += line_chart(x + 24, y + 130, lw - 48, h * 0.62 - 160, series, GOLD, "goldg")
    # sources table
    ty = y + h * 0.62 + 20
    o += panel(x, ty, lw, h - h * 0.62 - 20, "SOURCES · CACHED 10 MIN")
    srcs = [("Source A", "32,450", "2m"), ("Source B", "32,410", "4m"), ("Source C", "32,480", "1m"), ("Source D", "32,395", "6m"), ("Source E", "32,460", "3m")]
    cw = (lw - 48) / 5
    for i, (n, v, t) in enumerate(srcs):
        cx = x + 24 + i * cw
        o += text(cx, ty + 78, n, 14, MUTED, 600, MONO) + text(cx, ty + 112, v, 22, TEXT, 700) + text(cx, ty + 140, "● " + t + " ago", 12, LIME, 500, MONO)
    # calculator
    cx = x + lw + 22
    cw2 = w - lw - 22
    o += panel(cx, y, cw2, h, "KARAT CALCULATOR")
    o += text(cx + 24, y + 88, "WEIGHT (g)", 12, DIM, 700, MONO)
    o += rect(cx + 24, y + 100, cw2 - 48, 52, 10, PANEL2, LIME + "55") + text(cx + 44, y + 134, "10.00", 22, TEXT, 700, MONO)
    o += text(cx + 24, y + 192, "PURITY", 12, DIM, 700, MONO)
    kx = cx + 24
    for i, k in enumerate(["24K", "22K", "21K", "18K"]):
        c, cwid = chip(kx, y + 206, k, GOLD, 14, filled=(i == 1))
        o += c
        kx += cwid + 10
    rows = [("24K", "324,500"), ("22K", "297,460"), ("21K", "283,940"), ("18K", "243,380")]
    for i, (k, v) in enumerate(rows):
        ry = y + 290 + i * 56
        o += rect(cx + 24, ry, cw2 - 48, 44, 8, GOLD + "14" if i == 1 else PANEL2, GOLD + "66" if i == 1 else LINE)
        o += text(cx + 44, ry + 28, k, 15, GOLD, 700, MONO) + text(cx + cw2 - 44, ry + 28, v, 17, TEXT, 700, MONO, "end")
    o += text(cx + 24, y + h - 30, "Illustrative values", 12, DIM, 500, MONO)
    return o


def fish(cx, cy, s, color):
    return (f'<ellipse cx="{cx}" cy="{cy}" rx="{34 * s}" ry="{18 * s}" fill="{color}"/>'
            f'<path d="M{cx + 30 * s} {cy} l{24 * s} {-16 * s} v{32 * s} z" fill="{color}"/>'
            + circle(cx - 18 * s, cy - 4 * s, 3.5 * s, BG))


def aqua(x, y, w, h):
    o = ""
    # stat strip
    stats = [("Orders today", "48", LIME), ("Revenue", "LKR 186k", TEXT), ("Low stock", "3", GOLD), ("Live visitors", "27", CYAN)]
    tw = (w - 3 * 18) / 4
    for i, (k, v, c) in enumerate(stats):
        tx = x + i * (tw + 18)
        o += panel(tx, y, tw, 96)
        o += text(tx + 22, y + 36, k.upper(), 12, MUTED, 600, MONO) + text(tx + 22, y + 76, v, 28, c, 800)
    # products
    py = y + 116
    prods = [("Neon Tetra", "LKR 450", CYAN), ("Fancy Guppy", "LKR 300", "#ff8fb1"), ("Betta Halfmoon", "LKR 1,800", "#8f7bff"), ("Golden Molly", "LKR 350", GOLD)]
    pw = (w - 3 * 18) / 4
    ph = h - 116
    for i, (n, p, c) in enumerate(prods):
        px = x + i * (pw + 18)
        o += panel(px, py, pw, ph, accent=i == 2)
        o += f'<defs><radialGradient id="tank{i}" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="{c}" stop-opacity=".22"/><stop offset="1" stop-color="{c}" stop-opacity="0"/></radialGradient></defs>'
        o += rect(px + 16, py + 16, pw - 32, ph * 0.52, 12, f"url(#tank{i})", LINE)
        for b in range(4):
            o += circle(px + 40 + b * 22, py + 40 + (b % 2) * 26, 4 + b % 3, "none", c + "88", 1.5)
        o += fish(px + pw / 2, py + 16 + ph * 0.26, 1.7, c)
        o += text(px + 22, py + ph * 0.52 + 60, n, 20, TEXT, 700) + text(px + 22, py + ph * 0.52 + 90, p, 17, LIME, 700, MONO)
        o += chip(px + 22, py + ph - 58, "ADD TO CART", LIME, 12, filled=(i == 2))[0]
    return o


def uea(x, y, w, h):
    o = ""
    lw = w * 0.6
    o += chip(x + 10, y + 26, "SINCE 2010 · TRUSTED PARTNER", LIME, 13)[0]
    o += text(x + 10, y + 120, "Engineering what", 56, TEXT, 800)
    o += text(x + 10, y + 188, "comes next.", 56, LIME, 800, extra='filter="url(#glow)"')
    o += text(x + 12, y + 236, "Corporate solutions, delivered with precision.", 19, MUTED, 500)
    o += chip(x + 12, y + 268, "GET IN TOUCH ▸", LIME, 15, filled=True)[0] + chip(x + 230, y + 268, "OUR SERVICES", LIME, 15)[0]
    # feature cards
    fy = y + 340
    fw = (lw - 2 * 18) / 3
    for i, (t, d) in enumerate([("Consulting", "Strategy & advisory"), ("Projects", "End-to-end delivery"), ("Support", "24/7 operations")]):
        fx = x + i * (fw + 18)
        o += panel(fx, fy, fw, h - 340, accent=i == 0)
        o += rect(fx + 20, fy + 22, 44, 44, 10, LIME + "22", LIME + "66")
        o += text(fx + 20, fy + 104, t, 20, TEXT, 700) + text(fx + 20, fy + 132, d, 14, MUTED, 500)
    # API panel
    ax = x + lw + 30
    aw = w - lw - 30
    o += panel(ax, y, aw, h, "API · REST", accent=True)
    reqs = [("GET", "/api/projects", "200", LIME), ("POST", "/api/auth/login", "200", LIME), ("GET", "/api/news?limit=6", "200", LIME),
            ("PUT", "/api/careers/42", "401", RED), ("POST", "/api/media/upload", "201", LIME), ("GET", "/api/team", "200", LIME)]
    for i, (m, p, s, c) in enumerate(reqs):
        ry = y + 62 + i * 54
        o += rect(ax + 20, ry, aw - 40, 42, 8, PANEL2, LINE)
        o += text(ax + 36, ry + 27, m, 13, CYAN, 800, MONO) + text(ax + 100, ry + 27, p, 14, TEXT, 500, MONO)
        o += text(ax + aw - 36, ry + 27, s, 13, c, 800, MONO, "end")
    jy = y + 62 + 6 * 54 + 10
    o += text(ax + 22, jy + 20, "Authorization: Bearer eyJhbGciOi…", 13, DIM, 500, MONO)
    o += text(ax + 22, jy + 48, "✓ JWT verified · role=admin", 13, LIME, 600, MONO)
    return o


def wit(x, y, w, h):
    o = ""
    lw = w * 0.55
    posts = [("Getting started with React Server Components", "Engineering", 0.9), ("Designing accessible dark themes", "Design", 0.7),
             ("Scaling Node.js APIs in production", "Backend", 0.8)]
    ph = (h - 2 * 18) / 3
    for i, (t, tag, _) in enumerate(posts):
        py = y + i * (ph + 18)
        o += panel(x, py, lw, ph, accent=i == 0)
        o += f'<defs><linearGradient id="th{i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{[LIME, CYAN, GOLD][i]}" stop-opacity=".45"/><stop offset="1" stop-color="{[LIME, CYAN, GOLD][i]}" stop-opacity=".05"/></linearGradient></defs>'
        o += rect(x + 18, py + 18, 190, ph - 36, 10, f"url(#th{i})", LINE)
        o += chip(x + 232, py + 22, tag.upper(), [LIME, CYAN, GOLD][i], 12)[0]
        o += text(x + 232, py + 86, t if len(t) < 34 else t[:33].rsplit(" ", 1)[0], 19, TEXT, 700)
        if len(t) >= 34:
            o += text(x + 232, py + 112, t[len(t[:33].rsplit(" ", 1)[0]) + 1:], 19, TEXT, 700)
        o += text(x + 232, py + ph - 26, f"{5 + i * 2} min read · Jun {12 + i}", 13, DIM, 500, MONO)
    # editor
    ex = x + lw + 22
    ew = w - lw - 22
    o += panel(ex, y, ew, h, "ADMIN · NEW POST", accent=True)
    o += rect(ex + 22, y + 60, ew - 44, 50, 10, PANEL2, LIME + "55") + text(ex + 40, y + 92, "Designing accessible dark themes", 17, TEXT, 600)
    tb = ex + 22
    for t in ["B", "I", "H2", "❝", "</>", "🖼"]:
        o += rect(tb, y + 128, 44, 36, 8, PANEL2, LINE) + text(tb + 22, y + 152, t, 14, MUTED, 700, MONO, "middle")
        tb += 52
    for i, wd in enumerate([0.95, 0.88, 0.92, 0.6, 0, 0.9, 0.83, 0.7]):
        if wd:
            o += rect(ex + 22, y + 192 + i * 30, (ew - 44) * wd, 10, 5, "#ffffff16", None)
    o += chip(ex + 22, y + h - 60, "SAVE DRAFT", LIME, 13)[0] + chip(ex + 170, y + h - 60, "PUBLISH ▸", LIME, 13, filled=True)[0]
    return o


def devassist(x, y, w, h):
    o = ""
    lw = w * 0.5
    # chat panel
    o += panel(x, y, lw, h, "CHAT · PAYMENTS-API DOCS")
    o += rect(x + lw - 250, y + 20, 228, 26, 13, PANEL2, LINE) + text(x + lw - 236, y + 38, "TOKENS", 11, DIM, 700, MONO)
    o += bar(x + lw - 176, y + 29, 140, 8, 0.42)
    # user question
    q = "How do we retry a failed webhook?"
    qw = len(q) * 9.4 + 40
    o += rect(x + lw - 22 - qw, y + 66, qw, 46, 12, LIME + "1f", LIME + "66") + text(x + lw - 42, y + 95, q, 16, TEXT, 600, SANS, "end")
    # assistant answer
    ay = y + 132
    o += circle(x + 40, ay + 20, 16, LIME + "22", LIME) + text(x + 40, ay + 25, "AI", 11, LIME, 800, MONO, "middle")
    o += rect(x + 66, ay, lw - 88, 230, 12, PANEL2, LINE)
    lines = ["Webhooks retry with exponential backoff:", "up to 5 attempts, starting at 30 s.", "Failed events can be replayed from"]
    for i, t in enumerate(lines):
        o += text(x + 88, ay + 36 + i * 28, t, 15, TEXT if i == 0 else MUTED, 500)
    o += rect(x + 88, ay + 110, lw - 132, 40, 8, "#0a0f06", LINE) + text(x + 104, ay + 135, "POST /v1/webhooks/{id}/replay", 14, LIME, 600, MONO)
    o += text(x + 88, ay + 182, "SOURCES", 11, DIM, 700, MONO)
    cxp = x + 160
    for lab in ["[1] runbook.md §4", "[2] api-spec.pdf p.12"]:
        c, cw = chip(cxp, ay + 164, lab, CYAN, 12)
        o += c
        cxp += cw + 10
    o += text(x + 88, ay + 214, "👍  👎  ⚑ Report", 13, DIM, 500, MONO)
    # refusal
    ry = ay + 252
    o += rect(x + 66, ry, lw - 88, 50, 12, GOLD + "12", GOLD + "55") + text(x + 88, ry + 31, "⚠ Not in the docs, so I won't guess.", 15, GOLD, 600)
    # input
    o += rect(x + 22, y + h - 66, lw - 44, 46, 12, PANEL2, LIME + "55") + text(x + 42, y + h - 37, "Ask about your project docs…", 15, DIM, 500)
    o += chip(x + lw - 92, y + h - 57, "SEND", LIME, 12, filled=True)[0]
    # diff editor
    ex = x + lw + 22
    ew = w - lw - 22
    o += panel(ex, y, ew, h, "CODE · retry.ts", accent=True)
    o += chip(ex + ew - 210, y + 18, "ACCEPT", LIME, 12, filled=True)[0] + chip(ex + ew - 110, y + 18, "REJECT", RED, 12)[0]
    code = [
        (" ", "export async function retry(event) {", TEXT),
        (" ", "  let attempt = 0;", MUTED),
        ("-", "  while (attempt < 3) {", RED),
        ("+", "  while (attempt < MAX_ATTEMPTS) {", LIME),
        (" ", "    try {", MUTED),
        (" ", "      return await deliver(event);", MUTED),
        (" ", "    } catch (err) {", MUTED),
        ("-", "      await sleep(1000);", RED),
        ("+", "      await sleep(30_000 * 2 ** attempt);", LIME),
        (" ", "      attempt++;", MUTED),
        (" ", "    }", MUTED),
        (" ", "  }", MUTED),
        ("+", "  await queueForReplay(event);", LIME),
        (" ", "}", TEXT),
    ]
    for i, (sign, t, c) in enumerate(code):
        ly = y + 64 + i * 34
        if sign != " ":
            o += rect(ex + 1, ly, ew - 2, 32, 0, (LIME if sign == "+" else RED) + "14", None)
            o += rect(ex + 1, ly, 3, 32, 0, LIME if sign == "+" else RED, None)
        o += text(ex + 36, ly + 22, str(i + 1), 13, DIM, 500, MONO, "end")
        o += text(ex + 50, ly + 22, sign, 14, c, 700, MONO)
        o += text(ex + 70, ly + 22, t, 14, c if sign != " " else TEXT if c == TEXT else MUTED, 500, MONO)
    o += text(ex + 22, y + h - 24, "v3 saved · 2 hunks pending", 12, DIM, 500, MONO)
    return o


PROJECTS = {
    "devassist": ("localhost:3000/chat", "DevAssist", ["Chat", "Editor", "Documents", "Alerts"], 0,
                  [("", "New chat"), ("", "Webhook retries"), ("", "Auth flow"), ("", "Rate limits")], devassist),
    "sobaa": ("sobaa.lk/live", "sobaa", ["Live", "Fixtures", "Teams", "Stats"], 0, None, sobaa),
    "sanction-guard": ("localhost:3000/screening", "SanctionGuard", ["Screening", "Watchlists", "Reports"], 0,
                       [("", "Screening"), ("", "Watchlists"), ("", "Audit log"), ("", "Settings")], sanction),
    "tourism-sites": ("srilankatourplan.com", "Sri Lanka Tour Plan", ["Tours", "Itinerary", "Gallery", "Contact"], 1, None, tourism),
    "event-ticketing": ("localhost:3000/booking", "TicketFlow", ["Booking", "Events", "Vendors", "Config"], 0, None, ticketing),
    "gold-price-monitor": ("localhost/wp-admin/gold-rates", "Gold Monitor", ["Live Rates", "History", "Calculator"], 0, None, gold),
    "exotic-aqua": ("localhost:5173/shop", "Exotic Aqua", ["Shop", "Orders", "Inventory", "Dashboard"], 0,
                    [("", "Products"), ("", "Orders"), ("", "Customers"), ("", "Analytics")], aqua),
    "uea-website": ("localhost:5173", "UEA", ["Home", "About", "Services", "Careers", "Contact"], 0, None, uea),
    "wit-blog": ("localhost:5173/admin", "WIT Blog", ["Articles", "Categories", "Authors", "Admin"], 3, None, wit),
}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for pid, (url, name, nav, active, side, body) in PROJECTS.items():
        doc = svg(window(url, body, name, nav, active, side), name)
        (OUT / f"{pid}.svg").write_text(doc, encoding="utf-8")
        print(f"wrote images/projects/{pid}.svg ({len(doc) // 1024} KB)")


if __name__ == "__main__":
    main()
