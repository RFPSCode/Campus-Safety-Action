"""把一張三視圖圖檔切成前／側／背。"""
import numpy as np
from scipy import ndimage as ndi
from seg import load, fg_mask

def split_thirds(path):
    im = load(path); m = fg_mask(im)
    H, W = m.shape
    lab, n = ndi.label(m)
    objs = ndi.find_objects(lab)
    cols = [np.zeros_like(m) for _ in range(3)]
    for i, sl in enumerate(objs):
        cx = (sl[1].start + sl[1].stop) / 2
        k = min(2, int(cx / (W / 3)))
        cols[k] |= lab == i + 1
    return im, {'front': (im, cols[0]), 'side': (im, cols[1]), 'back': (im, cols[2])}
