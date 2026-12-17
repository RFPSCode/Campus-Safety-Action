# 社團平衡模型：估算每個社團「打魔王」與「清小怪」的每秒傷害，再算出補正倍率
import math, json
L, BP, BM = 8, 3.5, 3.5
ATK = 10 + 3*(L-1) + 3*BP; MAG = 14 + 4*(L-1) + 4*BM
REGEN = 4.5          # 每秒 MP 回復（再乘上社團 mp 倍率）
FIGHT = 70           # 一場魔王戰的秒數
MP0 = 40 + 6*(L-1)
def targets(area): return 1 + area*0.13            # 一次揮擊平均打到幾隻小怪
def arc_area(r, cosv): return 0.5*r*r*2*math.acos(cosv)
C = {
 # atkM magM mpM hpM spd inv  | acd pm area | cost mcd  boss單發  小怪單發
 'bball': dict(atk=1.15, mag=.95, mp=.9, hp=1.2, spd=1.0, inv=1, acd=.42, pm=1.15, area=math.pi*1.3**2, cost=9,  mcd=.55, b=1.0, m=2.2, role='mob'),
 'soccer':dict(atk=1.0, mag=1.0, mp=1.0, hp=1.0, spd=1.18,inv=1, acd=.30, pm=.85, area=arc_area(1.7,.25),  cost=8,  mcd=.5,  b=.9,  m=1.45,role='boss'),
 'dance': dict(atk=.95, mag=1.0, mp=1.0, hp=.95, spd=1.12, inv=1.5,acd=.48, pm=.95, area=math.pi*1.75**2, cost=9,  mcd=.7,  b=1.4, m=2.1, role='mob'),
 'music': dict(atk=.85, mag=1.2, mp=1.4, hp=.9,  spd=1.0, inv=1, acd=.40, pm=1.0, area=arc_area(1.9,.05),  cost=10, mcd=.6,  b=1.5, m=1.3, role='boss'),
 'art':   dict(atk=.9, mag=1.15, mp=1.2,hp=.95, spd=1.0, inv=1, acd=.44, pm=.95, area=arc_area(2.0,-.1),  cost=10, mcd=.7,  b=.7+5*.3*.5, m=.7+5*.3*.6*2, role='mob'),
 'block': dict(atk=1.15, mag=1.0, mp=1.0, hp=1.1, spd=.98, inv=1, acd=.5,  pm=1.25,area=arc_area(1.85,.3),  cost=14, mcd=1.0, b=7.5*.25, m=7.5*.25*.9, role='boss'),
}
UP_BOSS = .5   # 打魔王時，近戰揮擊真的打到的比例（要閃子彈）
UP_MOB = .7
res = {}
for k, c in C.items():
    atk, mag = ATK*c['atk'], MAG*c['mag']
    phys = atk*c['pm']/c['acd']
    casts = min(FIGHT/c['mcd'], (MP0*c['mp'] + REGEN*c['mp']*FIGHT)/c['cost'])/FIGHT
    boss = phys*UP_BOSS + casts*c['b']*mag
    mob = phys*UP_MOB*targets(c['area']) + casts*c['m']*mag
    surv = (c['hp']**0.3) * (1.05 if c['inv']>1 else 1) * (c['spd']**0.4)
    res[k] = dict(boss=boss, mob=mob, surv=surv, role=c['role'])
mb = sum(r['boss'] for r in res.values())/6; mm = sum(r['mob'] for r in res.values())/6; ms = sum(r['surv'] for r in res.values())/6
out = {}
print('社團    原始打王  原始清怪  生存  → 魔王倍率 小怪倍率 → 最後打王 清怪 綜合')
for k, r in res.items():
    s = r['surv']/ms
    tb = (1.12 if r['role']=='boss' else .88)/s; tm = (.88 if r['role']=='boss' else 1.12)/s
    vb = tb/(r['boss']/mb); vm = tm/(r['mob']/mm)
    vb, vm = round(vb, 2), round(vm, 2)
    fb, fm = r['boss']*vb/mb, r['mob']*vm/mm
    out[k] = dict(vsBoss=vb, vsMob=vm, bossBar=round(fb*s, 2), mobBar=round(fm*s, 2))
    print(f"{k:7s} {r['boss']/mb:7.2f} {r['mob']/mm:8.2f} {s:6.2f}   {vb:6.2f}  {vm:6.2f}    {fb*s:6.2f} {fm*s:5.2f} {math.sqrt(fb*fm)*s:5.2f}")
json.dump(out, open('/home/claude/antidrug/tools/balance.json', 'w'), indent=1)
