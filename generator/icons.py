"""Cuts the sheets from generate.mjs into figures/icon/{id}_{dark|light}.webp. Needs Pillow."""
import json
from pathlib import Path
from PIL import Image

here = Path(__file__).parent
ids = json.loads((here / ".tmp/ids.json").read_text())
for theme in ("dark", "light"):
    for start in range(0, len(ids), 260):
        sheet = Image.open(here / f".tmp/{theme}{start // 260}.png").convert("RGBA")
        for i, name in enumerate(ids[start : start + 260]):
            x, y = i % 20 * 192, i // 20 * 192
            icon = sheet.crop((x, y, x + 192, y + 192))
            icon.save(here.parent / f"figures/icon/{name}_{theme}.webp", "WEBP", quality=84, method=4)
