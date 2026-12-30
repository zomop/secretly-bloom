"""Prepare the three supplied reference images for the web.

Usage:
    python3 scripts/prepare-assets.py <momo.jpg> <bunny.jpg> <notebook.jpg>

Outputs into public/images/:
    - momo.jpg           (hidden horror ending only)
    - bunny.png          (pixel-art bunny, transparent background)
    - notebook-page.jpg  (the doodled notebook photo, used as the page backdrop)
    - notebook-lines.jpg (seamless lined-paper tile for the surrounding desk)
"""

from PIL import Image, ImageEnhance
import os
import sys

OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public", "images")


def make_bunny(src: str) -> None:
    im = Image.open(src).convert("RGB")
    im = im.crop((0, 100, 736, 640))
    im = im.resize((590, 433), Image.Resampling.LANCZOS)
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            whiteness = min(r, g, b)
            if whiteness >= 248:
                px[x, y] = (255, 255, 255, 0)
            elif whiteness >= 232:
                alpha = int(255 * (248 - whiteness) / 16)
                px[x, y] = (min(255, r + 8), min(255, g + 4), min(255, b + 4), alpha)
            else:
                px[x, y] = (r, g, b, 255)
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    im.save(os.path.join(OUT_DIR, "bunny.png"), format="PNG", optimize=True)


def make_notebook(src: str) -> None:
    im = Image.open(src).convert("RGB")
    im = ImageEnhance.Brightness(im).enhance(1.03)

    # Full doodled sheet, kept at its natural portrait proportions.
    page = im.resize((640, 1137), Image.Resampling.LANCZOS)
    page.save(
        os.path.join(OUT_DIR, "notebook-page.jpg"),
        format="JPEG",
        quality=84,
        optimize=True,
        progressive=True,
    )

    # Seamless ruled-paper tile made from a clean band of the same sheet.
    band = im.crop((0, 545, 736, 815)).resize((560, 206), Image.Resampling.LANCZOS)
    tile = Image.new("RGB", (560, band.height * 2))
    tile.paste(band, (0, 0))
    tile.paste(band.transpose(Image.Transpose.FLIP_TOP_BOTTOM), (0, band.height))
    tile.save(
        os.path.join(OUT_DIR, "notebook-lines.jpg"),
        format="JPEG",
        quality=80,
        optimize=True,
        progressive=True,
    )


def make_momo(src: str) -> None:
    im = Image.open(src).convert("RGB")
    im.thumbnail((640, 860), Image.Resampling.LANCZOS)
    im.save(
        os.path.join(OUT_DIR, "momo.jpg"),
        format="JPEG",
        quality=84,
        optimize=True,
        progressive=True,
    )


def main() -> None:
    os.makedirs(OUT_DIR, exist_ok=True)
    if len(sys.argv) != 4:
        raise SystemExit(__doc__)
    _, momo, bunny, notebook = sys.argv
    make_momo(momo)
    make_bunny(bunny)
    make_notebook(notebook)
    old = os.path.join(OUT_DIR, "notebook-tile.jpg")
    if os.path.exists(old):
        os.remove(old)
    for name in sorted(os.listdir(OUT_DIR)):
        path = os.path.join(OUT_DIR, name)
        print(f"{name}: {os.path.getsize(path) // 1024} KB")


if __name__ == "__main__":
    main()
