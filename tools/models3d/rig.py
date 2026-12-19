"""自動綁骨架＋動畫（Idle / Walk / Talk），輸出 .glb。

骨架：Root → Hips → (LegL, LegR, Spine → (Head, ArmL, ArmR))
從前視剪影自動找：兩腳分開的高度（胯下）、手臂和身體分開的高度（腋下）。
找不到腳或手（例如長裙、斗篷、果凍怪）就不做那個部位，只做整體的彈跳、擺動。
角色左手在 +x。
"""
import numpy as np, cv2, math
from gltf import GLB
from recon import intervals

def smooth(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0 + 1e-9), 0, 1)
    return t * t * (3 - 2 * t)

def detect(M):
    """M：build() 結果。回傳體素座標的胯下列、腋下列、各列身體區段。"""
    Fd = M['Fd']; ny, nx = Fd.shape
    ic = int(round(M['cxF']))
    rows = [r for r in range(ny) if Fd[r].any()]
    bottom, top = rows[0], rows[-1]; H = top - bottom
    crotch = None
    for r in range(bottom, bottom + int(0.5 * H)):
        row = Fd[r]
        if row.any() and not row[max(0, ic - 1):ic + 2].any():
            iv = intervals(row)
            left = [iv_ for iv_ in iv if iv_[1] <= ic]; right = [iv_ for iv_ in iv if iv_[0] > ic]
            if left and right:
                crotch = r
    armpit = None
    for r in range(bottom + int(0.15 * H), bottom + int(0.85 * H)):
        iv = intervals(Fd[r])
        mid = [k for k, (a, b) in enumerate(iv) if a <= ic < b]
        if mid and 0 < mid[0] < len(iv) - 1:
            a, b = iv[mid[0]]
            l, rr = iv[mid[0] - 1], iv[mid[0] + 1]
            # 兩側都有東西、而且不是太小的雜點
            if (l[1] - l[0]) > 1 and (rr[1] - rr[0]) > 1 and (b - a) > 0.15 * H:
                armpit = r
    torso = {}
    for r in range(ny):
        iv = intervals(Fd[r])
        mid = [(a, b) for (a, b) in iv if a <= ic < b]
        if mid: torso[r] = mid[0]
    return dict(bottom=bottom, top=top, H=H, crotch=crotch, armpit=armpit, torso=torso, ic=ic)

def quat_axis(axis, ang):
    s = math.sin(ang / 2); return [axis[0] * s, axis[1] * s, axis[2] * s, math.cos(ang / 2)]

def export(M, path, jpg_quality=82, emissive=False):
    P, N, UV, F = M['P'], M['N'], M['UV'], M['F']
    k, cxF, y0, fu = M['k'], M['cxF'], M['y0'], M['float_up']
    D = detect(M)
    Hm = M['height']
    to_y = lambda r: (r - y0) * k + fu
    to_x = lambda c: (c - cxF) * k
    x, y = P[:, 0], P[:, 1]
    nv = len(P)
    has_legs = D['crotch'] is not None and (D['crotch'] - D['bottom']) > 0.08 * D['H']
    has_arms = D['armpit'] is not None
    crotchY = to_y(D['crotch'] + 0.5) if has_legs else to_y(D['bottom'] + 0.25 * D['H'])
    armpitY = to_y(D['armpit']) if has_arms else to_y(D['bottom'] + 0.6 * D['H'])
    neckY = min(to_y(D['top']) - 0.25 * Hm, armpitY + 0.09 * Hm) if has_arms else to_y(D['bottom'] + 0.62 * D['H'])
    bl = 0.035 * Hm
    # ---- 權重
    w_leg = smooth(crotchY + bl, crotchY - bl, y) if has_legs else np.zeros(nv)
    hipx = 0.0
    if has_legs:
        lr = D['crotch'] - 2
        iv = intervals(M['Fd'][max(lr, D['bottom'])])
        cs = [((a + b - 1) / 2) for a, b in iv]
        L = [c for c in cs if c > D['ic']]; R = [c for c in cs if c < D['ic']]
        hipx = (abs(to_x(min(L, key=lambda c: abs(c - D['ic'])))) + abs(to_x(max(R, key=lambda c: abs(c - D['ic']))))) / 2 if L and R else 0.08 * Hm
    w_arm = np.zeros(nv); shx = 0.0
    if has_arms:
        # 每個頂點所在高度的身體區段（前視中間那一段）外面 → 手臂
        rows = np.clip(np.round((y - fu) / k + y0).astype(int), 0, M['Fd'].shape[0] - 1)
        ta = D['torso'].get(D['armpit'], (D['ic'] - 2, D['ic'] + 2))
        shx = max(abs(to_x(ta[0])), abs(to_x(ta[1] - 1)))
        edge = np.array([max(abs(to_x(D['torso'].get(r, ta)[0])), abs(to_x(D['torso'].get(r, ta)[1] - 1))) if r <= D['armpit'] else shx for r in rows])
        out = np.abs(x) - edge
        w_arm = smooth(-0.01 * Hm, 0.03 * Hm, out) * smooth(armpitY + 0.07 * Hm, armpitY + 0.02 * Hm, y) * smooth(crotchY - 0.12 * Hm, crotchY, y)
    w_head = smooth(neckY - bl, neckY + bl, y) * (1 - w_arm)
    w_leg = w_leg * (1 - w_arm)
    w_sp = np.clip(1 - w_leg - w_arm - w_head, 0, 1)
    # 關節：0 Root,1 Hips,2 Spine,3 Head,4 LegL,5 LegR,6 ArmL,7 ArmR
    left = x >= 0
    J = np.zeros((nv, 4), np.uint8); W = np.zeros((nv, 4), np.float32)
    J[:, 0] = 2; W[:, 0] = w_sp
    J[:, 1] = 3; W[:, 1] = w_head
    J[:, 2] = np.where(left, 4, 5); W[:, 2] = w_leg
    J[:, 3] = np.where(left, 6, 7); W[:, 3] = w_arm
    W /= W.sum(1, keepdims=True) + 1e-9

    g = GLB()
    ok, jpg = cv2.imencode('.jpg', M['atlas'][:, :, ::-1], [cv2.IMWRITE_JPEG_QUALITY, jpg_quality])
    tex = g.image(jpg.tobytes())
    mat = g.material(tex, M['name'])
    if emissive:
        g.j['materials'][mat]['emissiveTexture'] = {"index": tex}; g.j['materials'][mat]['emissiveFactor'] = [0.35, 0.35, 0.35]
    pos = {1: (0, crotchY, 0), 2: (0, crotchY, 0), 3: (0, neckY, 0), 4: (hipx, crotchY, 0), 5: (-hipx, crotchY, 0),
           6: (shx, armpitY + 0.04 * Hm, 0), 7: (-shx, armpitY + 0.04 * Hm, 0), 0: (0, 0, 0)}
    parent = {1: 0, 2: 1, 3: 2, 4: 1, 5: 1, 6: 2, 7: 2}
    names = ['Root', 'Hips', 'Spine', 'Head', 'LegL', 'LegR', 'ArmL', 'ArmR']
    ids = []
    for j in range(8):
        p = np.array(pos[j]); pp = np.array(pos[parent[j]]) if j in parent else np.zeros(3)
        ids.append(g.node(name=names[j], translation=[float(v) for v in (p - pp)]))
    for j in range(8):
        ch = [ids[c] for c in range(8) if parent.get(c) == j]
        if ch: g.j['nodes'][ids[j]]['children'] = ch
    ibm = np.stack([np.linalg.inv(np.array([[1, 0, 0, pos[j][0]], [0, 1, 0, pos[j][1]], [0, 0, 1, pos[j][2]], [0, 0, 0, 1]], float)).T for j in range(8)])
    sk = g.skin(ids, ibm, ids[0])
    me = g.mesh(P, N, UV, F, mat, J, W, M['name'], extra_uv=(M['UV1'], M['UV2']) if M.get('proj') else ())
    if M.get('proj'): g.j['materials'][mat]['extras'] = {'viewProj': 1}
    mesh_node = g.node(name=M['name'], mesh=me, skin=sk)
    top = g.node(name=M['name'] + '_root', children=[ids[0], mesh_node])
    g.j['scenes'][0]['nodes'] = [top]

    # ---- 動畫
    X, Z = (1, 0, 0), (0, 0, 1)
    def loop(T, n, f):
        t = np.linspace(0, T, n + 1); return t, np.array([f(tt / T * 2 * math.pi) for tt in t])
    hp = np.array(pos[1]) - np.array(pos[0])
    tr = []
    # Idle：呼吸、輕晃
    T = 2.4
    t, v = loop(T, 24, lambda a: [hp[0], hp[1] + 0.006 * Hm * math.sin(a), hp[2]]); tr.append((ids[1], 'translation', t, v))
    t, v = loop(T, 24, lambda a: [1 + 0.012 * math.sin(a + 1), 1 - 0.018 * math.sin(a + 1), 1 + 0.012 * math.sin(a + 1)]); tr.append((ids[2], 'scale', t, v))
    t, v = loop(T, 24, lambda a: quat_axis(Z, 0.035 * math.sin(a))); tr.append((ids[3], 'rotation', t, v))
    if has_arms:
        t, v = loop(T, 24, lambda a: quat_axis(Z, 0.05 * math.sin(a))); tr.append((ids[6], 'rotation', t, v))
        t, v = loop(T, 24, lambda a: quat_axis(Z, -0.05 * math.sin(a))); tr.append((ids[7], 'rotation', t, v))
    g.animation('Idle', tr)
    # Walk
    T = 0.7; tr = []
    t, v = loop(T, 16, lambda a: [hp[0], hp[1] + abs(math.sin(a)) * 0.035 * Hm, hp[2]]); tr.append((ids[1], 'translation', t, v))
    t, v = loop(T, 16, lambda a: quat_axis(Z, 0.05 * math.sin(a) * (0.4 if has_legs else 1.6))); tr.append((ids[2], 'rotation', t, v))
    if has_legs:
        t, v = loop(T, 16, lambda a: quat_axis(X, 0.55 * math.sin(a))); tr.append((ids[4], 'rotation', t, v))
        t, v = loop(T, 16, lambda a: quat_axis(X, -0.55 * math.sin(a))); tr.append((ids[5], 'rotation', t, v))
    else:
        t, v = loop(T, 16, lambda a: [1 + 0.04 * math.cos(2 * a), 1 - 0.06 * math.cos(2 * a), 1 + 0.04 * math.cos(2 * a)]); tr.append((ids[2], 'scale', t, v))
    if has_arms:
        t, v = loop(T, 16, lambda a: quat_axis(X, -0.5 * math.sin(a))); tr.append((ids[6], 'rotation', t, v))
        t, v = loop(T, 16, lambda a: quat_axis(X, 0.5 * math.sin(a))); tr.append((ids[7], 'rotation', t, v))
    t, v = loop(T, 16, lambda a: quat_axis(X, 0.04 + 0.03 * math.sin(2 * a))); tr.append((ids[3], 'rotation', t, v))
    g.animation('Walk', tr)
    # Talk：點頭、手微動
    T = 0.8; tr = []
    t, v = loop(T, 16, lambda a: quat_axis(X, 0.09 * math.sin(a))); tr.append((ids[3], 'rotation', t, v))
    t, v = loop(T * 3, 24, lambda a: [hp[0], hp[1] + 0.005 * Hm * math.sin(a), hp[2]]); tr.append((ids[1], 'translation', t, v))
    if has_arms:
        t, v = loop(T * 2, 16, lambda a: quat_axis(X, -0.25 - 0.15 * math.sin(a))); tr.append((ids[6], 'rotation', t, v))
    g.animation('Talk', tr)
    size = g.write(path)
    return dict(size=size, legs=bool(has_legs), arms=bool(has_arms), tris=len(F))

def export_static(M, path, jpg_quality=82):
    """道具：不綁骨架、不做動畫（遊戲裡自己轉動、飛行）。"""
    g = GLB()
    ok, jpg = cv2.imencode('.jpg', M['atlas'][:, :, ::-1], [cv2.IMWRITE_JPEG_QUALITY, jpg_quality])
    mat = g.material(g.image(jpg.tobytes()), M['name'])
    me = g.mesh(M['P'], M['N'], M['UV'], M['F'], mat, name=M['name'], extra_uv=(M['UV1'], M['UV2']) if M.get('proj') else ())
    if M.get('proj'): g.j['materials'][mat]['extras'] = {'viewProj': 1}
    g.j['scenes'][0]['nodes'] = [g.node(name=M['name'], mesh=me)]
    return dict(size=g.write(path), tris=len(M['F']))
