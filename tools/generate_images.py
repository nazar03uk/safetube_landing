"""Generate SafeTube landing page image assets from ico.png and hero-screenshot-source.png."""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "ico.png"
SCREENSHOT = ROOT / "hero-screenshot-source.png"
OUT = ROOT / "assets" / "images"

HERO_WIDTH = 540
HERO_ASPECT = 9 / 20
STATUS_BAR_CROP = 52

DARK = (26, 29, 38)


def ensure_source() -> Image.Image:
    if not SOURCE.exists():
        raise FileNotFoundError(f"Source icon not found: {SOURCE}")
    return Image.open(SOURCE).convert("RGBA")


def fit_square(image: Image.Image, size: int) -> Image.Image:
    return image.resize((size, size), Image.Resampling.LANCZOS)


def save_webp(image: Image.Image, path: Path, quality: int = 86):
    path.parent.mkdir(parents=True, exist_ok=True)
    rgb = Image.new("RGB", image.size, (255, 255, 255))
    if image.mode == "RGBA":
        rgb.paste(image, mask=image.split()[3])
    else:
        rgb = image.convert("RGB")
    rgb.save(path, "WEBP", quality=quality, method=6)


def save_png(image: Image.Image, path: Path):
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, "PNG", optimize=True)


def prepare_hero_screenshot(image: Image.Image) -> Image.Image:
    rgb = image.convert("RGB")
    width, height = rgb.size

    if height > STATUS_BAR_CROP + 200:
        rgb = rgb.crop((0, STATUS_BAR_CROP, width, height))

    width, height = rgb.size
    target_ratio = HERO_ASPECT
    current_ratio = width / height

    if current_ratio > target_ratio:
        new_width = round(height * target_ratio)
        left = (width - new_width) // 2
        rgb = rgb.crop((left, 0, left + new_width, height))
    elif current_ratio < target_ratio:
        new_height = round(width / target_ratio)
        top = max(0, (height - new_height) // 3)
        rgb = rgb.crop((0, top, width, min(height, top + new_height)))

    resized = rgb.resize(
        (HERO_WIDTH, round(HERO_WIDTH / target_ratio)),
        Image.Resampling.LANCZOS,
    )
    return resized.filter(ImageFilter.UnsharpMask(radius=0.6, percent=90, threshold=2))


def make_hero_screenshot() -> Image.Image | None:
    if not SCREENSHOT.exists():
        return None
    image = prepare_hero_screenshot(Image.open(SCREENSHOT))
    save_webp(image, OUT / "hero-screenshot.webp", quality=88)
    return image


def make_og_image(source: Image.Image) -> Image.Image:
    w, h = 1200, 630
    img = Image.new("RGB", (w, h), DARK)
    draw = ImageDraw.Draw(img)

    for i in range(h):
        shade = int(26 + (i / h) * 18)
        draw.line([(0, i), (w, i)], fill=(shade, shade + 3, shade + 12))

    logo = fit_square(source, 220)
    img.paste(logo, (96, (h - 220) // 2), logo)

    draw.text((360, 210), "SafeTube", fill=(255, 255, 255))
    draw.text((360, 290), "More Ukrainian content.", fill=(255, 210, 63))
    draw.text((360, 340), "Fewer unwanted recommendations.", fill=(255, 255, 255))
    draw.text((360, 430), "safetube.dev", fill=(180, 190, 220))

    if SCREENSHOT.exists():
        phone = prepare_hero_screenshot(Image.open(SCREENSHOT))
        phone.thumbnail((260, 560), Image.Resampling.LANCZOS)
        px = 820 + (260 - phone.width) // 2
        py = 70 + (490 - phone.height) // 2
        img.paste(phone, (px, py))
    return img


def main():
    source = ensure_source()

    save_webp(fit_square(source, 96), OUT / "logo.webp", quality=88)
    save_webp(fit_square(source, 512), OUT / "app-icon.webp", quality=88)
    save_webp(fit_square(source, 48), OUT / "favicon.webp", quality=90)
    save_png(fit_square(source, 32), OUT / "favicon.png")
    save_webp(fit_square(source, 180), OUT / "apple-touch-icon.webp", quality=88)
    make_hero_screenshot()
    save_webp(make_og_image(source), OUT / "og-image.webp", quality=86)

    print(f"Generated assets in {OUT}")


if __name__ == "__main__":
    main()
