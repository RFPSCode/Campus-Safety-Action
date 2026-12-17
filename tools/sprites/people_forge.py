# 校園安全小勇士｜人物精細化：以 Agent Sprite Forge（codeart2d／PixelSpec）產生 36x48 人物圖
# 流程：遊戲的角色資料（PAL、CLUB_STYLE）→ 本程式畫出每個姿勢 → 寫成 PixelSpec JSON
#      → Forge 的 render_pixelspec.py 渲染＋嚴格 QA（選擇性外框 selout）→ 拼成一張人物圖集給遊戲使用
# 美術來源：程式繪製（code-drawn），未使用任何影像生成模型。
import json, os, shutil, subprocess, sys
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.join(HERE, 'work')
FORGE = os.environ.get('FORGE_DIR', '/home/claude/ext/agent-sprite-forge')
RENDER = os.path.join(FORGE, 'skills/codeart2d/scripts/render_pixelspec.py')
W, H = 36, 48          # 姿勢以 36x48 構圖
SC = 2; W2, H2 = W * SC, H * SC   # 再以 Scale2x 放大成 72x96，並加上 2 倍解析度才畫得出的細節
FRAMES = ['down0', 'down1', 'down2', 'up0', 'up1', 'up2', 'side0', 'side1', 'side2', 'talk1', 'talk2']

# ---------- 顏色工具 ----------
def rgb(h):
    h = h.lstrip('#')
    if len(h) in (3, 4): h = ''.join(ch * 2 for ch in h[:3])
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def hexc(c): return '#%02x%02x%02x' % tuple(max(0, min(255, round(v))) for v in c)
def shade(h, a):   # a<0 變暗（偏冷）、a>0 變亮（偏暖）
    r, g, b = rgb(h)
    if a < 0: k = 1 + a; return hexc((r * k * 0.97, g * k * 0.98, b * k + 8 * -a))
    return hexc((r + (255 - r) * a, g + (255 - g) * a, b + (255 - b) * a * 0.85))
def lum(h): r, g, b = rgb(h); return 0.3 * r + 0.59 * g + 0.11 * b

# ---------- 畫布 ----------
class Cv:
    def __init__(s): s.g = [['.'] * W for _ in range(H)]
    def px(s, x, y, ch):
        if 0 <= x < W and 0 <= y < H and ch: s.g[y][x] = ch
    def R(s, x, y, w, h, ch):
        for yy in range(y, y + h):
            for xx in range(x, x + w): s.px(xx, yy, ch)
    def clr(s, x, y, w=1, h=1): s.R(x, y, w, h, '.')
    def get(s, x, y): return s.g[y][x] if 0 <= x < W and 0 <= y < H else '.'
    def rows(s): return [''.join(r) for r in s.g]

# ---------- 角色各部位 ----------
OUTER_SLEEVE = ('jacket', 'coat', 'cardigan')
def outer(P): return (P.get('outer') or {}).get('type')
def sleeve(P):
    # 回傳（袖子顏色, 袖子暗色, 袖長格數）：外套類用外套色長袖；longsleeve 用上衣色長袖；其他短袖
    if outer(P) in OUTER_SLEEVE: return '+', '=', 8
    if P.get('longsleeve'): return 't', 'T', 8
    return 't', 'T', 4

def legs_front(c, P, f, legC):
    # f：0 站、1 左腳抬、2 右腳抬（腳底抬高 1 格，看起來在走）
    for i, x in enumerate((13, 19)):
        lift = 2 if (f == 1 and i == 0) or (f == 2 and i == 1) else 0
        top = 36; bot = 42 - lift
        c.R(x, top, 4, bot - top + 1, 'l'); c.R(x + 3, top, 1, bot - top + 1, 'L')   # 右側陰影
        if P.get('socks') and P.get('legs') != 'pants': c.R(x, bot - 2, 4, 3, 'o'); c.R(x + 3, bot - 2, 1, 3, 'O')
        sx = x - 1 if i == 0 else x   # 鞋尖朝外
        c.R(sx, bot + 1, 5, 2, 'f'); c.R(sx, bot + 3, 5, 1, 'F'); c.px(sx + (0 if i == 0 else 4), bot + 1, 'F')
        c.px(sx + (1 if i == 0 else 3), bot + 1, 'j' if False else 'f')

def legs_back(c, P, f, legC):
    for i, x in enumerate((13, 19)):
        lift = 2 if (f == 1 and i == 0) or (f == 2 and i == 1) else 0
        bot = 42 - lift
        c.R(x, 36, 4, bot - 35, 'l'); c.R(x, 36, 1, bot - 35, 'L')
        if P.get('socks') and P.get('legs') != 'pants': c.R(x, bot - 2, 4, 3, 'o'); c.R(x, bot - 2, 1, 3, 'O')
        c.R(x, bot + 1, 4, 2, 'f'); c.R(x, bot + 3, 4, 1, 'F')

def legs_side(c, P, f):
    # 近腳 l（亮）、遠腳 L（暗）；f1 近腳在前、f2 近腳在後
    def leg(x0, x1, near):
        ch = 'l' if near else 'L'
        # 斜線腿：從臀部 (x0) 到腳踝 (x1)
        for k, y in enumerate(range(36, 43)):
            x = round(x0 + (x1 - x0) * k / 6)
            c.R(x, y, 3, 1, ch)
            if P.get('socks') and P.get('legs') != 'pants' and y >= 40: c.R(x, y, 3, 1, 'o' if near else 'O')
        c.R(x1, 43, 5, 2, 'f' if near else 'F'); c.R(x1, 45, 5, 1, 'F')
    if f == 0: leg(16, 15, False); leg(17, 17, True)
    elif f == 1: leg(16, 13, False); leg(17, 20, True)
    else: leg(16, 19, False); leg(17, 14, True)

def bottom(c, P, view, f):
    if P.get('skirt'):
        L = 39 if P.get('long') else 37
        if view == 'side':
            for y in range(32, L + 1): c.R(13 - (y - 32) // 3, y, 10 + (y - 32) // 3 * 2 - 1, 1, 'b')
            c.R(14, L, 9, 1, 'B')
        else:
            for y in range(32, L + 1): w = 12 + (y - 32) // 2 * 2; c.R(18 - w // 2, y, w, 1, 'b')
            for x in (14, 17, 20): c.R(x, 33, 1, L - 33, 'B')
            c.R(12, L, 12, 1, 'B')
    else:
        if view == 'side': c.R(14, 32, 8, 5, 'b'); c.R(14, 36, 8, 1, 'B')
        else:
            c.R(12, 32, 12, 5, 'b'); c.R(12, 36, 12, 1, 'B')
            if P.get('legs') == 'pants' or True: c.R(17, 34, 2, 3, 'B')   # 褲襠縫線
            c.R(23, 32, 1, 5, 'B')

def torso(c, P, view, f):
    if view == 'side':
        c.R(14, 22, 8, 10, 't'); c.R(14, 22, 1, 10, 'T'); c.R(14, 31, 8, 1, 'T'); c.R(20, 23, 1, 4, 'u')
        c.R(19, 22, 3, 1, 'c'); c.px(21, 23, 'c')
        if P.get('stripe'): c.R(14, 27, 8, 1, 'p')
    else:
        c.R(12, 22, 12, 10, 't'); c.R(23, 22, 1, 10, 'T'); c.R(12, 31, 12, 1, 'T'); c.R(13, 23, 1, 4, 'u')
        if view == 'down':
            c.R(14, 22, 8, 1, 'c'); c.px(15, 23, 'c'); c.px(20, 23, 'c'); c.px(16, 23, 'C'); c.px(19, 23, 'C')
            c.R(17, 23, 2, 2, 'S')   # 領口露出的脖子
        else: c.R(13, 22, 10, 1, 'c')
        if P.get('stripe'): c.R(12, 27, 12, 1, 'p')
    clothes(c, P, view)

def clothes(c, P, view):
    side, up, down = view == 'side', view == 'up', view == 'down'
    if P.get('dots'):   # 上衣圓點圖案
        for y in range(23, 31):
            for x in range(12, 24):
                if c.get(x, y) == 't' and (x + 2 * y) % 5 == 0 and (x % 2 == 0): c.px(x, y, '&')
        if P.get('dotskirt'):
            for y in range(32, 41):
                for x in range(6, 30):
                    if c.get(x, y) == 'b' and (x + 2 * y) % 5 == 0 and (x % 2 == 0): c.px(x, y, '&')
    if P.get('hoodie'):   # 帽T：帽子、抽繩、大口袋
        if down: c.R(13, 21, 10, 1, 'T'); c.R(16, 23, 1, 4, 'w'); c.R(19, 23, 1, 4, 'w'); c.R(14, 28, 8, 3, 'T'); c.R(15, 28, 6, 1, 't')
        elif up: c.R(12, 20, 12, 5, 'T'); c.R(13, 20, 10, 1, 't'); c.R(14, 24, 8, 1, 't')
        else: c.R(13, 20, 4, 5, 'T'); c.R(19, 25, 3, 3, 'T')
    o = P.get('outer') or {}; ot = o.get('type'); L = {'coat': 37, 'jacket': 32, 'cardigan': 32}.get(ot, 31)
    if ot in ('vest', 'jacket', 'coat', 'cardigan'):
        if up: c.R(12, 22, 12, L - 21, '+'); c.R(23, 22, 1, L - 21, '='); c.R(12, L, 12, 1, '=')
        elif side: c.R(13, 22, 9, L - 21, '+'); c.R(13, 22, 1, L - 21, '='); c.R(21, 23, 1, L - 22, '~'); c.R(13, L, 9, 1, '=')
        else:
            c.R(12, 22, 4, L - 21, '+'); c.R(20, 22, 4, L - 21, '+'); c.R(15, 23, 1, L - 22, '='); c.R(20, 23, 1, L - 22, '=')
            c.R(12, L, 4, 1, '='); c.R(20, L, 4, 1, '='); c.R(23, 22, 1, L - 21, '=')
            if ot in ('jacket', 'coat'): c.px(15, 22, '~'); c.px(20, 22, '~'); c.px(14, 23, '~'); c.px(21, 23, '~')   # 翻領
            if ot == 'coat': c.R(13, 30, 2, 2, '='); c.R(21, 30, 2, 2, '='); c.R(20, 25, 2, 1, '*')   # 口袋、胸前的筆
            if ot == 'cardigan':
                for y in (24, 27, 30): c.px(15, y, 'y')
            if ot == 'vest': c.R(13, 27, 2, 1, '='); c.R(21, 27, 2, 1, '=')
    if ot == 'apron':   # 圍裙
        if down: c.R(13, 25, 10, 12, '+'); c.R(13, 22, 1, 3, '+'); c.R(22, 22, 1, 3, '+'); c.R(15, 30, 6, 2, '='); c.R(13, 36, 10, 1, '=')
        elif up: c.R(12, 29, 12, 1, '+'); c.R(16, 29, 4, 2, '+'); c.R(13, 22, 1, 7, '+'); c.R(22, 22, 1, 7, '+')
        else: c.R(20, 25, 3, 12, '+'); c.R(19, 22, 1, 3, '+')
    if P.get('tie') and not up:
        if down: c.R(17, 23, 2, 1, '!'); c.R(17, 24, 2, 5, '*'); c.px(17, 29, '*'); c.px(18, 29, '!')
        else: c.R(21, 23, 1, 4, '*')
    if P.get('lanyard') and not up:   # 識別證
        if down: c.px(15, 23, '*'); c.px(16, 24, '*'); c.px(20, 23, '*'); c.px(19, 24, '*'); c.R(16, 25, 4, 4, 'w'); c.R(17, 26, 2, 1, '*'); c.R(16, 28, 4, 1, '0')
        else: c.R(20, 24, 1, 2, '*'); c.R(20, 26, 2, 3, 'w')
    if P.get('whistle') and not up:   # 哨子
        if down: c.px(16, 23, '0'); c.px(16, 24, '0'); c.px(17, 25, '0'); c.R(17, 26, 3, 2, '0'); c.px(19, 26, 'y')
        else: c.R(21, 24, 1, 2, '0'); c.R(21, 26, 2, 2, '0')
    if P.get('pack'):   # 書包
        if down: c.R(13, 22, 2, 9, '@'); c.R(21, 22, 2, 9, '@'); c.R(13, 26, 2, 1, '$'); c.R(21, 26, 2, 1, '$')
        elif up: c.R(11, 22, 14, 12, '@'); c.R(11, 22, 14, 3, '$'); c.R(14, 28, 8, 4, '$'); c.R(15, 29, 6, 2, '@'); c.R(17, 24, 2, 2, 'y')
        else: c.R(9, 22, 5, 11, '@'); c.R(9, 22, 5, 2, '$'); c.R(15, 22, 2, 7, '$')
    if P.get('chevron'):   # 運動服：白色肩片＋胸前白色 V 字條
        if down:
            c.R(12, 22, 2, 2, 'w'); c.R(22, 22, 2, 2, 'w')
            for x in range(12, 24):
                y = 29 - abs(2 * x - 35) // 4; c.R(x, y, 1, 2, 'w')
        elif up:
            c.R(12, 22, 2, 2, 'w'); c.R(22, 22, 2, 2, 'w'); c.R(12, 27, 12, 1, 'w')
        else: c.R(15, 22, 4, 2, 'w'); c.R(14, 27, 8, 1, 'w')
    if P.get('badge') and down:   # 校徽
        c.R(19, 24, 3, 3, 'w'); c.px(20, 25, 'x')
    if P.get('shortstripe') and not P.get('skirt'):   # 短褲兩側白線
        if side: c.R(18, 32, 1, 4, 'w')
        else: c.R(12, 32, 1, 4, 'w'); c.R(22, 32, 1, 4, 'w')
    if P.get('plaid') and P.get('skirt'):   # 格子裙
        Lb = 39 if P.get('long') else 37
        for y in range(33, Lb):
            for x in range(8, 28):
                if c.get(x, y) == 'b' and (y % 3 == 0 or x % 4 == 0): c.px(x, y, 'B')
                elif c.get(x, y) == 'b' and (x + y) % 7 == 0: c.px(x, y, '&')

def arms_front(c, P, f):
    sw = {0: (0, 0), 1: (-1, 1), 2: (1, -1)}[f]
    sl, sd, n = sleeve(P)
    for (x, d, edge) in ((9, sw[0], 9), (24, sw[1], 26)):
        c.R(x, 23 + d, 3, n, sl); c.R(edge, 23 + d, 1, n, sd)
        # 手臂加長到大腿中段（y23–33），比例比較自然
        c.R(x, 23 + n + d, 3, 10 - n, 's'); c.R(edge, 23 + n + d, 1, 10 - n, 'S'); c.R(x, 33 + d, 3, 1, 'S')
        if n >= 6: c.R(x, 22 + n + d, 3, 1, sd)   # 袖口

def arm_side(c, P, f, far=False):
    dx = {0: 0, 1: 3, 2: -3}[f] * (-1 if far else 1)
    ch_t, ch_s = ('T', 'S') if far else ('t', 's')
    sl, sd, n = sleeve(P)
    if not far: ch_t = sl
    elif sl == '+': ch_t = '='
    for k in range(11):
        y = 23 + k; x = 16 + round(dx * k / 10)
        c.R(x, y, 3, 1, ch_t if k < n else ch_s)
    c.R(16 + dx, 34, 3, 1, 'S')

def head_front(c, P, back=False):
    c.R(10, 5, 16, 16, 's')
    for (x, y) in ((10, 5), (11, 5), (10, 6), (25, 5), (24, 5), (25, 6), (10, 20), (25, 20), (10, 19), (25, 19), (11, 20), (24, 20)): c.clr(x, y)
    c.R(25, 8, 1, 11, 'S'); c.R(12, 20, 12, 1, 'S')          # 右臉與下巴陰影
    c.R(9, 12, 1, 3, 's'); c.R(26, 12, 1, 3, 'S')              # 耳朵
    c.R(16, 21, 4, 1, 'S')                                      # 脖子

def face_front(c, P, mouth=0):
    for ex in (13, 21):   # 眼睛：上緣深色、虹膜、白色反光
        c.R(ex, 12, 2, 1, 'e'); c.px(ex, 13, 'w'); c.px(ex + 1, 13, 'i'); c.R(ex, 14, 2, 1, 'i'); c.px(ex + 1, 14, 'e')
    c.R(12, 10, 3, 1, 'H'); c.R(21, 10, 3, 1, 'H')            # 眉毛
    c.px(12, 16, 'n'); c.px(13, 16, 'n'); c.px(22, 16, 'n'); c.px(23, 16, 'n')   # 腮紅
    c.px(17, 15, 'S')                                           # 鼻子
    if mouth == 0: c.R(17, 18, 2, 1, 'm')
    elif mouth == 1: c.R(17, 17, 2, 2, 'M')
    else: c.R(16, 17, 4, 2, 'M'); c.R(17, 18, 2, 1, 'r')
    if P.get('glasses'): c.R(12, 11, 4, 1, 'R'); c.R(20, 11, 4, 1, 'R'); c.R(12, 15, 4, 1, 'R'); c.R(20, 15, 4, 1, 'R'); c.R(12, 12, 1, 3, 'R'); c.R(15, 12, 1, 3, 'R'); c.R(20, 12, 1, 3, 'R'); c.R(23, 12, 1, 3, 'R'); c.R(16, 12, 4, 1, 'R')
    if P.get('shades'): c.R(12, 12, 12, 3, 'D'); c.px(13, 12, 'w'); c.px(21, 12, 'w')
    if P.get('stubble'): c.R(13, 18, 3, 2, 'E'); c.R(20, 18, 3, 2, 'E'); c.R(16, 19, 4, 1, 'E')

def head_side(c, P, mouth=0):
    c.R(12, 5, 14, 16, 's'); c.clr(12, 5); c.clr(25, 5); c.clr(12, 20); c.clr(25, 20); c.clr(13, 20)
    c.px(26, 14, 's'); c.px(26, 15, 'S')                        # 鼻子
    c.R(13, 20, 11, 1, 'S'); c.R(17, 21, 4, 1, 'S')             # 下巴、脖子
    c.R(16, 12, 2, 3, 's'); c.px(17, 13, 'S'); c.px(16, 14, 'S') # 耳朵
    c.R(22, 12, 2, 1, 'e'); c.px(22, 13, 'w'); c.px(23, 13, 'i'); c.R(22, 14, 2, 1, 'i')
    c.R(22, 10, 3, 1, 'H'); c.R(21, 16, 2, 1, 'n')
    if mouth == 0: c.R(24, 18, 2, 1, 'm')
    else: c.R(24, 17, 2, 2, 'M')
    if P.get('glasses'): c.R(21, 11, 4, 1, 'R'); c.R(21, 15, 4, 1, 'R'); c.R(21, 12, 1, 3, 'R'); c.R(24, 12, 1, 3, 'R'); c.R(18, 12, 3, 1, 'R')
    if P.get('shades'): c.R(21, 12, 5, 3, 'D')
    if P.get('stubble'): c.R(21, 18, 3, 2, 'E')

# ---------- 髮型 ----------
def hair_front(c, P):
    hs = P.get('hs', 'short')
    if hs == 'buzz':   # 平頭：只有薄薄一層，看得到額頭
        c.R(10, 3, 16, 5, 'h'); c.clr(10, 3); c.clr(25, 3); c.R(9, 5, 1, 6, 'h'); c.R(26, 5, 1, 6, 'H'); c.R(10, 8, 1, 3, 'h'); c.R(25, 8, 1, 3, 'H')
        for x in range(11, 25, 2): c.px(x, 7, 'H')
        c.R(13, 4, 4, 1, 'j'); return
    if hs == 'curly':   # 燙捲髮：蓬鬆、一顆顆的捲度
        for (x, y) in ((8, 3), (11, 1), (14, 1), (18, 1), (22, 1), (25, 3), (6, 7), (27, 7), (6, 11), (27, 11)): c.R(x, y, 4, 4, 'h'); c.px(x + 1, y + 1, 'j')
        c.R(9, 3, 18, 6, 'h'); c.R(7, 6, 3, 10, 'h'); c.R(26, 6, 3, 10, 'H'); c.R(7, 15, 3, 1, 'H'); c.R(26, 15, 3, 1, 'H')
        for x in range(10, 26, 3): c.R(x, 8, 2, 2, 'h'); c.px(x + 1, 9, 'H')
        for (x, y) in ((12, 4), (17, 3), (21, 5), (9, 10)): c.px(x, y, 'H')
        if P.get('ribbon'): ribbon(c, 'down')
        return
    if hs == 'braid':   # 側邊麻花辮
        for y in range(14, 31):
            c.R(7, y, 3, 1, 'h' if (y // 2) % 2 else 'H')
        c.R(7, 30, 3, 1, 'P'); c.R(8, 31, 1, 2, 'h')
    if hs == 'long':
        c.R(7, 9, 3, 18, 'h'); c.R(26, 9, 3, 18, 'H'); c.R(7, 26, 3, 1, 'H')
    if hs == 'twin':
        for (x, ch) in ((4, 'h'), (28, 'H')):
            c.R(x, 9, 4, 12, ch); c.R(x + 1, 21, 2, 2, ch); c.R(x, 9, 4, 2, 'P'); c.px(x + 1, 13, 'j' if ch == 'h' else 'h')
    if hs == 'bun': c.R(15, 1, 6, 3, 'h'); c.R(16, 1, 3, 1, 'j'); c.R(20, 2, 1, 2, 'H')
    # 頭頂與兩側
    c.R(10, 2, 16, 6, 'h'); c.clr(10, 2); c.clr(11, 2); c.clr(25, 2); c.clr(24, 2)
    c.R(9, 4, 1, 8, 'h'); c.R(26, 4, 1, 8, 'H'); c.R(10, 8, 1, 4, 'h'); c.R(25, 8, 1, 4, 'H')
    # 瀏海（鋸齒）
    for x in range(11, 25):
        c.px(x, 8, 'h'); c.px(x, 9, 'h' if (x % 3) else '.') if x not in (11, 24) else None
    c.R(11, 9, 2, 1, 'h'); c.R(23, 9, 2, 1, 'H')
    for x in range(11, 25): c.px(x, 9, 'H') if c.get(x, 9) == 'h' and x > 18 else None
    c.R(13, 3, 5, 1, 'j'); c.R(12, 4, 2, 1, 'j')                # 髮絲反光
    c.R(20, 7, 5, 1, 'H')
    if hs == 'spiky':
        for x in (11, 14, 17, 20, 23): c.R(x, 1, 2, 1, 'h')
        c.px(26, 3, 'H'); c.px(9, 3, 'h')
    if hs == 'messy':   # 亂翹的頭髮
        for (x, y, w) in ((10, 2, 3), (14, 1, 2), (17, 2, 3), (22, 1, 2), (25, 2, 2)): c.R(x, y, w, 2, 'h')
        c.px(17, 1, 'H'); c.px(8, 6, 'h'); c.px(27, 6, 'H'); c.R(13, 9, 1, 2, 'h'); c.R(19, 9, 2, 2, 'H')
    if hs == 'side':   # 旁分
        for x in range(11, 25): c.clr(x, 9)
        c.R(11, 8, 4, 1, 'h'); c.R(15, 3, 1, 5, 'H')
        for x in range(15, 25): c.R(x, 8, 1, 1 + (x - 15) // 3, 'h' if x < 22 else 'H')
        c.R(16, 7, 8, 1, 'j')
    if hs == 'bob':   # 妹妹頭：齊瀏海、兩側到下巴
        for x in range(11, 25): c.px(x, 9, 'h')
        c.R(11, 10, 14, 1, 'H')
        for x in range(11, 25): c.clr(x, 10) if x % 2 else None
        c.R(8, 7, 3, 12, 'h'); c.R(25, 7, 3, 12, 'H'); c.R(9, 19, 2, 1, 'h'); c.R(25, 19, 2, 1, 'H')
    if hs == 'pony':   # 馬尾：正面看得到一點點髮尾
        c.R(26, 9, 2, 7, 'H'); c.px(27, 16, 'H')
    if P.get('clip') and not P.get('bigbow') and hs in ('long', 'bob', 'pony', 'braid'): c.R(21, 5, 3, 1, 'P')
    if P.get('bigbow') and hs == 'pony': c.R(5, 2, 3, 4, 'P'); c.R(9, 2, 3, 4, 'P'); c.R(8, 3, 1, 2, 'P'); c.px(6, 3, 'w'); c.px(10, 3, 'w')
    if P.get('ribbon'): ribbon(c, 'down')

def ribbon(c, view):   # 蝴蝶結髮飾
    if view == 'side': c.R(14, 1, 2, 3, '^'); c.R(17, 1, 2, 3, '^'); c.R(16, 2, 1, 1, '<')
    elif view == 'up': c.R(20, 1, 2, 3, '^'); c.R(23, 1, 2, 3, '^'); c.R(22, 2, 1, 1, '<')
    else: c.R(20, 1, 2, 3, '^'); c.R(23, 1, 2, 3, '^'); c.R(22, 2, 1, 2, '<')

def hair_back(c, P):
    hs = P.get('hs', 'short')
    if hs == 'buzz':
        c.R(9, 3, 18, 12, 'h'); c.clr(9, 3); c.clr(26, 3); c.R(9, 13, 18, 2, 'H'); c.R(13, 4, 6, 1, 'j')
        for x in range(10, 26, 2): c.px(x, 12, 'H')
        return
    if hs == 'curly':
        for (x, y) in ((8, 3), (11, 1), (14, 1), (18, 1), (22, 1), (25, 3), (6, 7), (27, 7), (6, 11), (27, 11), (8, 14), (13, 15), (18, 15), (23, 14)): c.R(x, y, 4, 4, 'h'); c.px(x + 1, y + 1, 'j')
        c.R(8, 3, 20, 14, 'h'); c.R(9, 16, 18, 2, 'H')
        for (x, y) in ((12, 6), (17, 5), (21, 8), (11, 11), (19, 12)): c.px(x, y, 'H'); c.px(x + 1, y - 1, 'j')
        if P.get('ribbon'): ribbon(c, 'up')
        return
    c.R(9, 2, 18, 18, 'h'); c.clr(9, 2); c.clr(10, 2); c.clr(26, 2); c.clr(25, 2); c.clr(9, 3); c.clr(26, 3)
    c.R(9, 16, 18, 4, 'H'); c.R(23, 4, 3, 12, 'H'); c.R(13, 4, 6, 1, 'j'); c.R(12, 5, 2, 1, 'j'); c.R(11, 8, 1, 6, 'j')
    for x in range(10, 26, 3): c.px(x, 19, 'j') if hs not in ('long',) else None   # 髮尾用亮色分束，不挖洞（避免外框鋸齒）
    if hs == 'long': c.R(8, 10, 20, 17, 'h'); c.R(8, 22, 20, 5, 'H'); c.R(13, 12, 1, 8, 'j')
    if hs == 'twin':
        for x in (4, 28): c.R(x, 9, 4, 12, 'h'); c.R(x, 9, 4, 2, 'P'); c.R(x + 1, 21, 2, 2, 'H')
    if hs == 'bun': c.R(15, 1, 6, 4, 'h'); c.R(16, 1, 3, 1, 'j')
    if hs == 'spiky':
        for x in (11, 14, 17, 20, 23): c.R(x, 1, 2, 1, 'h')
    if hs == 'messy':
        for (x, y, w) in ((10, 2, 3), (14, 1, 2), (17, 2, 3), (22, 1, 2), (25, 2, 2)): c.R(x, y, w, 2, 'h')
        c.px(8, 8, 'h'); c.px(27, 9, 'H')
    if hs == 'bob': c.R(8, 8, 20, 13, 'h'); c.R(8, 19, 20, 2, 'H'); c.R(13, 9, 1, 8, 'j')
    if hs == 'pony': c.R(16, 12, 4, 14, 'h'); c.R(17, 26, 2, 2, 'H'); c.R(16, 11, 4, 2, 'P'); c.R(17, 14, 1, 9, 'j'); c.R(19, 14, 1, 11, 'H')
    if hs == 'braid':
        for y in range(18, 31): c.R(26, y, 3, 1, 'h' if (y // 2) % 2 else 'H')
        c.R(26, 30, 3, 1, 'P')
    if hs == 'side': c.R(15, 2, 1, 6, 'H')
    c.R(11, 20, 14, 1, 'H') if hs not in ('long', 'bob') else None
    if P.get('ribbon'): ribbon(c, 'up')

def hair_side(c, P):
    hs = P.get('hs', 'short')
    if hs == 'buzz':
        c.R(12, 3, 13, 5, 'h'); c.clr(12, 3); c.clr(24, 3); c.R(11, 5, 5, 8, 'h'); c.R(11, 12, 4, 2, 'H'); c.R(15, 3, 5, 1, 'j')
        for x in range(12, 24, 2): c.px(x, 7, 'H')
        return
    if hs == 'curly':
        for (x, y) in ((10, 3), (13, 1), (17, 1), (21, 1), (24, 4), (8, 7), (8, 11), (10, 14)): c.R(x, y, 4, 4, 'h'); c.px(x + 1, y + 1, 'j')
        c.R(11, 3, 14, 6, 'h'); c.R(9, 6, 7, 11, 'h'); c.R(9, 16, 5, 1, 'H'); c.R(21, 8, 4, 2, 'h'); c.px(23, 9, 'H')
        if P.get('ribbon'): ribbon(c, 'side')
        return
    if hs == 'long': c.R(10, 8, 7, 19, 'h'); c.R(10, 22, 7, 5, 'H')
    if hs == 'twin': c.R(7, 9, 4, 12, 'h'); c.R(7, 9, 4, 2, 'P'); c.R(8, 21, 2, 2, 'H')
    if hs == 'bun': c.R(13, 1, 6, 4, 'h'); c.R(14, 1, 3, 1, 'j')
    c.R(12, 2, 13, 6, 'h'); c.clr(12, 2); c.clr(24, 2)
    c.R(11, 4, 5, 8, 'h'); c.R(11, 12, 4, 4, 'H'); c.R(12, 16, 2, 1, 'H'); c.R(15, 9, 1, 3, 'H')
    c.R(20, 8, 6, 1, 'h'); c.px(25, 9, 'h'); c.px(21, 9, 'H'); c.R(16, 8, 3, 1, 'h')
    c.R(15, 3, 6, 1, 'j'); c.R(14, 4, 2, 1, 'j')
    if hs == 'spiky':
        for x in (13, 16, 19, 22): c.R(x, 1, 2, 1, 'h')
        c.px(10, 6, 'h')
    if hs == 'messy':
        for (x, y, w) in ((12, 2, 3), (16, 1, 2), (19, 2, 3), (23, 2, 2)): c.R(x, y, w, 2, 'h')
        c.px(10, 5, 'h'); c.R(23, 9, 2, 1, 'H')
    if hs == 'bob': c.R(10, 7, 7, 12, 'h'); c.R(10, 18, 7, 1, 'H'); c.R(20, 8, 6, 2, 'h'); c.R(13, 10, 1, 6, 'j')
    if hs == 'pony': c.R(8, 6, 4, 2, 'P'); c.R(6, 7, 3, 12, 'h'); c.R(6, 18, 2, 2, 'H'); c.R(7, 9, 1, 8, 'j')
    if hs == 'braid':
        for y in range(10, 27): c.R(10, y, 3, 1, 'h' if (y // 2) % 2 else 'H')
        c.R(10, 26, 3, 1, 'P')
    if hs == 'side': c.R(19, 7, 7, 2, 'h'); c.px(25, 9, 'h'); c.R(17, 3, 5, 1, 'j')
    if P.get('clip') and not P.get('bigbow') and hs in ('long', 'bob', 'pony', 'braid'): c.R(19, 5, 3, 1, 'P')
    if P.get('bigbow') and hs == 'pony': c.R(6, 3, 3, 4, 'P'); c.R(10, 3, 3, 4, 'P'); c.R(9, 4, 1, 2, 'P'); c.px(7, 4, 'w'); c.px(11, 4, 'w')
    if P.get('ribbon'): ribbon(c, 'side')

def cap(c, P, view):
    if view == 'down': c.R(9, 1, 18, 7, 'z'); c.clr(9, 1); c.clr(26, 1); c.R(8, 7, 20, 2, 'Z'); c.R(12, 2, 4, 1, 'j'); c.R(16, 3, 4, 2, 'y')
    elif view == 'up': c.R(9, 1, 18, 7, 'z'); c.clr(9, 1); c.clr(26, 1); c.R(15, 7, 6, 1, 'Z')
    else: c.R(11, 1, 14, 7, 'z'); c.clr(11, 1); c.R(22, 7, 8, 2, 'Z'); c.R(14, 2, 4, 1, 'j')

# ---------- 社團配件 ----------
def accessories(c, P, view):
    side, up = view == 'side', view == 'up'
    if P.get('band'):
        if side: c.R(12, 6, 13, 2, 'a')
        else: c.R(9, 6, 18, 2, 'a')
    if P.get('num') and view == 'down':   # 背號「7」
        c.R(16, 24, 4, 1, 'd'); c.R(19, 25, 1, 1, 'd'); c.R(18, 26, 1, 2, 'd'); c.R(17, 28, 1, 2, 'd')
    if P.get('num') and up: c.R(16, 24, 4, 1, 'd'); c.R(19, 25, 1, 1, 'd'); c.R(18, 26, 1, 2, 'd'); c.R(17, 28, 1, 2, 'd')
    if P.get('paint') and not up:
        for (x, y, ch) in ([(14, 25, 'N'), (21, 28, 'W'), (16, 29, 'I'), (20, 24, 'A')] if not side else [(16, 25, 'N'), (19, 28, 'W'), (17, 29, 'I')]): c.R(x, y, 2, 1, ch); c.px(x, y + 1, ch)
    if P.get('belt'):
        if side: c.R(14, 31, 8, 1, 'Y'); c.px(20, 31, 'y')
        else: c.R(12, 31, 12, 1, 'Y'); c.R(17, 31, 2, 1, 'y')
    if P.get('bow') and not up:
        if side: c.R(20, 22, 2, 2, 'x')
        else: c.R(14, 22, 3, 2, 'x'); c.R(19, 22, 3, 2, 'x'); c.R(17, 22, 2, 2, 'X')
    if P.get('goggles'):
        if side: c.R(12, 4, 13, 1, 'G'); c.R(20, 3, 4, 3, 'g'); c.px(21, 3, 'w')
        else:
            c.R(9, 4, 18, 1, 'G')
            if not up: c.R(11, 3, 5, 3, 'g'); c.R(20, 3, 5, 3, 'g'); c.px(12, 3, 'w'); c.px(21, 3, 'w'); c.R(16, 4, 4, 1, 'G')
    if P.get('phones'):
        if side: c.R(15, 11, 4, 5, 'J'); c.R(16, 12, 2, 3, 'N'); c.R(16, 1, 2, 10, 'J')
        else: c.R(10, 1, 16, 1, 'J'); c.R(8, 2, 1, 9, 'J'); c.R(27, 2, 1, 9, 'J'); c.R(6, 10, 4, 6, 'J'); c.R(26, 10, 4, 6, 'J'); c.R(7, 11, 2, 4, 'N'); c.R(27, 11, 2, 4, 'N')
    if P.get('beret'):
        if side: c.R(11, 1, 15, 4, 'v'); c.R(24, 2, 3, 2, 'v'); c.R(11, 4, 15, 1, 'V'); c.px(17, 0 + 1, 'V')
        else: c.R(8, 1, 20, 4, 'v'); c.R(7, 2, 1, 2, 'v'); c.R(8, 4, 20, 1, 'V'); c.R(13, 1, 4, 1, 'j')
    if P.get('nursecap'):   # 護士帽＋紅十字
        if side: c.R(13, 1, 9, 3, 'w'); c.R(12, 3, 11, 1, 'w')
        else:
            c.R(13, 1, 10, 3, 'w'); c.R(12, 3, 12, 1, 'w')
            if not up: c.R(17, 1, 2, 3, 'x'); c.R(16, 2, 4, 1, 'x')
    if P.get('hat'):
        if side: c.R(12, 1, 13, 5, 'v'); c.R(9, 5, 20, 2, 'V'); c.R(12, 4, 13, 1, 'y')
        else:
            c.R(11, 1, 14, 5, 'v'); c.R(7, 5, 22, 2, 'V'); c.R(11, 4, 14, 1, 'y')

# ---------- 組合一個影格 ----------
def frame(P, name):
    c = Cv(); legC = 'l'
    if name.startswith('side'):
        f = int(name[-1]); hs = P.get('hs')
        if hs in ('long', 'twin'): hair_side_back = True
        arm_side(c, P, f, far=True)
        legs_side(c, P, f); bottom(c, P, 'side', f); torso(c, P, 'side', f)
        if hs in ('long', 'twin'):
            cc = Cv(); hair_side(cc, P)   # 長髮在身體後面
            for y in range(H):
                for x in range(W):
                    if cc.g[y][x] != '.' and y > 15: c.px(x, y, cc.g[y][x])
        head_side(c, P); hair_side(c, P)
        if hs == 'cap': cap(c, P, 'side')
        arm_side(c, P, f)
        accessories(c, P, 'side')
        return c
    if name.startswith('up'):
        f = int(name[-1]); legs_back(c, P, f, legC); bottom(c, P, 'up', f); torso(c, P, 'up', f); arms_front(c, P, f)
        head_front(c, P, back=True); hair_back(c, P)
        if P.get('hs') == 'cap': cap(c, P, 'up')
        accessories(c, P, 'up'); return c
    f = int(name[-1]) if name.startswith('down') else 0
    mouth = int(name[-1]) if name.startswith('talk') else 0
    if P.get('hs') in ('long', 'twin'):
        hb = Cv(); hair_front(hb, P)
        for y in range(9, H):
            for x in list(range(0, 10)) + list(range(26, W)):
                if hb.g[y][x] != '.': c.px(x, y, hb.g[y][x])
    legs_front(c, P, f, legC); bottom(c, P, 'down', f); torso(c, P, 'down', f); arms_front(c, P, f)
    head_front(c, P); face_front(c, P, mouth); hair_front(c, P)
    if P.get('hs') == 'cap': cap(c, P, 'down')
    accessories(c, P, 'down')
    return c

# ---------- 2 倍精細化：Scale2x 放大（圓滑斜線、保留像素風）＋細節繪製 ----------
def scale2x(g):
    h, w = len(g), len(g[0]); o = [['.'] * (w * 2) for _ in range(h * 2)]
    at = lambda x, y: g[y][x] if 0 <= x < w and 0 <= y < h else '.'
    for y in range(h):
        for x in range(w):
            P0 = g[y][x]; A, B, C, D = at(x, y - 1), at(x + 1, y), at(x - 1, y), at(x, y + 1)
            # 臉部五官不做斜角圓滑，避免眼睛、嘴巴變形
            if P0 in 'ewimMrnR' or A in 'ewimMr' or C in 'ewimMr' or B in 'ewimMr' or D in 'ewimMr': e0 = e1 = e2 = e3 = P0
            else:
                e0 = A if C == A and C != D and A != B else P0; e1 = B if A == B and A != C and B != D else P0
                e2 = C if D == C and D != B and C != A else P0; e3 = D if B == D and B != A and D != C else P0
            o[2 * y][2 * x], o[2 * y][2 * x + 1], o[2 * y + 1][2 * x], o[2 * y + 1][2 * x + 1] = e0, e1, e2, e3
    return o
LIGHT = {'s': '2', 'h': 'j', 't': 'u', 'b': '3', 'l': '4', 'c': '6', 'z': '7', 'f': '5', 'v': '8', 'o': '9', '+': '~'}
DARK = {'s': 'S', 'h': 'H', 't': 'T', 'b': 'B', 'l': 'L', 'c': 'C', 'z': 'Z', 'f': 'F', 'v': 'V', 'o': 'O', 'u': 't', '2': 's', '+': '=', '@': '$'}
HAIR = set('hHj'); SKIN = set('sS2')
def detail(g, P, name):
    h, w = len(g), len(g[0]); at = lambda x, y: g[y][x] if 0 <= x < w and 0 <= y < h else '.'
    src = [r[:] for r in g]; sat = lambda x, y: src[y][x] if 0 <= x < w and 0 <= y < h else '.'
    for y in range(h):
        for x in range(w):
            c = src[y][x]
            if c == '.': continue
            up, lf, rt, dn = sat(x, y - 1), sat(x - 1, y), sat(x + 1, y), sat(x, y + 1)
            # 光從左上方來：外緣的左上亮一階、右下暗一階 → 立體感
            if c in LIGHT and (up == '.' or lf == '.') and rt != '.' and dn != '.': g[y][x] = LIGHT[c]; continue
            if c in DARK and (rt == '.' or dn == '.'): g[y][x] = DARK[c]; continue
            # 投影：頭髮下緣的皮膚、頭下方的衣服、裙褲下方的腿
            if c == 's' and (up in HAIR or sat(x, y - 2) in HAIR): g[y][x] = 'S'; continue
            if c == 't' and up in SKIN and name[:2] != 'up': g[y][x] = 'T'; continue
            if c in 'lo' and up in 'bB': g[y][x] = DARK[c]; continue
    # 頭髮：原本 1 倍的大塊高光改成沿頭頂弧線的細細一條「天使光圈」，瀏海尾端加上分線
    for y in range(h):
        for x in range(w):
            if g[y][x] == 'j' and not (at(x, y - 1) == '.' or at(x - 1, y) == '.'): g[y][x] = 'h'
    cols = [x for x in range(w) if any(g[y][x] in HAIR for y in range(0, 30))]
    if cols and P.get('hs') != 'cap':
        x0, x1 = min(cols), max(cols); span = x1 - x0
        for x in range(x0 + span // 5, x1 - span // 5 + 1):
            ty = next((y for y in range(h) if g[y][x] in HAIR), None)
            if ty is None or (x // 2) % 5 == 4: continue
            yy = ty + 5 + (1 if abs(x - (x0 + x1) / 2) > span * 0.22 else 0)
            if at(x, yy) == 'h' and all(at(x, yy + k) in HAIR for k in (1, 2, 3)): g[yy][x] = 'j'
        if name[:2] != 'up':
            for x in range(x0 + 4, x1 - 3):
                by = next((y for y in range(29, 4, -1) if g[y][x] in HAIR and at(x, y + 1) in SKIN), None)
                if by is not None and x % 6 == 0:
                    for k in (0, 1):
                        if at(x, by - k) in 'hj': g[by - k][x] = 'H'
    # 眼睛：2 倍解析度才能畫出的上眼線、反光點與下半部較亮的虹膜
    if name[:2] != 'up' and not P.get('shades'):
        side = name.startswith('side'); eyes = [(44, 23)] if side else [(26, 23), (42, 23)]
        st = {'kind': ['2222', '2ee2', 'e22e', '2222', '2222', '2222'],          # 笑瞇瞇的眼睛（長輩、老師）
              'sharp': ['eeee', 'iiee', 'ieei', '2ii2', '2222', '2222'],         # 細長、有點兇的眼睛
              'big': ['eeee', 'ewwe', 'iwei', 'ieei', 'i11i', '1ii1']}.get(P.get('eyes'), ['eeee', 'ewie', 'iiei', 'ieei', 'i11i', '2ii2'])
        for k, (ex, ey) in enumerate(eyes):
            for dy, row in enumerate(st):
                for dx, ch in enumerate(row):
                    if ch == '2': ch = 's'
                    g[ey + dy][ex + dx] = ch
            fx = ex - 1 if (k == 0 and not side) else ex + 4   # 眼尾的睫毛
            if at(fx, ey) in SKIN: g[ey][fx] = 'e'
        # 眼鏡框在 2 倍解析度改成 1 像素細框
        src2 = [r[:] for r in g]; s2 = lambda x, y: src2[y][x] if 0 <= x < w and 0 <= y < h else '.'
        for y in range(h):
            for x in range(w):
                if src2[y][x] != 'R': continue
                if s2(x, y - 1) == 'R' and s2(x, y + 1) != 'R' and (s2(x - 1, y) == 'R' or s2(x + 1, y) == 'R'): g[y][x] = 's'
                elif s2(x - 1, y) == 'R' and s2(x + 1, y) != 'R' and (s2(x, y - 1) == 'R' or s2(x, y + 1) == 'R') and s2(x - 2, y) != 'R': g[y][x] = 's'
        if P.get('freckles') and not side:   # 雀斑
            for (x, y) in ((22, 32), (25, 31), (24, 33), (45, 32), (48, 31), (47, 33)): g[y][x] = 'E'
        if P.get('eyes') == 'kind' and not side:   # 笑臉嘴型
            for (x, y) in ((33, 36), (38, 36)): g[y][x] = 'm'
        # 腮紅改成斜線紋
        for y in range(h):
            for x in range(w):
                if g[y][x] == 'n' and (x + y) % 2: g[y][x] = 's'
    return g

def smooth_lcorners(g):
    # 外框若在階梯狀的輪廓上出現「L 形雙像素」，就把那個凹角補成相鄰顏色，讓 1 像素外框乾淨俐落
    h, w = len(g), len(g[0])
    for _ in range(4):
        vis = lambda x, y: 0 <= x < w and 0 <= y < h and g[y][x] != '.'
        ring = lambda x, y: 0 <= x < w and 0 <= y < h and not vis(x, y) and (vis(x - 1, y) or vis(x + 1, y) or vis(x, y - 1) or vis(x, y + 1))
        fix = []
        for y in range(h):
            for x in range(w):
                if not ring(x, y): continue
                u, d, l, r = ring(x, y - 1), ring(x, y + 1), ring(x - 1, y), ring(x + 1, y)
                if u + d + l + r != 2: continue
                for (a, b, dx, dy) in ((u, l, -1, -1), (u, r, 1, -1), (d, l, -1, 1), (d, r, 1, 1)):
                    if a and b and not ring(x + dx, y + dy):
                        if vis(x + dx, y + dy): fix.append((x, y, g[y + dy][x + dx])); break
                        # 直角凹角：補一格，變成 45 度的小斜角
                        nb = [g[y + oy][x + ox] for ox, oy in ((-dx, 0), (0, -dy), (-dx, -dy)) if vis(x + ox, y + oy)]
                        if nb: fix.append((x, y, nb[0])); break
        if not fix: break
        for x, y, c in fix: g[y][x] = c
    return g

# ---------- 調色盤 ----------
def palette(P):
    skin, hair, top, bot = P['skin'], P['hair'], P['top'], P['bottom']
    legc = bot if P.get('legs') == 'pants' else skin
    dark = lambda h, a=-0.55: shade(h, a)
    pal = {
        's': skin, 'S': shade(skin, -0.16), 'n': shade('#ff8a8a', 0.15), 'e': '#2a1a24', 'i': '#5a3a2e', 'w': '#ffffff', 'm': shade(skin, -0.42), 'M': '#6a2228', 'r': '#e06a6a',
        'h': hair, 'H': shade(hair, -0.28) if lum(hair) > 60 else shade(hair, 0.12), 'j': shade(hair, 0.35) if lum(hair) < 200 else '#ffffff',
        't': top, 'T': shade(top, -0.18), 'u': shade(top, 0.25), 'c': P.get('collar', top), 'C': shade(P.get('collar', top), -0.25), 'p': P.get('stripe', top),
        'b': bot, 'B': shade(bot, -0.22), 'l': legc, 'L': shade(legc, -0.28), 'o': P.get('socks', legc), 'O': shade(P.get('socks', legc), -0.22),
        'f': P.get('shoes', '#2a2a33'), 'F': shade(P.get('shoes', '#2a2a33'), -0.35) if lum(P.get('shoes', '#2a2a33')) > 50 else '#0e0e14',
        'R': '#6b4c3b', 'D': '#141418', 'E': shade(skin, -0.3),
        'P': P.get('clip', '#ff6fb0'), 'z': P.get('cap', '#2f6fc4'), 'Z': shade(P.get('cap', '#2f6fc4'), -0.32), 'y': '#ffd23f',
        'a': P.get('band', '#ffffff'), 'd': P.get('num', '#ffffff'), 'Y': P.get('belt', '#3a2a1a'), 'x': P.get('bow', '#d23b3b'), 'X': shade(P.get('bow', '#d23b3b'), -0.3),
        'g': P.get('goggles', '#5ad1ff'), 'G': '#3a3f55', 'J': '#2a2a33', 'N': '#ff5fa2', 'W': '#ffd23f', 'I': '#5ad1ff', 'A': '#5fbf4a',
        'v': P.get('beret', P.get('hat', '#d23b3b')), 'V': shade(P.get('beret', P.get('hat', '#d23b3b')), -0.3),
    }
    oc = (P.get('outer') or {}).get('col', '#4a6fa5'); tc = P.get('tie', P.get('lanyard', '#d23b3b')); pk = P.get('pack', '#3a6ad8'); rb = P.get('ribbon', '#ff6fb0')
    pal.update({'+': oc, '=': shade(oc, -0.25), '~': shade(oc, 0.25), '*': tc if isinstance(tc, str) else '#d23b3b', '!': shade(tc if isinstance(tc, str) else '#d23b3b', -0.3),
                '@': pk, '$': shade(pk, -0.3), '&': P.get('dots', P.get('plaidc', '#ffffff')) if isinstance(P.get('dots', '#ffffff'), str) else '#ffffff', '^': rb, '<': shade(rb, -0.3), '0': '#c8ccd6'})
    # 2 倍精細化用的亮色階
    for k, base in (('2', skin), ('3', bot), ('4', legc), ('5', P.get('shoes', '#2a2a33')), ('6', P.get('collar', top)), ('7', P.get('cap', '#2f6fc4')), ('8', P.get('beret', P.get('hat', '#d23b3b'))), ('9', P.get('socks', legc))):
        pal[k] = shade(base, 0.22)
    pal['1'] = shade(pal['i'], 0.38)
    # 選擇性外框（selout）：每種顏色旁邊用它自己的深色當外框，比全黑外框柔和、細節更清楚
    outl = {'k': '#1d1626', 'q': dark(skin, -0.6), 'Q': dark(hair, -0.6) if lum(hair) > 40 else '#0b0810', 'K': dark(top, -0.62), 'U': dark(bot, -0.62), 'V2': None}
    pal.update({k: v for k, v in outl.items() if v and len(k) == 1})
    omap = {ch: 'q' for ch in 'sSnmE2'}
    omap.update({ch: 'Q' for ch in 'hHjP^<'}); omap.update({ch: 'K' for ch in 'tTucCp6+=~*!&0'}); omap.update({ch: 'U' for ch in 'bBlLoO349@$'})
    return pal, omap

def spec(key, P):
    pal, omap = palette(P)
    poses = {n: [''.join(r) for r in smooth_lcorners(detail(scale2x(frame(P, n).g), P, n))] for n in FRAMES}
    used = set(''.join(''.join(r) for r in poses.values())) - {'.'}
    pal = {k: v for k, v in pal.items() if k in used or k in ('k', 'q', 'Q', 'K', 'U')}
    omap = {k: v for k, v in omap.items() if k in pal}
    return {
        'schema': 'codeart2d.pixelspec.v1', 'name': key, 'canvas': [W2, H2], 'anchor_px': [W2 // 2, H2 - 1],
        'palette': pal, 'outline': {'mode': 'selout', 'color': 'k', 'map': omap},
        'poses': poses, 'layers': [{'name': 'body', 'origin': [0, 0], 'rows': 'down0'}],
        'frames': [{'name': n, 'layers': {'body': {'rows': n}}} for n in FRAMES],
    }

def main():
    data = json.load(open(os.path.join(WORK, 'pal.json')))
    PAL, CLUB = data['PAL'], data['CLUB']
    chars = dict(PAL)
    for g in ('me_b', 'me_g'):
        for k, st in CLUB.items(): chars[f'{g}@{k}'] = {**{a: b for a, b in PAL[g].items() if a not in ('chevron', 'badge', 'shortstripe')}, **st}
    specs = os.path.join(WORK, 'specs'); out = os.path.join(WORK, 'out')
    for d in (specs, out): shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    sheet = Image.new('RGBA', (W2 * len(FRAMES), H2 * len(chars)), (0, 0, 0, 0)); keys = []; warns = []
    for row, (key, P) in enumerate(chars.items()):
        sp = spec(key, P); fn = os.path.join(specs, key.replace('@', '_') + '.pixelspec.json'); json.dump(sp, open(fn, 'w'), ensure_ascii=False, indent=0)
        od = os.path.join(out, key.replace('@', '_'))
        r = subprocess.run([sys.executable, RENDER, '--spec', fn, '--output-dir', od, '--preview-scale', '4', '--strict-qc'], capture_output=True, text=True)
        if r.returncode != 0: print('FAIL', key, r.stdout[-500:], r.stderr[-1500:]); sys.exit(1)
        res = json.loads(r.stdout.strip().splitlines()[-1]); warns += [f'{key}:{w}' for w in res.get('warned_checks', [])]
        meta = json.load(open(os.path.join(od, 'codeart-meta.json')))
        files = {os.path.basename(o['path'])[:-4]: o['path'] for o in meta['outputs'] if o['path'].endswith('.png') and '/frames/' in o['path']}
        for i, n in enumerate(FRAMES):
            p = files.get(n)
            if not p:   # 重複的影格會共用同一個檔案
                ref = next((fr for fr in meta['pixelspec'].get('frames', []) if fr.get('name') == n), {})
                p = files.get(ref.get('reuses_name', ''), next(iter(files.values())))
            sheet.paste(Image.open(os.path.join(od, p)).convert('RGBA'), (i * W2, row * H2))
        keys.append(key)
    sheet.save(os.path.join(WORK, 'people.png'), optimize=True)
    json.dump({'w': W2, 'h': H2, 'frames': FRAMES, 'keys': keys, 'art_source': 'code (agent-sprite-forge codeart2d PixelSpec)'}, open(os.path.join(WORK, 'people.json'), 'w'), ensure_ascii=False)
    print(f'OK {len(keys)} characters, sheet {sheet.size}, warnings: {warns[:6]}')

if __name__ == '__main__':
    main()
