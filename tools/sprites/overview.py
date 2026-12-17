import json
from PIL import Image, ImageDraw, ImageFont
W='/home/claude/antidrug/tools/sprites/work/'
im=Image.open(W+'people.png'); keys=json.load(open(W+'people.json'))['keys']
names={'me_b':'我（男生）','me_g':'我（女生）','teacher':'蔡主任','principal':'游校長','guard':'警衛洪伯伯','nurse':'護理師林阿姨','jie':'小杰（四年級）','mei':'小美（糾察隊長）','drq':'反毒小博士李老師','tguard':'導護黃老師','vol':'志工陳阿姨','police':'李警官（少年隊）','pharm':'吳藥師','counsel':'黃老師（輔導室）','en':'小恩（友善大使）','coach':'陳教練（體育組）','pinyan':'品妍（和平小組）','gender':'王老師（健康教育）','netsafe':'吳姐姐（網路安全）','uncle':'陌生叔叔','tingting':'婷婷（合唱團）','qing':'小晴（四年級）','dawei':'大偉（籃球隊）','azhe':'阿哲（四年級）','yun':'小芸（同班同學）','xiang':'阿翔（三年級）','kai':'阿凱（五年級）','yu':'小宇（三年級）','cheng':'阿誠（五年級）','wen':'小雯（四年級）','qiqi':'琪琪（熱舞社）','anan':'安安（五年級）','hu':'小虎（四年級）','clerk':'店員姐姐','hao':'阿豪學長（六年級）','abin':'阿彬（積木社）','boyu':'柏宇（三年級）','ling':'小玲（五年級）','xinyu':'心妤（六年級）','xuan':'小萱（四年級）','qiang':'阿強（六年級）','ding':'小丁（二年級）'}
sex={'me_b':'男','me_g':'女','teacher':'男','principal':'女','guard':'男','nurse':'女','jie':'男','mei':'女','drq':'女','tguard':'未定','vol':'女','police':'男','pharm':'男','counsel':'女','en':'女','coach':'女','pinyan':'女','gender':'女','netsafe':'女','uncle':'男','tingting':'女','qing':'女','dawei':'男','azhe':'男','yun':'女','xiang':'男','kai':'男','yu':'男','cheng':'男','wen':'女','qiqi':'女','anan':'女','hu':'男','clerk':'女','hao':'男','abin':'男','boyu':'男','ling':'女','xinyu':'女','xuan':'女','qiang':'男','ding':'男'}
new={'xinyu','xuan','qiang','ding'}
F='/usr/share/fonts/opentype/noto/NotoSansCJK-DemiLight.ttc'
font=ImageFont.truetype(F,17); small=ImageFont.truetype(F,15)
order=list(names); cols=8; cw=200; ch=236
S=Image.new('RGB',(cols*cw,((len(order)+cols-1)//cols)*ch+40),(52,60,82)); d=ImageDraw.Draw(S)
d.text((10,8),'校園安全小勇士　人物外觀一覽（最新版）　NEW = 新增關卡的新角色',fill=(255,226,138),font=font)
for n,k in enumerate(order):
    r=keys.index(k); x0=(n%cols)*cw; y0=(n//cols)*ch+40
    if k in new: d.rounded_rectangle((x0+3,y0+2,x0+cw-3,y0+ch-6),8,outline=(120,230,160),width=2)
    for j,f in enumerate([0,6]):
        c=im.crop((f*72,r*96,f*72+72,r*96+96)).resize((90,120),Image.NEAREST); S.paste(c,(x0+8+j*92,y0+8),c)
    col={'男':(120,180,255),'女':(255,140,190)}.get(sex[k],(200,200,200))
    d.text((x0+10,y0+136),f"{n+1}. {k}",fill=(200,205,220),font=small)
    d.text((x0+10,y0+158),('NEW ' if k in new else '')+names[k][:9],fill='white',font=font)
    if len(names[k])>9: d.text((x0+10,y0+180),names[k][9:],fill='white',font=font)
    d.text((x0+10,y0+204),'性別：'+sex[k],fill=col,font=small)
S.save('/mnt/user-data/outputs/人物外觀一覽_更新版.png'); print(S.size)
