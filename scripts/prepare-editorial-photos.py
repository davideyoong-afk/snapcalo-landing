"""Resize verified original photographs without adding generated content or text."""
import json
from pathlib import Path
from PIL import Image, ImageOps

root = Path(__file__).resolve().parent.parent
credits = json.loads((root / 'public/blog/photo-credits.json').read_text(encoding='utf-8'))
for asset in credits:
    key = Path(asset).stem.removeprefix('photo-')
    source = root.parent / 'output/blog-photo-originals' / f'{key}.original'
    with Image.open(source) as original:
        photo = ImageOps.exif_transpose(original).convert('RGB')
        photo.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
        target = root / 'public' / asset.lstrip('/')
        photo.save(target, quality=86, optimize=True)
        print(target.name, photo.size, target.stat().st_size)
