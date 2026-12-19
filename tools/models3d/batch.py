"""一次把三視圖素材包全部轉成 .glb。

用法：python3 batch.py <三視圖資料夾> <輸出 models 資料夾> [只做某些 id，逗號分隔]
"""
import sys, os, glob, json, re, time, numpy as np
from scipy import ndimage as ndi
from seg import load, fg_mask
from sheet import split_thirds
from recon import build
from rig import export, export_static

K = 1.3  # 三視圖身高（公尺）→ 遊戲單位
HEIGHT = dict(me_b=1.0, me_g=1.0, angel=0.62, devil=0.62, teacher=1.25, principal=1.25, guard=1.25, nurse=1.25, mei=1.0, jie=0.98,
    tguard=1.25, vol=1.25, police=1.28, pharm=1.25, counsel=1.25, en=1.0, coach=1.25, gender=1.25, netsafe=1.22, pinyan=1.0, drq=1.25,
    uncle=1.28, clerk=1.22, hao=1.05, yun=1.0, kai=1.0, yu=0.95, tingting=1.0, qing=0.98, dawei=1.02, azhe=0.98, qiqi=1.0, anan=1.0,
    abin=1.0, boyu=0.95, cheng=1.0, wen=0.98, ling=1.0, xiang=0.95, hu=0.98, xinyu=1.03, xuan=0.98, qiang=1.05, ding=0.90)
BOSS_H = 2.6
FLOAT_BOSS = {'shadow': 0.25, 'mask': 0.25, 'vape': 0.12}
GRIDS = {
    'mob_set1': ('mobs', [['candy'], ['coffee'], ['vape'], ['pill']], 1.0),
    'mob_set2': ('mobs', [['shadow'], ['fist'], ['frost'], ['clique'], ['shove']], 1.0),
    'mob_set3': ('mobs', [['signal'], ['thief'], ['grab'], ['mask']], 1.0),
    'boss_props_antidrug': ('props', [['lolli', 'popmine'], ['jelly', 'cups'], ['packet', 'pillp'], ['bubble', 'puff']], None),
    'boss_props_campus': ('props', [['ice', 'fistp'], ['whisp', 'orb'], ['car'], ['hand', 'coin']], None),
    'player_weapons_props': ('props', [['tower'], ['hammer', 'brick'], ['bball', 'soccer', 'cap'], ['mic', 'brush', 'fruit']], None),
}
SIDE_OVERRIDE = {'boss_mask': False, 'mob_candy': False, 'prop_car': True, 'prop_whisp': True, 'prop_fistp': True}   # 自動判斷錯的：強制指定側視圖臉朝左(True)／右(False)
FLOAT_MOB = {'shadow': 0.15, 'grab': 0.18, 'mask': 0.15}
CONVEX = {'soccer', 'bball', 'bubble', 'orb', 'coin'}   # 白色／淡色區塊多的球形道具：遮罩直接用凸包補滿
PROP_H = dict(lolli=0.7, popmine=0.6, jelly=0.6, cups=0.6, packet=0.55, pillp=0.45, bubble=0.55, puff=0.6, ice=0.7, fistp=0.55, whisp=0.6,
    orb=0.55, car=1.1, hand=0.6, coin=0.45, tower=1.0, hammer=0.9, brick=0.28, bball=0.36, soccer=0.34, cap=0.3, mic=0.42, brush=0.45, fruit=0.32)

def grid_items(path, rows):
    im = load(path); m = fg_mask(im); H, W = m.shape
    prof = m.any(1)
    bands = []; inb = False
    for y in range(H):
        if prof[y] and not inb: s = y; inb = True
        if not prof[y] and inb:
            if y - s > 12: bands.append([s, y])
            inb = False
    if inb: bands.append([s, H])
    # 合併太近的帶（同一列裡上下分開的小東西）
    while len(bands) > len(rows):
        gaps = [bands[i + 1][0] - bands[i][1] for i in range(len(bands) - 1)]
        i = int(np.argmin(gaps)); bands[i] = [bands[i][0], bands[i + 1][1]]; del bands[i + 1]
    assert len(bands) == len(rows), (path, len(bands), len(rows))
    out = {}
    for (y0, y1), ids in zip(bands, rows):
        band = np.zeros_like(m); band[y0:y1] = m[y0:y1]
        lab, n = ndi.label(band)
        objs = ndi.find_objects(lab)
        allc = [dict(x0=sl[1].start, x1=sl[1].stop, area=int((lab[sl] == i + 1).sum()), lab=[i + 1]) for i, sl in enumerate(objs)]
        # 大塊依中心分到前／側／背；小碎塊（星星、煙、火苗）跟著最近的大塊
        amax = max(c['area'] for c in allc)
        for i_, c in enumerate(allc):
            sl = objs[c['lab'][0] - 1]; c['y0'] = sl[0].start; c['y1'] = sl[0].stop
        big = [c for c in allc if c['area'] >= 0.12 * amax]
        for c in allc:
            if c['area'] >= 0.12 * amax:
                c['third'] = min(2, int((c['x0'] + c['x1']) / 2 / (W / 3)))
            else:
                def gap(b):
                    dx = max(0, b['x0'] - c['x1'], c['x0'] - b['x1']); dy = max(0, b['y0'] - c['y1'], c['y0'] - b['y1'])
                    return np.hypot(dx, dy)
                c['third'] = min(2, int((min(big, key=gap)['x0'] + min(big, key=gap)['x1']) / 2 / (W / 3)))
        for third, view in enumerate(('front', 'side', 'back')):
            comps = [dict(c, lab=list(c['lab'])) for c in allc if c['third'] == third]
            groups = []
            for c in comps:
                sl = objs[c['lab'][0] - 1]
                groups.append(dict(c, cx=(sl[1].start + sl[1].stop) / 2, cy=(sl[0].start + sl[0].stop) / 2))
            while len(groups) > len(ids):
                i = int(np.argmin([g['area'] for g in groups]))
                g = groups.pop(i)
                j = int(np.argmin([np.hypot(h['cx'] - g['cx'], h['cy'] - g['cy']) for h in groups]))
                h = groups[j]; h['x0'] = min(h['x0'], g['x0']); h['x1'] = max(h['x1'], g['x1']); h['area'] += g['area']; h['lab'] += g['lab']
            groups.sort(key=lambda g: g['cx'])
            assert len(groups) == len(ids), (path, ids, view, len(groups))
            for g, id_ in zip(groups, ids):
                out.setdefault(id_, {})[view] = (im, np.isin(lab, g['lab']))
    return out

def main(src, dst, only=None):
    only = set(only.split(',')) if only else None
    rep = {}
    jobs = []
    for f in sorted(glob.glob(os.path.join(src, '*', '*.jpg'))):
        b = os.path.basename(f)
        g = next((k for k in GRIDS if b.startswith(k)), None)
        if g:
            jobs.append(('grid', g, f)); continue
        m = re.match(r'(?:boss|raid)_(\w+?)_', b)
        if m: jobs.append(('boss', m.group(1), f)); continue
        id_ = b.split('_')[0]
        if id_ == 'me': id_ = '_'.join(b.split('_')[:2])
        jobs.append(('char', id_, f))
    for kind, key, f in jobs:
        if kind == 'grid':
            folder, rows, _ = GRIDS[key]
            ids = [i for r in rows for i in r]
            if only and not (set(ids) & only) and key not in only: continue
            items = grid_items(f, rows)
            from recon import side_faces_left
            for id_, V in items.items():
                if id_ in CONVEX:
                    import cv2
                    V = {k: (im_, cv2.fillPoly(np.zeros(m_.shape, np.uint8), [cv2.convexHull(np.argwhere(m_)[:, ::-1].astype(np.int32))], 1) > 0) for k, (im_, m_) in V.items()}
                print('  side', id_, 'L' if side_faces_left(V)[0] else 'R', flush=True)
                if only and id_ not in only and key not in only: continue
                if folder == 'mobs':
                    M = build(V, 1.0, name='mob_' + id_, ny=140, target_tris=5000, tex=768, float_up=FLOAT_MOB.get(id_, 0), side_left=SIDE_OVERRIDE.get('mob_' + id_))
                    r = export(M, os.path.join(dst, 'mobs', id_ + '.glb'))
                else:
                    M = build(V, PROP_H[id_], name='prop_' + id_, ny=100, target_tris=900, tex=256, side_left=SIDE_OVERRIDE.get('prop_' + id_))
                    r = export_static(M, os.path.join(dst, 'props', id_ + '.glb'))
                rep[folder + '/' + id_] = r; print(folder, id_, r, flush=True)
            continue
        if only and key not in only: continue
        im, V = split_thirds(f)
        if kind == 'boss':
            M = build(V, BOSS_H, name='boss_' + key, ny=210, target_tris=11000, tex=1024, float_up=FLOAT_BOSS.get(key, 0), side_left=SIDE_OVERRIDE.get('boss_' + key))
            r = export(M, os.path.join(dst, 'bosses', key + '.glb')); rep['bosses/' + key] = r
        else:
            folder = 'spirits' if key in ('angel', 'devil') else 'chars'
            M = build(V, HEIGHT[key] * K, name=key, ny=210, target_tris=10000, tex=1024, p=2.4)
            r = export(M, os.path.join(dst, folder, key + '.glb')); rep[folder + '/' + key] = r
        print(key, r, flush=True)
    return rep

if __name__ == '__main__':
    for d in ('chars', 'bosses', 'mobs', 'spirits', 'props'):
        os.makedirs(os.path.join(sys.argv[2], d), exist_ok=True)
    t = time.time()
    rep = main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)
    print('done', len(rep), 'models', round(time.time() - t), 's')
