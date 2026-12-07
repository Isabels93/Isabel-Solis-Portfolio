"""Verify that lossless WebP replacements preserve visible pixels and dimensions.

Run with Python 3 and Pillow installed. Original source images remain in public/.
"""
import json
from pathlib import Path
from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parent.parent
images = json.loads((ROOT / 'docs/lossless-image-manifest.json').read_text())


def composite(image, color):
    background = Image.new('RGBA', image.size, color)
    return Image.alpha_composite(background, image).convert('RGB')


for entry in images:
    source = Image.open(ROOT / 'public' / entry['source'].removeprefix('./')).convert('RGBA')
    optimized = Image.open(ROOT / 'public' / entry['optimized'].removeprefix('./')).convert('RGBA')
    assert source.size == optimized.size, entry['source']
    # Both backgrounds verify the alpha channel as well as visible color values.
    for background in ['white', 'black']:
        difference = ImageChops.difference(composite(source, background), composite(optimized, background))
        assert difference.getbbox() is None, entry['source']

before = sum(entry['before'] for entry in images)
after = sum(entry['after'] for entry in images)
print(f'{len(images)} lossless images verified: unchanged dimensions and visible pixels.')
print(f'{before:,} bytes -> {after:,} bytes ({(1 - after / before):.1%} smaller).')
