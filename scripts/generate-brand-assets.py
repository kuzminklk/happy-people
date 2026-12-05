#!/usr/bin/env python3
"""Generate per-locale Open Graph cards: public/og/og-{ru,be,en}.jpg.

Typographic editorial card split into sunlit cream (#FBF8F1) and deep
botanical forest green (#1C3A2B) with the S4L emblem, localized café title,
address and opening hours.

Run: python3 scripts/generate-brand-assets.py
"""

from __future__ import annotations

import urllib.request
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og"
CACHE = ROOT / ".cache" / "og-fonts"

SCALE = 2
W, H = 1200, 630
SPLIT = 430

CREAM = (251, 248, 241)
OAT = (243, 237, 224)
FOREST = (28, 58, 43)
FOREST_LINE = (52, 88, 69)
INK = (27, 34, 29)
MUTED = (82, 94, 85)
TERRACOTTA = (155, 71, 31)
HONEY = (233, 180, 123)
ON_DARK_MUTED = (209, 220, 211)

FONT_URLS = {
    "manrope": "https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/Manrope%5Bwght%5D.ttf",
    "lora": "https://raw.githubusercontent.com/google/fonts/main/ofl/lora/Lora%5Bwght%5D.ttf",
    "lora-italic": "https://raw.githubusercontent.com/google/fonts/main/ofl/lora/Lora-Italic%5Bwght%5D.ttf",
}

COPY = {
    "ru": {
        "eyebrow": "КАФЕ · ВОЛКОВЫСК",
        "title_l1": "Счастливые",
        "title_l2": "люди",
        "tagline": "Блины · УФО-бургеры · Драники · Кофе",
        "hours": "ЕЖЕДНЕВНО 10:00–22:00",
        "lunch": "ЛАНЧ-КОМБО 11:00–16:00 · 13 BYN",
        "meta": "ул. Ленина, 9а · +375 29 582-34-85",
    },
    "be": {
        "eyebrow": "КАФЭ · ВАЎКАВЫСК",
        "title_l1": "Шчаслівыя",
        "title_l2": "людзі",
        "tagline": "Бліны · УФО-бургеры · Дранікі · Кава",
        "hours": "ШТОДЗЕНЬ 10:00–22:00",
        "lunch": "ЛАНЧ-КОМБА 11:00–16:00 · 13 BYN",
        "meta": "вул. Леніна, 9а · +375 29 582-34-85",
    },
    "en": {
        "eyebrow": "CAFÉ · VOLKOVYSK",
        "title_l1": "Happy",
        "title_l2": "People",
        "tagline": "Crepes · UFO Burgers · Draniki · Coffee",
        "hours": "OPEN DAILY 10:00–22:00",
        "lunch": "LUNCH COMBO 11:00–16:00 · 13 BYN",
        "meta": "9a Lenina St · +375 29 582-34-85",
    },
}


def ensure_fonts() -> dict[str, Path]:
    CACHE.mkdir(parents=True, exist_ok=True)
    paths: dict[str, Path] = {}
    for key, url in FONT_URLS.items():
        target = CACHE / f"{key}.ttf"
        if not target.exists() or target.stat().st_size < 10000:
            req = urllib.request.Request(url, headers={"User-Agent": "happy-people-og/1.0"})
            with urllib.request.urlopen(req, timeout=120) as resp:  # noqa: S310
                target.write_bytes(resp.read())
        paths[key] = target
    return paths


def font(path: Path, size: int, weight: int) -> ImageFont.FreeTypeFont:
    face = ImageFont.truetype(str(path), size * SCALE)
    try:
        face.set_variation_by_axes([weight])
    except Exception:
        pass
    return face


def draw_tracked(
    draw: ImageDraw.ImageDraw,
    xy: tuple[float, float],
    text: str,
    face: ImageFont.FreeTypeFont,
    fill: tuple[int, int, int],
    tracking: float,
) -> None:
    x, y = xy[0] * SCALE, xy[1] * SCALE
    step = tracking * SCALE
    for ch in text:
        draw.text((x, y), ch, font=face, fill=fill)
        x += face.getlength(ch) + step


def draw_sparkle(draw: ImageDraw.ImageDraw, cx: float, cy: float, r: float, fill: tuple[int, int, int]) -> None:
    cxs, cys, rs = cx * SCALE, cy * SCALE, r * SCALE
    ir = rs * 0.24
    pts = [
        (cxs, cys - rs),
        (cxs + ir, cys - ir),
        (cxs + rs, cys),
        (cxs + ir, cys + ir),
        (cxs, cys + rs),
        (cxs - ir, cys + ir),
        (cxs - rs, cys),
        (cxs - ir, cys - ir),
    ]
    draw.polygon(pts, fill=fill)


def render(locale: str, fonts: dict[str, Path]) -> None:
    c = COPY[locale]
    img = Image.new("RGB", (W * SCALE, H * SCALE), CREAM)
    draw = ImageDraw.Draw(img)

    # Left forest green emblem panel
    draw.rectangle((0, 0, SPLIT * SCALE, H * SCALE), fill=FOREST)

    # Subtle inset border on left panel
    m = 36 * SCALE
    draw.rounded_rectangle(
        (m, m, (SPLIT - 36) * SCALE, (H - 36) * SCALE),
        radius=16 * SCALE,
        outline=FOREST_LINE,
        width=2 * SCALE,
    )

    # Emblem circle
    cx, cy = SPLIT / 2, 275
    rad = 92
    draw.ellipse(
        ((cx - rad) * SCALE, (cy - rad) * SCALE, (cx + rad) * SCALE, (cy + rad) * SCALE),
        outline=CREAM,
        width=4 * SCALE,
    )
    f_seal = font(fonts["lora"], 108, 600)
    bbox = f_seal.getbbox("S")
    sw = bbox[2] - bbox[0]
    sh = bbox[3] - bbox[1]
    draw.text(
        (cx * SCALE - sw / 2 - bbox[0], cy * SCALE - sh / 2 - bbox[1]),
        "S",
        font=f_seal,
        fill=CREAM,
    )
    draw_sparkle(draw, cx - 54, cy, 11, HONEY)
    draw_sparkle(draw, cx + 54, cy, 11, HONEY)

    f_mono = font(fonts["manrope"], 18, 700)
    draw_tracked(draw, (cx - 48, 405), "S 4 L", f_mono, HONEY, 4)

    f_eyebrow_left = font(fonts["manrope"], 13, 600)
    draw_tracked(draw, (cx - 102, 465), "@S4L_CAFE_VOLKOVYSK", f_eyebrow_left, ON_DARK_MUTED, 1.4)

    # Right cream editorial panel
    rx = SPLIT + 68
    f_kicker = font(fonts["manrope"], 15, 700)
    draw_tracked(draw, (rx, 92), c["eyebrow"], f_kicker, TERRACOTTA, 2.6)

    f_title = font(fonts["lora"], 74, 500)
    f_title_it = font(fonts["lora-italic"], 74, 500)
    draw.text((rx * SCALE, 148 * SCALE), c["title_l1"], font=f_title, fill=INK)
    draw.text((rx * SCALE, 232 * SCALE), c["title_l2"], font=f_title_it, fill=FOREST)

    # Hairline rule
    draw.line(((rx) * SCALE, 344 * SCALE, (W - 68) * SCALE, 344 * SCALE), fill=(210, 202, 188), width=2)

    f_tag = font(fonts["manrope"], 24, 500)
    draw.text((rx * SCALE, 372 * SCALE), c["tagline"], font=f_tag, fill=MUTED)

    # Pill highlights
    f_pill = font(fonts["manrope"], 14, 700)
    draw_tracked(draw, (rx, 452), c["hours"], f_pill, FOREST, 1.4)
    draw_tracked(draw, (rx, 484), c["lunch"], f_pill, TERRACOTTA, 1.4)

    f_meta = font(fonts["manrope"], 18, 500)
    draw.text((rx * SCALE, 540 * SCALE), c["meta"], font=f_meta, fill=INK)

    OUT.mkdir(parents=True, exist_ok=True)
    final = img.resize((W, H), Image.Resampling.LANCZOS)
    out_file = OUT / f"og-{locale}.jpg"
    final.save(out_file, quality=92, optimize=True, progressive=True)
    print(f"wrote {out_file.relative_to(ROOT)}")


def main() -> None:
    fonts = ensure_fonts()
    for loc in COPY:
        render(loc, fonts)


if __name__ == "__main__":
    main()
