"""Builds the favicon set from the logo mark (the left square of each wordmark), without its drop shadow.

Outputs:
  public/brand/favicon-light.png  mark from logo-light.png, for light browser UI
  public/brand/favicon-dark.png   mark from logo-dark.png, for dark browser UI
  public/favicon.ico              16/32/48, light mark (fallback for crawlers and old browsers)
  public/brand/apple-icon.png     180x180, dark mark on charcoal (iOS home screen)
Run through scripts/share-card/render.sh or: python3 scripts/share-card/icons.py
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
BRAND = ROOT / "public" / "brand"
MARK_WIDTH = 117  # the mark spans the left 117px of the 380x100 wordmarks
FAVICON_SIZE = 192
APPLE_SIZE = 180
APPLE_PADDING = 0.14
CHARCOAL = (18, 18, 18, 255)
SHADOW_MAX_CHANNEL = 90  # semi-transparent pixels darker than this are the wordmark's drop shadow
FAINT_ALPHA = 48  # anything fainter than this is haze, not an edge


def strip_shadow(image: Image.Image) -> Image.Image:
    """Removes the wordmark's soft drop shadow so the mark sits on no background, like the portfolio icons.

    Keeps fully opaque pixels and the anti-aliased orange and grey edges; clears dark semi-transparent
    pixels (the shadow) and very faint ones (haze).
    """
    def keep(pixel):
        red, green, blue, alpha = pixel
        if alpha == 255:
            return pixel
        if alpha < FAINT_ALPHA or max(red, green, blue) < SHADOW_MAX_CHANNEL:
            return (0, 0, 0, 0)
        return pixel

    cleaned = Image.new("RGBA", image.size)
    cleaned.putdata([keep(pixel) for pixel in image.getdata()])
    return cleaned


def mark(wordmark: str) -> Image.Image:
    """Crops the mark out of a wordmark and trims transparent edges."""
    image = Image.open(BRAND / wordmark).convert("RGBA")
    cropped = strip_shadow(image.crop((0, 0, MARK_WIDTH, image.height)))
    return cropped.crop(cropped.getchannel("A").getbbox())


def square(source: Image.Image, size: int, padding: float, background=(0, 0, 0, 0)) -> Image.Image:
    """Centres the mark on a square canvas with even padding."""
    canvas = Image.new("RGBA", (size, size), background)
    inner = int(size * (1 - 2 * padding))
    scale = inner / max(source.width, source.height)
    resized = source.resize((round(source.width * scale), round(source.height * scale)), Image.LANCZOS)
    canvas.alpha_composite(resized, ((size - resized.width) // 2, (size - resized.height) // 2))
    return canvas


light_mark = mark("logo-light.png")
dark_mark = mark("logo-dark.png")

square(light_mark, FAVICON_SIZE, 0.04).save(BRAND / "favicon-light.png", optimize=True)
square(dark_mark, FAVICON_SIZE, 0.04).save(BRAND / "favicon-dark.png", optimize=True)
square(light_mark, 48, 0.02).save(ROOT / "public" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
square(dark_mark, APPLE_SIZE, APPLE_PADDING, CHARCOAL).save(BRAND / "apple-icon.png", optimize=True)

print("Wrote favicon-light.png, favicon-dark.png, public/favicon.ico, apple-icon.png")
