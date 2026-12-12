#!/usr/bin/env python3
"""Build AVIF previews for the magazine cover images. Requires ImageMagick."""

from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import re
import subprocess


RESOURCES = Path(__file__).resolve().parents[1] / 'src/main/resources'
IMAGES = RESOURCES / 'static/images'
PREVIEWS = IMAGES / 'previews'
SIZES = (320, 640, 960)


def resize(name):
    original = IMAGES / name
    dimensions = subprocess.check_output(
        ['magick', 'identify', '-ping', '-format', '%w %h', str(original)], text=True
    )
    width, height = map(int, dimensions.split())
    stem = original.stem
    for size in SIZES:
        if size < width:
            target = PREVIEWS / f'{stem}-{size}.avif'
            subprocess.run(
                ['magick', str(original), '-resize', f'{size}x', '-strip', '-quality', '51', str(target)],
                check=True,
            )
    return f'{name}={width},{height}'


def main():
    covers = set()
    for metadata in (RESOURCES / 'content/articles').glob('*/article.yml'):
        match = re.search(r"""^  image: ['"]?([\w.-]+\.avif)['"]? *$""", metadata.read_text(), re.M)
        if not match:
            raise ValueError(f'Missing AVIF cover in {metadata}')
        covers.add(match[1])
    PREVIEWS.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(max_workers=4) as pool:
        manifest = list(pool.map(resize, sorted(covers)))
    (RESOURCES / 'cover-previews.properties').write_text('\n'.join(manifest) + '\n')
    print(f'Generated responsive previews for {len(manifest)} covers.')


if __name__ == '__main__':
    main()
