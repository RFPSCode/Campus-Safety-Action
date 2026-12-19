"""三視圖 → 前／側／背三張去背遮罩。"""
import numpy as np, cv2
from scipy import ndimage as ndi

def load(path):
    im = cv2.imdecode(np.fromfile(path, np.uint8), cv2.IMREAD_COLOR)[:, :, ::-1].copy()
    return im

def bg_color(im):
    b = np.concatenate([im[:8].reshape(-1, 3), im[-8:].reshape(-1, 3), im[:, :8].reshape(-1, 3), im[:, -8:].reshape(-1, 3)])
    return np.median(b, 0)

def fg_mask(im, thr=18):
    bg = bg_color(im).astype(np.int16)
    d = np.abs(im.astype(np.int16) - bg).max(2)
    hsv = cv2.cvtColor(im, cv2.COLOR_RGB2HSV)
    sat = hsv[..., 1].astype(np.int16)
    bgs = cv2.cvtColor(bg.astype(np.uint8)[None, None], cv2.COLOR_RGB2HSV)[0, 0, 1]
    # 地面陰影：顏色≈背景色乘上一個 0.6～0.985 的亮度（色相不變、只是變暗）→ 不算前景
    c = im.astype(np.float32); bgf = bg.astype(np.float32)
    t = (c @ bgf) / (bgf @ bgf)
    resid = np.linalg.norm(c - t[..., None] * bgf, axis=2)
    shadow = (t > 0.55) & (t < 0.985) & (resid < 20 * t)
    full = (d > thr) | (d > 95)
    core = full & ~shadow
    # 只有「同一欄下方已經沒有物體本體」的陰影色像素才算地面陰影（金屬灰蓋子這種下面還有身體的不算）
    lab, n = ndi.label(full)
    m = full.copy()
    for k, sl in enumerate(ndi.find_objects(lab)):
        sub = lab[sl] == k + 1
        c = core[sl] & sub
        rows = np.arange(sub.shape[0])[:, None]
        lowest = np.where(c.any(0), (c * rows).max(0) if c.any() else -1, -1)
        sh = shadow[sl] & sub & (rows > lowest[None, :])
        m[sl][sh] = False
    m = cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)) > 0
    m = ndi.binary_fill_holes(m)
    lab, n = ndi.label(m)
    if n:
        sz = ndi.sum(m, lab, range(1, n + 1))
        keep = np.zeros(n + 1, bool); keep[1:] = sz > max(150, m.size * 0.00012)
        m = keep[lab]
    return m
