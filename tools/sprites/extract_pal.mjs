// 從遊戲原始碼取出角色外觀資料（PAL）與社團造型（CLUB_STYLE），輸出 JSON
import fs from 'fs';
const g = fs.readFileSync(new URL('../../src/game.html', import.meta.url), 'utf8');
const t = fs.readFileSync(new URL('../../src/tail.js', import.meta.url), 'utf8');
const grab = (src, start) => { const i = src.indexOf(start); let d = 0, j = src.indexOf('{', i);
  for (let k = j; k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}') { d--; if (!d) return src.slice(j, k + 1); } } };
const PAL = eval('(' + grab(g, 'const PAL = {') + ')'), CLUB = eval('(' + grab(t, 'const CLUB_STYLE = {') + ')');
fs.writeFileSync(new URL('./work/pal.json', import.meta.url), JSON.stringify({ PAL, CLUB }, null, 1));
console.log(Object.keys(PAL).length, 'roles;', Object.keys(CLUB).length, 'clubs');
