// 用法：node tools/build.js  → 產生 dist/index.html 與 dist/antidrug-hero-hd2d.voiceproj.json
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const dataSrc = fs.readFileSync(path.join(root, 'src/data.js'), 'utf8');
const D = new Function(dataSrc + '; return {GAME_ID, GAME_TITLE, ROLES, LINES_RAW, EVENTS};')();

// ---- 語音專案檔 ----
const lines = [];
for (const [id, role, text, ins, say] of D.LINES_RAW) {
  const roles = role === 'me' ? ['me_b', 'me_g'] : [role];
  for (const r of roles) {
    const L = { id: role === 'me' ? `${id}-${r.slice(-1)}` : id, role: r, text };
    if (say) L.say = say;
    if (ins) L.instruct = ins;
    lines.push(L);
  }
}
const proj = {
  format: 'voice-studio-project', version: 1, id: D.GAME_ID, title: D.GAME_TITLE,
  description: '國小反毒 HD-2D 校園安全冒險遊戲的全部台詞（校門口、操場、福利社、涼亭四個關卡與開場、結局）。',
  updated: new Date().toISOString(),
  engine: { model: 'qwen3-tts-customvoice', language: 'chinese', temperature: 0.8, taiwan: true, clean: true },
  instruct: '用台灣口音的國語說話，咬字清楚自然，像在對國小學生說話',
  pronunciation: [
    { from: '頭暈', zhuyin: 'ㄊㄡˊ ㄩㄣ' },
    { from: '咳', zhuyin: 'ㄎㄜˊ' },
    { from: '勸誡', zhuyin: 'ㄑㄩㄢˋ ㄐㄧㄝˋ' },
  ],
  roles: D.ROLES,
  lines,
  output: { type: 'game-voice-v1', mp3Kbps: 64, leadSec: 0.5, gapSec: 0.4, keyFormat: '{role}|{text}' },
};

// ---- 驗證（規格書第 5 節）----
const err = [];
if (!/^[a-z0-9][a-z0-9-]{1,63}$/.test(proj.id)) err.push('id 格式');
const SPK = ['vivian','serena','uncle_fu','aiden','ryan','dylan','eric','ono_anna','sohee'];
const rid = new Set();
for (const r of proj.roles) { if (rid.has(r.id)) err.push('角色重複 ' + r.id); rid.add(r.id); if (!SPK.includes(r.speaker)) err.push('音色 ' + r.id); }
const lid = new Set(), keys = new Set();
for (const l of lines) {
  if (lid.has(l.id)) err.push('句子 id 重複 ' + l.id); lid.add(l.id);
  if (!rid.has(l.role)) err.push('找不到角色 ' + l.id);
  if (!l.text || l.text.length > 300) err.push('text 長度 ' + l.id);
  if (/[<\[]/.test((l.say || '') + l.text)) err.push('標記 ' + l.id);
  if ((l.say || l.text).length > 80) err.push('超過 80 字 ' + l.id);
  const k = l.role + '|' + l.text; if (keys.has(k)) err.push('key 重複 ' + k); keys.add(k);
}
if (err.length) { console.error('驗證失敗：\n' + err.join('\n')); process.exit(1); }

fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', D.GAME_ID + '.voiceproj.json'), JSON.stringify(proj, null, 1));

// ---- 遊戲 HTML（把劇本資料內嵌進去）----
let html = fs.readFileSync(path.join(root, 'src/game.html'), 'utf8');
html = html.replace('/*__DATA__*/', () => dataSrc + '\n' + fs.readFileSync(path.join(root, 'src/raid_quiz.js'), 'utf8'));
html = html.replace('/*__TAIL__*/', () => fs.readFileSync(path.join(root, 'src/tail.js'), 'utf8'));
html = html.replace('/*__MUSF__*/{}', () => fs.readFileSync(path.join(root, 'music/music.json'), 'utf8').replace(/\s+/g, ''));
{ const md = path.join(root, 'dist/music'); fs.mkdirSync(md, { recursive: true }); for (const f of fs.readdirSync(path.join(root, 'music'))) if (f.endsWith('.mp3')) fs.copyFileSync(path.join(root, 'music', f), path.join(md, f)); }
{ const pj = path.join(root, 'tools/sprites/work/people.json'), pp = path.join(root, 'tools/sprites/work/people.png');
  if (fs.existsSync(pj) && fs.existsSync(pp)) { const meta = JSON.parse(fs.readFileSync(pj, 'utf8')); meta.src = 'data:image/png;base64,' + fs.readFileSync(pp).toString('base64');
    html = html.replace('/*__PEOPLE__*/null', () => JSON.stringify(meta)); } }
fs.copyFileSync(path.join(root, 'src/teacher.html'), path.join(root, 'dist/teacher.html'));   // 教師控制台（獨立網頁）
html = html.replace('/*__EMBLEM__*/', () => "'data:image/png;base64," + fs.readFileSync(path.join(root, 'emblem160.png')).toString('base64') + "'");
// ---- 內嵌 15 章劇情插圖索引（零 404 即時載入，支援所有章節與男女主角切換）----
const storyCgIndex = {};
const cgSrcDir = path.join(root, 'story_cg');
if (fs.existsSync(cgSrcDir)) {
  const cgSet = new Set(fs.readdirSync(cgSrcDir));
  const seen = new Set();
  for (const fn of cgSet) {
    const m = fn.match(/^(.+?)(?:-(b|g))?\.(jpg|webp|png)$/i);
    if (!m) continue;
    const base = m[1];
    if (seen.has(base)) continue;
    seen.add(base);
    const hasB = cgSet.has(`${base}-b.jpg`) || cgSet.has(`${base}-b.webp`);
    const hasG = cgSet.has(`${base}-g.jpg`) || cgSet.has(`${base}-g.webp`);
    const hasS = cgSet.has(`${base}.jpg`) || cgSet.has(`${base}.webp`);
    if (hasB && hasG) storyCgIndex[base] = 2;
    else if (hasS) storyCgIndex[base] = 1;
  }
}
html = html.replace('/*__STORY_CG__*/{}', () => JSON.stringify(storyCgIndex));
{ const ad = path.join(root, 'avatars');
  const ids = fs.existsSync(ad) ? fs.readdirSync(ad).filter(f => f.endsWith('.webp')).map(f => f.slice(0, -5)).sort() : [];
  html = html.replace('/*__AVATARS__*/[]', () => JSON.stringify(ids));
  console.log(`對話頭像：${ids.length} 位角色`); }
for (const dir of ['story_cg', 'models', 'avatars']) {
  const srcDir = path.join(root, dir), dstDir = path.join(root, 'dist', dir);
  if (fs.existsSync(srcDir)) fs.cpSync(srcDir, dstDir, { recursive: true });
}
fs.writeFileSync(path.join(root, 'dist/index.html'), html);
fs.writeFileSync(path.join(root, 'index.html'), html);
console.log(`劇情插圖索引：${Object.keys(storyCgIndex).length} 句已內嵌（同步輸出至 dist/index.html 與 index.html）`);
console.log(`OK：${lines.length} 句、${proj.roles.length} 個角色；index.html ${(html.length/1024).toFixed(0)} KB`);
