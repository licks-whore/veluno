#!/usr/bin/env python3
"""Extract real catalogue artwork from the verified reference screenshots.

Only regions that are pure artwork are kept; UI overlays drawn by the app on top
of a poster (favourite bubble, rating badge, episode chip, remaining-time badge)
are removed with OpenCV inpainting so the website can draw its own faithful
HTML components on clean art. Nothing is redrawn or recoloured.

Usage: extract_artwork.py <screenshots_dir> <supplied_images_dir> <out_dir> [--debug-sheet path.jpg]
"""
import json
import shutil
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

shots, supplied, out = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
debug_sheet = Path(sys.argv[sys.argv.index("--debug-sheet") + 1]) if "--debug-sheet" in sys.argv else None
out.mkdir(parents=True, exist_ok=True)
manifest: dict[str, dict] = {}
debug_tiles: list[np.ndarray] = []
debug_boxes: list[list[tuple[int, int, int, int]]] = []


def load(name: str) -> np.ndarray:
    return cv2.cvtColor(np.asarray(Image.open(shots / name).convert("RGB")), cv2.COLOR_RGB2BGR)


def save_jpg(img: np.ndarray, name: str, widths: list[int] | None = None) -> dict:
    """Write progressive JPEGs at the native width plus optional smaller variants."""
    h, w = img.shape[:2]
    sizes = {}
    rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    targets = [w] + [x for x in (widths or []) if x < w]
    for tw in targets:
        pil = Image.fromarray(rgb) if tw == w else Image.fromarray(rgb).resize((tw, round(h * tw / w)), Image.LANCZOS)
        fname = f"{name}.jpg" if tw == w else f"{name}-{tw}.jpg"
        pil.save(out / fname, "JPEG", quality=82, optimize=True, progressive=True)
        sizes[str(tw)] = fname
    return {"w": w, "h": h, "files": sizes}


def luma(img: np.ndarray) -> np.ndarray:
    return 0.2126 * img[..., 2] + 0.7152 * img[..., 1] + 0.0722 * img[..., 0]


def inpaint(img: np.ndarray, mask: np.ndarray, radius: int = 7) -> np.ndarray:
    m = cv2.dilate(mask.astype(np.uint8), np.ones((9, 9), np.uint8))
    bgr = img.copy()
    res = cv2.inpaint(bgr, m * 255, radius, cv2.INPAINT_TELEA)
    # soften only the repaired pixels so the fill does not show hard edges
    soft = cv2.GaussianBlur(res, (0, 0), 3)
    alpha = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 2)[..., None]
    return (res * (1 - alpha) + soft * alpha).astype(np.uint8)


def disc_mask(shape, cx, cy, r):
    m = np.zeros(shape[:2], np.uint8)
    cv2.circle(m, (cx, cy), r, 1, -1)
    return m


def rect_mask(shape, box, pad=6):
    m = np.zeros(shape[:2], np.uint8)
    x0, y0, x1, y1 = box
    m[max(0, y0 - pad): y1 + pad, max(0, x0 - pad): x1 + pad] = 1
    return m


def extract_poster(src: np.ndarray, box, key: str, overlays=("bubble", "badge"), debug=True):
    x0, y0, x1, y1 = box
    crop = src[y0:y1, x0:x1].copy()
    H, W = crop.shape[:2]
    mask = np.zeros((H, W), np.uint8)
    boxes = []
    if "bubble" in overlays:
        # favourite bubble: identical on every MediaCard (luma profiles): disc r≈37px centred
        # 64px left of the card's right edge and 52px below its top; inpaint a little wider
        r = 48
        cx, cy = W - 64, 52
        mask |= disc_mask(crop.shape, cx, cy, r)
        boxes.append((cx - r, cy - r, cx + r, cy + r))
    if "badge" in overlays:
        # rating badge: star + text glyphs at x 50..128, 39..57px above the bottom edge on all
        # five posters; cover the whole pill area (8dp margin) with padding
        pb = (14, H - 72, 142, H - 16)
        mask |= rect_mask(crop.shape, pb, pad=4)
        boxes.append(pb)
    if mask.any():
        crop = inpaint(crop, mask)
    manifest[key] = {"source": "screenshot", **save_jpg(crop, f"poster-{key}", [240]), "bakedScrim": True}
    if debug:
        debug_tiles.append(crop.copy())
        debug_boxes.append(boxes)
    return crop


# ---------------------------------------------------------------- posters
browse = load("features/browse-movies.png")
extract_poster(browse, (42, 586, 524, 1309), "hunger-games-sunrise-on-the-reaping")
extract_poster(browse, (556, 586, 1038, 1309), "the-odyssey")

library = load("features/library-favorites.png")
extract_poster(library, (42, 416, 524, 1139), "street-fighter")

search = load("features/search-results.png")
extract_poster(search, (42, 546, 457, 1169), "dune")
extract_poster(search, (489, 546, 904, 1169), "dune-part-three")

# Detail screen poster block (126x189dp, 1dp hairline border) - no overlays on the card itself.
detail = load("app/detail-tv-top.png")
poster = detail[669 + 3: 1165 - 3, 53 + 3: 384 - 3].copy()
manifest["dune-prophecy"] = {"source": "screenshot", **save_jpg(poster, "poster-dune-prophecy", [166]), "bakedScrim": False}
debug_tiles.append(poster.copy())
debug_boxes.append([])

# ---------------------------------------------------------------- continue-watching still
cw = load("app/home-content-rows.png")
# Geometry from the luma profiles of home-content-rows.png: thumbnail spans x 42..724,
# y 1071..1399; the 2dp progress track (1400..1408) is excluded and re-drawn in HTML.
cw_box = (42, 1071, 725, 1399)
still = cw[cw_box[1]: cw_box[3], cw_box[0]: cw_box[2]].copy()
sH, sW = still.shape[:2]
mask = np.zeros((sH, sW), np.uint8)
boxes = []
# "S1 E1" chip (dark fill, white labelSmall text): glyphs at x 86..152, y 1104..1120 full-image
chip = (66 - cw_box[0], 1090 - cw_box[1], 178 - cw_box[0], 1132 - cw_box[1])
mask |= rect_mask(still.shape, chip)
boxes.append(chip)
# "1 hr 5 min left" badge (dark fill, white text): glyphs at x 482..666, y 1372..1392 full-image
badge = (455 - cw_box[0], 1356 - cw_box[1], 693 - cw_box[0], 1399 - cw_box[1])
mask |= rect_mask(still.shape, badge, pad=0)
boxes.append(badge)
still = inpaint(still, mask)
manifest["still-dune-prophecy-s1e1"] = {"source": "screenshot", **save_jpg(still, "still-dune-prophecy-s1e1", [340]), "bakedScrim": False}
debug_tiles.append(still.copy())
debug_boxes.append(boxes)
print("continue-watching box:", cw_box, "chip:", chip, "badge:", badge)

# ---------------------------------------------------------------- supplied samples
for src_name, key in (("sample-poster-avengers-doomsday.jpg", "avengers-doomsday"),
                      ("sample-backdrop-avengers-doomsday.jpg", "backdrop-avengers-doomsday")):
    im = Image.open(supplied / src_name).convert("RGB")
    arr = cv2.cvtColor(np.asarray(im), cv2.COLOR_RGB2BGR)
    prefix = "backdrop" if key.startswith("backdrop") else "poster"
    manifest[key] = {"source": "supplied", **save_jpg(arr, f"{prefix}-{key}", [640] if prefix == "backdrop" else [250]),
                     "bakedScrim": False}

(out / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
for k, v in manifest.items():
    print(f"{k:40s} {v['w']}x{v['h']} {sorted(v['files'].values())}")

if debug_sheet:
    cols, cw_, ch_ = 3, 300, 470
    tiles = []
    for i, (t, bx) in enumerate(zip(debug_tiles, debug_boxes)):
        sx = sy = cw_ / t.shape[1]          # uniform scale factor applied to the box outline
        t = cv2.resize(t, (cw_, round(t.shape[0] * cw_ / t.shape[1])))
        for (a0, b0, a1, b1) in bx:   # red outline = region that was inpainted
            cv2.rectangle(t, (int((a0 - 6) * sx), int((b0 - 6) * sy)), (int((a1 + 6) * sx), int((b1 + 6) * sy)), (0, 0, 255), 2)
        tiles.append(t)
    rows = (len(tiles) + cols - 1) // cols
    sheet = np.full((rows * ch_ + 10, cols * (cw_ + 10) + 10, 3), 255, np.uint8)
    for i, t in enumerate(tiles):
        r, c = divmod(i, cols)
        sheet[10 + r * ch_: 10 + r * ch_ + t.shape[0], 10 + c * (cw_ + 10): 10 + c * (cw_ + 10) + t.shape[1]] = t
    cv2.imwrite(str(debug_sheet), sheet, [cv2.IMWRITE_JPEG_QUALITY, 82])
    print("debug sheet:", debug_sheet, sheet.shape)
