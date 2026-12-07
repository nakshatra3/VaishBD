"""Generates the elegant SVG photo placeholders for the birthday site.
Each file is clearly labelled as a placeholder so nobody mistakes it for a real photo."""
import sys, os, random, math

out = sys.argv[1]
os.makedirs(out, exist_ok=True)

PALETTES = [
    ("#f6e6df", "#e9c9c1", "#7a2e3a"),  # blush
    ("#f5ecdd", "#e6d2ae", "#8a6a36"),  # champagne
    ("#f3e3e1", "#d9a3a0", "#6b2531"),  # rose
    ("#efe7dc", "#d7c3a8", "#6e5a44"),  # sand
    ("#f7efe6", "#ecd3c4", "#7a2e3a"),  # peach-ivory
    ("#ece4e6", "#cdb4ba", "#5a1f2a"),  # mauve
]

# name, label, ratio (w, h)
P, L, S = (1200, 1500), (1500, 1000), (1200, 1200)
items = [
    ("hero", "Hero portrait", (1600, 1100)),
    ("portrait", "Portrait of Vaishnavi", P),
    ("candid", "A candid moment", S),
    ("journey-childhood", "Childhood", L),
    ("journey-school", "School days", L),
    ("journey-college", "College", L),
    ("journey-experience", "An important experience", L),
    ("journey-celebration", "A special celebration", L),
    ("journey-milestone", "A personal milestone", L),
    ("journey-recent", "Recent memories", L),
    ("mayur-couple", "Mayur & Vaishnavi", P),
    ("siblings-1", "The three of them", L),
    ("siblings-2", "Sibling childhood photo", P),
    ("siblings-3", "A funny sibling moment", S),
    ("wish-1", "Wish photo", S),
    ("wish-2", "Wish photo", S),
    ("wish-3", "Wish photo", S),
    ("final", "Final photograph", P),
]
cats = ["childhood", "family", "friends", "travel", "celebrations", "festivals", "everyday", "favourites"]
shapes = [P, L, S, L, P, S, L, P]
for i, c in enumerate(cats):
    items.append((f"gallery-{c}-1", c.capitalize(), shapes[i]))
    items.append((f"gallery-{c}-2", c.capitalize(), shapes[(i + 3) % len(shapes)]))


def sprig(x, y, s, col, rot):
    """A delicate botanical line drawing."""
    leaves = []
    for k in range(5):
        t = k / 4
        px, py = x + 0 * t, y - 120 * s * t
        side = -1 if k % 2 else 1
        leaves.append(
            f'<path d="M{px:.1f},{py:.1f} q{side*34*s:.1f},{-14*s:.1f} {side*46*s:.1f},{-44*s:.1f} '
            f'q{-side*30*s:.1f},{4*s:.1f} {-side*46*s:.1f},{44*s:.1f}z" />'
        )
    return (
        f'<g transform="rotate({rot} {x} {y})" fill="none" stroke="{col}" stroke-width="{1.6*s:.2f}" '
        f'stroke-opacity=".38" stroke-linecap="round"><path d="M{x},{y} C{x+6*s},{y-60*s} {x-6*s},{y-110*s} {x},{y-150*s}"/>'
        + "".join(leaves)
        + "</g>"
    )


for idx, (name, label, (w, h)) in enumerate(items):
    from xml.sax.saxutils import escape
    raw_label, label = label, escape(label)
    random.seed(name)
    a, b, ink = PALETTES[idx % len(PALETTES)]
    cx, cy = w / 2, h / 2
    m = min(w, h)
    bokeh = "".join(
        f'<circle cx="{random.uniform(0,w):.0f}" cy="{random.uniform(0,h):.0f}" r="{random.uniform(m*.04,m*.16):.0f}" '
        f'fill="#fff" fill-opacity="{random.uniform(.10,.28):.2f}"/>'
        for _ in range(9)
    )
    aw, ah = m * 0.42, m * 0.52  # arch frame
    arch = (
        f'<path d="M{cx-aw/2:.0f},{cy+ah/2:.0f} V{cy-ah/2+aw/2:.0f} A{aw/2:.0f},{aw/2:.0f} 0 0 1 {cx+aw/2:.0f},{cy-ah/2+aw/2:.0f} '
        f'V{cy+ah/2:.0f} Z" fill="#fffaf3" fill-opacity=".55" stroke="{ink}" stroke-opacity=".28" stroke-width="{m*.0022:.1f}"/>'
    )
    s = m / 900
    cam_y = cy - ah * 0.08
    camera = (
        f'<g transform="translate({cx-28*s:.1f} {cam_y-22*s:.1f}) scale({s*2.3:.3f})" fill="none" stroke="{ink}" '
        f'stroke-opacity=".7" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">'
        '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/>'
        '<circle cx="12" cy="13" r="3"/></g>'
    )
    fs = m * 0.034
    text = (
        f'<text x="{cx:.0f}" y="{cam_y+ m*0.1:.0f}" text-anchor="middle" font-family="Georgia, \'Times New Roman\', serif" '
        f'font-style="italic" font-size="{fs*1.25*min(1,17/len(raw_label)):.0f}" fill="{ink}">{label}</text>'
        f'<text x="{cx:.0f}" y="{cam_y+ m*0.155:.0f}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" '
        f'font-size="{fs*0.62:.0f}" letter-spacing="{fs*0.06:.1f}" fill="{ink}" fill-opacity=".72">PHOTO PLACEHOLDER</text>'
    )
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid slice">
<!-- Temporary placeholder. Replace with a real photo: see README "Replacing temporary photos". -->
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient>
<radialGradient id="r" cx=".3" cy=".2" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<rect width="{w}" height="{h}" fill="url(#g)"/><rect width="{w}" height="{h}" fill="url(#r)"/>
{bokeh}
{sprig(w*0.12, h*0.95, s*1.6, ink, -12)}{sprig(w*0.9, h*0.12+150*s*1.3, s*1.3, ink, 165)}
{arch}{camera}{text}
</svg>'''
    with open(os.path.join(out, f"{name}.svg"), "w") as f:
        f.write(svg)
print(len(items), "placeholders written")
