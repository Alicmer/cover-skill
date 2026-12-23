#!/usr/bin/env python3
"""Build the README hero grid, a size strip, and a short showcase GIF."""

from pathlib import Path
import math
import subprocess

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
GALLERY = ROOT / "gallery"
TEMPLATES = GALLERY / "templates"
SIZES = GALLERY / "sizes"

HERO = [
    "editorial",
    "swiss",
    "impact",
    "spring",
    "christmas",
    "newyear",
    "tech",
    "magazine",
    "review",
    "brutal",
    "inkwash",
    "neon",
]

GIF = ["editorial", "impact", "spring", "tech", "christmas", "magazine", "brutal", "neon"]


def font(size):
    path = ROOT / "fonts" / "NotoSansSC-VF.ttf"
    try:
        return ImageFont.truetype(str(path), size=size)
    except OSError:
        return ImageFont.load_default()


def hero():
    cols, rows = 4, 3
    thumb_w, thumb_h = 310, 414
    pad, label_h = 18, 36
    sheet = Image.new(
        "RGB",
        (cols * thumb_w + (cols + 1) * pad, rows * (thumb_h + label_h) + (rows + 1) * pad + 28),
        "#141414",
    )
    draw = ImageDraw.Draw(sheet)
    title_font = font(22)
    label_font = font(18)
    draw.text((pad, 10), "cover-skill", fill="#f4f0e8", font=title_font)
    for i, name in enumerate(HERO):
        im = Image.open(TEMPLATES / f"{name}.png").convert("RGB")
        im.thumbnail((thumb_w, thumb_h))
        r, c = divmod(i, cols)
        x = pad + c * (thumb_w + pad)
        y = 42 + pad + r * (thumb_h + label_h + pad)
        sheet.paste(im, (x, y))
        draw.text((x, y + thumb_h + 6), name, fill="#d9d3c7", font=label_font)
    sheet.save(GALLERY / "hero.png", optimize=True)


def size_strip():
    files = [
        SIZES / "editorial-xhs.png",
        SIZES / "impact-douyin.png",
        SIZES / "tech-bilibili.png",
        SIZES / "spring-wechat.png",
        SIZES / "swiss-square.png",
    ]
    height = 420
    images = []
    for path in files:
        im = Image.open(path).convert("RGB")
        w = int(im.width * (height / im.height))
        images.append(im.resize((w, height), Image.Resampling.LANCZOS))
    pad = 16
    width = sum(im.width for im in images) + pad * (len(images) + 1)
    strip = Image.new("RGB", (width, height + pad * 2), "#141414")
    x = pad
    for im in images:
        strip.paste(im, (x, pad))
        x += im.width + pad
    strip.save(GALLERY / "sizes.png", optimize=True)


def showcase_gif():
    frames = GALLERY / "_frames"
    frames.mkdir(exist_ok=True)
    for i, name in enumerate(GIF):
        im = Image.open(TEMPLATES / f"{name}.png").convert("RGB")
        im.thumbnail((540, 722))
        canvas = Image.new("RGB", (540, 722), "#141414")
        canvas.paste(im, ((540 - im.width) // 2, (722 - im.height) // 2))
        canvas.save(frames / f"frame-{i:02d}.png")
    out = GALLERY / "showcase.gif"
    cmd = [
        "ffmpeg", "-y",
        "-framerate", "1.1",
        "-i", str(frames / "frame-%02d.png"),
        "-vf", "split[s0][s1];[s0]palettegen=stats_mode=diff[p];[s1][p]paletteuse=dither=bayer",
        str(out),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for path in frames.glob("*.png"):
        path.unlink()
    frames.rmdir()


def contact_sheet():
    names = sorted(path.stem for path in TEMPLATES.glob("*.png"))
    # Keep the template order used by the renderer, not alphabetical order.
    order = [
        "editorial", "swiss", "impact", "tutorial", "checklist", "review",
        "howto", "christmas", "newyear", "spring", "minimal", "magazine",
        "retro", "tech", "cute", "neon", "kraft", "duotone", "quote", "brief",
        "film", "memphis", "inkwash", "brutal", "aurora", "newsprint",
    ]
    names = [name for name in order if name in set(names)]
    cols = 6
    rows = math.ceil(len(names) / cols)
    thumb_w, thumb_h = 248, 332
    pad, label_h = 16, 32
    sheet = Image.new(
        "RGB",
        (cols * thumb_w + (cols + 1) * pad, rows * (thumb_h + label_h) + (rows + 1) * pad),
        "#141414",
    )
    draw = ImageDraw.Draw(sheet)
    label_font = font(18)
    for i, name in enumerate(names):
        im = Image.open(TEMPLATES / f"{name}.png").convert("RGB")
        im.thumbnail((thumb_w, thumb_h))
        r, c = divmod(i, cols)
        x = pad + c * (thumb_w + pad)
        y = pad + r * (thumb_h + label_h + pad)
        sheet.paste(im, (x + (thumb_w - im.width) // 2, y))
        draw.text((x, y + thumb_h + 6), name, fill="#d9d3c7", font=label_font)
    sheet.save(GALLERY / "contact-sheet.png", optimize=True)


if __name__ == "__main__":
    hero()
    size_strip()
    showcase_gif()
    contact_sheet()
    print(GALLERY / "hero.png")
    print(GALLERY / "sizes.png")
    print(GALLERY / "showcase.gif")
    print(GALLERY / "contact-sheet.png")
