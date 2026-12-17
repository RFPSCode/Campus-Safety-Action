# 校園安全小勇士 — 原創管弦配樂（SNES 時代 RPG 編曲風格；旋律皆為原創）
# 產生 MIDI → fluidsynth(FluidR3_GM) 渲染 → numpy 加 SNES 風格回音、靜態音量校正 → 切出無縫循環 → mp3
import pretty_midi as PM, numpy as np, subprocess, json, os, sys, random, wave
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'music'); os.makedirs(OUT, exist_ok=True)
TMP = '/tmp/mus'; os.makedirs(TMP, exist_ok=True)
SF2 = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
SR = 44100
NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def n2m(s):  # 'C#5' 'Bb4'
    p = NOTE[s[0]]; i = 1
    while i < len(s) and s[i] in '#b': p += 1 if s[i] == '#' else -1; i += 1
    return p + 12 * (int(s[i:]) + 1)
QUAL = {'': [0, 4, 7], 'm': [0, 3, 7], '7': [0, 4, 7, 10], 'm7': [0, 3, 7, 10], 'maj7': [0, 4, 7, 11], 'dim': [0, 3, 6], 'sus4': [0, 5, 7], 'add9': [0, 4, 7, 14], 'm9': [0, 3, 7, 14]}
def chord(name, base=48):  # 回傳 (根音 pitch class 的低音, 和弦音列表)
    bass = None
    if '/' in name: name, bass = name.split('/')
    r = NOTE[name[0]]; i = 1
    while i < len(name) and name[i] in '#b': r += 1 if name[i] == '#' else -1; i += 1
    q = QUAL[name[i:]]
    root = base + (r - base) % 12
    notes = [root + x for x in q]
    if bass:
        b = NOTE[bass[0]] + (1 if '#' in bass else -1 if 'b' in bass[1:] else 0)
        bm = base - 12 + (b - base) % 12
    else: bm = root - 12
    return bm, notes

class Song:
    def __init__(s, name, bpm, bars, intro_bars=0, beats=4, reps=1):
        s.name, s.bpm, s.bars, s.intro, s.beats = name, bpm, bars, intro_bars, beats
        s.ev = {}; s.progs = {}
    def sec(s, beat): return beat * 60.0 / s.bpm
    def note(s, key, pitch, beat, dur, vel, prog=None, loop=True, drum=False):
        """loop=True：循環段內的拍數；loop=False：從曲首起算（前奏／短音效）"""
        if key not in s.progs: s.progs[key] = (prog or 0, drum)
        hum = (sum(map(ord, key)) * 7 + int(round(beat * 96)) * 13 + pitch * 5) % 9 - 4  # 決定性的力度起伏
        v = int(max(1, min(127, vel + hum)))
        if 0 <= pitch <= 127: s.ev.setdefault(key, []).append(('L' if loop else 'I', beat, dur, int(pitch), v))
    def _midi(s, part, tail_beats):
        pm = PM.PrettyMIDI(initial_tempo=s.bpm); last = 0
        for key, evs in s.ev.items():
            prog, drum = s.progs[key]; ins = PM.Instrument(program=prog, is_drum=drum, name=key)
            for (pt, b, d, p, v) in evs:
                if pt != part: continue
                st = s.sec(b); en = max(st + 0.03, s.sec(b + d) - 0.01)
                ins.notes.append(PM.Note(velocity=v, pitch=p, start=st, end=en)); last = max(last, en)
            if ins.notes: pm.instruments.append(ins)
        # 延長渲染時間，讓殘響／釋放完整收尾
        hold = PM.Instrument(program=0, name='hold'); hold.control_changes.append(PM.ControlChange(110, 0, max(last, s.sec(tail_beats)) + 5.0)); pm.instruments.append(hold)
        return pm
    def _render(s, pm, tag):
        mid = f'{TMP}/{s.name}_{tag}.mid'; wav = f'{TMP}/{s.name}_{tag}.wav'; pm.write(mid)
        subprocess.run(['fluidsynth', '-ni', '-q', '-g', '0.55', '-r', str(SR), '-o', 'synth.reverb.active=1', '-o', 'synth.reverb.room-size=0.55', '-o', 'synth.reverb.level=0.35',
                        '-o', 'synth.chorus.active=0', '-F', wav, SF2, mid], check=True, capture_output=True)
        with wave.open(wav) as w: a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).reshape(-1, 2).astype(np.float32) / 32768
        return snes_echo(a)
    def render(s, stinger=False, tail=3.0):
        L = s.sec(s.bars * s.beats); I = s.sec(s.intro * s.beats); pad = 0.5
        Ln = int(round(L * SR)); In = int(round(I * SR)); Pn = int(pad * SR)
        if stinger:
            a = s._render(s._midi('I', s.bars * s.beats), 'st'); win = a[:int((L + tail) * SR)]; meta = None
        else:
            lp = s._render(s._midi('L', s.bars * s.beats), 'loop')
            if len(lp) < 2 * Ln: lp = np.concatenate([lp, np.zeros((2 * Ln - len(lp), 2), np.float32)])
            S = lp[:Ln].copy(); t = lp[Ln:]
            k = 0
            while k < len(t): seg = t[k:k + Ln]; S[:len(seg)] += seg; k += Ln   # 把尾音繞回開頭＝穩定重複時的真實樣貌
            if s.intro:
                ia = s._render(s._midi('I', s.intro * s.beats), 'intro')
                tot = In + 2 * Ln + Pn; win = np.zeros((tot, 2), np.float32)
                m = min(len(ia), tot); win[:m] += ia[:m]
                f = lp[:Ln]; win[In:In + Ln] += f
                win[In + Ln:In + 2 * Ln] += S; win[In + 2 * Ln:] += S[:Pn]
                meta = {'loop': round(Ln / SR, 5), 'start': round((In + Ln) / SR, 5), 'intro': round(I, 4)}
            else:
                win = np.concatenate([S[-Pn:], S, S[:Pn]])
                meta = {'loop': round(Ln / SR, 5), 'start': pad, 'intro': 0}
        win = master(win)
        if stinger:
            fl = int(0.4 * SR); win[-fl:] *= np.linspace(1, 0, fl)[:, None]
        out = f'{OUT}/{s.name}.mp3'; raw = f'{TMP}/{s.name}_m.wav'
        with wave.open(raw, 'wb') as w:
            w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(win, -1, 1) * 32767).astype(np.int16).tobytes())
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-c:a', 'libmp3lame', '-b:a', '112k' if not stinger else '96k', out], check=True)
        print(f'{s.name}: {len(win)/SR:.1f}s  {os.path.getsize(out)//1024} KB  {meta}')
        return meta

    def mel(s, key, prog, bars_txt, start_bar=0, tr=0, vel=90, legato=0.95, loop=True):
        bars = [b.strip() for b in bars_txt.strip().split('|') if b.strip()]
        for bi, bt in enumerate(bars):
            beat = (start_bar + bi) * s.beats; tot = 0
            for tok in bt.split():
                p, d = tok.split(':'); d = float(d)
                if p != 'r':
                    acc = vel + (8 if abs((beat + tot) % s.beats) < 1e-6 else 0)
                    s.note(key, n2m(p) + tr, beat + tot, d * legato, acc, prog, loop)
                tot += d
            assert abs(tot - s.beats) < 1e-6, f'{s.name} {key} 第{start_bar+bi+1}小節 拍數 {tot}'
    def pad(s, key, prog, chords, base=60, vel=60, every=1, loop=True, start_bar=0, top=None):
        for i, c in enumerate(chords):
            _, ns = chord(c, base)
            if top: ns = ns[:top]
            for p in ns: s.note(key, p, (start_bar + i) * s.beats, s.beats * every, vel, prog, loop)
    def bass(s, key, prog, chords, pat, base=36, vel=85, loop=True, start_bar=0):
        DEG = {'r': 0, '5': 7, '8': 12, '3': 4, 'm3': 3, 'b7': 10, '4': 5, '6': 9, '-5': -5}
        for i, c in enumerate(chords):
            bm, ns = chord(c, base + 12)
            root = ns[0] - 12
            for (b, dg, d) in pat:
                p = (bm if (dg == 'r' and '/' in c) else root + DEG[dg])
                s.note(key, p, (start_bar + i) * s.beats + b, d, vel, prog, loop)
    def arp(s, key, prog, chords, rate=0.5, base=60, vel=60, shape=(0, 1, 2, 3, 2, 1), octs=2, loop=True, start_bar=0):
        for i, c in enumerate(chords):
            _, ns = chord(c, base)
            tones = [n + 12 * o for o in range(octs) for n in ns[:3]] + [ns[0] + 12 * octs]
            k = 0; b = 0.0
            while b < s.beats - 1e-6:
                idx = shape[k % len(shape)]
                s.note(key, tones[min(idx, len(tones) - 1)], (start_bar + i) * s.beats + b, rate * 1.8, vel, prog, loop)
                b += rate; k += 1
    def drum(s, pattern, bars, vel=80, start_bar=0, loop=True):
        for bi in range(bars):
            for nn, pat in pattern.items():
                step = s.beats / len(pat)
                for j, ch in enumerate(pat):
                    if ch in 'xXo':
                        v = vel + (20 if ch == 'X' else -25 if ch == 'o' else 0)
                        s.note('drums', nn, (start_bar + bi) * s.beats + j * step, 0.1, v, 0, loop, True)

def snes_echo(a):
    # SNES 的 echo：兩個回音點、輕微回授、稍暗的音色（低通），左右錯開
    out = a.copy(); d1, d2 = int(0.19 * SR), int(0.29 * SR)
    from scipy.signal import lfilter, butter
    b, aa = butter(2, 5200 / (SR / 2)); wet = lfilter(b, aa, a, axis=0)
    e = np.zeros_like(a)
    for i, (d, g) in enumerate([(d1, 0.22), (d2, 0.16), (d1 + d2, 0.08), (2 * d2, 0.05)]):
        sh = np.zeros_like(a); sh[d:] = wet[:-d]
        if i % 2: sh = sh[:, ::-1]
        e += sh * g
    out = out + e
    b2, a2 = butter(2, 13500 / (SR / 2)); out = lfilter(b2, a2, out, axis=0)
    return out
def master(x):
    rms = np.sqrt(np.mean(x ** 2)) + 1e-9; x = x * (10 ** (-17 / 20) / rms)
    return np.tanh(x * 1.1) / np.tanh(1.1)

# ---------------- 樂器 ----------------
STR, STR2, TREM, PIZZ, HARP, TIMP, CHOIR, HIT = 48, 49, 44, 45, 46, 47, 52, 55
TPT, TBN, TUBA, MUTE, HORN, BRASS = 56, 57, 58, 59, 60, 61
OBOE, BSN, CLAR, PICC, FLUTE = 68, 70, 71, 72, 73
CELESTA, GLOCK, MBOX, MARIMBA, BELLS, PIANO, CBASS, CELLO, VLN = 8, 9, 10, 12, 14, 0, 43, 42, 40
KICK, SNARE, HH, CRASH, RIDE, TOM = 36, 38, 42, 49, 51, 45

def title(name='title', bpm=108, soft=False):
    s = Song(name, bpm, 16)
    ch = ['C', 'G/B', 'Am', 'F', 'Dm', 'G', 'C', 'C', 'F', 'G', 'Em', 'Am', 'Dm', 'G', 'C', 'G']
    m = '''G4:1 C5:1 E5:1.5 D5:.5 | D5:2 B4:1 G4:1 | A4:1 C5:1 E5:1 A5:1 | G5:2 F5:1 E5:1 | D5:1.5 E5:.5 F5:1 A5:1 | G5:2 B4:1 D5:1 | C5:3 G4:1 | C5:4 |
           A5:1.5 G5:.5 F5:1 A5:1 | G5:1.5 F5:.5 E5:1 D5:1 | E5:1 G5:1 B5:1 G5:1 | A5:3 E5:1 | F5:1 A5:1 D6:1.5 C6:.5 | B5:2 G5:1 B5:1 | C6:3 G5:1 | E5:2 D5:2'''
    if soft:
        s.mel('lead', FLUTE, m, vel=78); s.mel('lead2', STR, m, tr=-12, vel=60)
        s.pad('pad', STR2, ch, 60, 50); s.pad('choir', CHOIR, ch, 60, 38)
        s.arp('harp', HARP, ch, 0.5, 55, 58); s.bass('bass', CBASS, ch, [(0, 'r', 2), (2, '5', 2)], vel=70)
        s.mel('cel', CELESTA, m, start_bar=0, tr=12, vel=40)
        return s
    s.mel('lead', TPT, m, tr=-12, vel=92); s.mel('lead2', STR, m, vel=78); s.mel('glock', GLOCK, m.split('|', 8)[8] if False else m, tr=0, vel=36)
    s.pad('horn', HORN, ch, 55, 58, top=3); s.pad('str', STR2, ch, 60, 52)
    s.arp('harp', HARP, ch, 0.5, 55, 62)
    s.bass('bass', PIZZ, ch, [(0, 'r', .8), (1, '5', .8), (2, 'r', .8), (3, '5', .8)], vel=80); s.bass('cb', CBASS, ch, [(0, 'r', 2), (2, 'r', 2)], vel=70)
    s.drum({SNARE: 'o..o..o.o.o.o..o', KICK: 'x.......x.......'}, 16, 60)
    for b in [0, 8]: s.note('drums', CRASH, b * 4, 1, 80, 0, True, True)
    for b in [6, 7, 14, 15]: s.note('timp', 36 + (7 if b % 2 else 0), b * 4, 1, 95, TIMP); s.note('timp', 36, b * 4 + 3, 1, 80, TIMP)
    return s

def campus():
    s = Song('campus', 120, 16)
    ch = ['F', 'C', 'Dm', 'Bb', 'F', 'Gm', 'C', 'C', 'Bb', 'F', 'Gm', 'Dm', 'Bb', 'C', 'F', 'C']
    m = '''C5:.5 F5:.5 A5:1 G5:.5 F5:.5 G5:1 | E5:1.5 C5:.5 G5:2 | F5:.5 E5:.5 D5:1 A5:1 F5:1 | D5:1.5 F5:.5 Bb5:1 A5:1 |
           A5:.5 G5:.5 F5:1 C6:1.5 A5:.5 | G5:1 Bb5:1 D5:1 G5:1 | E5:1 G5:.5 F5:.5 E5:1 D5:1 | C5:2 E5:.5 F5:.5 G5:1 |
           F5:1 D5:.5 F5:.5 Bb5:1 A5:.5 G5:.5 | A5:1.5 F5:.5 C5:2 | Bb4:.5 D5:.5 G5:1 F5:.5 E5:.5 D5:1 | F5:1.5 E5:.5 D5:1 A4:1 |
           Bb4:1 D5:1 F5:1 Bb5:1 | A5:1 G5:1 E5:1 C5:1 | F5:1.5 G5:.5 A5:1 C6:1 | G5:2 E5:1 C5:1'''
    s.mel('flute', FLUTE, m, vel=88); s.mel('oboe', OBOE, m, tr=-12, vel=62)
    s.mel('glock', GLOCK, m, vel=30)
    s.bass('pizz', PIZZ, ch, [(0, 'r', .9), (2, '5', .9)], vel=88)
    for i, c in enumerate(ch):
        _, ns = chord(c, 60)
        for b in (1, 3):
            for p in ns: s.note('pizz2', p, i * 4 + b, .5, 55, PIZZ)
    s.pad('horn', HORN, ch, 53, 48, top=2)
    s.pad('str', STR2, ch, 60, 40)
    s.drum({SNARE: '..o...o...o..oo.', KICK: 'x.......x.......', HH: 'o.o.o.o.o.o.o.o.'}, 16, 50)
    for b in [3, 7, 11, 15]: s.note('drums', SNARE, b * 4 + 3.5, .1, 70, 0, True, True)
    return s

def story():
    s = Song('story', 84, 16)
    ch = ['G', 'Em', 'C', 'D', 'G', 'Bm', 'C', 'D', 'Em', 'C', 'G', 'D', 'C', 'D', 'G', 'D']
    m = '''D5:1.5 B4:.5 G4:1 A4:1 | B4:2 E5:2 | E5:1 D5:1 C5:1 E5:1 | D5:3 r:1 | D5:1.5 E5:.5 D5:1 B4:1 | F#5:2 D5:2 | E5:1 G5:1 E5:1 C5:1 | A4:3 r:1 |
           B4:1.5 C5:.5 B4:1 G4:1 | E5:2 C5:2 | D5:1 B4:1 G4:1 B4:1 | A4:2 F#4:2 | G4:1 C5:1 E5:1 G5:1 | F#5:2 A5:1 F#5:1 | G5:4 | G5:2 r:2'''
    s.mel('clar', CLAR, m, vel=80, legato=1.0)
    s.arp('harp', HARP, ch, 0.5, 55, 60, shape=(0, 1, 2, 3, 4, 3, 2, 1))
    s.pad('str', STR2, ch, 55, 42); s.bass('cb', CBASS, ch, [(0, 'r', 4)], vel=62)
    for i in range(16):
        if i % 2 == 1:
            _, ns = chord(ch[i], 72); s.note('cel', ns[2] + 12, i * 4 + 3, 1, 42, CELESTA); s.note('cel', ns[1] + 12, i * 4 + 3.5, 1, 38, CELESTA)
    return s

def danger():
    s = Song('danger', 96, 8)
    ch = ['Dm', 'Dm', 'Bb', 'A', 'Dm', 'Gm', 'Bb', 'A']
    for i, c in enumerate(ch):
        bm, ns = chord(c, 48); r = ns[0] - 12
        for k, d in enumerate([0, 0, 1, 0, 0, 0, 1, 3]):
            s.note('ost', r + d, i * 4 + k * .5, .45, 82 + (10 if k % 4 == 0 else 0), CELLO); s.note('cb', r + d - 12, i * 4 + k * .5, .45, 70, CBASS)
    m = '''D3:1 F3:1 E3:.5 D3:.5 C#3:1 | D3:2 A2:2 | Bb2:1 D3:1 F3:1 E3:1 | A2:3 r:1 | D3:.5 E3:.5 F3:1 G3:1 A3:1 | Bb3:2 G3:2 | F3:1 E3:1 D3:1 C#3:1 | E3:2 A2:2'''
    s.mel('bsn', BSN, m, tr=12, vel=84); s.mel('horn', HORN, m, tr=12, vel=50)
    s.pad('trem', TREM, ch, 72, 40, top=3)
    for b in [0, 4]: s.note('timp', 38, b * 4, 1.5, 100, TIMP)
    for b in [3, 7]:
        for k in range(8): s.note('timp', 33, b * 4 + 2 + k * .25, .25, 50 + k * 6, TIMP)
    for b in [1, 5]: s.note('mute', 63, b * 4 + 2.5, .4, 70, MUTE); s.note('mute', 64, b * 4 + 3, .4, 75, MUTE)
    return s

def tragedy():
    s = Song('tragedy', 66, 8)
    ch = ['Am', 'F', 'C', 'E', 'Am', 'Dm', 'F', 'E']
    m = 'E5:1.5 D5:.5 C5:1 B4:1 | C5:2 A4:2 | G4:1 C5:1 E5:1 G5:1 | G#5:3 E5:1 | A5:1.5 G5:.5 F5:1 E5:1 | F5:2 D5:2 | C5:1 A4:1 F5:1 E5:1 | E5:4'
    s.mel('pno', PIANO, m, vel=78, legato=1.1); s.mel('vln', STR, m, tr=-12, vel=46)
    s.arp('pnoarp', PIANO, ch, 1.0, 48, 46, shape=(0, 1, 2, 1))
    s.pad('str', STR2, ch, 55, 40); s.bass('cb', CBASS, ch, [(0, 'r', 4)], vel=58)
    return s

def boss():
    s = Song('boss', 152, 16)
    ch = ['Cm', 'Cm', 'Ab', 'Bb', 'Cm', 'Cm', 'Fm', 'G', 'Ab', 'Bb', 'Gm', 'Cm', 'Ab', 'Bb', 'G', 'G']
    for i, c in enumerate(ch):
        bm, ns = chord(c, 48); r = ns[0] - 12
        for k, d in enumerate([0, 0, 12, 0, 0, 10, 0, 7]):
            s.note('ost', r + d, i * 4 + k * .5, .42, 84 + (12 if k in (0, 3, 6) else 0), STR); s.note('cb', r + d - 12 if d < 12 else r - 12, i * 4 + k * .5, .42, 78, CBASS)
    m = '''G5:.5 G5:.5 Eb5:.5 G5:.5 C6:1 Bb5:1 | Ab5:.5 G5:.5 F5:.5 Eb5:.5 G5:2 | Ab5:.5 Ab5:.5 C6:.5 Ab5:.5 Eb6:1 C6:1 | D6:1.5 Bb5:.5 F5:2 |
           G5:.5 G5:.5 Eb5:.5 G5:.5 C6:1 D6:1 | Eb6:1 D6:.5 C6:.5 G5:2 | F5:.5 Ab5:.5 C6:.5 F6:.5 Eb6:1 C6:1 | B5:3 G5:1 |
           C6:1.5 Ab5:.5 Eb5:1 C6:1 | D6:1.5 Bb5:.5 F5:1 D6:1 | Bb5:.5 C6:.5 D6:1 G5:1 Bb5:1 | C6:2 G5:1 Eb5:1 | Ab5:1 C6:1 Eb6:1 Ab6:1 | G6:1.5 F6:.5 D6:2 |
           G6:.5 F6:.5 Eb6:.5 D6:.5 C6:.5 B5:.5 Ab5:.5 G5:.5 | B5:2 D6:2'''
    s.mel('tpt', TPT, m, tr=-12, vel=96, legato=.9); s.mel('vln', STR, m, vel=74, legato=.9); s.mel('horn', HORN, m, tr=-24, vel=56)
    for i, c in enumerate(ch):
        _, ns = chord(c, 60)
        for b in (1.5, 3.5):
            for p in ns: s.note('brass', p, i * 4 + b, .35, 92, BRASS)
    s.drum({SNARE: 'x.o.x.o.x.o.xooo', KICK: 'x..x..x.x..x..x.', HH: 'x.x.x.x.x.x.x.x.'}, 16, 72)
    for b in [0, 4, 8, 12]: s.note('drums', CRASH, b * 4, 1, 95, 0, True, True); s.note('timp', 36, b * 4, 1, 110, TIMP); s.note('hit', 60, b * 4, .5, 80, HIT)
    for b in [7, 15]:
        for k in range(8): s.note('timp', 43, b * 4 + 2 + k * .25, .25, 60 + k * 7, TIMP)
    return s

def victory():
    s = Song('victory', 132, 8, intro_bars=2)
    # 開場號角（原創：附點上行琶音）
    fan = 'Bb4:.75 D5:.25 F5:.75 Bb5:.25 D6:2 | C6:.5 D6:.5 Eb6:.5 C6:.5 D6:2'
    s.mel('tpt', TPT, fan, tr=-12, vel=105, loop=False); s.mel('tpt2', TPT, fan, tr=-16, vel=80, loop=False); s.mel('vln', STR, fan, vel=80, loop=False)
    for b, c in [(0, 'Bb'), (1, 'Bb')]:
        _, ns = chord(c, 58)
        for p in ns: s.note('brass', p, b * 4 + 2, 2, 90, BRASS, loop=False)
    s.note('drums', CRASH, 2, 1, 110, 0, False, True); s.note('drums', CRASH, 6, 1, 110, 0, False, True)
    for k in range(12): s.note('timp', 34, k * .25, .25, 60 + k * 4, TIMP, loop=False)
    s.note('timp', 34, 6, 2, 120, TIMP, loop=False)
    ch = ['Bb', 'F', 'Gm', 'Eb', 'Bb', 'Eb', 'F', 'F']
    m = 'F5:1 D5:.5 F5:.5 Bb5:1 A5:1 | G5:.5 A5:.5 G5:.5 F5:.5 C5:2 | D5:1 G5:1 Bb5:1 G5:1 | Eb5:1.5 F5:.5 G5:2 | F5:1 Bb5:1 D6:1 Bb5:1 | C6:1.5 Bb5:.5 G5:2 | A5:1 C6:1 F5:1 A5:1 | Bb5:2 F5:2'
    s.mel('flute', FLUTE, m, vel=86); s.mel('glock', GLOCK, m, vel=40); s.mel('horn', HORN, m, tr=-12, vel=60)
    s.bass('pizz', PIZZ, ch, [(0, 'r', .8), (1, '5', .8), (2, 'r', .8), (3, '5', .8)], vel=84)
    s.pad('str', STR2, ch, 60, 46)
    s.drum({SNARE: '..o...o...o...oo', KICK: 'x.......x.......', HH: 'o.o.o.o.o.o.o.o.'}, 8, 55)
    return s

def defeat():
    s = Song('defeat', 60, 4, intro_bars=1)
    s.mel('oboe', OBOE, 'D5:1 C#5:1 C5:1 Bb4:1', vel=70, loop=False)
    for p in [50, 53, 57]: s.note('str', p, 0, 4, 46, STR2, loop=False)
    ch = ['Dm', 'Bb', 'Gm', 'A']
    s.mel('oboe', OBOE, 'A4:2 F4:1 D4:1 | F4:3 D4:1 | G4:2 Bb4:1 A4:1 | A4:4', vel=70, legato=1.05)
    s.pad('str', STR2, ch, 55, 42); s.bass('cb', CBASS, ch, [(0, 'r', 4)], vel=55)
    s.arp('harp', HARP, ch, 1.0, 55, 40, shape=(0, 1, 2, 3))
    return s

# ---------------- 短音效（不循環）----------------
def st_lvup():
    s = Song('st_lvup', 120, 1, reps=1)
    for k, p in enumerate([58, 62, 65, 70, 74, 77, 82, 86]): s.note('harp', p, k * .125, 1.5, 80, HARP, loop=False)
    for p in [70, 74, 77, 82]: s.note('bells', p, 1, 2.5, 70, CELESTA, loop=False); s.note('str', p - 12, 1, 3, 60, STR2, loop=False)
    s.note('glock', 94, 1, 2, 70, GLOCK, loop=False)
    return s
def st_badge():
    s = Song('st_badge', 120, 2, reps=1)
    s.mel('tpt', TPT, 'C5:.5 E5:.5 G5:.5 C6:2.5 | r:4', tr=-12, vel=100, loop=False); s.mel('vln', STR, 'C5:.5 E5:.5 G5:.5 C6:2.5 | r:4', vel=80, loop=False)
    for p in [60, 64, 67, 72]: s.note('brass', p, 1.5, 3, 85, BRASS, loop=False); s.note('bells', p + 12, 1.5, 3, 60, BELLS, loop=False)
    s.note('drums', CRASH, 1.5, 1, 100, 0, False, True)
    return s
def st_chapter():
    s = Song('st_chapter', 90, 2, reps=1)
    for k in range(16): s.note('timp', 38, k * .25, .25, 40 + k * 4, TIMP, loop=False)
    for p in [50, 57, 62, 65, 69]: s.note('brass', p, 4, 3.5, 90, BRASS, loop=False); s.note('str', p, 4, 3.5, 70, STR, loop=False)
    s.note('timp', 38, 4, 2, 120, TIMP, loop=False); s.note('drums', CRASH, 4, 1, 100, 0, False, True)
    return s
def st_warp():
    s = Song('st_warp', 100, 2, reps=1)
    for k, p in enumerate(range(48, 96, 3)): s.note('harp', p, k * .12, 1.2, 70, HARP, loop=False)
    for p in [60, 63, 67, 70]: s.note('choir', p, 0, 6, 70, CHOIR, loop=False); s.note('trem', p + 12, 0, 6, 50, TREM, loop=False)
    s.note('hit', 48, 5, 1, 90, HIT, loop=False)
    return s
def st_rewind():
    s = Song('st_rewind', 100, 2, reps=1)
    for k, p in enumerate(range(96, 60, -3)): s.note('cel', p, k * .16, 1, 70, CELESTA, loop=False)
    for p in [64, 68, 71]: s.note('str', p, 0, 6, 55, STR2, loop=False)
    return s
def st_boss():
    s = Song('st_boss', 100, 1, reps=1)
    for p in [36, 48, 51, 55, 60]: s.note('hit', p, 0, 1, 115, HIT, loop=False); s.note('brass', p + 12, 0, 2, 100, BRASS, loop=False)
    s.note('timp', 36, 0, 3, 127, TIMP, loop=False); s.note('drums', CRASH, 0, 1, 120, 0, False, True)
    return s

if __name__ == '__main__':
    meta = {}
    for f in [title, campus, story, danger, tragedy, boss, victory, defeat, lambda: title('ending', 86, True)]:
        sg = f(); meta[sg.name] = sg.render()
    for f in [st_lvup, st_badge, st_chapter, st_warp, st_rewind, st_boss]:
        sg = f(); sg.render(stinger=True)
    json.dump(meta, open(f'{OUT}/music.json', 'w'), ensure_ascii=False, indent=1)
    print(json.dumps(meta, ensure_ascii=False))
