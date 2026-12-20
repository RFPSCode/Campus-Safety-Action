// ================= 進度與能力值 =================
const PAL_BASE = { me_b: { ...PAL.me_b }, me_g: { ...PAL.me_g } };
// ================= 社團職業 =================
const CLASSES = {
  bball:  { role: 'mob', vsBoss: 0.91, vsMob: 0.95, bossBar: 0.88, mobBar: 1.12, name: '籃球高手', club: '籃球隊', icon: '🏀', color: '#ff8a2a', hp: 1.2, mp: 0.9, atk: 1.15, mag: 0.95, spd: 1.0,
            phys: 'slam', area: 'ahead', reach: 1.8, acd: 0.42, pm: 1.15, kb: 1.4, pn: '灌籃重擊', pd: '把籃球用力灌向地面，震飛前方一圈的怪物',
            shot: 'bounce', cost: 9, mcd: 0.55, mn: '彈跳投籃', md: '籃球會在怪物之間連續彈跳三次', held: 'bball' },
  soccer: { role: 'boss', vsBoss: 1.16, vsMob: 0.91, bossBar: 1.12, mobBar: 0.88, name: '足球高手', club: '足球隊', icon: '⚽', color: '#3fd46a', hp: 1.0, mp: 1.0, atk: 1.0, mag: 1.0, spd: 1.18,
            phys: 'kick', area: 'arc', cos: 0.25, reach: 1.7, acd: 0.30, pm: 0.85, kb: 1, pn: '連環踢', pd: '出腳最快，可以一直連續踢',
            shot: 'pierce', cost: 8, mcd: 0.5, mn: '強力射門', md: '足球高速直線飛出，穿過一整排怪物', held: 'soccer' },
  dance:  { role: 'mob', vsBoss: 0.96, vsMob: 1.04, bossBar: 0.88, mobBar: 1.12, name: '街舞高手', club: '熱舞社', icon: '🕺', color: '#c07bff', hp: 0.95, mp: 1.0, atk: 0.95, mag: 1.0, spd: 1.12, inv: 1.5,
            phys: 'spin', area: 'round', reach: 1.75, acd: 0.48, pm: 0.95, kb: 1.1, pn: '旋風地板舞', pd: '原地旋轉，打到身邊一整圈；受傷後無敵時間比較長',
            shot: 'boom', cost: 9, mcd: 0.7, mn: '迴旋帽', md: '把帽子丟出去再飛回來，去回都會打到', held: null },
  music:  { role: 'boss', vsBoss: 0.97, vsMob: 1.03, bossBar: 1.12, mobBar: 0.88, name: '歌唱高手', club: '合唱團', icon: '🎤', color: '#ffd23f', hp: 0.9, mp: 1.4, atk: 0.85, mag: 1.2, spd: 1.0,
            phys: 'sing', area: 'arc', cos: 0.05, reach: 1.9, acd: 0.40, pm: 1.0, kb: 1.2, pn: '高音震波', pd: '對著麥克風唱出高音，聲波震開前方大範圍',
            shot: 'notes', cost: 10, mcd: 0.6, mn: '追蹤音符', md: '一次唱出三顆會自動追蹤的音符', held: 'mic' },
  art:    { role: 'mob', vsBoss: 0.9, vsMob: 1.05, bossBar: 0.88, mobBar: 1.12, name: '繪畫高手', club: '美術社', icon: '🎨', color: '#ff5fa2', hp: 0.95, mp: 1.2, atk: 0.9, mag: 1.15, spd: 1.0,
            phys: 'brush', area: 'arc', cos: -0.1, reach: 2.0, acd: 0.44, pm: 0.95, kb: 0.9, pn: '大筆一揮', pd: '用大畫筆畫出半圓，攻擊範圍最寬',
            shot: 'paint', cost: 10, mcd: 0.7, mn: '顏料炸彈', md: '炸開後留下一灘顏料，持續傷害踩到的怪物', held: 'brush' },
  block:  { role: 'boss', vsBoss: 1.12, vsMob: 1.01, bossBar: 1.12, mobBar: 0.88, name: '積木高手', club: '積木社', icon: '🧱', color: '#ff5a3a', hp: 1.1, mp: 1.0, atk: 1.15, mag: 1.0, spd: 0.98,
            phys: 'hammer', area: 'arc', cos: 0.3, reach: 1.85, acd: 0.5, pm: 1.25, kb: 1.6, pn: '積木大槌', pd: '用積木做的大槌子重重一敲，力氣最大',
            shot: 'turret', cost: 14, mcd: 1.0, mn: '積木砲台', md: '蓋一座會自己發射積木的砲台（最多兩座）', held: 'hammer' },
};
const CLUB_STYLE = {
  bball:  { top: '#ff7a1a', collar: '#ffffff', stripe: '#ffffff', bottom: '#ff7a1a', skirt: false, long: false, legs: 'skin', socks: '#ffffff', shoes: '#d23b3b', band: '#ffffff', num: '#ffffff' },
  soccer: { top: '#2fae55', collar: '#ffffff', stripe: '#ffffff', bottom: '#ffffff', skirt: false, long: false, legs: 'skin', socks: '#2fae55', shoes: '#1e1e1e' },
  dance:  { top: '#8a4bd6', collar: '#ffd23f', stripe: '#ffd23f', bottom: '#2a2a33', skirt: false, long: false, legs: 'pants', shoes: '#ffffff', hat: '#23293a' },
  music:  { top: '#ffffff', collar: '#ffffff', bottom: '#24365f', bow: '#d23b3b' },
  art:    { top: '#ffffff', collar: '#5ad1ff', bottom: '#3a3f55', skirt: false, long: false, legs: 'pants', beret: '#d23b3b', paint: true },
  block:  { top: '#ffd23f', collar: '#e8343f', stripe: '#e8343f', bottom: '#2f6fc4', legs: 'pants', shoes: '#e8343f', goggles: '#5ad1ff' },
};
const CL = () => CLASSES[P.cls] || CLASSES.soccer;
const playerPal = (g, cls) => Object.assign({}, g === 'b' ? PAL_BASE.me_b : PAL_BASE.me_g, CLUB_STYLE[cls] || {}, { __k: (g === 'b' ? 'me_b' : 'me_g') + (CLUB_STYLE[cls] ? '@' + cls : '') });


const ARENA_C = [300, 300], ARENA_R = 7.2; let ARENA = null, ARENA_RR = ARENA_R;   // ARENA_RR：目前戰場半徑（多人大決戰時會變大）
const done = {}, prog = {}; let state = 'title';
const P = { lv: 1, xp: 0, hp: 60, mp: 40, bp: 0, bm: 0, seen: {}, items: {}, qa: { atk: 0, mag: 0, hp: 0 }, topics: {}, mid: 0, cls: '', swing: 0, lunge: 0, inv: 0, hurtT: -99, atkCD: 0, magCD: 0, alive: true, fx: 0, fz: 1, up: 0 };
try { const sv = JSON.parse(localStorage.getItem('adh2') || '{}'); Object.assign(done, sv.done || {}); Object.assign(prog, sv.prog || {}); if (sv.P) Object.assign(P, sv.P); } catch (e) {}
P.qa = Object.assign({ atk: 0, mag: 0, hp: 0 }, P.qa || {}); P.topics = P.topics || {};
const NEED = L => Math.round((8 + L) * (4 + 1.5 * L) * 1.45);
const IT = id => P.items[id] && ['guard', 'nurse', 'jie', 'mei', 'principal'].includes(id) ? NPCS.find(n => n.id === id).reward.val : 0;
const ST = { hp: () => Math.round((60 + 14 * (P.lv - 1)) * CL().hp) + IT('guard') + P.qa.hp, mp: () => Math.round((40 + 6 * (P.lv - 1)) * CL().mp), atk: () => Math.round((10 + 3 * (P.lv - 1) + 3 * P.bp) * CL().atk) + IT('mei') + P.qa.atk, mag: () => Math.round((14 + 4 * (P.lv - 1) + 4 * P.bm) * CL().mag) + IT('principal') + P.qa.mag, spd: () => 3.6 * CL().spd * (1 + IT('jie')) * (P.slowT > 0 ? 0.55 : 1), regen: () => 0.025 * (1 + IT('nurse')) };
P.hp = ST.hp(); P.mp = ST.mp();
const allDone = () => EVENTS.every(e => done[e.id]);
function save() { try { localStorage.setItem('adh2', JSON.stringify({ done, prog, P: { lv: P.lv, xp: P.xp, bp: P.bp, bm: P.bm, seen: P.seen, items: P.items, qa: P.qa, topics: P.topics, mid: P.mid, cls: P.cls, gear: P.gear, traffic: P.traffic, prac: P.prac } })); } catch (e) {} }
const SAFE = [13.5, 13.2], SAFE_R = 3.4;
// 安全區（司令台前）光圈
{ const m = new THREE.Mesh(new THREE.RingGeometry(SAFE_R - 0.12, SAFE_R, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color('#8fffc0').multiplyScalar(1.6), transparent: true, opacity: .55, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(SAFE[0], 0.04, SAFE[1]); scene.add(m); }

const labels = {};
for (const ev of EVENTS) { const d = document.createElement('div'); d.className = 'mlab'; $('#labels').appendChild(d); labels[ev.id] = d; }
for (const n of NPCS) { const d = document.createElement('div'); d.className = 'mlab npc'; $('#labels').appendChild(d); labels[n.id] = d; }
function refreshHUD() {
  const bx = $('#badges'); bx.innerHTML = '';
  const im = document.createElement('img'); im.src = EMBLEM; im.alt = '龍山國小校徽'; bx.appendChild(im);
  for (const ev of EVENTS) { const c = drawBadge(ev.badgeColor); c.title = ev.badge; if (done[ev.id]) c.classList.add('on'); bx.appendChild(c); }
  const n = EVENTS.filter(e => done[e.id]).length;
  $('#obj').textContent = n < EVENTS.length ? `練等級・擊退魔王（${n}/${EVENTS.length}）` : '回到司令台找蔡主任！';
  for (const ev of EVENTS) markers[ev.id].g.visible = !done[ev.id];
  markers.end.g.visible = allDone();
  uncle.visible = !done.e1; ITEMS.e1.visible = false;
}
let statKey = '';
function updStats() {
  const hm = ST.hp(), mm = ST.mp();
  const k = `${P.lv}|${Math.ceil(P.hp)}|${hm}|${Math.floor(P.mp)}|${mm}|${P.xp}|${ST.atk()}|${ST.mag()}|${boss ? Math.ceil(boss.hp) : ''}`; if (k === statKey) return; statKey = k;
  $('#sLv').textContent = P.lv; $('#sHp').style.width = (P.hp / hm * 100) + '%'; $('#tHp').textContent = `HP ${Math.ceil(P.hp)}/${hm}`;
  $('#sMp').style.width = (P.mp / mm * 100) + '%'; $('#tMp').textContent = `MP ${Math.floor(P.mp)}/${mm}`;
  $('#sXp').style.width = (P.xp / NEED(P.lv) * 100) + '%'; $('#sAtk').textContent = ST.atk(); $('#sMag').textContent = ST.mag();
  if (boss) $('#bossfill').style.width = Math.max(0, boss.hp / boss.hpMax * 100) + '%';
}

// ================= 移動與尋路 =================
const keys = {};
// ================= 輸入：方向鍵＋Z/X、遊戲搖桿、選單導覽 =================
let inputMode = 'pointer';
const pad = { atk: false, mag: false, mx: 0, mz: 0, prev: {}, navT: 0, ok: true };
function enemyNear(r) { return enemies.some(e => Math.hypot(e.a.pos.x - player.pos.x, e.a.pos.z - player.pos.z) < r); }
function onOK() {
  if (uiConfirm()) return;
  if (!$('#dlg').classList.contains('hide')) { if (canAdvance) tryAdvance(); else skipType = true; return; }
  if (state === 'explore' && nearEvent && !enemyNear(2.5)) startEvent(nearEvent);
}
addEventListener('keydown', e => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
  const k = e.key.toLowerCase(); keys[k] = true;
  if (k.startsWith('arrow') || k === ' ') e.preventDefault();
  if (e.repeat && !k.startsWith('arrow')) return;
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'z', 'x', 'enter', ' '].includes(k)) { inputMode = 'key'; document.body.classList.add('keys'); }
  if (k.startsWith('arrow')) { uiNav(k.slice(5)); return; }
  // 對話／確定＝空白鍵或 Enter；Z 只負責物理攻擊（只有在標題、選社團畫面也可以用 Z 確定）
  if (k === 'enter' || k === ' ' || (k === 'z' && state === 'title')) { onOK(); }
});
addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);
const isBlocked = (x, z) => { if (ARENA) return Math.hypot(x - ARENA_C[0], z - ARENA_C[1]) > ARENA_RR; const cx = Math.floor(x), cz = Math.floor(z); return cx < 0 || cz < 0 || cx >= MW || cz >= MH || blocked[cz][cx]; };
const free = (x, z, r = 0.28) => !isBlocked(x - r, z - r) && !isBlocked(x + r, z - r) && !isBlocked(x - r, z + r) && !isBlocked(x + r, z + r);
let path = [], pendingEvent = null;
function bfs(sx, sz, tx, tz) {
  const S = [Math.floor(sx), Math.floor(sz)]; let Tg = [Math.floor(tx), Math.floor(tz)];
  if (Tg[0] < 0 || Tg[1] < 0 || Tg[0] >= MW || Tg[1] >= MH) return [];
  if (blocked[Tg[1]][Tg[0]]) { let best = null, bd = 9; for (let dz = -2; dz <= 2; dz++) for (let dx = -2; dx <= 2; dx++) { const x = Tg[0] + dx, z = Tg[1] + dz; if (x >= 0 && z >= 0 && x < MW && z < MH && !blocked[z][x]) { const d = dx * dx + dz * dz; if (d < bd) { bd = d; best = [x, z]; } } } if (!best) return []; Tg = best; }
  const prev = new Int32Array(MW * MH).fill(-1), q = [S[1] * MW + S[0]]; prev[q[0]] = q[0];
  const D = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  while (q.length) { const c = q.shift(); const cx = c % MW, cz = c / MW | 0; if (cx === Tg[0] && cz === Tg[1]) break;
    for (const [dx, dz] of D) { const x = cx + dx, z = cz + dz; if (x < 0 || z < 0 || x >= MW || z >= MH || blocked[z][x] || (z >= 30 && z <= 34 && (x < 17 || x > 18))) continue; /* 自動尋路只走斑馬線 */ if (dx && dz && (blocked[cz][x] || blocked[z][cx])) continue; const k = z * MW + x; if (prev[k] < 0) { prev[k] = c; q.push(k); } } }
  const end = Tg[1] * MW + Tg[0]; if (prev[end] < 0) return [];
  const out = []; let c = end; while (c !== prev[c]) { out.push([c % MW + 0.5, (c / MW | 0) + 0.5]); c = prev[c]; } out.reverse();
  if (out.length && free(tx, tz)) out[out.length - 1] = [tx, tz];
  return out;
}
const ray = new THREE.Raycaster(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), ndc = new THREE.Vector2(), hit = new THREE.Vector3();
// 觸控搖桿（螢幕左半邊）
const joy = { id: null, x0: 0, y0: 0, dx: 0, dz: 0 };
canvas.addEventListener('pointerdown', e => {
  ac(); if (state !== 'explore' && state !== 'battle') return;
  if (e.pointerType === 'touch') {
    document.body.classList.add('touch');
    if (e.clientX < innerWidth * 0.6 && joy.id === null) { joy.id = e.pointerId; joy.x0 = e.clientX; joy.y0 = e.clientY; joy.dx = joy.dz = 0; const j = $('#joy'); j.style.left = e.clientX + 'px'; j.style.top = e.clientY + 'px'; j.querySelector('i').style.transform = ''; j.classList.remove('hide'); path = []; return; }
  }
  if (state !== 'explore') return;
  ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
  if (!ray.ray.intersectPlane(ground, hit)) return;
  pendingEvent = null;
  for (const ev of activeTargets()) { const [x, z] = ev.at; if (Math.hypot(hit.x - x, hit.z - z) < 1.3) { pendingEvent = ev; hit.set(ev.stand[0], 0, ev.stand[1]); } }
  path = bfs(player.pos.x, player.pos.z, hit.x, hit.z);
  burst(hit.x, 0.1, hit.z, ['#ffffff', '#ffe28a'], 14, 1.2, 0.5, 0);
});
addEventListener('pointermove', e => { if (e.pointerId !== joy.id) return; let dx = e.clientX - joy.x0, dy = e.clientY - joy.y0; const d = Math.hypot(dx, dy), m = 50; if (d > m) { dx *= m / d; dy *= m / d; } joy.dx = dx / m; joy.dz = dy / m; $('#joy i').style.transform = `translate(${dx}px,${dy}px)`; });
const joyEnd = e => { if (e.pointerId !== joy.id) return; joy.id = null; joy.dx = joy.dz = 0; $('#joy').classList.add('hide'); };
addEventListener('pointerup', joyEnd); addEventListener('pointercancel', joyEnd);
// 攻擊按鈕（按住可連續攻擊）
const held = { atk: false, mag: false };
for (const [id, k] of [['#bAtk', 'atk'], ['#bMag', 'mag']]) {
  const b = $(id);
  b.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); ac(); held[k] = true; b.classList.add('on'); });
  const up = () => { held[k] = false; b.classList.remove('on'); };
  b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up); b.addEventListener('pointercancel', up);
}
function activeTargets() {
  const t = EVENTS.filter(e => !done[e.id]).map(e => ({ ev: e, at: e.pos, stand: e.stand }));
  for (const n of NPCS) t.push({ ev: { talk: n }, at: n.pos, stand: [n.pos[0] + 1.2, n.pos[1]] });
  t.push({ ev: 'teacher', at: [13.5, 12.6], stand: [13.5, 13.7] });
  t.push({ ev: { special: 'raid' }, at: RAID_GATE, stand: [RAID_GATE[0], RAID_GATE[1] + 1.2] });
  return t;
}
let nearEvent = null;
function updatePlayer(dt) {
  let mx = (keys['arrowright'] ? 1 : 0) - (keys['arrowleft'] ? 1 : 0), mz = (keys['arrowdown'] ? 1 : 0) - (keys['arrowup'] ? 1 : 0);
  if (Math.hypot(pad.mx, pad.mz) > 0.2) { mx = pad.mx; mz = pad.mz; }
  if (joy.id !== null && Math.hypot(joy.dx, joy.dz) > 0.2) { mx = joy.dx; mz = joy.dz; }
  if (mx || mz) { path = []; pendingEvent = null; }
  else if (path.length) { const [tx, tz] = path[0]; const dx = tx - player.pos.x, dz = tz - player.pos.z, d = Math.hypot(dx, dz); if (d < 0.12) { path.shift(); if (!path.length && pendingEvent) { const pe = pendingEvent; pendingEvent = null; startEvent(pe); return; } } else { mx = dx / d; mz = dz / d; } }
  const len = Math.hypot(mx, mz); player.moving = len > 0.05;
  if (player.moving) { const k = Math.min(1, len); mx /= len; mz /= len; const sp = ST.spd() * k * dt; const nx = player.pos.x + mx * sp, nz = player.pos.z + mz * sp; if (free(nx, player.pos.z)) player.pos.x = nx; if (free(player.pos.x, nz)) player.pos.z = nz; player.face(mx, mz); P.fx = mx; P.fz = mz; }
  nearEvent = null; if (state !== 'explore') return;
  let best = 3.0;   // 對話與進關卡已是獨立按鍵，判定範圍加大
  for (const t of activeTargets()) { const d = Math.hypot(player.pos.x - t.at[0], player.pos.z - t.at[1]); if (d < best) { best = d; nearEvent = t; } }
  if (nearEvent && (nearEvent.ev === 'teacher' || nearEvent.ev.talk) && best > 2.6) nearEvent = null;
}
$('#prompt').addEventListener('pointerdown', e => { e.stopPropagation(); ac(); if (nearEvent) startEvent(nearEvent); });
const _pv = new THREE.Vector3();
// 名牌：只有內容真的改變時才寫入 DOM；位置用 transform（不觸發版面重排，iPad 上差很多）
function setLab(L, show, cls, txt) {
  const c = L._c || (L._c = {});
  if (!show) { if (c.s !== 0) { c.s = 0; L.style.display = 'none'; } return; }
  if (c.s !== 1) { c.s = 1; L.style.display = ''; }
  if (c.cls !== cls) L.className = c.cls = cls;
  if (c.t !== txt) L.textContent = c.t = txt;
  const X = Math.round((_pv.x + 1) / 2 * innerWidth), Y = Math.round((1 - _pv.y) / 2 * innerHeight);
  if (c.x !== X || c.y !== Y) { c.x = X; c.y = Y; L.style.transform = `translate(${X}px,${Y}px) translate(-50%,-100%)`; }
}
const onScreen = () => !(_pv.z > 1 || Math.abs(_pv.x) > 1.1 || Math.abs(_pv.y) > 1.1);
function placePrompt() {
  const p = $('#prompt'), ex = state === 'explore';
  for (const ev of EVENTS) { const L = labels[ev.id]; if (!ex || done[ev.id] || (nearEvent && nearEvent.ev === ev)) { setLab(L, false); continue; }
    _pv.set(ev.pos[0], 3.35, ev.pos[1]).project(camera); if (!onScreen()) { setLab(L, false); continue; }
    const lock = P.lv < ev.req; setLab(L, true, 'mlab' + (lock ? ' lock' : ''), (lock ? '🔒 ' : '⚔ ') + ev.boss.name + ' Lv' + ev.req); }
  for (const n of NPCS) { const L = labels[n.id]; if (!ex || (nearEvent && nearEvent.ev.talk === n)) { setLab(L, false); continue; }
    _pv.set(n.pos[0], PAL[n.id].adult ? 2.35 : 2.0, n.pos[1]).project(camera); if (!onScreen()) { setLab(L, false); continue; }
    const dn = !n.practice && !!P.items[n.id];
    setLab(L, true, 'mlab npc' + (dn ? ' done' : ''), ROLE[n.id].name.replace(/\(.*\)/, '') + (gearFor(n.id) ? ' 🎁' : '') + (n.practice ? ' 📝練習' : dn ? ' ✓' : n.topics ? ` 💬${(P.topics[n.id] || []).length}/${n.topics.length}` : ' ❓')); }
  if (state !== 'explore' || !nearEvent) { p.classList.add('hide'); return; }
  _pv.set(nearEvent.at[0], nearEvent.ev.talk ? 2.6 : 2.3, nearEvent.at[1]).project(camera);
  p.style.left = ((_pv.x + 1) / 2 * innerWidth) + 'px'; p.style.top = ((1 - _pv.y) / 2 * innerHeight) + 'px'; p.classList.remove('hide');
  const ev = nearEvent.ev;
  const key = inputMode === 'pad' ? '［Y］' : inputMode === 'key' || !document.body.classList.contains('touch') ? '［空白鍵］' : '';   // 依輸入方式顯示要按哪個鍵
  const pt = key + (ev.talk ? '💬 和' + ROLE[ev.talk.id].name.replace(/\(.*\)/, '') + '說話' : ev === 'teacher' ? '💬 和老師說話' : ev.special === 'raid' ? `⚔ 反毒大決戰（多人連線，Lv${RAID_REQ}）` :  P.lv < ev.req ? `🔒 需要 Lv ${ev.req}` : prog[ev.id] === 'fight' ? '❗ 劇情問答・挑戰魔王' : '❗ 劇情問答');
  if (p.textContent !== pt) p.textContent = pt;
}

// ================= 毒品怪物 =================
const MKIND = ['candy', 'coffee', 'vape', 'pill'];
const MINFO = {
  candy: { name: '糖果毒品怪', fact: '毒品常偽裝成糖果、跳跳糖、果凍。陌生人給的東西，不拿也不吃！' },
  coffee: { name: '咖啡包毒品怪', fact: '來路不明的咖啡包、奶茶包，可能藏有新興毒品！' },
  vape: { name: '電子煙怪', fact: '電子煙會傷害肺和心臟，有些煙油還被偷偷加了毒品。' },
  shadow: { name: '排擠小怪', fact: '故意不讓人加入、叫大家不要理他、散播謠言，都是關係霸凌。主動邀請同學，別當幫兇！' },
  fist: { name: '暴力小怪', fact: '打人、推人、踢人、弄壞東西都是肢體霸凌。不以暴制暴：大聲說停、離開危險、馬上告訴大人！' },
  frost: { name: '冷漠小怪', fact: '看到霸凌卻冷漠旁觀，會讓霸凌一直繼續。勇敢說停、陪伴同學、告訴大人！' },
  grab: { name: '越界小怪', fact: '故意碰觸、偷看、取笑別人的身體都是性騷擾。不舒服就說不要、離開、告訴大人！' },
  mask: { name: '假面網友怪', fact: '跟你要照片、要你保密的網友很危險：不拍、不傳、不留，截圖告訴大人，也可以打 113。' },
  clique: { name: '小圈圈小怪', fact: '故意帶頭叫大家不理某個同學，把他當隱形人，就是關係霸凌。不跟著冷落，主動跟他說話，並告訴老師！' },
  shove: { name: '推擠小怪', fact: '一再故意推人、踢人，欺負比較小的同學，就是肢體霸凌。不以暴制暴，先遠離危險，馬上告訴大人！' },
  pill: { name: '可疑藥丸怪', fact: '來路不明的藥丸絕對不能吃，網路上說要送你的更要小心！' },
};
const BCOL = { clique: '#ffcf6a', shove: '#ff7a4a', grab: '#ff8fb0', mask: '#7ad7ff', king: '#c84dff', signal: '#ff4d4d', thief: '#c8a06a', shadow: '#b39ddb', fist: '#ff6a4a', frost: '#9fe8ff', candy: '#ff6fb0', coffee: '#ffb04a', vape: '#b8a8ff', pill: '#5ad1ff' };
function drawMonster(kind, f, boss) {
  const c = cvs(32, 32), g = c.getContext('2d'); const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  const disc = (cx, cy, rx, ry, col) => { g.fillStyle = col; for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x * x) / (rx * rx) + (y * y) / (ry * ry) <= 1.05) g.fillRect(cx + x, cy + y, 1, 1); };
  const b = f ? 1 : 0, ec = boss ? '#ffe14a' : '#ffffff';
  const eyes = (y, x1, x2) => { R(x1, y, 4, 4, ec); R(x2, y, 4, 4, ec); R(x1 + 1 + b, y + 1, 2, 3, '#1a0d24'); R(x2 + 1 + b, y + 1, 2, 3, '#1a0d24');
    R(x1 - 1, y - 2, 2, 1, '#1a0d24'); R(x1 + 1, y - 1, 3, 1, '#1a0d24'); R(x2 + 3, y - 2, 2, 1, '#1a0d24'); R(x2, y - 1, 3, 1, '#1a0d24'); };
  const fangMouth = (x, y, w) => { R(x, y, w, 2, '#4a0a1f'); R(x + 1, y, 1, 1, '#fff'); R(x + w - 2, y, 1, 1, '#fff'); };
  if (kind === 'candy') {
    const fl = f ? 1 : -1;
    for (let i = 0; i < 5; i++) { R(2 + i, 13 - i * 0.6 * fl + 0 | 0, 1, 7 - i, '#ff9cc7'); R(29 - i, 13 + i * 0.6 * fl | 0, 1, 7 - i, '#ff9cc7'); }
    disc(16, 17 + b, 10, 8, '#ff5fa2');
    R(9, 12 + b, 2, 11, '#ffd23f'); R(15, 9 + b, 2, 16, '#5ad1ff'); R(21, 12 + b, 2, 11, '#ffd23f');
    eyes(13 + b, 10, 18); fangMouth(13, 20 + b, 6);
  } else if (kind === 'coffee') {
    R(7, 6 + b, 18, 21, '#f3b44a'); R(7, 6 + b, 18, 3, '#c97f22'); for (let x = 7; x < 25; x += 2) R(x, 5 + b, 1, 1, '#c97f22');
    R(9, 18 + b, 14, 7, '#7a3e1f'); R(13, 19 + b, 6, 5, '#ff7aa8'); R(15, 20 + b, 2, 1, '#fff');
    eyes(10 + b, 9, 19); fangMouth(13, 15 + b, 6);
    R(10, 27, 2, 3 - b, '#5a3010'); R(20, 27, 2, 2 + b, '#5a3010');
  } else if (kind === 'vape') {
    R(10, 8 + b, 12, 21, '#3d4b6b'); R(10, 8 + b, 2, 21, '#56658a'); R(13, 4 + b, 6, 4, '#9aa7c4');
    R(14, 24 + b, 4, 2, f ? '#7ef0ff' : '#ff5f7a');
    eyes(12 + b, 11, 17); fangMouth(13, 18 + b, 6);
    disc(f ? 9 : 22, 3, 3, 2, '#d8dbe8'); disc(f ? 24 : 7, 5, 2, 2, '#c4c8d8');
  } else if (kind === 'shadow') {
    disc(16, 15 + b, 10, 9, '#5a4a7a'); disc(16, 13 + b, 8, 7, '#7a6a9e');
    for (let x = 6; x < 27; x += 4) R(x, 22 + b, 3, 3 + ((x / 4 + f) % 2) * 2, '#5a4a7a');
    eyes(12 + b, 10, 18); R(12, 19 + b, 8, 1, '#2a1a3a'); R(19, 18 + b, 2, 1, '#2a1a3a');
    R(3, 14 + b, 4, 2, '#5a4a7a'); R(25, 14 + b, 4, 2, '#5a4a7a'); R(8, 6 + b, 2, 2, '#b8a8e0');
  } else if (kind === 'fist') {
    R(7, 9 + b, 18, 17, '#e84a3a'); for (const x of [7, 12, 17, 22]) disc(x + 2, 9 + b, 3, 2, '#f06a5a');
    R(4, 14 + b, 4, 8, '#e84a3a'); R(7, 9 + b, 18, 1, '#ff9a8a');
    eyes(14 + b, 10, 18); R(11, 21 + b, 10, 3, '#4a0a1f'); for (let x = 12; x < 20; x += 2) R(x, 21 + b, 1, 1, '#fff');
    R(20, 11 + b, 4, 1, '#ffffff'); R(21, 10 + b, 2, 3, '#ffffff');
  } else if (kind === 'king') {   // 毒梟大魔王：戴王冠、披紅斗篷、拿藥丸權杖
    for (let y = 14; y < 31; y++) { const w = 8 + (y - 14); R(16 - (w >> 1), y + b * (y > 24 ? 1 : 0), w, 1, y % 4 ? '#a8203a' : '#c8304a'); }
    disc(16, 13 + b, 9, 8, '#6a2a9a'); disc(16, 12 + b, 7, 6, '#8a3ac0');
    R(8, 2 + b, 16, 5, '#ffd23f'); for (const x of [8, 13, 18, 23]) R(x, 0 + b, 1 + (x === 13 || x === 18 ? 1 : 0), 3, '#ffd23f'); R(12, 4 + b, 2, 2, '#ff4d6d'); R(18, 4 + b, 2, 2, '#5ad1ff'); R(8, 6 + b, 16, 1, '#c89a1a');
    eyes(10 + b, 10, 18); fangMouth(12, 17 + b, 8);
    R(26, 6 + b, 2, 22, '#c89a1a'); disc(27, 5 + b, 3, 2, f ? '#ff5fa2' : '#5ad1ff'); R(26, 4 + b, 3, 1, '#ffffff');
    R(11, 21 + b, 10, 2, '#ffd23f'); R(15, 23 + b, 2, 2, '#ffd23f');
  } else if (kind === 'signal') {   // 闖紅燈魔王：會生氣的紅綠燈
    R(8, 2 + b, 16, 27, '#2b2f38'); R(8, 2 + b, 16, 2, '#4a5060'); R(6, 4 + b, 2, 23, '#1f2229'); R(24, 4 + b, 2, 23, '#1f2229');
    disc(16, 9 + b, 6, 5, '#ff3b3b'); disc(16, 9 + b, 4, 3, '#ff8a8a'); disc(16, 18 + b, 5, 3, '#ffbf1f'); disc(16, 25 + b, 5, 3, f ? '#2bff6a' : '#1a6a3a');
    eyes(7 + b, 10, 18); fangMouth(13, 17 + b, 6); R(12, 29, 2, 3 - b, '#1f2229'); R(18, 29, 2, 2 + b, '#1f2229');
    for (const x of [3, 27]) { R(x, 10 + b, 2, 1, '#ffd23f'); R(x, 13 + b, 2, 1, '#ffd23f'); }
  } else if (kind === 'thief') {   // 偷竊魔王：戴眼罩、扛錢袋的小偷
    disc(14, 18 + b, 10, 10, '#4a4a6a'); for (let y = 20; y < 28; y += 3) R(5, y + b, 18, 1, '#e8e8f0');
    R(4, 10 + b, 20, 5, '#111118'); eyes(11 + b, 7, 15); R(9, 19 + b, 8, 2, '#2a0a1a'); R(10, 19 + b, 1, 1, '#fff'); R(15, 19 + b, 1, 1, '#fff');
    disc(25, 21 + b, 6, 6, '#c8a06a'); R(23, 14 + b, 4, 3, '#8a6a3a'); R(24, 19 + b, 3, 1, '#ffd23f'); R(25, 18 + b, 1, 6, '#ffd23f'); R(24, 23 + b, 3, 1, '#ffd23f');
    R(4, 4 + b, 18, 5, '#2a2a3a'); R(2, 8 + b, 22, 2, '#2a2a3a');
  } else if (kind === 'grab') {   // 越界魔王：一雙伸得長長的大手，不尊重別人的身體界線
    const hy = 9 + b + (f ? 1 : 0);
    R(4, 14 + b, 4, 6, '#9a3478'); R(24, 14 + b, 4, 6, '#9a3478');
    for (const hx of [1, 25]) { R(hx, hy, 6, 5, '#ffb3d1'); for (let i = 0; i < 4; i++) R(hx + i + (i > 1 ? 1 : 0), hy - 3, 1, 3, '#ffb3d1'); R(hx, hy + 4, 6, 1, '#e08aae'); }
    disc(16, 19 + b, 9, 9, '#b0408a'); disc(16, 17 + b, 7, 6, '#d65aa8'); R(12, 7 + b, 8, 3, '#7a2460'); R(14, 5 + b, 4, 2, '#7a2460');
    eyes(14 + b, 10, 18); R(11, 21 + b, 10, 2, '#4a0a2f'); R(12, 21 + b, 1, 1, '#fff'); R(15, 21 + b, 1, 1, '#fff'); R(19, 21 + b, 1, 1, '#fff'); R(10, 20 + b, 1, 1, '#4a0a2f'); R(21, 20 + b, 1, 1, '#4a0a2f');
  } else if (kind === 'mask') {   // 假面網友魔王：手機螢幕上戴著笑臉面具，面具下藏著壞心眼
    R(7, 4 + b, 18, 26, '#1e2a4a'); R(8, 6 + b, 16, 21, '#2f6fc4'); R(9, 7 + b, 14, 19, '#3f86e0'); R(14, 28 + b, 4, 1, '#8fa6d0');
    R(10, 19 + b, 12, 3, '#4a0a1f'); R(11, 19 + b, 1, 2, '#fff'); R(14, 19 + b, 1, 1, '#fff'); R(17, 19 + b, 1, 1, '#fff'); R(20, 19 + b, 1, 2, '#fff');
    disc(16, 12 + b, 7, 5, '#ffffff'); R(10, 15 + b, 12, 1, '#d8dce8');
    R(11, 11 + b, 1, 1, '#1a0d24'); R(12, 10 + b, 2, 1, '#1a0d24'); R(14, 11 + b, 1, 1, '#1a0d24'); R(18, 11 + b, 1, 1, '#1a0d24'); R(19, 10 + b, 2, 1, '#1a0d24'); R(21, 11 + b, 1, 1, '#1a0d24');
    R(13, 13 + b, 1, 1, '#ff6fa8'); R(14, 14 + b, 4, 1, '#ff6fa8'); R(18, 13 + b, 1, 1, '#ff6fa8');
    R(20 + (f ? 1 : 0), 16 + b, 2, 2, '#ff3050'); R(10 - (f ? 1 : 0), 16 + b, 2, 2, '#ff3050');
    R(23, 1 + b, 8, 5, '#ffffff'); R(24, 6 + b, 2, 1, '#ffffff'); R(25, 3 + b, 1, 1, '#2f6fc4'); R(27, 3 + b, 1, 1, '#2f6fc4'); R(29, 3 + b, 1, 1, '#2f6fc4');
  } else if (kind === 'clique') {   // 小圈圈魔王：三顆手勾著手、背對別人的頭，中間那顆帶頭冷眼看人
    R(3, 19 + b, 26, 3, '#7a4a9a'); R(3, 21 + b, 26, 1, '#5a3478');
    for (const [x, y, r] of [[7, 17, 5], [25, 17, 5]]) { disc(x, y + b, r, r, '#9a64c0'); disc(x, y - 1 + b, r - 2, r - 2, '#b07ed4'); R(x - 3, y + 1 + b, 6, 1, '#4a2a62'); }
    disc(16, 15 + b, 9, 9, '#8a52b8'); disc(16, 13 + b, 7, 6, '#a874d0'); R(9, 4 + b, 14, 4, '#3a2050'); R(8, 6 + b, 3, 4, '#3a2050'); R(21, 6 + b, 3, 4, '#3a2050');
    R(10, 12 + b, 4, 2, ec); R(18, 12 + b, 4, 2, ec); R(11 + b, 13 + b, 2, 1, '#1a0d24'); R(19 + b, 13 + b, 2, 1, '#1a0d24'); R(9, 11 + b, 5, 1, '#1a0d24'); R(18, 11 + b, 5, 1, '#1a0d24');
    R(13, 19 + b, 6, 1, '#2a0a2f'); R(12, 18 + b, 1, 1, '#2a0a2f');
    R(13, 24 + b, 6, 6, '#3a2050'); R(14, 25 + b, 4, 1, '#ffcf6a'); R(15, 26 + b, 2, 3, '#ffcf6a');
    R(26, 3 + b, 5, 4, '#ffffff'); R(27, 4 + b, 3, 2, '#c84dff'); R(27, 7 + b, 1, 1, '#ffffff');
  } else if (kind === 'shove') {   // 推擠魔王：壯壯的身體、兩隻大手往前推
    disc(16, 19 + b, 9, 10, '#d0602a'); disc(16, 17 + b, 7, 7, '#e87a3a'); R(10, 6 + b, 12, 5, '#3a2418'); R(9, 8 + b, 2, 4, '#3a2418'); R(21, 8 + b, 2, 4, '#3a2418');
    const px = f ? 1 : 0;
    for (const hx of [0 - px, 24 + px]) { R(hx, 13 + b, 8, 9, '#ffc08a'); R(hx, 21 + b, 8, 1, '#e0986a'); for (let i = 0; i < 4; i++) R(hx + 1 + i * 2, 10 + b, 1, 3, '#ffc08a'); R(hx + (hx ? 0 : 7), 15 + b, 1, 4, '#e0986a'); }
    R(8, 15 + b, 2, 4, '#d0602a'); R(22, 15 + b, 2, 4, '#d0602a');
    eyes(13 + b, 11, 17); R(10, 11 + b, 5, 1, '#1a0d24'); R(17, 11 + b, 5, 1, '#1a0d24');
    R(12, 21 + b, 8, 2, '#4a0a1f'); R(13, 21 + b, 1, 1, '#fff'); R(18, 21 + b, 1, 1, '#fff');
    R(11, 28, 3, 3 - b, '#5a2a10'); R(18, 28, 3, 2 + b, '#5a2a10'); R(4, 26, 3, 2, '#e8c890'); R(26, 27, 2, 2, '#e8c890');
  } else if (kind === 'frost') {
    disc(16, 18 + b, 11, 8, '#8fd8f8'); disc(16, 16 + b, 9, 7, '#c8f4ff');
    for (const [x, h] of [[8, 5], [12, 8], [16, 6], [20, 8], [24, 5]]) R(x, 11 + b - h, 2, h, '#eafcff');
    eyes(15 + b, 10, 18); R(12, 23 + b, 8, 1, '#2a4a6a'); R(11, 24 + b, 1, 1, '#2a4a6a'); R(20, 24 + b, 1, 1, '#2a4a6a');
    R(6, 21 + b, 3, 1, '#ffffff'); R(25, 15 + b, 2, 1, '#ffffff'); R(9, 18 + b, 1, 1, '#ffffff');
  } else {
    disc(11, 17 + b, 7, 7, '#ff7aa8'); R(11, 10 + b, 5, 15, '#ff7aa8');
    disc(21, 17 + b, 7, 7, '#5ad1ff'); R(16, 10 + b, 5, 15, '#5ad1ff'); R(16, 10 + b, 1, 15, '#ffffff'); R(7, 12 + b, 4, 1, '#ffffff');
    eyes(14 + b, 9, 19); fangMouth(13, 21 + b, 6);
    R(16, 3 + b, 1, 7, '#2c3140'); R(13, 2 + b, 7, 1, f ? '#ffd23f' : '#2c3140'); R(14, 4 + b, 5, 1, f ? '#2c3140' : '#ffd23f');
  }
  if (boss) { R(10, 0, 12, 3, '#ffd23f'); R(10, -1, 2, 2, '#ffd23f'); R(15, -1, 2, 2, '#ffd23f'); R(20, -1, 2, 2, '#ffd23f'); R(15, 1, 2, 1, '#ff4d6d'); }
  return polish(c, boss ? '#2a0620' : '#1a1222');
}
const ATL = {};
// 怪物精細化：Scale2x 放大成 2 倍（斜線變圓滑、仍是像素風），再加上左上受光、右下陰影的立體感。只在第一次載入時算一次
function refine2x(src) {
  const w = src.width, h = src.height, sd = src.getContext('2d').getImageData(0, 0, w, h).data, c = cvs(w * 2, h * 2), g = c.getContext('2d'), im = g.createImageData(w * 2, h * 2), d = im.data;
  const P = (x, y) => (x < 0 || y < 0 || x >= w || y >= h) ? 0 : (sd[(y * w + x) * 4 + 3] ? ((sd[(y * w + x) * 4] << 16) | (sd[(y * w + x) * 4 + 1] << 8) | sd[(y * w + x) * 4 + 2]) + 1 : 0);
  const put = (x, y, v) => { if (!v) return; v -= 1; const i = (y * w * 2 + x) * 4; d[i] = v >> 16 & 255; d[i + 1] = v >> 8 & 255; d[i + 2] = v & 255; d[i + 3] = 255; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const E = P(x, y), A = P(x, y - 1), B = P(x + 1, y), C = P(x - 1, y), D = P(x, y + 1);
    put(2 * x, 2 * y, C === A && C !== D && A !== B ? A : E); put(2 * x + 1, 2 * y, A === B && A !== C && B !== D ? B : E);
    put(2 * x, 2 * y + 1, D === C && D !== B && C !== A ? C : E); put(2 * x + 1, 2 * y + 1, B === D && B !== A && D !== C ? D : E); }
  // 依「同色塊」做立體上色：每一塊都當成被左上方光照的球面，分成亮部、中間調、暗部（交界用棋盤格混色），大塊再加一點反光
  const W = w * 2, H = h * 2, o = new Uint8ClampedArray(d), lab = new Int32Array(W * H).fill(-1), Lu = i => 0.3 * o[i] + 0.59 * o[i + 1] + 0.11 * o[i + 2];
  const key = i => (o[i] << 16) | (o[i + 1] << 8) | o[i + 2], regs = [];
  for (let s = 0; s < W * H; s++) { if (lab[s] >= 0 || !o[s * 4 + 3] || Lu(s * 4) < 48) continue;
    const k = key(s * 4), st = [s], px = []; lab[s] = regs.length;
    while (st.length) { const q = st.pop(); px.push(q); const x = q % W, y = (q / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const n = ny * W + nx;
        if (lab[n] < 0 && o[n * 4 + 3] && key(n * 4) === k) { lab[n] = regs.length; st.push(n); } } }
    regs.push(px); }
  const mix = (i, t, v) => { for (let k = 0; k < 3; k++) d[i + k] = o[i + k] + (t - o[i + k]) * v; };
  for (const px of regs) {
    if (px.length < 10) continue;
    let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1; for (const q of px) { const x = q % W, y = (q / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = Math.max(2, (x1 - x0) / 2 + 0.5), ry = Math.max(2, (y1 - y0) / 2 + 0.5), id = lab[px[0]];
    for (const q of px) { const x = q % W, y = (q / W) | 0, i = q * 4, nx = (x - cx) / rx, ny = (y - cy) / ry;
      let s = -(nx * 0.55 + ny * 0.85);
      const edge = [[1, 0], [0, 1]].some(([dx, dy]) => { const X = x + dx, Y = y + dy; return X >= W || Y >= H || lab[Y * W + X] !== id; });   // 右下邊緣再暗一點
      if (edge) s -= 0.35;
      const dith = (x + y) & 1;
      if (s > 0.62 || (s > 0.5 && dith)) mix(i, 255, 0.36);
      else if (s > 0.22 || (s > 0.12 && dith)) mix(i, 255, 0.13);
      else if (s < -0.62 || (s < -0.5 && dith)) mix(i, 0, 0.34);
      else if (s < -0.25 || (s < -0.15 && dith)) mix(i, 0, 0.15); }
    if (px.length >= 60) { const sx = Math.round(cx - rx * 0.45), sy = Math.round(cy - ry * 0.5);   // 反光點
      for (const [dx, dy] of [[0, 0], [1, 0], [0, 1]]) { const X = sx + dx, Y = sy + dy; if (X >= 0 && Y >= 0 && X < W && Y < H && lab[Y * W + X] === id) mix((Y * W + X) * 4, 255, 0.65); } } }
  // 外框：2 倍後外框變成 2 像素粗，最外圈保留深色，內圈改成「相鄰色塊的深色」（選擇性外框），輪廓更細緻
  const tr = (x, y) => x < 0 || y < 0 || x >= W || y >= H || !o[(y * W + x) * 4 + 3];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = y * W + x, i = q * 4; if (!o[i + 3] || Lu(i) >= 48 || tr(x - 1, y) || tr(x + 1, y) || tr(x, y - 1) || tr(x, y + 1)) continue;
    if (!(tr(x - 2, y) || tr(x + 2, y) || tr(x, y - 2) || tr(x, y + 2))) continue;
    const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => lab[(y + dy) * W + x + dx]).find(v => v >= 0 && x >= 1 && y >= 1 && x < W - 1 && y < H - 1);
    if (nb === undefined || regs[nb].length < 10) continue; const j = regs[nb][0] * 4; for (let k = 0; k < 3; k++) d[i + k] = o[j + k] * 0.42; }
  g.putImageData(im, 0, 0); return c;
}
const atlasOf = (k, b) => ATL[k + b] || (ATL[k + b] = (() => { const A = cvs(128, 64), g = A.getContext('2d'); g.drawImage(refine2x(drawMonster(k, 0, b)), 0, 0); g.drawImage(refine2x(drawMonster(k, 1, b)), 64, 0); return A; })());
const enemies = [], bullets = [], zones = [], fxs = [], drops = [];
let boss = null, bossRes = null, spawnT = 2, shake = 0;
function spawnEnemy(kind, x, z, lv, tier, bdef) {
  const a = new Actor(atlasOf(kind, !!bdef), { cols: 2, rows: 1, h: bdef ? 2.7 : 0.9 + tier * 0.1, glow: 0.35 });
  a.pos.set(x, 0, z); if (bdef) a.shadow.scale.setScalar(2.4);
  tryAttach3D(a, kind, bdef ? 'bosses' : 'mobs', bdef ? 1 : (0.9 + tier * 0.1) * 0.95);
  const e = { a, kind, tier, boss: bdef || null, hpMax: bdef ? bdef.hp : Math.round((20 + 8 * lv) * [1, 1.45, 2, 2.6][tier - 1]),
    xp: bdef ? 0 : Math.round((4 + 1.5 * lv) * [1, 1.4, 1.9, 2.6][tier - 1]), dmg: bdef ? bdef.dmg : Math.round((4 + 1.6 * lv) * [1, 1.2, 1.4, 1.6][tier - 1]),
    spd: bdef ? bdef.spd : 1.25 + tier * 0.15, t: Math.random() * 3, wt: 0, wx: 0, wz: 0, kb: [0, 0], flash: 0, shoot: 1.5 + Math.random() * 2, dash: 1 + Math.random() * 2, dashT: 0, cdT: 1.6, mi: 0, charge: 0, spin: 0 };
  e.hp = e.hpMax;
  const bar = new THREE.Group(), bw = bdef ? 0 : 0.8;
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(bw + 0.04, 0.11), new THREE.MeshBasicMaterial({ color: '#1a1222', depthTest: false, transparent: true }));
  const fg = new THREE.Mesh(new THREE.PlaneGeometry(bw, 0.07), new THREE.MeshBasicMaterial({ color: '#ff4d6d', depthTest: false, transparent: true }));
  bg.renderOrder = 20; fg.renderOrder = 21; bar.add(bg, fg); bar.position.y = a.mesh.geometry.parameters.height + 0.15; bar.rotation.x = -0.6; bar.visible = false; a.root.add(bar); e.bar = bar; e.fg = fg;
  enemies.push(e); return e;
}
function removeEnemy(e) { const i = enemies.indexOf(e); if (i >= 0) enemies.splice(i, 1); e.a.dead3d = true; if (e.a.mats3d) for (const m of e.a.mats3d) m.dispose(); if (e.rec) { scene.remove(e.rec); e.rec = null; } if (e.stars) { for (const s of e.stars) { scene.remove(s); s.material.dispose(); } e.stars = null; } scene.remove(e.a.root); e.a.tex.dispose(); e.a.mat.dispose(); }
function clearEnemies(poof) { clearTurrets(); for (const e of [...enemies]) { if (poof) burst(e.a.pos.x, 0.6, e.a.pos.z, ['#9b5bff', '#ffffff'], 14, 1, .5, 0); removeEnemy(e); } for (const b of bullets) scene.remove(b.s); bullets.length = 0; for (const z of zones) { scene.remove(z.ring, z.disc); } zones.length = 0; }
function killEnemy(e) {
  burst(e.a.pos.x, 0.8, e.a.pos.z, [BCOL[e.kind], '#ffffff', '#ffe28a'], e.boss ? 200 : 36, e.boss ? 4 : 2.2, e.boss ? 1.6 : 0.7, -1.5);
  removeEnemy(e); SFX.kill();
  if (e.boss) { if (bossRes) bossRes(true); return; }
  gainXP(e.xp); dmgNum(e.a.pos.x, 1.5, e.a.pos.z, '+' + e.xp + ' EXP', '#ffe28a');
  if (!P.seen[e.kind]) { P.seen[e.kind] = 1; save(); showFact(e.kind); }
  if (Math.random() < 0.10 + 0.22 * (1 - P.hp / ST.hp())) addDrop(e.a.pos.x, e.a.pos.z);   // 體力越低越容易掉健康補給
}
let factT = null;
function showFact(kind) { const f = $('#fact'); f.innerHTML = `📘 <b>${MINFO[kind].name}</b>：${MINFO[kind].fact}`; f.classList.remove('hide'); clearTimeout(factT); factT = setTimeout(() => f.classList.add('hide'), 5000); }
// 健康補給（水果）
const fruitTex = (() => { const c = cvs(12, 12), g = c.getContext('2d'); g.fillStyle = '#e8343f'; g.fillRect(2, 3, 8, 8); g.fillRect(1, 4, 10, 6); g.fillStyle = '#5fbf4a'; g.fillRect(6, 0, 3, 2); g.fillStyle = '#7a4a20'; g.fillRect(5, 1, 1, 3); g.fillStyle = '#fff'; g.fillRect(3, 4, 2, 2); return ptex(polish(c)); })();
function addDrop(x, z) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: fruitTex, color: new THREE.Color('#ffffff').multiplyScalar(1.3) })); s.scale.set(0.45, 0.45, 1); s.position.set(x, 0.4, z); scene.add(s); attachProp3D(s, 'fruit'); drops.push({ s, t: 0 }); }
// 傷害數字
function dmgNum(x, y, z, txt, col, big) { _pv.set(x, y, z).project(camera); if (_pv.z > 1) return; const d = document.createElement('div'); d.className = 'dn' + (big ? ' big' : ''); d.textContent = txt; d.style.color = col; d.style.left = ((_pv.x + 1) / 2 * innerWidth + (Math.random() - .5) * 20) + 'px'; d.style.top = ((1 - _pv.y) / 2 * innerHeight) + 'px'; $('#dmg').appendChild(d); setTimeout(() => d.remove(), 820); }
// 子彈
// ---------- 道具像素圖 ----------
function drawWeapon(kind) {
  const c = cvs(16, 16), g = c.getContext('2d'); const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  const disc = (cx, cy, r, col) => { g.fillStyle = col; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) g.fillRect(cx + x, cy + y, 1, 1); };
  if (kind === 'bball') { disc(8, 8, 6, '#ff7a1a'); R(8, 2, 1, 13, '#3a1a08'); R(2, 8, 13, 1, '#3a1a08'); R(4, 3, 1, 3, '#3a1a08'); R(3, 5, 1, 7, '#3a1a08'); R(4, 11, 1, 2, '#3a1a08'); R(12, 3, 1, 3, '#3a1a08'); R(13, 5, 1, 7, '#3a1a08'); R(12, 11, 1, 2, '#3a1a08'); R(5, 4, 2, 1, '#ffb070'); }
  if (kind === 'soccer') { disc(8, 8, 6, '#ffffff'); R(7, 6, 3, 3, '#1e1e1e'); R(6, 7, 5, 1, '#1e1e1e'); R(3, 4, 2, 2, '#1e1e1e'); R(12, 4, 2, 2, '#1e1e1e'); R(3, 11, 2, 2, '#1e1e1e'); R(12, 11, 2, 2, '#1e1e1e'); R(7, 13, 3, 1, '#1e1e1e'); R(5, 3, 2, 1, '#dde'); }
  if (kind === 'cap') { disc(8, 9, 5, '#23293a'); R(3, 9, 11, 3, '#23293a'); R(10, 11, 6, 2, '#ffd23f'); R(6, 5, 3, 2, '#8a4bd6'); R(7, 9, 2, 1, '#ffd23f'); }
  if (kind === 'guitar') { // 由左下往右上
    disc(4, 11, 3, '#c4502a'); disc(6, 9, 2, '#c4502a'); R(3, 10, 2, 2, '#3a1a08');
    for (let i = 0; i < 7; i++) R(7 + i, 8 - i, 2, 1, '#6b3d1e');
    R(13, 1, 3, 2, '#2a2a33'); R(4, 13, 3, 1, '#ffd23f'); }
  if (kind === 'brush') {
    for (let i = 0; i < 7; i++) R(1 + i, 14 - i, 2, 1, '#a8703a');
    R(8, 6, 2, 2, '#c8ccd8'); R(9, 5, 2, 2, '#c8ccd8');
    R(10, 3, 3, 3, '#ff5fa2'); R(11, 2, 3, 2, '#ff5fa2'); R(13, 1, 2, 2, '#ffd23f'); R(12, 4, 2, 1, '#5ad1ff'); }
  if (kind === 'mic') { disc(12, 4, 3, '#b8bcc8'); R(10, 3, 5, 1, '#8a8e9a'); R(11, 2, 1, 5, '#8a8e9a'); R(13, 2, 1, 5, '#8a8e9a'); R(11, 3, 1, 1, '#fff');
    for (let i = 0; i < 7; i++) R(2 + i, 14 - i, 2, 1, '#2a2a33'); R(7, 9, 2, 1, '#d23b3b'); }
  if (kind === 'hammer') { for (let i = 0; i < 8; i++) R(1 + i, 14 - i, 2, 1, '#a8703a');
    R(8, 1, 7, 5, '#e8343f'); R(8, 6, 7, 3, '#2f6fc4'); R(8, 0, 2, 1, '#e8343f'); R(12, 0, 2, 1, '#e8343f'); R(8, 4, 7, 1, '#b8282f'); R(9, 2, 1, 1, '#ff9090'); }
  if (kind === 'brick') { R(2, 6, 12, 7, '#e8343f'); R(3, 4, 3, 2, '#e8343f'); R(10, 4, 3, 2, '#e8343f'); R(2, 11, 12, 2, '#b8282f'); R(3, 7, 2, 1, '#ff9090'); }
  if (kind === 'tower') { R(3, 11, 10, 5, '#2f6fc4'); R(4, 6, 8, 5, '#ffd23f'); R(5, 2, 6, 4, '#e8343f'); R(10, 3, 6, 2, '#3a3f55'); R(4, 10, 8, 1, '#c9a420'); R(3, 15, 10, 1, '#1f4f9a'); R(5, 1, 2, 1, '#e8343f'); R(9, 1, 2, 1, '#e8343f'); R(6, 8, 2, 2, '#1a1222'); }
  if (kind === 'note') { R(9, 2, 2, 9, '#ffd23f'); R(11, 2, 3, 2, '#ffd23f'); R(12, 4, 2, 2, '#ffd23f'); disc(7, 11, 2, '#ffd23f'); R(6, 10, 1, 1, '#fff'); }
  if (kind === 'paint') { disc(8, 8, 5, '#ff5fa2'); disc(5, 6, 2, '#ffd23f'); disc(11, 10, 2, '#5ad1ff'); disc(10, 5, 1, '#8fffc0'); R(13, 12, 2, 2, '#ff5fa2'); R(2, 12, 2, 1, '#5ad1ff'); }
  if (kind === 'star') { R(7, 1, 2, 14, '#fff7b0'); R(1, 7, 14, 2, '#fff7b0'); for (let i = 0; i < 5; i++) { R(3 + i, 3 + i, 2, 2, '#ffd23f'); R(11 - i, 3 + i, 2, 2, '#ffd23f'); } R(6, 6, 4, 4, '#ffffff'); }
  if (kind === 'wave') { for (let y = 0; y < 16; y++) { const w = Math.round(4 - Math.abs(y - 7.5) * 0.45); const x0 = Math.round(5 + Math.abs(y - 7.5) * 0.55); if (w > 0) { R(x0, y, w, 1, '#bff6ff'); R(x0 + w, y, 1, 1, '#5ad1ff'); } } }
  return kind === 'star' || kind === 'wave' ? c : polish(c);
}
const WTEX = {}; for (const k of ['bball', 'soccer', 'cap', 'mic', 'hammer', 'brick', 'tower', 'brush', 'note', 'paint', 'star']) WTEX[k] = ptex(drawWeapon(k));
// 魔王專屬子彈圖案
function drawShot(kind) {
  const c = cvs(16, 16), g = c.getContext('2d'); const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  const disc = (cx, cy, r, col) => { g.fillStyle = col; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) g.fillRect(cx + x, cy + y, 1, 1); };
  if (kind === 'candy') { disc(8, 8, 4, '#ff6fb0'); R(1, 5, 3, 6, '#ffd23f'); R(12, 5, 3, 6, '#ffd23f'); R(0, 6, 1, 4, '#ffd23f'); R(15, 6, 1, 4, '#ffd23f'); R(6, 6, 2, 2, '#ffffff'); R(9, 9, 2, 1, '#c93a7c'); }
  if (kind === 'lolli') { R(7, 9, 2, 7, '#ffffff'); disc(8, 6, 5, '#ff4d8d'); disc(8, 6, 3, '#ffd23f'); disc(8, 6, 1, '#5ad1ff'); R(5, 3, 2, 1, '#ffffff'); }
  if (kind === 'packet') { R(3, 2, 10, 12, '#8a5a32'); R(3, 2, 10, 2, '#c8a06a'); R(3, 12, 10, 2, '#c8a06a'); R(5, 6, 6, 4, '#ff4d6d'); R(6, 7, 4, 2, '#ffd23f'); for (let x = 3; x < 13; x += 2) { R(x, 1, 1, 1, '#c8a06a'); R(x, 14, 1, 1, '#c8a06a'); } }
  if (kind === 'puff') { disc(6, 9, 4, '#c9c3dc'); disc(10, 8, 4, '#d9d4ea'); disc(8, 5, 3, '#ebe7f5'); R(5, 6, 2, 1, '#ffffff'); }
  if (kind === 'bubble') { R(2, 3, 12, 8, '#ffffff'); R(3, 2, 10, 1, '#ffffff'); R(3, 11, 10, 1, '#ffffff'); R(4, 12, 3, 2, '#ffffff'); R(3, 14, 2, 1, '#ffffff'); R(4, 6, 2, 2, '#b57bff'); R(7, 6, 2, 2, '#b57bff'); R(10, 6, 2, 2, '#b57bff'); }
  if (kind === 'pillp') { for (let i = 0; i < 6; i++) { R(2 + i, 9 - i, 4, 4, '#ff5a7a'); R(8 + i, 3 - i + 6, 0, 0, '#fff'); } for (let i = 0; i < 5; i++) R(7 + i, 6 - i + 2, 4, 4, '#5ad1ff'); R(4, 9, 2, 1, '#ffffff'); }
  if (kind === 'ice') { for (let y = 0; y < 16; y++) { const w = Math.max(1, Math.round(5 - Math.abs(y - 9) * 0.6)); R(8 - (w >> 1), y, w, 1, y < 9 ? '#dff8ff' : '#9fe8ff'); } R(7, 4, 1, 6, '#ffffff'); }
  if (kind === 'fistp') { R(3, 4, 10, 9, '#ff6a4a'); R(3, 4, 10, 2, '#ff9a7a'); R(5, 6, 1, 4, '#b83a24'); R(8, 6, 1, 4, '#b83a24'); R(11, 6, 1, 4, '#b83a24'); R(1, 8, 3, 4, '#ff6a4a'); R(4, 13, 8, 2, '#ffd23f'); }
  if (kind === 'whisp') { disc(8, 8, 5, '#4a2a6a'); disc(8, 8, 3, '#7a4aa6'); R(5, 7, 2, 2, '#ff9ad5'); R(9, 7, 2, 2, '#ff9ad5'); R(6, 11, 4, 1, '#ff9ad5'); }
  if (kind === 'car' || kind === 'carL') { R(1, 7, 14, 5, '#e8343f'); R(4, 3, 7, 4, '#e8343f'); R(5, 4, 2, 3, '#9fd8ff'); R(8, 4, 2, 3, '#9fd8ff'); R(14, 8, 2, 2, '#fff6a0'); R(0, 8, 1, 2, '#ff4d4d');
    for (const x of [3, 11]) { disc(x + 1, 12, 2, '#1a1a1a'); R(x + 1, 12, 1, 1, '#aaa'); }
    if (kind === 'carL') { const t = cvs(16, 16), tg = t.getContext('2d'); tg.translate(16, 0); tg.scale(-1, 1); tg.drawImage(c, 0, 0); g.clearRect(0, 0, 16, 16); g.drawImage(t, 0, 0); } }
  if (kind === 'hand') { R(4, 6, 8, 8, '#4a4a6a'); for (const x of [4, 6, 8, 10]) R(x, 2, 2, 5, '#4a4a6a'); R(12, 7, 3, 2, '#4a4a6a'); R(5, 8, 6, 1, '#6a6a8a'); R(3, 13, 10, 2, '#111118'); }
  if (kind === 'coin') { disc(8, 8, 5, '#ffd23f'); disc(8, 8, 3, '#ffe88a'); R(7, 5, 2, 6, '#c89a1a'); R(6, 6, 4, 1, '#c89a1a'); R(6, 9, 4, 1, '#c89a1a'); }
  if (kind === 'note') { R(4, 4, 2, 8, '#ff4d4d'); R(9, 2, 2, 12, '#ff4d4d'); R(13, 5, 2, 6, '#ff4d4d'); R(0, 7, 2, 2, '#ffd23f'); }
  if (kind === 'orb') { disc(8, 8, 5, '#2a1840'); disc(8, 8, 3, '#b39ddb'); R(6, 6, 2, 2, '#ffffff'); }
  return polish(c);
}
for (const k of ['candy', 'lolli', 'packet', 'puff', 'bubble', 'pillp', 'ice', 'fistp', 'whisp', 'orb', 'car', 'carL', 'hand', 'coin', 'note']) WTEX['b_' + k] = ptex(drawShot(k));
WTEX.b_cups = WTEX.b_packet; WTEX.b_jelly = WTEX.b_bubble;   // 3D 模型有咖啡杯、果凍方塊；沒有 3D 時沿用原本的圖
function wSprite(kind, size, glow = 1.15) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: WTEX[kind], color: new THREE.Color('#ffffff').multiplyScalar(glow), alphaTest: 0.4, fog: false })); s.scale.set(size, size, 1); scene.add(s); return attachProp3D(s, kind, { ground: kind === 'tower' }); }
// 手上拿的道具
let heldS = null;
let heldShadow = null;
// 3D 人物手上的道具：axis＝手臂垂下時道具指向（右手骨頭座標，+z 是前方）；grip＝握在道具高度的哪裡；k＝大小
const HELD3D = {
  bball:  { axis: [0, 1, 0], grip: 0.5, k: 0.85, off: [0.04, -0.02, 0.1] },     // 籃球抱在手上
  mic:    { axis: [0, 0.15, 1], grip: 0.12, k: 0.85 },                         // 麥克風往前；唱歌時手抬到嘴邊就指向嘴巴
  brush:  { axis: [0, -0.3, 0.95], grip: 0.1, k: 1.05 },                       // 畫筆往前，像手臂延伸
  hammer: { axis: [0, -0.4, 0.9], grip: 0.06, k: 0.72 },                       // 大槌往前；舉到頭後再往前砸
};
function setupHeld() {
  if (heldS) { scene.remove(heldS); heldS = null; } if (heldShadow) { scene.remove(heldShadow); heldShadow = null; }
  if (player && player.held3d) { player.held3d.holder.removeFromParent(); for (const m of player.held3d.mats) m.dispose(); player.held3d = null; }
  const k = CL().held; if (!k) return;
  heldS = wSprite(k, k === 'soccer' ? 0.33 : 0.42, 1.0);
  if (k === 'soccer') { heldShadow = new THREE.Mesh(new THREE.CircleGeometry(0.13, 16), new THREE.MeshBasicMaterial({ color: '#1b1030', transparent: true, opacity: 0.35, depthWrite: false })); heldShadow.rotation.x = -Math.PI / 2; scene.add(heldShadow); }
}
function updateHeld() {
  if (!heldS || !player) return;
  const hk = CL().held;
  if (player.model3d && HELD3D[hk]) {   // 有 3D 人物：道具掛在右手上，跟著動作移動
    if (!player.held3d && !player._heldLoading) {
      player._heldLoading = true; const who = player;
      attachHeld3D(who, hk, HELD3D[hk]).then(h => { who._heldLoading = false; if (!h) return;
        if (who !== player || CL().held !== hk) { h.holder.removeFromParent(); return; } who.held3d = h; });
    }
    if (player.held3d) {
      heldS.visible = false;
      player.held3d.holder.visible = (state === 'explore' || state === 'battle' || state === 'cut') && player.root.visible && !(hk === 'bball' && P.swing > 0);   // 灌籃時球離手
      return;
    }
  }
  const show = (state === 'explore' || state === 'battle' || state === 'cut') && P.swing <= 0 && player.root.visible;
  heldS.visible = show; if (heldShadow) heldShadow.visible = show; if (!show) return;
  if (CL().held === 'soccer') { // 足球放在腳邊，走路時像盤球一樣往前推
    const fx = player.dir === 'side' ? (player.flip ? -1 : 1) : 0, fz = player.dir === 'down' ? 1 : player.dir === 'up' ? -1 : 0;
    const drib = player.moving ? 0.1 + Math.sin(T0 * 9) * 0.07 : 0;
    const x = player.pos.x + fx * (0.38 + drib) + (fz > 0 ? 0.12 : fz < 0 ? 0.26 : 0), z = player.pos.z + fz * (fz < 0 ? 0.18 + drib : 0.3 + drib) + (fx ? 0.1 : 0);
    heldS.position.set(x, 0.15 + (player.moving ? Math.abs(Math.sin(T0 * 9)) * 0.03 : 0), z);
    heldS.material.rotation -= (player.moving ? 0.25 : 0) * (fx < 0 ? -1 : 1);
    heldS.renderOrder = fz < 0 ? -1 : 2; heldShadow.position.set(x, 0.03, z); return;
  }
  const side = player.dir === 'side' ? (player.flip ? -1 : 1) : (player.dir === 'up' ? -1 : 1);
  const bob = player.moving ? Math.abs(Math.sin(T0 * 9)) * 0.05 : 0;
  heldS.position.set(player.pos.x + side * 0.38, 0.62 + bob + (player.mesh.position.y || 0), player.pos.z + (player.dir === 'up' ? -0.05 : 0.12));
  heldS.material.rotation = CL().held === 'bball' || CL().held === 'soccer' ? T0 * (player.moving ? 6 : 0) : (side < 0 ? 0.5 : -0.2);
  heldS.renderOrder = player.dir === 'up' ? -1 : 2;
}

// ---------- 攻擊特效 ----------
const _scrA = t => -t; // 世界方向角 → 螢幕角
function fxPush(o, life, upd) { fxs.push({ o, t: 0, life, upd }); }
function swingFx(kind, a, o0, o1, r, y, dur, size) {
  if (player && player.held3d) { P.swing = dur; return; }   // 3D 人物：道具就在手上跟著揮，不另外畫一個飛來飛去的道具
  const s = wSprite(kind, size, 1.35); P.swing = dur;
  fxPush(s, dur, k => { const e = 1 - Math.pow(1 - k, 2.2), t = a + o0 + (o1 - o0) * e; s.position.set(player.pos.x + Math.cos(t) * r, y, player.pos.z + Math.sin(t) * r); s.material.rotation = _scrA(t) - Math.PI / 4; if (k > 0.85) s.material.opacity = (1 - k) / 0.15; });
}
function arcFx(a, col, inner, outer, life, add = true, y = 0.45, spread = 1.0) {
  const m = new THREE.Mesh(new THREE.RingGeometry(inner, outer, 24, 1, -spread, spread * 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(add ? 1.8 : 1), transparent: true, opacity: .85, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, depthWrite: false, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; m.rotation.z = -a; m.position.set(player.pos.x, y, player.pos.z); scene.add(m);
  fxPush(m, life, k => { m.material.opacity = 0.85 * (1 - k); if (add) m.scale.setScalar(1 + k * 0.25); });
}
function ringFx(x, z, col, r, life = 0.35, y = 0.08) {
  const m = new THREE.Mesh(new THREE.RingGeometry(0.75, 1, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(1.8), transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); scene.add(m);
  fxPush(m, life, k => { m.scale.setScalar(0.3 + k * r); m.material.opacity = 0.9 * (1 - k); });
}
function starFx(x, y, z, size = 0.9) { const s = wSprite('star', size, 2); s.position.set(x, y, z); s.material.depthTest = false; fxPush(s, 0.25, k => { s.scale.setScalar(size * (0.6 + k * 0.8)); s.material.opacity = 1 - k; s.material.rotation = k; }); }
function lineFx(a, len, col) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.5), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(1.8), transparent: true, opacity: .8, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  m.rotation.x = -Math.PI / 2; m.rotation.z = -a; m.position.set(player.pos.x + Math.cos(a) * len / 2, 0.5, player.pos.z + Math.sin(a) * len / 2); scene.add(m);
  fxPush(m, 0.22, k => { m.material.opacity = 0.8 * (1 - k); m.scale.y = 1 - k * 0.7; });
}
const PAINTS = ['#ff5fa2', '#ffd23f', '#5ad1ff', '#8fffc0', '#c07bff'];
const PFX = {
  slam(a) { const x = player.pos.x + Math.cos(a) * 1.15, z = player.pos.z + Math.sin(a) * 1.15; const s = wSprite('bball', 0.62, 1.3); P.swing = 0.3;
    fxPush(s, 0.42, k => { const f = Math.min(1, k / 0.45); s.position.set(x, k < 0.45 ? 1.9 - 1.6 * f * f : 0.3 + Math.sin((k - 0.45) / 0.55 * Math.PI) * 0.55, z); s.material.rotation -= 0.35; if (k > 0.8) s.material.opacity = (1 - k) / 0.2; });
    setTimeout(() => { ringFx(x, z, '#ff8a2a', 2.6, 0.35); starFx(x, 0.4, z, 0.8); burst(x, 0.3, z, ['#ff8a2a', '#ffffff', '#ffd23f'], 22, 2.4, 0.45, -2); shake = Math.max(shake, 0.12); }, 190); },
  kick(a) { arcFx(a, '#8fffb0', 0.5, 1.75, 0.2, true, 0.3, 1.0); swingFx('soccer', a, -1.0, 1.0, 1.05, 0.35, 0.2, 0.42); player.kickT = 0.15; },
  spin(a) { player.spinT = 0.34; P.swing = 0.34; ['#ff5fa2', '#ffd23f', '#5ad1ff'].forEach((c, i) => setTimeout(() => ringFx(player.pos.x, player.pos.z, c, 2.1, 0.3, 0.2 + i * 0.25), i * 60));
    burst(player.pos.x, 0.8, player.pos.z, ['#ff5fa2', '#ffd23f', '#5ad1ff', '#c07bff'], 26, 2.6, 0.45, 0); },
  sing(a) { swingFx('mic', a, -0.5, 0.5, 0.75, 0.85, 0.24, 0.5);
    for (let i = 0; i < 3; i++) setTimeout(() => arcFx(a, '#ffd23f', 0.5 + i * 0.45, 0.65 + i * 0.45, 0.28, true, 0.6, 1.05), i * 55);
    for (let i = 0; i < 3; i++) setTimeout(() => { const t = a + (i - 1) * 0.7; const s = wSprite('note', 0.32, 1.6); s.position.set(player.pos.x + Math.cos(t) * 1.4, 0.9, player.pos.z + Math.sin(t) * 1.4); fxPush(s, 0.5, k => { s.position.y = 0.9 + k * 0.8; s.material.opacity = 1 - k; }); }, i * 50); },
  brush(a) { swingFx('brush', a, -1.4, 1.4, 1.15, 0.7, 0.26, 0.95); const c = PAINTS[(Math.random() * PAINTS.length) | 0];
    setTimeout(() => arcFx(a, c, 1.35, 1.95, 0.7, false, 0.06, 1.4), 60); },
  hammer(a) { swingFx('hammer', a, -1.5, 0.3, 1.0, 0.95, 0.3, 1.0); setTimeout(() => { const x = player.pos.x + Math.cos(a) * 1.3, z = player.pos.z + Math.sin(a) * 1.3; ringFx(x, z, '#ffd23f', 2.0, 0.3); starFx(x, 0.4, z, 0.8); shake = Math.max(shake, 0.12);
      for (let i = 0; i < 4; i++) { const b = wSprite('brick', 0.26, 1.3); const vx = (Math.random() - .5) * 3, vz = (Math.random() - .5) * 3; let vy = 3 + Math.random() * 2, y = 0.4; b.position.set(x, y, z); fxPush(b, 0.6, k => { vy -= 0.4; b.position.x += vx * 0.016; b.position.z += vz * 0.016; b.position.y = Math.max(0.12, b.position.y + vy * 0.016); b.material.rotation += 0.3; }); } }, 170); },
};
function updateFx(dt) {
  for (let i = fxs.length - 1; i >= 0; i--) { const f = fxs[i]; f.t += dt; const k = Math.min(1, f.t / f.life);
    if (f.upd) f.upd(k); else { f.o.material.opacity = 0.9 * (1 - k); f.o.scale.setScalar(1 + f.t * 1.5); }
    if (f.t > f.life) { scene.remove(f.o); f.o.material.dispose(); fxs.splice(i, 1); } }
  P.swing -= dt;
}

// ---------- 子彈 ----------
const bulTex = {};
function bulletTex(col) { return bulTex[col] || (bulTex[col] = (() => { const c = cvs(8, 8), g = c.getContext('2d'); g.fillStyle = col; g.fillRect(2, 1, 4, 6); g.fillRect(1, 2, 6, 4); g.fillStyle = '#fff'; g.fillRect(3, 2, 2, 2); return ptex(c); })()); }
function fire(x, z, vx, vz, dmg, col, owner, o = {}) {
  if (owner === 'e') {   // 畫面上的敵方子彈有上限（每顆子彈都是一次繪製），超過就先收掉最舊的
    const cap = GFX.tier === 'low' ? 160 : GFX.tier === 'medium' ? 240 : 360; let n = 0, oldest = -1;
    for (let i = 0; i < bullets.length; i++) if (bullets[i].owner === 'e') { n++; if (oldest < 0 && !(bullets[i].o && bullets[i].o.lob)) oldest = i; }
    if (n >= cap && oldest >= 0) { const b = bullets[oldest]; scene.remove(b.s); b.s.material.dispose(); bullets.splice(oldest, 1); } }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: o.tex ? WTEX[o.tex] : bulletTex(col), color: new THREE.Color('#ffffff').multiplyScalar(o.tex ? 1.5 : owner === 'p' ? 2.6 : 1.9), depthWrite: false, fog: false, alphaTest: o.tex ? 0.3 : 0 }));
  const sz = o.size || 0.4; s.scale.set(sz, sz, 1); s.position.set(x, 0.8, z); if (o.rot !== undefined) s.material.rotation = o.rot; scene.add(s);
  if (o.tex) attachProp3D(s, o.tex, { bullet: true });
  const B = { o: owner === 'e' ? o : null, s, vx, vz, dmg, owner, life: o.life || 3.2, r: o.r || 0.3, home: o.home, splash: o.splash || 0, pierce: o.pierce, boom: o.boom, bounce: o.bounce || 0, hop: o.hop, spin: o.spin, puddle: o.puddle, hit: new Set(), t: 0, sp: Math.hypot(vx, vz) }; bullets.push(B); return B;
}
function addZone(x, z, r, dmg, owner = 'e', col = '#b6a6d6', opt = {}) {
  const ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.1, r, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(owner === 'p' ? col : '#ff4d6d').multiplyScalar(1.5), transparent: true, opacity: .9, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.set(x, 0.05, z);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(r, 32), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthWrite: false })); disc.rotation.x = -Math.PI / 2; disc.position.set(x, 0.06, z);
  scene.add(ring, disc); zones.push({ ring, disc, x, z, r, dmg, t: 0, owner, tick: 0, col, slow: opt.slow || 0, pc: opt.pc || ['#d8dbe8', '#b6a6d6'] });
}
function nearestEnemy(range, from = player.pos, skip) { let best = null, bd = range; for (const e of enemies) { if (e === skip) continue; const d = Math.hypot(e.a.pos.x - from.x, e.a.pos.z - from.z) - (e.boss ? 0.8 : 0); if (d < bd) { bd = d; best = e; } } return best; }
function doAttack() {
  if (streetPlay()) return;
  if (P.atkCD > 0) { if (P.atkCD < 0.25) P.atkBuf = 0.3; return; }  // 冷卻快結束時按下 → 先記住，冷卻一結束立刻出招
  const C = CL(); P.atkCD = C.acd; P.atkBuf = 0;
  // 鎖定附近的怪物；太遠就往前踏一步追擊（被擊退的怪物也追得到，連續攻擊不會落空）
  const t = nearestEnemy(C.reach + 2.4); let lt = 0;
  if (t) { const dx = t.a.pos.x - player.pos.x, dz = t.a.pos.z - player.pos.z, d = Math.hypot(dx, dz) || 1; P.fx = dx / d; P.fz = dz / d; player.face(P.fx, P.fz);
    const gap = d - (t.boss ? 1.9 : Math.max(0.7, C.reach * 0.5)); if (gap > 0.1) { P.lungeD = Math.min(gap, 1.8); lt = P.lungeD / 16; } }
  if (P.lungeD > 0) P.pendAtk = C; else attackNow(C);   // 踏步完成後（以遊戲時間計）才判定，低效能手機也不會落空
}
function attackNow(C) {
  P.pendAtk = null; P.swN = (P.swN || 0) + 1;
  const a = Math.atan2(P.fz, P.fx); PFX[C.phys](a); SFX.slash(); raidFx('p');
  player.play3d({ slam: 'Dunk', kick: 'Kick', spin: 'Spin', sing: 'Sing', brush: 'Swing', hammer: 'Hammer' }[C.phys] || 'Swing', Math.max(0.3, C.acd));   // 3D 人物做出對應的攻擊動作
  const test = {
    arc: (dx, dz, d, e) => d < C.reach + (e.boss ? 0.8 : 0) && ((dx * P.fx + dz * P.fz) / d > C.cos || d < 0.8),
    round: (dx, dz, d, e) => d < C.reach + (e.boss ? 0.8 : 0),
    ahead: (dx, dz, d, e) => Math.hypot(e.a.pos.x - (player.pos.x + P.fx * 1.15), e.a.pos.z - (player.pos.z + P.fz * 1.15)) < 1.3 + (e.boss ? 0.8 : 0),
    line: (dx, dz, d, e) => { const al = dx * P.fx + dz * P.fz, pp = Math.abs(dx * P.fz - dz * P.fx); return al > -0.3 && al < C.reach + (e.boss ? 0.8 : 0) && pp < 0.65 + (e.boss ? 0.6 : 0); },
  }[C.area];
  const delay = C.phys === 'slam' || C.phys === 'hammer' ? 180 : 0;
  const go = () => { for (const e of [...enemies]) { const dx = e.a.pos.x - player.pos.x, dz = e.a.pos.z - player.pos.z, d = Math.hypot(dx, dz) || 0.01; if (test(dx, dz, d, e)) hitEnemy(e, ST.atk() * C.pm, dx / d, dz / d, C.kb, false, true); } };
  delay ? setTimeout(() => { if (state === 'explore' || state === 'battle') go(); }, delay) : go();
}
function doMagic() {
  if (streetPlay()) return;
  if (P.magCD > 0) return; const C = CL();
  if (P.mp < C.cost) { if (!P._mw) { P._mw = 1; setTimeout(() => P._mw = 0, 900); const b = $('#sMp').parentElement; b.classList.remove('nomp'); void b.offsetWidth; b.classList.add('nomp'); dmgNum(player.pos.x, 2.2, player.pos.z, '魔力不足', '#8fd6ff'); osc({ f: 220, f2: 180, d: 0.12, type: 'triangle', v: 0.06 }); } return; }
  P.mp -= C.cost; P.magCD = C.mcd; raidFx('m');
  const t = nearestEnemy(9.5); let vx = P.fx, vz = P.fz;
  if (t) { const dx = t.a.pos.x - player.pos.x, dz = t.a.pos.z - player.pos.z, d = Math.hypot(dx, dz) || 1; vx = dx / d; vz = dz / d; player.face(vx, vz); }
  const x = player.pos.x + vx * 0.45, z = player.pos.z + vz * 0.45, D = ST.mag(), ang = Math.atan2(vz, vx);
  player.play3d({ bounce: 'Throw', pierce: 'Kick', boom: 'Throw', notes: 'Sing', paint: 'Throw', turret: 'Cast' }[C.shot] || 'Cast', 0.4);   // 施放技能的動作
  if (C.shot === 'bounce') fire(x, z, vx * 8.5, vz * 8.5, D, null, 'p', { tex: 'bball', size: 0.5, r: 0.35, home: t, bounce: 2, hop: true, spin: true, life: 1.6 });
  if (C.shot === 'pierce') fire(x, z, vx * 13, vz * 13, D * 0.9, null, 'p', { tex: 'soccer', size: 0.48, r: 0.35, pierce: true, spin: true, life: 0.85 });
  if (C.shot === 'boom') fire(x, z, vx * 10, vz * 10, D * 0.7, null, 'p', { tex: 'cap', size: 0.6, r: 0.45, boom: 0.45, spin: true, life: 3 });
  if (C.shot === 'notes') for (const da of [-0.4, 0, 0.4]) { const aa = ang + da; fire(x, z, Math.cos(aa) * 7, Math.sin(aa) * 7, D * 0.5, null, 'p', { tex: 'note', size: 0.42, r: 0.3, home: t || null, life: 1.6 }); }
  if (C.shot === 'paint') fire(x, z, vx * 8, vz * 8, D * 0.7, null, 'p', { tex: 'paint', size: 0.55, r: 0.35, home: t, puddle: true, spin: true, life: 1.3 });
  if (C.shot === 'turret') buildTurret(player.pos.x + vx * 0.9, player.pos.z + vz * 0.9);
  SFX.magic();
}
const turrets = [];
function buildTurret(x, z) {
  if (!free(x, z, 0.3)) { x = player.pos.x; z = player.pos.z; }
  if (turrets.length >= 2) { const o = turrets.shift(); scene.remove(o.s); burst(o.s.position.x, 0.6, o.s.position.z, ['#e8343f', '#ffd23f', '#2f6fc4'], 16, 1.6, .5, -2); }
  const s = wSprite('tower', 0.95, 1.15); s.position.set(x, 0.48, z);
  turrets.push({ s, t: 0, life: 6, fireT: 0.3 }); burst(x, 0.5, z, ['#e8343f', '#ffd23f', '#2f6fc4', '#ffffff'], 30, 2, .6, -1); tone(300, 0.15, 'square', 0.04, 600);
}
function updateTurrets(dt) {
  for (let i = turrets.length - 1; i >= 0; i--) { const u = turrets[i]; u.t += dt; u.fireT -= dt; const p = u.s.position;
    u.s.scale.y = 0.95 * Math.min(1, u.t * 5); if (u.t > u.life - 0.5) u.s.material.opacity = (u.life - u.t) / 0.5;
    if (u.fireT <= 0) { const e = nearestEnemy(7.5, p); if (e) { u.fireT = 0.8; const dx = e.a.pos.x - p.x, dz = e.a.pos.z - p.z, d = Math.hypot(dx, dz) || 1; fire(p.x, p.z, dx / d * 9, dz / d * 9, Math.max(3, Math.round(ST.mag() * 0.25)), null, 'p', { tex: 'brick', size: 0.34, r: 0.3, home: e, spin: true, life: 1.2 }); u.s.position.y = 0.38; setTimeout(() => u.s.position.y = 0.48, 80); } }
    if (u.t > u.life) { scene.remove(u.s); turrets.splice(i, 1); } }
}
function clearTurrets() { for (const u of turrets) scene.remove(u.s); turrets.length = 0; }
// ================= 校門外的路口：號誌、車輛、過馬路規則 =================
// 號誌循環：車行 10 秒 → 黃燈 2 秒 → 全紅 1 秒 → 行人綠燈 9 秒 → 綠燈閃爍 3 秒 → 全紅 1 秒
const PH = [{ k: 'go', d: 10 }, { k: 'yel', d: 2 }, { k: 'red', d: 1 }, { k: 'walk', d: 9 }, { k: 'flash', d: 3 }, { k: 'red2', d: 1 }];
const TR = { phase: 0, t: 0, prevRoad: false, side: null, legal: false, onT: 0, cool: 0, xpT: 0 };
const pedState = () => { const k = PH[TR.phase].k; return k === 'walk' ? 'walk' : k === 'flash' ? 'flash' : 'stop'; };
const onRoadNow = () => player && player.pos.z > STREET.road[0] + 0.1 && player.pos.z < STREET.road[1] - 0.1 && player.pos.x > -1 && player.pos.x < MW + 1;
function streetPlay() { if (state === 'explore' && onRoadNow() && P.alive) { violate('play'); return true; } return false; }
function updStreet(dt) {
  TR.t += dt; if (TR.t >= PH[TR.phase].d) { TR.t = 0; TR.phase = (TR.phase + 1) % PH.length; }
  const k = PH[TR.phase].k, ped = pedState();
  const remain = ped === 'stop' ? null : Math.ceil(PH[TR.phase].d - TR.t) + (k === 'walk' ? PH[4].d : 0);
  const on = ped !== 'flash' || Math.floor(T0 * 4) % 2 === 0, key = ped + remain + on;
  for (const L of STREET.lights) {
    if (L.last !== key) { L.last = key; for (const sc of L.scr) { sc.t.image = STREET.pedTex(ped !== 'stop', remain); sc.t.needsUpdate = true; sc.m.material.emissiveIntensity = on ? 1.4 : 0.12; } }
    // 與行人同方向的號誌：小綠人亮＝綠燈、小綠人閃＝黃燈、其他＝紅燈（和行人號誌一致）
    const pl = ped === 'walk' ? 'g' : ped === 'flash' ? 'y' : 'r';
    // 給馬路上車子的號誌：車行＝綠、黃燈＝黃、其他＝紅（行人走的時候一定是紅燈）
    const cl = k === 'go' ? 'g' : k === 'yel' ? 'y' : 'r';
    if (L.lc !== pl + cl) { L.lc = pl + cl; for (const c of ['r', 'y', 'g']) { for (const m of L.par[c]) m.material.emissiveIntensity = c === pl ? 2.2 : 0; for (const m of L.car[c]) m.material.emissiveIntensity = c === cl ? 2.2 : 0; } }
  }
  // 車輛：紅燈停在停止線前、跟車保持距離、前方有人一定停下來（沒照規矩過馬路會按喇叭）
  const px = player ? player.pos.x : -99, pz = player ? player.pos.z : -99;
  const simCars = !(ARENA || (pz < 17 && state !== 'cut'));   // 離街道很遠（看不到車子）就不用模擬車流
  if (simCars) for (const c of STREET.cars) {
    const x = c.g.position.x, front = x + c.dir * c.L / 2; let target = c.vmax;
    const dStop = ((c.dir > 0 ? 15.55 : 20.45) - front) * c.dir;
    const mustStop = (k !== 'go' && k !== 'yel') || (k === 'yel' && dStop > 2.2);
    if (mustStop && dStop > -0.2 && dStop < 9) target = Math.min(target, Math.max(0, (dStop - 0.1) * 1.3));
    for (const o of STREET.cars) if (o !== c && o.dir === c.dir) { const gap = (o.g.position.x - x) * c.dir - (o.L + c.L) / 2; if (gap > -0.5 && gap < 6) target = Math.min(target, Math.max(0, (gap - 0.9) * 1.3)); }
    if (P.alive && Math.abs(pz - c.g.position.z) < 1.4) { const ahead = (px - x) * c.dir - c.L / 2; if (ahead > -0.3 && ahead < 4.5) { target = Math.min(target, Math.max(0, (ahead - 0.8) * 1.6)); if (ahead < 3.5 && c.honk <= 0 && !TR.legal && state === 'explore') { c.honk = 2.5; SFX.honk(); } } }
    c.honk -= dt; c.v += Math.max(-10 * dt, Math.min(4 * dt, target - c.v)); c.g.position.x += c.dir * c.v * dt;
    if (c.dir > 0 && c.g.position.x > MW + 14) c.g.position.x = -14; if (c.dir < 0 && c.g.position.x < -14) c.g.position.x = MW + 14;
    const brake = c.v < 0.4 || target < c.v - 0.3; for (const t of c.g.userData.tail) t.material.emissiveIntensity = brake ? 2.2 : 0.4;
  }
  // 過馬路規則（只在自由探索時判定）
  TR.cool -= dt; TR.xpT -= dt;
  const onRoad = onRoadNow();
  if (state !== 'explore' || !P.alive || TR.cool > 0) { TR.prevRoad = onRoad; return; }
  const inX = px > STREET.cross[0] && px < STREET.cross[1];
  if (onRoad && !TR.prevRoad) { TR.side = pz < 32.5 ? 'n' : 's'; TR.onT = 0;
    if (!inX) return violate('jay');
    if (ped === 'walk') TR.legal = true; else return violate(ped === 'flash' ? 'flash' : 'red'); }
  if (onRoad) { if (!inX) return violate('jay'); TR.onT += dt; if (TR.onT > 9) return violate('play'); }
  if (!onRoad && TR.prevRoad && TR.legal) { TR.legal = false; if ((TR.side === 'n' && pz >= STREET.road[1] - 0.1) || (TR.side === 's' && pz <= STREET.road[0] + 0.1)) goodCross(); }
  TR.prevRoad = onRoad;
}
async function violate(kind) {
  TR.cool = 4; TR.legal = false; state = 'cut'; path = []; player.moving = false; held.atk = held.mag = false; $('#prompt').classList.add('hide');
  P.traffic = P.traffic || { ok: 0, bad: 0 }; P.traffic.bad++;
  SFX.whistle(); setTimeout(() => SFX.honk(), 250); shake = 0.2; tweenU('danger', 0.8, 400);
  camCut(player, NPCA.tguard); await sleep(350);
  await say('X-' + kind); await rewindFx();
  const south = TR.side ? TR.side === 's' : player.pos.z > 32.5;
  player.pos.set(18, 0, south ? STREET.walkS : STREET.walkN); player.dir = south ? 'up' : 'down'; TR.prevRoad = false; TR.side = null;
  hideDlg(); camExplore(); state = 'explore'; save();
}
async function goodCross() {
  P.traffic = P.traffic || { ok: 0, bad: 0 }; P.traffic.ok++;
  if (!P.items.cross) {
    P.items.cross = 1; state = 'cut'; player.moving = false; path = []; save();
    SFX.ok(); burst(player.pos.x, 1.2, player.pos.z, ['#3dff7a', '#ffffff', '#ffd21f'], 50, 2.2, 1, -1);
    camCut(player, NPCA.tguard); await sleep(400); await say('X-good'); hideDlg();
    const x = Math.max(20, Math.round(NEED(P.lv) * 0.3)); gainXP(x);
    await showCard({ icon: '🚸', title: '獲得「交通安全小尖兵」', skill: `經驗值 +${x}`, know: '📘 過馬路：走有導護老師和志工看守的路口、走斑馬線，看到小綠人亮了才走；綠燈在閃就等下一次，不在馬路上嬉戲奔跑。' });
    camExplore(); state = 'explore'; return;
  }
  if (TR.xpT <= 0) { TR.xpT = 25; gainXP(5); dmgNum(player.pos.x, 2, player.pos.z, '守規矩過馬路 +5 EXP', '#3dff7a'); }
}

// ================= 便利商店：不可偷竊（法治教育） =================
const SHOP = { hu: makeHuman('hu', 23.3, 36.4), clerk: makeHuman('clerk', 27.1, 39.25) };
SHOP.clerk.dir = 'down'; SHOP.hu.dir = 'side'; SHOP.hu.flip = true;

// ================= 各關卡的特殊防禦道具 =================
// 每一關都有一位對應的人物：和他對話、答對問題就能拿到道具。道具只對「該關的魔王」有效（魔王攻擊力減半），
// 打魔王時主角身上會有道具顏色的光芒。召喚出來的小怪不受影響。
let GEAR_ON = null;
P.gear = P.gear || {};
const gearFor = npcId => { for (const [ev, g] of Object.entries(GEAR)) if (g.npc === npcId && !P.gear[ev] && !done[ev]) return ev; return null; };
// 每一章魔王相關的題庫（防禦道具與魔王戰中的問答共用）
function chapterBank(ev) { const g = GEAR[ev]; return [...(g ? [{ q: LINE[g.q].text, o: [g.opts[g.ans], ...g.opts.filter((_, i) => i !== g.ans)], e: LINE[g.why].text }] : []), ...(GEAR_Q[ev] || [])]; }
// ---------- 魔王問答視窗（單人關卡與團戰共用）----------
const BQ = { res: null, tm: null };
function bqAsk({ title, sub, q, opts, time = 0 }) {
  $('#bqh').textContent = title; $('#bqs').textContent = sub || ''; $('#bqq').textContent = q; $('#bqe').classList.add('hide'); $('#bqok').classList.add('hide');
  const order = opts.map((_, i) => i).sort(() => Math.random() - 0.5), box = $('#bqo'); box.innerHTML = '';
  order.forEach(i => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = opts[i]; b.dataset.i = i; b.onpointerdown = () => bqPick(i); box.appendChild(b); });
  $('#bq').classList.remove('hide'); SFX.ui && SFX.ui();
  const bar = $('#bqt'); bar.style.display = time ? '' : 'none'; clearInterval(BQ.tm);
  if (time) { const t0 = performance.now(); bar.style.width = '100%'; BQ.tm = setInterval(() => { const k = 1 - (performance.now() - t0) / 1000 / time; bar.style.width = Math.max(0, k * 100) + '%'; if (k <= 0) bqPick(-1); }, 200); }
  return new Promise(ok => BQ.res = ok);
}
function bqPick(i) { if (!BQ.res) return; clearInterval(BQ.tm); const r = BQ.res; BQ.res = null;
  for (const b of $('#bqo').querySelectorAll('.btn')) { b.disabled = true; if (+b.dataset.i === 0) b.classList.add('ok'); else if (+b.dataset.i === i) b.classList.add('ng'); }
  r(i); }
function bqExplain(text, btn = '繼續戰鬥！', wait = true) {
  const e = $('#bqe'); e.textContent = text; e.classList.remove('hide');
  if (!wait) return Promise.resolve();
  const b = $('#bqok'); b.textContent = btn; b.classList.remove('hide');
  return new Promise(ok => { b.onpointerdown = () => { b.onpointerdown = null; ok(); }; });
}
const bqClose = () => { clearInterval(BQ.tm); $('#bq').classList.add('hide'); };
function clearEnemyShots() { for (let i = bullets.length - 1; i >= 0; i--) if (bullets[i].owner === 'e') { const b = bullets[i]; scene.remove(b.s); b.s.material.dispose(); bullets.splice(i, 1); } }
// 魔王剩約 30% 血量：停下來問答。答對魔王扣 10% 血量；答錯玩家扣 10% 體力。之後魔王進入狂暴模式
async function bossQuiz(e) {
  e.quizDone = true; state = 'cut'; clearEnemyShots(); shake = 0.35; SFX.bossIn();
  const B = e.boss, bank = chapterBank(e.evId), q = bank[Math.floor(Math.random() * bank.length)] || { q: '遇到危險的事，應該怎麼做？', o: ['告訴信任的大人', '自己忍耐', '假裝沒事'], e: '遇到困難要告訴大人。' };
  const i = await bqAsk({ title: `⚡ ${B.name}的考驗！`, sub: '答對：魔王扣 10% 血量　／　答錯：你扣 10% 體力　·　答完魔王會進入狂暴模式', q: q.q, opts: q.o });
  if (i === 0) { const v = Math.round(e.hpMax * 0.1); e.hp = Math.max(1, e.hp - v); SFX.ok(); e.flash = 0.4; burst(e.a.pos.x, 1.6, e.a.pos.z, ['#ffe28a', '#ffffff', '#5ad1ff'], 90, 3, 1, 0); dmgNum(e.a.pos.x, 2.8, e.a.pos.z, `-${v}`, '#ffe28a', true);
    await bqExplain('⭕ 答對了！' + q.e + `\n✨ 知識的光芒讓${B.name}失去 10% 血量！`); }
  else { const v = Math.round(ST.hp() * 0.1); P.hp = Math.max(1, P.hp - v); SFX.bad(); dmgNum(player.pos.x, 2.2, player.pos.z, `-${v}`, '#ff4d6d', true);
    await bqExplain('❌ 答錯了，正確答案是「' + q.o[0] + '」。' + q.e + `\n💔 你失去 10% 體力！`); }
  bqClose(); enterRage(e); state = 'battle'; P.inv = 1.2;
}
// ---------- 狂暴模式的外觀：整隻魔王換成血紅暗黑配色，加上地面魔法陣、黑煙、火星、閃電與紅色暗角 ----------
const RATL = {};
function rageAtlas(kind) {
  if (RATL[kind]) return RATL[kind];
  const src = atlasOf(kind, true), c = cvs(src.width, src.height), g = c.getContext('2d'); g.drawImage(src, 0, 0);
  const im = g.getImageData(0, 0, c.width, c.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const r = d[i], gg = d[i + 1], b = d[i + 2], l = 0.3 * r + 0.59 * gg + 0.11 * b;
    if (l > 215) { d[i] = 255; d[i + 1] = 226; d[i + 2] = 58; }                       // 眼睛、牙齒等亮處 → 發光的黃色
    else if (l < 40) { d[i] = 26; d[i + 1] = 0; d[i + 2] = 8; }                        // 輪廓 → 更深的黑紅
    else { const k = l / 215; d[i] = 34 + k * 176; d[i + 1] = k * k * 26; d[i + 2] = 22 + k * 46; } }   // 其他 → 血紅到暗紫
  g.putImageData(im, 0, 0); return RATL[kind] = c;
}
let RUNE_T = null;
function runeTex() {
  if (RUNE_T) return RUNE_T; const S = 128, c = cvs(S, S), g = c.getContext('2d'), m = S / 2; g.strokeStyle = '#ff2a3a'; g.fillStyle = '#ff2a3a';
  g.lineWidth = 3; g.beginPath(); g.arc(m, m, 60, 0, 7); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(m, m, 50, 0, 7); g.stroke(); g.beginPath(); g.arc(m, m, 22, 0, 7); g.stroke();
  g.beginPath(); for (let i = 0; i <= 5; i++) { const a = -Math.PI / 2 + i * 4 * Math.PI / 5, x = m + Math.cos(a) * 50, y = m + Math.sin(a) * 50; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; g.save(); g.translate(m + Math.cos(a) * 55, m + Math.sin(a) * 55); g.rotate(a); g.fillRect(-2, -3, 4, 6); g.restore(); }
  return RUNE_T = ptex(c);
}
const RAGEFX = [];
function rageLook(e) {
  const a = e.a, c = rageAtlas(e.kind), t = ptex(c); t.repeat.copy(a.tex.repeat); t.offset.copy(a.tex.offset);
  a.mat.map = a.mat.emissiveMap = t; if (a.mesh.customDepthMaterial) a.mesh.customDepthMaterial.map = t; a.tex = t; a.mat.emissive.set('#ff3040'); a.mat.needsUpdate = true;
  const mk = (r, o) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(r, r), new THREE.MeshBasicMaterial({ map: runeTex(), transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending })); m.rotation.x = -Math.PI / 2; m.renderOrder = 3; scene.add(m); return m; };
  const L = new THREE.PointLight('#ff2030', 2.2, 7, 1.6); scene.add(L); LIGHTS.collect();
  const fx = { e, r1: mk(5.2, 0.85), r2: mk(3.4, 0.6), L, t: 0, zap: 0, beat: 0 }; RAGEFX.push(fx);
}
function rageZap(x, z) {   // 魔王身邊竄出的紅色閃電
  const pts = []; let px = x, py = 2.6, pz = z; const an = Math.random() * 6.283, len = 1.5 + Math.random() * 1.5;
  for (let i = 0; i <= 6; i++) { pts.push(new THREE.Vector3(px, py, pz)); px += Math.cos(an) * len / 6 + (Math.random() - .5) * 0.35; pz += Math.sin(an) * len / 6 + (Math.random() - .5) * 0.35; py -= 0.38 + (Math.random() - .5) * 0.2; }
  const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: '#ff5a6a', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); ln.renderOrder = 6; scene.add(ln);
  fxPush(ln, 0.22, k => { ln.material.opacity = 1 - k; if (k >= 1) ln.geometry.dispose(); });
}
function updRage(dt) {
  const v = $('#ragev'); let on = false;
  for (let i = RAGEFX.length - 1; i >= 0; i--) { const f = RAGEFX[i], e = f.e;
    if (!enemies.includes(e) || e.hp <= 0) { scene.remove(f.r1, f.r2, f.L); f.r1.material.dispose(); f.r2.material.dispose(); f.L.intensity = 0; const k = LIGHTS.src.indexOf(f.L); if (k >= 0) LIGHTS.src.splice(k, 1); RAGEFX.splice(i, 1); continue; }
    if (state !== 'battle' && state !== 'cut') continue; on = true; f.t += dt;
    const p = e.a.pos, pulse = 0.5 + 0.5 * Math.sin(f.t * 6);
    f.r1.position.set(p.x, 0.06, p.z); f.r2.position.set(p.x, 0.07, p.z); f.r1.rotation.z += dt * 0.9; f.r2.rotation.z -= dt * 1.6; f.r1.material.opacity = 0.55 + pulse * 0.4; f.r2.scale.setScalar(0.9 + pulse * 0.2);
    f.L.position.set(p.x, 1.6, p.z); f.L.intensity = 1.6 + pulse * 1.6;
    e.a.mat.emissive.set('#ff3040'); if (!(e.flash > 0)) e.a.mat.emissiveIntensity = 0.1 + pulse * 0.28;
    if (state === 'battle') {
      if (Math.random() < dt * 14) burst(p.x + (Math.random() - .5) * 1.6, 0.2, p.z + (Math.random() - .5) * 1.2, ['#1a0008', '#3a0010', '#000000'], 3, 0.6, 1.1, 2.2);   // 黑煙
      if (Math.random() < dt * 18) burst(p.x + (Math.random() - .5) * 1.4, 0.4 + Math.random(), p.z + (Math.random() - .5) * 1.0, ['#ff3030', '#ff9a3a', '#ffd23f'], 2, 1.1, 0.7, 2.8);   // 火星
      if ((f.zap -= dt) <= 0) { f.zap = 0.35 + Math.random() * 0.6; rageZap(p.x, p.z); if (Math.random() < 0.4) osc({ f: 120, f2: 60, d: 0.12, type: 'sawtooth', v: 0.025 }); }
      if ((f.beat -= dt) <= 0) { f.beat = 1.1; osc({ f: 55, d: 0.16, type: 'sine', v: 0.09 }); setTimeout(() => osc({ f: 50, d: 0.14, type: 'sine', v: 0.07 }), 180); }   // 心跳聲
    } }
  const tgt = on ? 0.55 + 0.35 * Math.sin(T0 * 6.3) : 0; v.style.opacity = (+v.style.opacity || 0) + (tgt - (+v.style.opacity || 0)) * Math.min(1, dt * 6);
}
function enterRage(e) {
  e.rage = true; shake = 0.7; SFX.bossIn(); e.a.mesh.scale.multiplyScalar(1.15); rageLook(e);
  burst(e.a.pos.x, 1.5, e.a.pos.z, ['#ff3030', '#1a0008', '#ff9a3a', '#000000'], 220, 5, 1.6, 0); for (let i = 0; i < 6; i++) setTimeout(() => rageZap(e.a.pos.x, e.a.pos.z), i * 70);
  osc({ f: 80, f2: 30, d: 1.1, type: 'sawtooth', v: 0.09 }); osc({ f: 160, f2: 40, d: 0.9, type: 'square', v: 0.04 });
  { const fl = $('#ragev'); fl.style.opacity = 1; }
  const bn = $('#bossname'); if (!bn.textContent.includes('狂暴')) bn.textContent = '🔥 ' + bn.textContent.replace(/^\S+ /, '') + '（狂暴模式）';
  toast(`🔥 ${e.boss.name}進入狂暴模式！攻擊變快、招式變強，小心！`, 2600);
}
async function gearTalk(n, a) {
  const ev = gearFor(n.id); if (!ev) return false;
  const g = GEAR[ev], E = EVENTS.find(e => e.id === ev);
  // 題庫：原本的一題＋這一章魔王相關的題目；要連續答對 GEAR_NEED 題
  const bank = chapterBank(ev);
  await say(g.offer);
  LINE.__gi = { id: '__gi', role: g.npc, text: `要連續答對 ${GEAR_NEED} 題和「${E.boss.name}」有關的問題，才能拿到「${g.name}」喔！` }; await say('__gi');
  let streak = 0, pool = [];
  for (;;) {
    if (!pool.length) pool = bank.map((_, i) => i).sort(() => Math.random() - 0.5);
    const q = bank[pool.pop()];
    LINE.__gq = { id: '__gq', role: g.npc, text: `第 ${streak + 1} 題（連續答對 ${streak}/${GEAR_NEED}）：${q.q}` };
    await say('__gq', { noWait: true });
    const i = await choose(q.o);
    LINE.__gw = { id: '__gw', role: g.npc, text: (i === 0 ? '答對了！' : '答錯了，正確答案是「' + q.o[0] + '」。') + q.e };
    if (i === 0) { streak++; SFX.ok(); dmgNum(player.pos.x, 2.1, player.pos.z, `✔ ${streak} / ${GEAR_NEED}`, '#ffe28a', true); await say('__gw'); if (streak >= GEAR_NEED) break; continue; }
    SFX.bad(); streak = 0; await say('__gw');
    if (await choose(['🔁 重新挑戰（從第 1 題開始）', '下次再來'], `要連續答對 ${GEAR_NEED} 題才能拿到「${g.name}」`, true)) { hideDlg(); a.dir = 'down'; camExplore(); state = 'explore'; return true; }
  }
  SFX.ok(); await say(g.get);
  P.gear[ev] = 1; save(); hideDlg();
  burst(player.pos.x, 1.2, player.pos.z, [g.col, '#ffffff', '#ffe28a'], 60, 2.2, 1, -1);
  await showCard({ icon: g.icon, title: `獲得「${g.name}」`, skill: `只對「${E.boss.name}」有效：魔王攻擊力減半`, know: `📘 ${E.title}：${ROLE[g.npc].name.replace(/\(.*\)/, '')}教你的事，在挑戰魔王時保護你！` });
  a.dir = 'down'; camExplore(); state = 'explore'; return true;
}
// 主角身上的光芒：身後柔和光暈＋腳下光環，不擋視線
const gearFx = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 3, 32, 32, 32);
  gr.addColorStop(0, '#ffffffaa'); gr.addColorStop(0.5, '#ffffff44'); gr.addColorStop(1, '#ffffff00'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.45 })); halo.scale.set(1.9, 2.2, 1); halo.renderOrder = -1; halo.visible = false; scene.add(halo);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.62, 32), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.visible = false; scene.add(ring);
  return { halo, ring, t: 0 };
})();
function gearBattle(ev) {
  const g = GEAR[ev.id]; const tag = $('#geartag');
  if (g && P.gear[ev.id]) {
    GEAR_ON = ev.id; gearFx.halo.material.color.set(g.col); gearFx.ring.material.color.set(g.col);
    tag.textContent = `${g.icon} ${g.name}：魔王攻擊力減半`; tag.style.borderColor = g.col; tag.classList.remove('hide');
    setTimeout(() => toast(`${g.icon} ${g.name}發揮效果！魔王的攻擊力減半`, 2000), 2300);
  } else if (g) { GEAR_ON = null; setTimeout(() => toast(`💡 提示：找${ROLE[g.npc].name.replace(/\(.*\)/, '')}聊聊，可以拿到「${g.name}」`, 2400), 2300); }
}
function gearOff() { GEAR_ON = null; gearFx.halo.visible = gearFx.ring.visible = false; $('#geartag').classList.add('hide'); }
function updGear(dt) {
  const on = !!GEAR_ON && state === 'battle' && P.alive && player;
  gearFx.halo.visible = gearFx.ring.visible = on; if (!on) return;
  gearFx.t += dt; const k = 0.5 + Math.sin(gearFx.t * 3) * 0.5;
  gearFx.halo.position.set(player.pos.x, player.mesh.position.y + 0.75, player.pos.z - 0.3); gearFx.halo.material.opacity = 0.55 + k * 0.25;
  gearFx.ring.position.set(player.pos.x, 0.04, player.pos.z); gearFx.ring.scale.setScalar(1 + k * 0.12); gearFx.ring.material.opacity = 0.55 + k * 0.3;
  if (Math.random() < dt * 5) burst(player.pos.x + (Math.random() - .5) * 0.6, 0.3 + Math.random() * 1.2, player.pos.z, [GEAR[GEAR_ON].col, '#ffffff'], 2, 0.5, 0.7, 1.2);
}

// ================= 反毒大決戰（多人連線：PeerJS） =================
// 主持人（建立房間的人）負責魔王的位置、血量與出招時機，並轉送所有人的位置；
// 每個人在自己的電腦上產生魔王的子彈、判定自己有沒有被打到，打到魔王的傷害送給主持人計算。
const RAID_REQ = 10, RAID_R = 17, RAID_TIME = 300, RAID_GATE = [6.6, 21.2], RAID_PRE = 'lshs-antidrug-class-';
const RAID = { room: null, on: false, host: false, peer: null, conns: {}, hostConn: null, myId: 'H', code: '', players: {}, avatars: {}, boss: null, t: 0, sendT: 0, mvT: 3, ended: false, started: false, dash: null, n: 1, type: 'vape', seen: {}, pull: null, ph: 0 };
// 入口：操場內場的大魔法陣
const raidGate = (() => {
  const g = new THREE.Group(); g.position.set(RAID_GATE[0], 0, RAID_GATE[1]); scene.add(g);
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.45, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color('#c84dff').multiplyScalar(2), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; g.add(ring);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.15, 40), new THREE.MeshBasicMaterial({ color: '#5a1a8a', transparent: true, opacity: 0.45, depthWrite: false })); disc.rotation.x = -Math.PI / 2; disc.position.y = 0.035; g.add(disc);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.35, 4.5, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#c84dff', transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); beam.position.y = 2.25; g.add(beam);
  const faces = ['vape', 'coffee', 'candy'].map(k => ptex(drawMonster(k, 0, true)));
  const crown = new THREE.Sprite(new THREE.SpriteMaterial({ map: faces[0], fog: false })); crown.scale.set(1.2, 1.2, 1); crown.position.y = 2.9; g.add(crown);
  const L = new THREE.PointLight('#c84dff', 5, 5, 1.6); L.position.y = 1.5; g.add(L);
  minimapPaint.push([5, 20, 7, 22, '#c84dff']);
  return { g, ring, crown, faces, fi: 0 };
})();
function loadPeer() {
  if (window.Peer) return Promise.resolve(window.Peer);
  return new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = 'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'; sc.onload = () => window.Peer ? ok(window.Peer) : no(new Error('PeerJS')); sc.onerror = () => no(new Error('無法載入 PeerJS')); document.head.appendChild(sc); });
}
const rdMsg = t => { $('#rdMsg').textContent = t; };
const esc = t => String(t).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
const myNick = () => { const v = ($('#rdNick').value || '').trim().slice(0, 6); return v || (gender === 'b' ? '男生' : '女生') + CL().icon; };
function meInfo() { return { name: myNick(), g: gender, cls: P.cls, lv: P.lv }; }
const rdShow = id => { for (const k of ['rdQuiz', 'rdConnect', 'rdRooms', 'rdRoom']) $('#' + k).classList.toggle('hide', k !== id); $('#rdFoot').classList.toggle('hide', id === 'rdQuiz'); };
// ---------- 入場挑戰：連續答對 10 題反毒題 ----------
const RQ = { streak: 0, need: 10, pool: [], cur: null, passUntil: 0 };
function rqNext() {
  if (!RQ.pool.length) RQ.pool = RAID_QUIZ.map((_, i) => i).sort(() => Math.random() - 0.5);
  const q = RAID_QUIZ[RQ.pool.pop()], order = [0, 1, 2].sort(() => Math.random() - 0.5); RQ.cur = { q, order };
  $('#rqProg').innerHTML = Array.from({ length: RQ.need }, (_, i) => `<i class="${i < RQ.streak ? 'on' : ''}"></i>`).join('') + `<b>連續答對 ${RQ.streak} / ${RQ.need}</b>`;
  $('#rqTag').textContent = { '基本': '📘 反毒基本常識', '新興': '🧪 新興毒品認知', '拒絕': '🛡️ 拒絕毒品方法' }[q.c] || '';
  $('#rqQ').textContent = q.q; $('#rqWhy').classList.add('hide'); $('#rqRetry').classList.add('hide');
  $('#rqOpts').innerHTML = order.map(i => `<button class="btn" data-i="${i}">${esc(q.o[i])}</button>`).join('');
  for (const b of $('#rqOpts').querySelectorAll('button')) b.onclick = () => rqAnswer(+b.dataset.i, b);
}
function rqAnswer(i, btn) {
  if (!RQ.cur || RQ.cur.done) return; RQ.cur.done = true; const q = RQ.cur.q;
  for (const b of $('#rqOpts').querySelectorAll('button')) { b.disabled = true; if (+b.dataset.i === 0) b.classList.add('ok'); }
  if (i === 0) { SFX.ok(); RQ.streak++;
    if (RQ.streak >= RQ.need) { RQ.passUntil = performance.now() + 15 * 60 * 1000; setTimeout(() => { toast('🎉 連續答對 10 題！挑戰成功，可以進入反毒大決戰了', 2400); burst(player.pos.x, 1.2, player.pos.z, ['#c84dff', '#ffd23f', '#ffffff'], 80, 2.6, 1.2, -1); rdShow('rdConnect'); }, 600); return; }
    setTimeout(rqNext, 650); return; }
  SFX.bad(); btn.classList.add('bad'); RQ.streak = 0;
  $('#rqWhy').textContent = '💡 ' + q.e + '　（連續答對要重新計算喔！）'; $('#rqWhy').classList.remove('hide'); $('#rqRetry').classList.remove('hide');
}
function openRaidLobby() {
  if (P.lv < RAID_REQ) { toast(`⚔ 反毒大決戰需要 Lv ${RAID_REQ}！先多打毒品怪、完成關卡練等級吧`, 2600); state = 'explore'; return; }
  state = 'cut'; held.atk = held.mag = false;
  try { $('#rdNick').value = localStorage.getItem('adh-nick') || ''; $('#rdCode').value = localStorage.getItem('adh-class') || ''; } catch (e) {}
  $('#raid').classList.remove('hide'); rdMsg('');
  if (performance.now() < RQ.passUntil) rdShow('rdConnect'); else { RQ.streak = 0; rdShow('rdQuiz'); rqNext(); }
}
function closeRaidLobby() { $('#raid').classList.add('hide'); raidNetClose(); if (!RAID.on) { camExplore(); state = 'explore'; } }
function raidNetClose() { try { RAID.hostConn && RAID.hostConn.close(); RAID.peer && RAID.peer.destroy(); } catch (e) {} RAID.peer = null; RAID.hostConn = null; RAID.players = {}; RAID.started = false; RAID.room = null; }
function toHost(msg) { if (RAID.hostConn && RAID.hostConn.open) try { RAID.hostConn.send(JSON.stringify(msg)); } catch (e) {} }
// ---------- 連線到老師的控制台 ----------
async function raidConnect() {
  const code = ($('#rdCode').value || '').replace(/\D/g, ''); if (code.length !== 6) return rdMsg('請輸入老師給的 6 位數「班級代碼」');
  try { localStorage.setItem('adh-nick', myNick()); localStorage.setItem('adh-class', code); } catch (e) {}
  rdMsg('連線中……'); let Peer; try { Peer = await loadPeer(); } catch (e) { return rdMsg('⚠ 無法載入連線元件（PeerJS），請確認網路。'); }
  raidNetClose(); const peer = new Peer({ debug: 1 }); RAID.peer = peer; RAID.host = false;
  peer.on('open', id => { RAID.myId = id; const conn = peer.connect(RAID_PRE + code, { reliable: true }); RAID.hostConn = conn;
    conn.on('open', () => { conn.send(JSON.stringify({ t: 'hello', ...meInfo() })); rdMsg(''); rdShow('rdRooms'); });
    conn.on('data', d => { try { guestRecv(typeof d === 'string' ? JSON.parse(d) : d); } catch (e) {} });
    conn.on('close', () => { if (RAID.on && !RAID.ended) raidEnd(false, '與老師的控制台斷線了，大決戰中止'); else if (!RAID.on) { rdMsg('⚠ 與老師的控制台斷線了'); rdShow('rdConnect'); } });
  });
  peer.on('error', e => rdMsg(e.type === 'peer-unavailable' ? '⚠ 找不到這個班級代碼，請確認老師已經開啟伺服器' : '⚠ 連線錯誤：' + (e.type || e.message) + '（學校網路可能擋住連線）'));
}
function roomsRender(rooms) {
  const st = { wait: '🟢 等待中', fight: '⚔ 戰鬥中', win: '🏆 已勝利', lose: '💀 已結束', closed: '🔒 已關閉' };
  $('#rdRoomList').innerHTML = rooms.length ? rooms.map(r => `<div class="rdr"><b>${esc(r.name)}</b>　${bossLabel(r.b)} Lv${r.lv}　👥 ${r.n}/${r.max}　${st[r.status] || ''}
    <button class="btn" data-r="${r.id}" ${r.status !== 'wait' || r.n >= r.max ? 'disabled' : ''}>加入</button></div>`).join('') : '<p>老師還沒有開放任何場次，請稍等……</p>';
  for (const b of $('#rdRoomList').querySelectorAll('button[data-r]')) b.onclick = () => { SFX.sel(); toHost({ t: 'join', room: b.dataset.r }); };
}
const bossLabel = b => RAID_BOSS[b] ? RAID_BOSS[b].icon + ' ' + RAID_BOSS[b].name : '❓ 神秘毒品大魔王';
function lobbyRender() {
  const L = Object.values(RAID.players);
  $('#rdList').innerHTML = L.map(p => `<li>${p.id === RAID.myId ? '⭐' : '🙂'} ${esc(p.name)}　Lv${p.lv}　${(CLASSES[p.cls] || {}).icon || ''}${(CLASSES[p.cls] || {}).name || ''}</li>`).join('');
  if (RAID.room) $('#rdRoomName').textContent = `${RAID.room.name}　${bossLabel(RAID.room.b)} Lv${RAID.room.lv}　👥 ${L.length}/${RAID.room.max}`;
}
// ---------- 收到老師控制台的訊息 ----------
function guestRecv(m) {
  if (m.t === 'rooms') { if (!RAID.room) roomsRender(m.rooms); return; }
  if (m.t === 'deny') { rdMsg('⚠ ' + m.why); return; }
  if (m.t === 'joined') { RAID.room = m.room; rdShow('rdRoom'); rdMsg('已加入！等待老師開始戰鬥……'); return; }
  if (m.t === 'lobby') { RAID.players = m.players; for (const k in RAID.players) RAID.players[k].id = k; lobbyRender(); return; }
  if (m.t === 'kicked') { RAID.room = null; RAID.players = {}; rdShow('rdRooms'); rdMsg('⚠ ' + (m.why || '你已離開這個場次')); return; }
  if (m.t === 'start') return raidStart(m);
  if (m.t === 'ps') { for (const [id, p] of Object.entries(m.ps)) { if (id === RAID.myId) continue; RAID.players[id] = Object.assign(RAID.players[id] || { id }, p); } return; }
  if (m.t === 'b' && RAID.boss) { const b = RAID.boss; if (!b.air) { b.tx = m.x; b.tz = m.z; } b.hp = m.hp;
    const ph = m.st || 0;
    if (ph === 1 && RAID.ph === 0) { RAID.ph = 1; shake = 0.4; burst(b.a.pos.x, 2, b.a.pos.z, ['#ff4d6d', '#ffd23f', '#ffffff'], 100, 4, 1.2, 0); SFX.bossIn(); toast(`⚠️ ${RAID_BOSS[RAID.type].name}使出新招式了！`, 2200); }
    return; }
  if (m.t === 'quiz') { raidQuiz(m); return; }
  if (m.t === 'qr') { RAID.qr = m; if (BQ.res) bqPick(-1); else raidQuizFinish(); return; }
  if (m.t === 'mv') return raidMove(m);
  if (m.t === 'fx') return avatarFx(m.id, m.k);
  if (m.t === 'left') { removeAvatar(m.id); delete RAID.players[m.id]; return; }
  if (m.t === 'end') return raidEnd(m.win, m.why);
}
// ---------- 開戰（由老師的控制台下指令）----------
async function raidStart(m) {
  RAID.started = true; RAID.n = m.n; RAID.ended = false; RAID.t = m.time || RAID_TIME; RAID.type = RAID_BOSS[m.boss] ? m.boss : 'vape'; RAID.seen = {}; RAID.pull = null; RAID.ph = 0; $('#raid').classList.add('hide');
  const BB = RAID_BOSS[RAID.type], idx = Math.max(0, (m.order || []).indexOf(RAID.myId)), ang = Math.PI / 2 + (idx - (m.n - 1) / 2) * 0.32;
  clearEnemies(true); state = 'cut';
  await warpTo(() => { enterArena({ id: 'raid', boss: { kind: BB.kind } }); const k = RAID_R / ARENA_R; arenaG.scale.set(k, 1, k); ARENA_RR = RAID_R;
    player.pos.set(ARENA_C[0] + Math.cos(ang) * 10, 0, ARENA_C[1] + Math.sin(ang) * 10); player.dir = 'up'; cam.wantT.set(player.pos.x, 0, player.pos.z); cam.wantO.copy(OFF_BATTLE); });
  RAID.on = true; P.alive = true; P.hp = ST.hp(); P.mp = ST.mp(); P.inv = 2;
  const b = spawnEnemy(BB.kind, m.bx ?? ARENA_C[0], m.bz ?? ARENA_C[1] - 1.5, P.lv, 4, { name: BB.name, kind: BB.kind, hp: m.hp, dmg: m.dmg || 34, spd: 1.3, cd: 2, moves: [], ar: ARENA_C });
  b.raid = true; b.hpMax = m.hpMax || m.hp; b.a.mesh.scale.setScalar(1.6); b.a.shadow.scale.setScalar(3.6); b.a.mat.transparent = true; b.tx = b.a.pos.x; b.tz = b.a.pos.z; RAID.boss = boss = b;
  $('#bossname').textContent = `${BB.icon} ${BB.name} Lv${m.lv || ''}（${m.name || '反毒大決戰'}）`; $('#bossbar').classList.remove('hide'); $('#raidhud').classList.remove('hide');
  burst(b.a.pos.x, 1.8, b.a.pos.z, [BB.col, '#ff4d6d', '#ffd23f'], 220, 4, 1.6, 0); SFX.bossIn(); shake = 0.5;
  toast(BB.intro + `　${m.n} 位勇士一起合作打倒它！`, 3200);
  state = 'battle';
}
// ---------- 每幀更新 ----------
function raidUpdate(dt) {
  raidGate.ring.rotation.z += dt * 0.6; raidGate.crown.position.y = 2.9 + Math.sin(T0 * 2) * 0.12; raidGate.g.visible = !ARENA;
  const fi = Math.floor(T0 / 1.6) % 3; if (fi !== raidGate.fi) { raidGate.fi = fi; raidGate.crown.material.map = raidGate.faces[fi]; }
  if (!RAID.on) { $('#barrow').classList.add('hide'); return; }
  // 吸氣招式：把玩家往魔王拉
  if (RAID.pull) { const q = RAID.pull; q.t -= dt; const dx = q.x - player.pos.x, dz = q.z - player.pos.z, d = Math.hypot(dx, dz) || 1;
    if (P.alive && d > 1.4) { player.pos.x += dx / d * q.k * dt; player.pos.z += dz / d * q.k * dt; if (Math.random() < dt * 20) burst(player.pos.x - dx / d * 0.6, 0.8, player.pos.z - dz / d * 0.6, ['#e8e2ff', '#b8a8ff'], 2, 0.5, 0.4, 0); }
    if (q.t <= 0) RAID.pull = null; }
  // 魔王不在畫面裡時，畫面邊緣顯示箭頭
  { const b = RAID.boss, ar = $('#barrow'); if (b && !RAID.ended) { _pv.set(b.a.pos.x, 1.2, b.a.pos.z).project(camera);
      const out = _pv.z > 1 || Math.abs(_pv.x) > 0.92 || Math.abs(_pv.y) > 0.88; ar.classList.toggle('hide', !out);
      if (out) { let x = _pv.x, y = _pv.y; if (_pv.z > 1) { x = -x; y = -y; } const k = 0.85 / Math.max(Math.abs(x), Math.abs(y), 0.01); x *= Math.min(1, k); y *= Math.min(1, k);
        ar.style.left = ((x + 1) / 2 * innerWidth) + 'px'; ar.style.top = ((1 - y) / 2 * innerHeight) + 'px'; ar.style.transform = `rotate(${-Math.atan2(y, x)}rad)`; } } else ar.classList.add('hide'); }
  // 傳送自己的狀態（每秒 10 次）
  RAID.sendT -= dt;
  if (RAID.sendT <= 0) { RAID.sendT = 0.1; const me = { t: 'p', x: +player.pos.x.toFixed(2), z: +player.pos.z.toFixed(2), d: player.dir, f: player.flip ? 1 : 0, mv: player.moving ? 1 : 0, al: P.alive ? 1 : 0, hp: Math.ceil(P.hp), hm: ST.hp() };
    toHost(me); }
  // 其他玩家的分身
  for (const [id, p] of Object.entries(RAID.players)) { if (id === RAID.myId || p.x == null) continue; const av = RAID.avatars[id] || makeAvatar(id, p);
    av.a.pos.x += (p.x - av.a.pos.x) * Math.min(1, dt * 10); av.a.pos.z += (p.z - av.a.pos.z) * Math.min(1, dt * 10);
    av.a.dir = p.d || 'down'; av.a.flip = !!p.f; av.a.moving = !!p.mv; av.a.update(dt); av.a.mesh.rotation.z = p.al ? 0 : 1.45; av.a.mat.opacity = p.al ? 1 : 0.6;
    av.tag.position.set(av.a.pos.x, 2.15, av.a.pos.z); const k = Math.max(0, (p.hp || 0) / (p.hm || 1)); if (av.k !== k) { av.k = k; drawTag(av, p); } }
  // 計時與 HUD
  RAID.t -= dt; RAID.hudT = (RAID.hudT || 0) - dt; if (RAID.hudT > 0) return; RAID.hudT = 0.2; const L = Object.values(RAID.players);
  const hud = `⏱ ${Math.floor(Math.max(0, RAID.t) / 60)}:${String(Math.floor(Math.max(0, RAID.t) % 60)).padStart(2, '0')}　👥 ${L.length} 人<br>` +
    L.map(p => `<span class="rp${p.al === 0 ? ' dn' : ''}">${p.id === RAID.myId ? '⭐' : ''}${esc(p.name)} <i style="width:${Math.round(100 * Math.max(0, (p.id === RAID.myId ? P.hp / ST.hp() : (p.hp || 0) / (p.hm || 1))))}%"></i></span>`).join('');
  if (hud !== RAID.hud) { RAID.hud = hud; $('#raidhud').innerHTML = hud; }
}
// ---------- 團戰的全體問答 ----------
async function raidQuiz(m) {
  if (!RAID.on || RAID.ended) return; state = 'cut'; clearEnemyShots(); RAID.pull = null; RAID.qAns = false; RAID.qr = null; shake = 0.3; SFX.bossIn();
  const q = RAID_QUIZ[m.qi % RAID_QUIZ.length];
  const i = await bqAsk({ title: '⚡ 全體問答！魔王的考驗', sub: '所有人都答對：魔王扣 10% 血量　／　有人答錯：全體扣 10% 體力　·　答完魔王會進入狂暴模式', q: q.q, opts: q.o, time: m.time || 20 });
  if (!RAID.qr) toHost({ t: 'qa', ok: i === 0 });
  await bqExplain((i === 0 ? '⭕ 答對了！' : (i < 0 ? '⏰ 時間到！' : '❌ 答錯了！') + '正確答案是「' + q.o[0] + '」。') + q.e + '\n⏳ 等待其他同學作答……', '', false);
  RAID.qAns = true; raidQuizFinish();
}
function raidQuizFinish() {
  const m = RAID.qr; if (!m || !RAID.qAns) return; RAID.qr = null; RAID.qAns = false;
  const e = $('#bqe'), b = RAID.boss;
  e.textContent = e.textContent.replace('\n⏳ 等待其他同學作答……', '') + '\n' + (m.ok ? '🎉 全體答對！知識的光芒讓魔王失去 10% 血量！' : `💔 有人答錯了（${m.wrong.join('、')}），全體扣 10% 體力！`);
  if (m.ok) { SFX.ok(); if (b) { b.flash = 0.5; burst(b.a.pos.x, 1.8, b.a.pos.z, ['#ffe28a', '#ffffff', '#5ad1ff'], 100, 3.4, 1, 0); } }
  else { SFX.bad(); if (P.alive) { const v = Math.round(ST.hp() * 0.1); P.hp = Math.max(1, P.hp - v); dmgNum(player.pos.x, 2.2, player.pos.z, `-${v}`, '#ff4d6d', true); } }
  setTimeout(() => { bqClose(); if (RAID.on && !RAID.ended) { state = 'battle'; P.inv = 1.5; if (b) enterRage(b); } }, 2600);
}
// ---------- 三種毒品大魔王 ----------
const RAID_BOSS = {
  vape:   { kind: 'vape',   name: '電子菸煙霧巨魔', icon: '💨', col: '#b8a8ff', minion: ['vape', 'vape', 'pill'],
    intro: '💨 電子菸煙霧巨魔出現了！香香的水果味是陷阱，煙霧裡有尼古丁和有害物質！',
    card: { icon: '💨', title: '打倒「電子菸煙霧巨魔」', skill: '獲得「清新肺活量」稱號', know: '📘 電子菸常做成可愛造型、加上水果香味，其實含有尼古丁和重金屬等有害物質，會傷害肺和大腦，也很容易上癮。台灣已經全面禁止電子菸，有人請你吸，要勇敢拒絕！' } },
  coffee: { kind: 'coffee', name: '毒咖啡包大魔王', icon: '☕', col: '#ffb04a', minion: ['coffee', 'coffee', 'pill'],
    intro: '☕ 毒咖啡包大魔王出現了！包裝很漂亮，裡面可能混了好幾種毒品！',
    card: { icon: '☕', title: '打倒「毒咖啡包大魔王」', skill: '獲得「看穿包裝」稱號', know: '📘 毒咖啡包、奶茶包常用漂亮包裝偽裝成飲料，裡面可能混了好幾種毒品，喝下去會頭暈、心跳很快，甚至有生命危險。來路不明、沒有標示的飲料包，絕對不要喝！' } },
  candy:  { kind: 'candy',  name: '跳跳糖果凍女王', icon: '🍬', col: '#ff6fb0', minion: ['candy', 'candy', 'pill'],
    intro: '🍬 跳跳糖果凍女王出現了！毒品會偽裝成糖果、果凍，不要被可愛的外表騙了！',
    card: { icon: '🍬', title: '打倒「跳跳糖果凍女王」', skill: '獲得「火眼金睛」稱號', know: '📘 有些毒品會偽裝成跳跳糖、果凍、軟糖，外表和一般零食一模一樣。不吃陌生人、網友或來路不明的零食，覺得怪怪的就告訴大人！' } },
};
const RAID_TIP = {
  vring: '💨 煙圈一圈圈擴散！從缺口鑽出去', flavor: '🍓 水果口味的泡泡會追人——香香的也是陷阱！', cloud: '☁️ 有毒煙霧停在地上，踩到會受傷又變慢',
  inhale: '🌀 巨魔在吸氣！快往外跑，不要被吸過去！', blink: '💨 巨魔躲進煙霧裡瞬間移動了！', chain: '⚡ 煙霧連鎖朝大家延伸，快往旁邊閃', storm: '🌪️ 煙霧風暴！跟著缺口繞圈圈',
  packets: '☕ 咖啡包丟過來了！地上的咖啡漬會讓人變慢', jitter: '⚡ 咖啡因亢奮：連續衝刺！看紅色路線閃開', pour: '🫗 旋轉噴灑！繞著魔王跑', cups: '🥤 杯子撞到場邊會反彈，小心背後', grind: '💥 研磨震波一圈圈擴散，從缺口穿過去！',
  hop: '🍬 女王跳起來了！快離開紅圈', popmine: '✨ 跳跳糖地雷快爆開了！', jelly: '🟢 果凍牆包圍你了，從缺口逃出去', lollispin: '🍭 棒棒糖旋轉攻擊！', lure: '🍬 地上的糖果別靠近，會撲上來！', disguise: '🎭 毒品會偽裝！只有一個是真的女王',
  summon: '👾 大魔王召喚了手下！' };
const mulb = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// 會擴散的震波環（有一個缺口可以躲）
function raidWave(x0, z0, sp, gap, gl, col, D, delay = 0) {
  const geo = new THREE.RingGeometry(0.88, 1, 72, 1, -(gap + 6.283), 6.283 - gl), mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(1.8), transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide });
  const m = new THREE.Mesh(geo, mat); m.rotation.x = -Math.PI / 2; m.position.set(x0, 0.08, z0); m.scale.setScalar(0.01); scene.add(m);
  const life = RAID_R * 2.1 / sp + delay; let hit = false;
  fxPush(m, life, k => { const t = k * life - delay; if (t < 0) { m.visible = Math.floor(t * 10) % 2 === 0; m.scale.setScalar(0.6); return; } m.visible = true;
    const r = 0.6 + t * sp; m.scale.setScalar(r); mat.opacity = 0.85 * Math.min(1, (RAID_R * 2 - r) / 4);
    if (!hit && P.alive && boss) { const dx = player.pos.x - x0, dz = player.pos.z - z0, d = Math.hypot(dx, dz), rel = ((Math.atan2(dz, dx) - gap) % 6.283 + 6.283) % 6.283;
      if (d > r * 0.88 - 0.3 && d < r + 0.25 && rel > gl) { hit = true; hurtPlayer(D); } }
    if (k >= 1) geo.dispose(); });
}
// 魔王：位置、血量與出招都由老師的控制台決定，這裡只負責平滑顯示與「撞到本體」的判定
function raidBossTick(e, dt) {
  const a = e.a; a.update(dt); a.mat.emissiveIntensity = e.flash > 0 ? 1.8 : 0.35; e.flash -= dt;
  if (e.air) { const A = e.air; A.t += dt; const k = Math.min(1, A.t / A.T), h = Math.sin(k * Math.PI);   // 跳躍中：在空中，不會撞到人
    a.pos.x = A.x0 + (A.x1 - A.x0) * k; a.pos.z = A.z0 + (A.z1 - A.z0) * k; a.mesh.position.y += h * 4.2; a.shadow.scale.setScalar(3.6 * (1 - h * 0.55)); a.shadow.position.y = 0.025 - h * 4.2 * 0;
    if (k >= 1) { e.air = null; a.shadow.scale.setScalar(3.6); } return; }
  const dx = e.tx - a.pos.x, dz = e.tz - a.pos.z;
  if (Math.hypot(dx, dz) > 6) { a.pos.x = e.tx; a.pos.z = e.tz; } else { a.pos.x += dx * Math.min(1, dt * 8); a.pos.z += dz * Math.min(1, dt * 8); }
  if (e.vanish > 0) { e.vanish -= dt; a.mat.opacity = 0.35; } else a.mat.opacity = 1;
  if (P.alive && Math.hypot(player.pos.x - a.pos.x, player.pos.z - a.pos.z) < 1.7) hurtPlayer(Math.round(e.dmg * 0.8));   // 撞到魔王本體
}
// 魔王招式：每個人的電腦用同樣的參數（含亂數種子）產生同樣的攻擊；各自判定自己有沒有被打到
function raidMove(m) {
  const e = RAID.boss; if (!e || RAID.ended) return;
  const D = e.dmg, B = RAID_BOSS[RAID.type] || RAID_BOSS.vape, col = B.col, x0 = m.x, z0 = m.z, ph = m.en || 0, C = ARENA_C, R = RAID_R;
  e.a.play3d('Attack', 0.55);
  const later = (ms, f) => setTimeout(() => { if (RAID.on && !RAID.ended) f(); }, ms);
  const rng = mulb(m.s || 1), inA = (x, z, pad = 0.6) => Math.hypot(x - C[0], z - C[1]) < R - pad;
  const rpt = r => { const an = rng() * 6.283, d = Math.sqrt(rng()) * r; return [C[0] + Math.cos(an) * d, C[1] + Math.sin(an) * d]; };
  const tg = (m.tg || []).slice(0, 6), aimMe = Math.atan2(player.pos.z - z0, player.pos.x - x0);
  if (!RAID.seen[m.mv]) { RAID.seen[m.mv] = 1; if (RAID_TIP[m.mv]) toast(RAID_TIP[m.mv], 1800); }
  SFX.boss(); e.flash = 0.25;
  switch (m.mv) {
    // ===== 電子菸煙霧巨魔 =====
    case 'vring': { const rings = 2 + ph; for (let r = 0; r < rings; r++) later(r * 560, () => { const n = 30, gap = m.a + r * 1.7;
        for (let i = 4; i < n; i++) { const an = gap + i / n * 6.283; fire(x0, z0, Math.cos(an) * 3.2, Math.sin(an) * 3.2, D, col, 'e', { tex: 'b_puff', size: 0.7, life: 6.5 }); } }); break; }
    case 'flavor': { const FR = ['#ff5a7a', '#ffd23f', '#7cf09a', '#c084ff', '#ff9a3a'], n = 8 + ph * 3;
      for (let i = 0; i < n; i++) later(i * 90, () => { const an = m.a + i / n * 6.283, b = fire(x0, z0, Math.cos(an) * 3.2, Math.sin(an) * 3.2, Math.round(D * 0.8), col, 'e', { tex: 'b_bubble', size: 0.55, life: 5.5, homeP: 1.1, homeDelay: 0.7 });
        b.s.material.color.set(FR[i % 5]).multiplyScalar(1.6); osc({ f: 1300 + i * 60, d: 0.05, type: 'triangle', v: 0.03 }); }); break; }
    case 'cloud': { const pts = [...tg]; for (let i = 0; i < 2 + ph * 2; i++) pts.push(rpt(R - 3));
      pts.forEach(([x, z], i) => later(i * 120, () => addZone(x, z, 1.8, Math.round(D * 0.35), 'e', '#9a8ad6', { slow: 0.9, pc: ['#e8e2ff', '#b8a8ff', '#9a8ad6'] }))); break; }
    case 'inhale': { RAID.pull = { x: x0, z: z0, t: 1.9, k: 2.4 + ph * 0.7 }; osc({ f: 90, f2: 260, d: 1.8, type: 'sawtooth', v: 0.04 });
      later(1950, () => { const n = 26 + ph * 6; for (let i = 0; i < n; i++) { const an = m.a + i / n * 6.283; fire(x0, z0, Math.cos(an) * 5.2, Math.sin(an) * 5.2, D, col, 'e', { tex: 'b_puff', size: 0.6, life: 4 }); } shake = 0.3; SFX.boss(); }); break; }
    case 'blink': { burst(x0, 1.6, z0, ['#b8a8ff', '#ffffff', '#5ad1ff'], 70, 2.6, 0.8, 0); e.a.pos.set(m.nx, 0, m.nz); e.tx = m.nx; e.tz = m.nz; e.vanish = 0.4; burst(m.nx, 1.6, m.nz, ['#b8a8ff', '#ffffff', '#5ad1ff'], 70, 2.6, 0.8, 0);
      later(450, () => { const a0 = Math.atan2(player.pos.z - m.nz, player.pos.x - m.nx), n = 5 + ph * 2; for (let i = 0; i < n; i++) { const an = a0 + (i - (n - 1) / 2) * 0.22; fire(m.nx, m.nz, Math.cos(an) * 5.4, Math.sin(an) * 5.4, D, col, 'e', { tex: 'b_puff', size: 0.5 }); } }); break; }
    case 'chain': { for (const [tx, tz] of tg.slice(0, 4)) { const an = Math.atan2(tz - z0, tx - x0);
        for (let k = 1; k <= 13; k++) { const x = x0 + Math.cos(an) * k * 1.15, z = z0 + Math.sin(an) * k * 1.15; if (!inA(x, z)) break;
          warn(x, z, 0.7, 0.55 + k * 0.08, '#b8a8ff', () => { burst(x, 0.5, z, ['#e8e2ff', '#b8a8ff'], 10, 1.6, 0.5, -1); if (inR(x, z, 0.8)) hurtPlayer(D); }); } } break; }
    case 'storm': { const arms = 3 + ph, dir = m.s % 2 ? 1 : -1; for (let k = 0; k < 26; k++) later(k * 90, () => { for (let j = 0; j < arms; j++) { const an = m.a + dir * k * 0.22 + j * 6.283 / arms;
        fire(x0, z0, Math.cos(an) * 4, Math.sin(an) * 4, Math.round(D * 0.75), col, 'e', { tex: 'b_puff', size: 0.5, life: 5, wave: 0.8, ph: k }); } }); break; }
    // ===== 毒咖啡包大魔王 =====
    case 'packets': { const pts = [...tg]; for (let i = 0; i < 2 + ph * 2; i++) pts.push(rpt(R - 3));
      pts.forEach(([tx, tz], i) => later(i * 110, () => { warn(tx, tz, 1.4, 0.9, '#8a5a32', () => {});
        fire(x0, z0, 0, 0, D, col, 'e', { tex: 'b_packet', size: 0.6, life: 3, spin: true, lob: { x0, z0, x: tx, z: tz, T: 0.9, h: 4 }, land: (x, z) => {
          burst(x, 0.4, z, ['#8a5a32', '#c8a06a', '#ff4d6d'], 26, 2.2, 0.5, -2); if (inR(x, z, 1.4)) hurtPlayer(D);
          for (let k = 0; k < 8; k++) { const an = k / 8 * 6.283 + i; fire(x, z, Math.cos(an) * 3.8, Math.sin(an) * 3.8, Math.round(D * 0.5), '#8a5a32', 'e', { size: 0.34, life: 1.6 }); }
          addZone(x, z, 1.4, 0, 'e', '#6b4226', { slow: 0.8, pc: ['#8a5a32', '#c8a06a'] }); } }); })); break; }
    case 'jitter': { let px = x0, pz = z0; tone(180, 0.5, 'sawtooth', 0.05, 420);
      (m.ds || []).forEach(([x, z], i) => { const fx = px, fz = pz; later(i * 600, () => laneWarnTo(fx, fz, x, z));
        later(500 + i * 600 + 420, () => { const n = 8 + ph * 4; for (let k = 0; k < n; k++) { const an = m.a + k / n * 6.283; fire(x, z, Math.cos(an) * 4.4, Math.sin(an) * 4.4, Math.round(D * 0.7), col, 'e', { tex: 'b_packet', size: 0.4, spin: true, life: 3 }); } shake = 0.15; });
        px = x; pz = z; }); break; }
    case 'pour': { const dir = m.s % 2 ? 1 : -1, w = ph > 1 ? 3 : 2; for (let k = 0; k < 34; k++) later(k * 70, () => { for (let j = 0; j < w; j++) { const an = m.a + dir * k * 0.15 + j * 6.283 / w;
        fire(x0, z0, Math.cos(an) * 6, Math.sin(an) * 6, Math.round(D * 0.7), '#6b3a1a', 'e', { size: 0.42, life: 3.2 }); } }); break; }
    case 'cups': { const n = 6 + ph * 2; for (let i = 0; i < n; i++) { const an = m.a + i / n * 6.283; fire(x0, z0, Math.cos(an) * 5, Math.sin(an) * 5, D, col, 'e', { tex: 'b_cups', size: 0.62, spin: true, life: 7, wallR: R - 0.6, wallN: 3 }); } break; }
    case 'grind': { shake = 0.25; for (let w = 0; w < 3 + (ph > 1 ? 1 : 0); w++) raidWave(x0, z0, 5.5, m.a + w * 2.2, 1.1 - ph * 0.15, '#ff8a2a', D, w * 0.75); break; }
    // ===== 跳跳糖果凍女王 =====
    case 'hop': { const T = m.T || 1; e.air = { t: 0, T, x0: e.a.pos.x, z0: e.a.pos.z, x1: m.nx, z1: m.nz }; e.tx = m.nx; e.tz = m.nz; osc({ f: 300, f2: 900, d: 0.4, type: 'triangle', v: 0.06 });
      warn(m.nx, m.nz, 2.6, T, '#ff6fb0', () => { shake = 0.45; burst(m.nx, 0.4, m.nz, ['#ff6fb0', '#ffd23f', '#5ad1ff', '#ffffff'], 70, 4, 0.6, -3); if (inR(m.nx, m.nz, 2.6)) hurtPlayer(Math.round(D * 1.3)); SFX.hit();
        raidWave(m.nx, m.nz, 6, m.a, 1.0 - ph * 0.15, '#ff6fb0', D, 0); if (ph) raidWave(m.nx, m.nz, 6, m.a + 3.1, 1.0, '#5ad1ff', D, 0.6); }); break; }
    case 'popmine': { const pts = []; for (const [tx, tz] of tg) for (let i = 0; i < 3; i++) pts.push([tx + (rng() - .5) * 5, tz + (rng() - .5) * 5]); for (let i = 0; i < 5 + ph * 3; i++) pts.push(rpt(R - 2));
      pts.forEach(([x, z], i) => { if (!inA(x, z)) return; fire(x, z, 0, 0, D, col, 'e', { tex: 'b_candy', size: 0.42, life: 1.6 + (i % 5) * 0.18, arm: 0.5, hop: true, split: (sx, sz) => {
        osc({ f: 2200 + (i % 7) * 120, d: 0.04, type: 'square', v: 0.025 }); burst(sx, 0.5, sz, ['#ff6fb0', '#5ad1ff', '#ffd23f'], 10, 2.2, 0.35, -2);
        for (let k = 0; k < 6; k++) { const an = k / 6 * 6.283 + i; fire(sx, sz, Math.cos(an) * 4, Math.sin(an) * 4, Math.round(D * 0.55), col, 'e', { tex: 'b_candy', size: 0.3, life: 1.2, spin: true }); } } }); }); break; }
    case 'jelly': { for (const [cx, cz] of tg.slice(0, 5)) { const n = 22, gap = (rng() * n) | 0;
        for (let i = 0; i < n; i++) { if (i === gap || i === (gap + 1) % n || (ph < 2 && i === (gap + 2) % n)) continue; const an = i / n * 6.283;
          const b = fire(cx + Math.cos(an) * 4.6, cz + Math.sin(an) * 4.6, 0, 0, D, col, 'e', { tex: 'b_jelly', size: 0.55, life: 3.6, shrink: [cx, cz, 2.4], arm: 0.6 }); b.s.material.color.set(i % 2 ? '#7cf09a' : '#ff6fb0').multiplyScalar(1.5); } } break; }
    case 'lollispin': { const arms = 4 + ph, dir = m.s % 2 ? 1 : -1; for (let k = 0; k < 30; k++) later(k * 85, () => { for (let j = 0; j < arms; j++) { const an = m.a + dir * k * 0.19 + j * 6.283 / arms;
        fire(x0, z0, Math.cos(an) * 4.6, Math.sin(an) * 4.6, Math.round(D * 0.75), col, 'e', { tex: 'b_lolli', size: 0.5, spin: true, life: 4 }); } }); break; }
    case 'lure': { const n = 4 + ph * 2; for (let i = 0; i < n; i++) { const an = m.a + i / n * 6.283, r = 2.8 + (i % 2) * 1.2, x = player.pos.x + Math.cos(an) * r, z = player.pos.z + Math.sin(an) * r; if (inA(x, z))
        fire(x, z, 0, 0, Math.round(D * 1.1), col, 'e', { tex: 'b_candy', size: 0.5, life: 6, lure: true, hop: true }); } break; }
    case 'disguise': { e.vanish = 2.4; const spots = [0, 1, 2].map(k => { const an = m.a + k * 2.094; return [x0 + Math.cos(an) * 5, z0 + Math.sin(an) * 5]; }).filter(([x, z]) => inA(x, z, 1.5));
      spots.forEach(([x, z], k) => { const fake = new Actor(e.rage ? rageAtlas(B.kind) : atlasOf(B.kind, true), { cols: 2, rows: 1, h: 2.7, glow: 0.6 }); fake.pos.set(x, 0, z); tryAttach3D(fake, B.kind, 'bosses'); fake.mesh.scale.setScalar(1.6); fake.shadow.scale.setScalar(3.4); fake.mat.transparent = true; scene.add(fake.root);
        burst(x, 1.4, z, ['#ff6fb0', '#ffffff'], 40, 2.4, 0.6, 0); let shot = 0; const holder = { material: fake.mat };
        fxPush(holder, 3.2, kk => { fake.update(0.016); if (kk > 0.2 * (shot + 1) && shot < 4) { shot++; for (let i = 0; i < 3; i++) { const an = Math.atan2(player.pos.z - z, player.pos.x - x) + (i - 1) * 0.3; fire(x, z, Math.cos(an) * 4.5, Math.sin(an) * 4.5, Math.round(D * 0.6), col, 'e', { tex: 'b_pillp', size: 0.42, spin: true }); } }
          fake.mat.opacity = kk > 0.85 ? (1 - kk) / 0.15 : 0.9; if (kk >= 1) scene.remove(fake.root); }); }); break; }
    // ===== 共用 =====
    case 'summon': { const kinds = B.minion; for (let i = 0; i < (ph ? 3 : 2); i++) { const an = m.a + i * 2.1, x = player.pos.x + Math.cos(an) * 2.6, z = player.pos.z + Math.sin(an) * 2.6;
        if (inA(x, z, 1)) { spawnEnemy(kinds[i % kinds.length], x, z, P.lv, 2); burst(x, 0.6, z, ['#9b5bff'], 14, 1, .5, 0); } } break; }
  }
}
function laneWarnTo(x0, z0, x1, z1) {   // 衝撞路線預警
  const d = Math.hypot(x1 - x0, z1 - z0) + 3, m = new THREE.Mesh(new THREE.PlaneGeometry(d, 2.2), new THREE.MeshBasicMaterial({ color: '#ff3030', transparent: true, opacity: 0.3, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.rotation.z = -Math.atan2(z1 - z0, x1 - x0); m.position.set((x0 + x1) / 2, 0.07, (z0 + z1) / 2); scene.add(m);
  fxPush(m, 0.7, k => { m.material.opacity = (Math.floor(k * 6) % 2) ? 0.5 : 0.18; });
}
// 打到魔王：主持人直接扣血，隊員把傷害送給主持人
function raidHit(e, d, crit, nx, nz, phys, quiet) {
  e.flash = 0.12; dmgNum(e.a.pos.x, 3.6, e.a.pos.z, (crit ? '暴擊 ' : '') + d, crit ? '#ffd23f' : '#ffffff', crit); hitFx(e, nx, nz, phys, crit, quiet); if (!quiet) SFX.hit();
  e.hp -= d; toHost({ t: 'dmg', v: d });
}
function showRemoteHit(v) { const b = RAID.boss; if (b) { b.flash = 0.08; dmgNum(b.a.pos.x + (Math.random() - .5) * 1.5, 3.3, b.a.pos.z, '' + Math.round(v), '#c8e8ff'); } }
// 其他玩家的攻擊特效
function raidFx(k) { if (RAID.on && !RAID.ended) toHost({ t: 'fx', k }); }
function avatarFx(id, k) { const av = RAID.avatars[id]; if (!av) return; const c = (CLUB_STYLE[RAID.players[id] && RAID.players[id].cls] || {}).top || '#ffffff';
  burst(av.a.pos.x, 1, av.a.pos.z, [c, '#ffffff', k === 'm' ? '#5ad1ff' : '#ffd23f'], k === 'm' ? 14 : 8, k === 'm' ? 2.4 : 1.6, 0.4, -1); }
function makeAvatar(id, p) {
  const a = new Actor(humanAtlas(playerPal(p.g || 'b', p.cls || 'soccer'))); a.pos.set(p.x, 0, p.z); a.mat.transparent = true; tryAttach3D(a, p.g === 'g' ? 'me_g' : 'me_b', 'chars');
  const c = cvs(96, 28), tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false, fog: false })); tag.scale.set(1.4, 0.41, 1); tag.renderOrder = 22; scene.add(tag);
  const av = RAID.avatars[id] = { a, tag, c, k: -1 }; drawTag(av, p); return av;
}
function drawTag(av, p) { const g = av.c.getContext('2d'); g.clearRect(0, 0, 96, 28); g.fillStyle = 'rgba(20,14,40,.8)'; g.fillRect(0, 0, 96, 28); g.fillStyle = '#fff'; g.font = 'bold 13px sans-serif'; g.textAlign = 'center'; g.fillText(`${p.name || ''} Lv${p.lv || ''}`, 48, 14);
  g.fillStyle = '#3a1020'; g.fillRect(6, 19, 84, 5); g.fillStyle = av.k > 0.3 ? '#5be37a' : '#ff4d6d'; g.fillRect(6, 19, 84 * Math.max(0, av.k), 5); av.tag.material.map.needsUpdate = true; }
function removeAvatar(id) { const av = RAID.avatars[id]; if (!av) return; scene.remove(av.a.root); scene.remove(av.tag); delete RAID.avatars[id]; }
// 倒下：8 秒後在戰場邊緣復活
async function raidDown() {
  player.mesh.rotation.z = 1.45; SFX.bad(); toast('你倒下了……8 秒後復活，同伴們加油！', 2500); tweenU('danger', 0.6, 400);
  await sleep(8000); if (!RAID.on || RAID.ended) return;
  const an = Math.random() * 6.283; player.pos.set(ARENA_C[0] + Math.cos(an) * (RAID_R - 2), 0, ARENA_C[1] + Math.sin(an) * (RAID_R - 2)); player.mesh.rotation.z = 0;
  P.alive = true; P.hp = Math.round(ST.hp() * 0.6); P.inv = 2.5; tweenU('danger', 0, 400); burst(player.pos.x, 1, player.pos.z, ['#ffffff', '#8fffc0'], 40, 2, 1, -1); toast('復活了！', 1000);
}
// 結束
async function raidEnd(win, why) {
  if (RAID.ended) return; RAID.ended = true; if (BQ.res) bqPick(-1); bqClose(); const b = RAID.boss, bossHp = b ? Math.max(0, b.hp / b.hpMax) : 0;
  if (b && win) { burst(b.a.pos.x, 2, b.a.pos.z, ['#c84dff', '#ffd23f', '#ffffff'], 260, 5, 2, -1); removeEnemy(b); }
  state = 'cut'; held.atk = held.mag = false; for (const e of [...enemies]) removeEnemy(e);
  if (win) SFX.victory(); else SFX.defeat && SFX.defeat();
  await sleep(1200);
  const lv0 = P.lv, first = !P.items.raid; let x = 0;
  const BB = RAID_BOSS[RAID.type] || RAID_BOSS.vape, firstT = !P.items['raid_' + RAID.type];
  if (win) { x = Math.round(NEED(P.lv) * (first ? 2 : 1)); P.items.raid = (P.items.raid || 0) + 1; P.items['raid_' + RAID.type] = 1; if (first) { P.qa.atk += 3; P.qa.mag += 3; } gainXP(x); save(); }
  RAID.pull = null; $('#barrow').classList.add('hide');
  await battleResult(win, { boss: { name: BB.name } }, { x, lv0, bossHp });
  if (win && first) await showCard({ icon: '👑', title: '獲得「反毒聯盟勳章」', skill: '物理攻擊 +3、魔法攻擊 +3', know: '📘 大家團結在一起，就能打倒最強的毒品魔王！拒絕毒品，也要互相提醒、互相保護。' });
  if (win && firstT) await showCard(BB.card);
  if (!win && why) toast(why, 2600);
  await warpTo(() => { exitArena(); arenaG.scale.set(1, 1, 1); ARENA_RR = ARENA_R; for (const id of Object.keys(RAID.avatars)) removeAvatar(id);
    player.mesh.rotation.z = 0; P.alive = true; P.hp = Math.max(P.hp, ST.hp() * 0.5); player.pos.set(RAID_GATE[0], 0, RAID_GATE[1] + 1.4); player.dir = 'down'; matComp.uniforms.danger.value = 0; });
  boss = null; RAID.boss = null; RAID.on = false; $('#bossbar').classList.add('hide'); $('#raidhud').classList.add('hide');
  raidNetClose(); camExplore(); state = 'explore'; spawnT = 3; refreshHUD && refreshHUD();
}
$('#rdConnectBtn').onclick = () => { SFX.sel(); raidConnect(); };
$('#rdLeave').onclick = () => { SFX.sel(); toHost({ t: 'leave' }); RAID.room = null; RAID.players = {}; rdShow('rdRooms'); rdMsg(''); };
$('#rqRetry').onclick = () => { SFX.sel(); rqNext(); };
for (const id of ['rdClose', 'rdClose2']) $('#' + id).onclick = () => { SFX.sel(); closeRaidLobby(); };

// ---------- 命中特效 ----------
const HITCOL = { bball: ['#ff7a1a', '#ffd23f'], soccer: ['#8fffc0', '#ffffff'], dance: ['#c08bff', '#ffd23f'], music: ['#ffd23f', '#fff7b0'], art: ['#ff5fa2', '#5ad1ff'], block: ['#e8343f', '#ffd23f'] };
const FXT = (() => {
  const mk = (w, h, f) => { const c = cvs(w, h), g = c.getContext('2d'); f((x, y, ww, hh, col) => { g.fillStyle = col; g.fillRect(x, y, ww, hh); }); return ptex(c); };
  return {
    // 放射狀衝擊（像素風：白芯＋八道光芒）
    impact: mk(24, 24, R => { const ray = (dx, dy, len, col) => { for (let i = 2; i < len; i++) R(12 + dx * i - (dx ? 0 : 1), 12 + dy * i - (dy ? 0 : 1), dx ? 1 : 2, dy ? 1 : 2, col); };
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) ray(dx, dy, 12, '#ffffff');
      for (const [dx, dy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) for (let i = 2; i < 8; i++) R(12 + dx * i, 12 + dy * i, 1, 1, '#fff7b0');
      R(9, 9, 6, 6, '#ffffff'); R(8, 10, 8, 4, '#ffffff'); R(10, 8, 4, 8, '#ffffff'); }),
    // 揮擊殘影（新月形）
    slash: mk(32, 16, R => { for (let x = 0; x < 32; x++) { const t = x / 31, y = Math.round(10 - Math.sin(t * Math.PI) * 7), w = Math.round(1 + Math.sin(t * Math.PI) * 3); R(x, y, 1, w, '#ffffff'); if (w > 1) R(x, y + w, 1, 1, '#fff7b0'); } }),
    // 魔法命中：同心環
    ring: mk(24, 24, R => { for (let a = 0; a < 64; a++) { const an = a / 64 * 6.283; R(Math.round(12 + Math.cos(an) * 10), Math.round(12 + Math.sin(an) * 10), 1, 1, '#ffffff'); if (a % 2 === 0) R(Math.round(12 + Math.cos(an) * 7), Math.round(12 + Math.sin(an) * 7), 1, 1, '#fff7b0'); } }),
  };
})();
function fxSprite(tex, col, w, h, add = true) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: new THREE.Color(col).multiplyScalar(1.05), transparent: true, depthTest: false, depthWrite: false, fog: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }));
  s.scale.set(w, h, 1); s.renderOrder = 20; scene.add(s); return s;
}
let hitStop = 0, hitStopCd = 0, lastImp = 0;
function updStars(e, dt) {   // 暈眩時頭上轉圈的星星
  const on = e.stun > 0.05 && enemies.includes(e);
  if (on && !e.stars) { e.stars = [0, 1, 2].map(() => { const s = wSprite('star', e.boss ? 0.5 : 0.28, 2); s.material.depthTest = false; s.renderOrder = 21; return s; }); }
  if (!e.stars) return;
  const hy = e.boss ? 3.0 : 1.05 + e.tier * 0.1, r = e.boss ? 0.9 : 0.38;
  e.stars.forEach((s, i) => { s.visible = on; if (!on) return; const an = e.t * 6 + i * 2.094; s.position.set(e.a.pos.x + Math.cos(an) * r, hy + Math.sin(an * 2) * 0.05, e.a.pos.z + Math.sin(an) * r * 0.5); s.material.rotation = e.t * 4; });
}
function hitFx(e, nx, nz, phys, crit, quiet) {
  const a = e.a, sz = e.boss ? 2.2 : 1, y = e.boss ? 1.5 : 0.65, x = a.pos.x - nx * 0.15 * sz, z = a.pos.z - nz * 0.15 * sz + 0.05;
  const cc = HITCOL[P.cls] || ['#ffffff', '#ffd23f'], ec = BCOL[e.kind] || '#b39ddb';
  // 1. 衝擊閃光：瞬間放大後淡出
  const now = performance.now(), dup = now - lastImp < 40; lastImp = now; const peak = dup ? 0.35 : 0.85;  // 同一下打到多隻時，後面的閃光較淡，避免整團過曝
  const im = fxSprite(FXT.impact, crit ? '#ffe28a' : '#ffffff', 0.5, 0.5); im.position.set(x, y, z); im.material.rotation = Math.random() * 6.28;
  const big = (crit ? 1.6 : 1.0) * sz * (quiet ? 0.7 : 1);
  fxPush(im, crit ? 0.26 : 0.18, k => { const q = k < 0.3 ? k / 0.3 : 1; im.scale.setScalar(big * (0.4 + 0.6 * q) * (1 + k * 0.2)); im.material.opacity = peak * (k < 0.3 ? 1 : 1 - (k - 0.3) / 0.7); });
  // 2. 物理攻擊：沿攻擊方向的斬擊殘影；魔法：擴散光環
  if (phys) {
    const sl = fxSprite(FXT.slash, cc[0], 1.6 * sz, 0.8 * sz); sl.position.set(x, y + 0.05, z); const ang = Math.atan2(nz * 0.55, nx) + (Math.random() - .5) * 0.6; sl.material.rotation = -ang;
    fxPush(sl, 0.2, k => { sl.scale.set((1.2 + k * 0.9) * sz, (0.75 - k * 0.5) * sz, 1); sl.material.opacity = 0.9 * (1 - k); });
  } else {
    const rg = fxSprite(FXT.ring, cc[0], 0.4, 0.4); rg.position.set(x, y, z);
    fxPush(rg, 0.3, k => { rg.scale.setScalar((0.4 + k * 1.4) * sz); rg.material.opacity = 0.8 * (1 - k); });
  }
  // 3. 火花：社團顏色＋怪物本體顏色（毒素碎屑）
  burst(x, y, z, [cc[0], cc[1], '#ffffff', ec], (crit ? 22 : 11) * (quiet ? 0.6 : 1) | 0, (phys ? 3.2 : 2.4) * (e.boss ? 1.4 : 1), 0.38, -6);
  // 4. 地面衝擊圈
  if (phys || crit) ringFx(a.pos.x, a.pos.z, crit ? '#ffe28a' : cc[0], 0.7 * sz, 0.22);
  // 5. 受擊形變（壓扁回彈）＋閃白
  e.squash = 0.16; a.mat.emissive.set(crit ? '#fff2b0' : '#ffffff');
  // 6. 打擊停頓與鏡頭震動（暴擊、物理重擊才有，避免太頻繁）
  if ((crit || (phys && !quiet)) && hitStopCd <= 0) { hitStop = crit ? 0.07 : 0.035; hitStopCd = 0.12; }
  if (crit) { shake = Math.max(shake, 0.16); starFx(x, y + 0.3, z, 1.1 * sz); }
}
function hitEnemy(e, base, nx, nz, kbk = 1, quiet, phys = false) {
  if (!enemies.includes(e)) return;
  const crit = Math.random() < 0.12; const C = CL(); const d = Math.round(base * (e.boss ? C.vsBoss : C.vsMob) * (0.9 + Math.random() * 0.2) * (crit ? 1.6 : 1));
  if (e.raid) { raidHit(e, d, crit, nx, nz, phys, quiet); return; }
  e.hp -= d; e.flash = 0.12;
  if (!(e.a.oneShot === 'Attack') && (!e.boss || Math.random() < 0.35)) e.a.play3d('Hurt');
  if (!e.boss && kbk) { const heavy = 1 + 0.15 * (e.tier - 1), v = (phys ? 10 : 5) * kbk / heavy; e.kb = [nx * v, nz * v]; e.stun = Math.max(e.stun || 0, phys ? 0.5 + 0.25 * kbk : 0.15); }
  if (e.boss && phys) { const v = 2.2 * kbk; e.kb = [nx * v, nz * v]; e.flinch = 0.18;   // 魔王：每一下都會被打退一點
    if ((e.stunImm || 0) <= 0) { e.poise = (e.poise || 0) + kbk * (crit ? 1.5 : 1);
      if (e.poise >= 15) { e.poise = 0; e.stun = 0.9; e.stunImm = 12; e.charge = 0; e.spin = 0; e.cdT = Math.max(e.cdT, 1.4); shake = Math.max(shake, 0.25);
        dmgNum(e.a.pos.x, 3.4, e.a.pos.z, '暈眩！', '#ffe28a', true); SFX.stun && SFX.stun(); } } }
  dmgNum(e.a.pos.x, e.boss ? 2.9 : 1.3, e.a.pos.z, (crit ? '暴擊 ' : '') + d, crit ? '#ffd23f' : quiet ? '#ffc8e8' : '#ffffff', crit);
  if (!e.boss) { e.bar.visible = true; const k = Math.max(0, e.hp / e.hpMax); e.fg.scale.x = k || 0.001; e.fg.position.x = -(1 - k) * 0.4; }
  hitFx(e, nx, nz, phys, crit, quiet);
  if (!quiet) SFX.hit(); if (e.hp <= 0) killEnemy(e);
}
function updateShots(dt) {
  updateTurrets(dt);
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i]; if (!b) continue; const p = b.s.position; b.life -= dt; b.t += dt;
    if (b.home && enemies.includes(b.home)) { const t = b.home.a.pos, dx = t.x - p.x, dz = t.z - p.z, d = Math.hypot(dx, dz) || 1, sp = Math.hypot(b.vx, b.vz); b.vx += (dx / d * sp - b.vx) * Math.min(1, dt * 7); b.vz += (dz / d * sp - b.vz) * Math.min(1, dt * 7); }
    if (b.boom) { if (!b.back && (b.t > b.boom || isBlocked(p.x, p.z))) { b.back = true; b.hit.clear(); }
      if (b.back) { const dx = player.pos.x - p.x, dz = player.pos.z - p.z, d = Math.hypot(dx, dz) || 1; b.vx = dx / d * 11; b.vz = dz / d * 11; } }
    p.x += b.vx * dt; p.z += b.vz * dt;
    if (b.spin) b.s.material.rotation += dt * 14;
    if (b.hop) p.y = 0.45 + Math.abs(Math.sin(b.t * 9)) * 0.75;
    let dead = b.life <= 0 || (b.owner === 'p' && !b.boom && isBlocked(p.x, p.z));
    if (b.owner === 'p') {
      if (b.boom && b.back && Math.hypot(player.pos.x - p.x, player.pos.z - p.z) < 0.5) dead = true;
      for (const e of [...enemies]) {
        if (b.hit.has(e) || Math.hypot(e.a.pos.x - p.x, e.a.pos.z - p.z) >= (e.boss ? 1.0 : 0.45) + b.r) continue;
        if (b.pierce || b.boom) { b.hit.add(e); hitEnemy(e, b.dmg, b.vx / b.sp, b.vz / b.sp, 0.6); burst(p.x, 0.8, p.z, ['#ffffff', '#ffe28a'], 8, 1.6, 0.3, 0); continue; }
        dead = true;
        const hits = b.splash ? enemies.filter(o => Math.hypot(o.a.pos.x - p.x, o.a.pos.z - p.z) < b.splash + (o.boss ? 1 : 0.4)) : [e];
        for (const o of hits) hitEnemy(o, b.dmg, b.vx / b.sp, b.vz / b.sp);
        if (b.bounce > 0) { const nt = nearestEnemy(5, p, e); if (nt) { const dx = nt.a.pos.x - p.x, dz = nt.a.pos.z - p.z, d = Math.hypot(dx, dz) || 1; fire(p.x, p.z, dx / d * 8.5, dz / d * 8.5, Math.round(b.dmg * 0.8), null, 'p', { tex: 'bball', size: 0.46, r: 0.35, home: nt, bounce: b.bounce - 1, hop: true, spin: true, life: 1.2 }); } }
        burst(p.x, 0.8, p.z, ['#ffffff', '#ffe28a', CL().color], 24, 2.2, 0.45, 0); break;
      }
      if (dead && b.puddle) { addZone(p.x, p.z, 1.5, Math.max(2, Math.round(ST.mag() * 0.3)), 'p', PAINTS[(Math.random() * PAINTS.length) | 0]); burst(p.x, 0.5, p.z, PAINTS, 30, 2.2, 0.5, -1); }
    } else {
      const o = b.o || {}, pdx = player.pos.x - p.x, pdz = player.pos.z - p.z, pd = Math.hypot(pdx, pdz) || 1;
      if (o.homeP && b.t > (o.homeDelay || 0)) { const sp = Math.hypot(b.vx, b.vz); b.vx += (pdx / pd * sp - b.vx) * Math.min(1, dt * o.homeP); b.vz += (pdz / pd * sp - b.vz) * Math.min(1, dt * o.homeP); }
      if (o.lure && !b.lured && pd < 2.4) { b.lured = true; b.vx = pdx / pd * 7.5; b.vz = pdz / pd * 7.5; b.s.material.color.set('#ff4d6d').multiplyScalar(1.8); }   // 誘惑糖果：靠近就撲過來
      if (o.stopAim) { if (b.t > o.stopAim[0] && !b.aimed) { const f = Math.exp(-dt * 10); b.vx *= f; b.vz *= f; } if (b.t > o.stopAim[1] && !b.aimed) { b.aimed = true; b.vx = pdx / pd * o.stopAim[2]; b.vz = pdz / pd * o.stopAim[2]; } }
      if (o.wallR) { const wx = p.x - ARENA_C[0], wz = p.z - ARENA_C[1], wr = Math.hypot(wx, wz); if (wr > o.wallR && (b.vx * wx + b.vz * wz) > 0) { const nx = wx / wr, nz = wz / wr, dd = b.vx * nx + b.vz * nz; b.vx -= 2 * dd * nx; b.vz -= 2 * dd * nz; b.wb = (b.wb || 0) + 1; if (b.wb > (o.wallN || 3)) b.life = 0; } }   // 撞到大決戰場地邊緣會反彈
      if (o.wave) { const px = -b.vz / (b.sp || 1), pz = b.vx / (b.sp || 1), w = Math.cos(b.t * 6 + (o.ph || 0)) * o.wave * dt * 6; p.x += px * w; p.z += pz * w; }
      if (o.shrink) { const dx = o.shrink[0] - p.x, dz = o.shrink[1] - p.z; if (b.t > 0.6 && Math.hypot(dx, dz) > 0.25) { const dd = Math.hypot(dx, dz); b.vx = dx / dd * o.shrink[2]; b.vz = dz / dd * o.shrink[2]; } else if (b.t <= 0.6) { b.vx = b.vz = 0; } }
      if (o.lob) { const k = Math.min(1, b.t / o.lob.T); p.x = o.lob.x0 + (o.lob.x - o.lob.x0) * k; p.z = o.lob.z0 + (o.lob.z - o.lob.z0) * k; p.y = 0.5 + Math.sin(k * Math.PI) * o.lob.h; b.vx = b.vz = 0;
        if (k >= 1) { dead = true; o.land && o.land(p.x, p.z); } }
      const armed = !o.arm || b.t > o.arm; b.s.material.opacity = armed ? 1 : 0.35; b.s.material.transparent = !armed;
      if (!o.lob && armed && pd < CORE_R + b.r * 0.35) { hurtPlayer(b.dmg); if (o.drain && P.mp > 0) { P.mp = Math.max(0, P.mp - ST.mp() * o.drain); dmgNum(player.pos.x, 2.4, player.pos.z, '魔力被偷走了！', '#8fd6ff'); } if (o.slow) { P.slowT = Math.max(P.slowT || 0, o.slow); P.slowCol = o.slowCol; } dead = true; }
      if (dead && o.split && !o.lob) o.split(p.x, p.z);
    }
    if (dead) { scene.remove(b.s); b.s.material.dispose(); const j = bullets.indexOf(b); if (j >= 0) bullets.splice(j, 1); }
  }
  for (let i = zones.length - 1; i >= 0; i--) { const z = zones[i]; if (!z) continue; z.t += dt;
    if (z.owner === 'p') {
      z.ring.material.opacity = 0.7 * (1 - z.t / 2.5); z.disc.material.opacity = 0.5 * Math.min(1, z.t * 6) * (1 - Math.max(0, z.t - 1.9) / 0.6);
      z.tick -= dt; if (z.tick <= 0) { z.tick = 0.5; for (const e of [...enemies]) if (Math.hypot(e.a.pos.x - z.x, e.a.pos.z - z.z) < z.r + (e.boss ? 0.8 : 0)) { hitEnemy(e, z.dmg, 0, 0, 0, true); if (!e.boss) e.slow = 0.5; } }
      if (z.t > 2.5) { scene.remove(z.ring, z.disc); zones.splice(i, 1); } continue;
    }
    if (z.t < 0.9) { z.ring.material.opacity = (Math.floor(z.t * 10) % 2) ? 1 : 0.3; }
    else { z.ring.visible = false; z.disc.material.opacity = Math.min(0.6, (z.t - 0.9) * 3) * (z.t > 4 ? Math.max(0, 1 - (z.t - 4) * 2) : 1);
      if (Math.random() < dt * 8) burst(z.x + (Math.random() - .5) * z.r, 0.3, z.z + (Math.random() - .5) * z.r, z.pc, 3, 0.5, 1, 0.8);
      if (z.t < 4 && Math.hypot(player.pos.x - z.x, player.pos.z - z.z) < z.r - 0.25) { if (z.slow) { P.slowT = Math.max(P.slowT || 0, z.slow); P.slowCol = z.col; } if (z.dmg) hurtPlayer(z.dmg); } }
    if (z.t > 4.5) { scene.remove(z.ring, z.disc); zones.splice(i, 1); } }
}

// 主角受擊核心：只有身體中心這一小點會被打到；子彈靠近時顯示發光核心，方便閃躲
const CORE_R = 0.14;
const coreS = (() => { const c = cvs(16, 16), g = c.getContext('2d'); g.fillStyle = '#ff3b5c'; g.beginPath(); g.arc(8, 8, 7, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(8, 8, 4, 0, 7); g.fill();
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ptex(c), transparent: true, depthTest: false, depthWrite: false, fog: false })); s.scale.set(0.24, 0.24, 1); s.renderOrder = 30; s.visible = false; scene.add(s); return s; })();
function updCore(dt) {
  if (!player) return; let near = state === 'battle';
  if (!near && state === 'explore') for (const b of bullets) if (b.owner === 'e' && Math.hypot(b.s.position.x - player.pos.x, b.s.position.z - player.pos.z) < 3.5) { near = true; break; }
  coreS.visible = near && P.alive; if (!near) return;
  coreS.position.set(player.pos.x, player.mesh.position.y + 0.62, player.pos.z + 0.05); coreS.material.opacity = 0.75 + Math.sin(T0 * 10) * 0.25;
}
function hurtPlayer(d) {
  if (P.inv > 0 || !P.alive || (state !== 'explore' && state !== 'battle')) return;
  if (GEAR_ON && state === 'battle') d = Math.max(1, Math.round(d * 0.5));   // 本關的特殊防禦道具：魔王攻擊力減半
  P.hp -= d; P.inv = 0.7 * (CL().inv || 1); P.hurtT = T0; shake = 0.25;
  player.play3d('Hurt');
  player.mat.emissive.set('#ff3030'); player.mat.emissiveIntensity = 1.1; setTimeout(() => { player.mat.emissive.set('#ffffff'); player.mat.emissiveIntensity = 0.28; }, 160);
  dmgNum(player.pos.x, 1.7, player.pos.z, '-' + d, '#ff7070'); SFX.hurt();
  if (P.hp <= 0) { P.hp = 0; onPlayerDown(); }
}
function gainXP(n) { P.xp += n; while (P.xp >= NEED(P.lv)) { P.xp -= NEED(P.lv); const h0 = ST.hp(); P.lv++; P.up++; P.hp = Math.min(ST.hp(), P.hp + ST.hp() - h0); P.mp = ST.mp(); burst(player.pos.x, 1, player.pos.z, ['#ffe28a', '#ffffff', '#8fffc0'], 90, 3, 1.2, -1); SFX.lvup(); } save(); }
let prevState = 'explore';
function openLevelUp() {
  P.up--; prevState = state; state = 'lvup'; held.atk = held.mag = false;
  $('#lvt').textContent = `🎉 升級！Lv ${P.lv}`;
  const unlocked = EVENTS.filter(e => !done[e.id] && e.req === P.lv).map(e => `「${e.boss.name}」`);
  $('#lvinfo').innerHTML = `魔力全部恢復，體力上限提高，物理攻擊、魔法攻擊都變強了！` + (unlocked.length ? `<br>🔓 現在可以挑戰${unlocked.join('、')}了！` : '');
  $('#lvup').classList.remove('hide');
}
for (const [id, k] of [['#upP', 'bp'], ['#upM', 'bm']]) $(id).onclick = () => { P[k]++; save(); SFX.sel(); $('#lvup').classList.add('hide'); state = prevState; };
async function onPlayerDown() {
  P.alive = false; held.atk = held.mag = false;
  if (RAID.on) return raidDown();
  if (state === 'battle') { if (bossRes) bossRes(false); return; }
  state = 'cut'; SFX.bad(); await fadeTo(1); clearEnemies(); respawn(); camCut(player, teacher); cam.target.copy(cam.wantT); await fadeTo(0);
  showSpirits(true, player); await say('faint'); hideDlg(); showSpirits(false); camExplore(); state = 'explore'; spawnT = 3;
}
function respawn() { P.downed = false; P.victory = false; matComp.uniforms.danger.value = 0; player.pos.set(13.5, 0, 14.4); player.dir = 'up'; P.hp = ST.hp(); P.mp = ST.mp(); P.alive = true; P.inv = 1.5; }

function updateCombat(dt) {
  P.atkCD -= dt; P.magCD -= dt; P.inv -= dt; if (P.slowT > 0) { P.slowT -= dt; if (Math.random() < dt * 10) burst(player.pos.x, 0.4, player.pos.z, [P.slowCol || '#9fe8ff', '#ffffff'], 2, 0.6, 0.6, 0.5); }
  const hm = ST.hp(), mm = ST.mp();
  const inSafe = Math.hypot(player.pos.x - SAFE[0], player.pos.z - SAFE[1]) < SAFE_R;
  P.mp = Math.min(mm, P.mp + (inSafe ? 20 : 4.5 * CL().mp) * dt);
  // 體力不會自己恢復：只能靠「健康補給」水果，或打倒魔王過關。司令台光圈只會快速恢復魔力。
  if (inSafe && P.mp < mm && Math.random() < dt * 6) burst(player.pos.x, 0.3, player.pos.z, ['#8fd6ff', '#ffffff'], 4, 0.8, 0.8, 1.5);
  P.atkBuf = (P.atkBuf || 0) - dt;
  if (P.lungeD > 0) { const st = Math.min(P.lungeD, 16 * dt); P.lungeD -= st; const nx = player.pos.x + P.fx * st, nz = player.pos.z + P.fz * st; if (free(nx, player.pos.z)) player.pos.x = nx; else P.lungeD = 0; if (free(player.pos.x, nz)) player.pos.z = nz; else P.lungeD = 0; if (P.lungeD <= 1e-4) { P.lungeD = 0; if (P.pendAtk) attackNow(P.pendAtk); } }
  if ((keys['z'] && !P.zLock) || held.atk || (pad.atk && !P.zLock) || (P.atkBuf > 0 && P.atkCD <= 0)) doAttack();
  if (keys['x'] || held.mag || pad.mag) doMagic();
  if (!keys['z'] && !pad.atk) P.zLock = false;
  // 生怪
  if (state === 'explore') { spawnT -= dt; const maxN = Math.min(14, 7 + Math.floor(P.lv / 2));
    if (spawnT <= 0 && enemies.length < maxN) { spawnT = 1.3;
      for (let tries = 0; tries < 30; tries++) { const x = 1.5 + Math.random() * (MW - 3), z = 6.5 + Math.random() * 20.5; const d = Math.hypot(x - player.pos.x, z - player.pos.z);
        if (d < 7 || d > 16 || !free(x, z, 0.35) || Math.hypot(x - SAFE[0], z - SAFE[1]) < SAFE_R + 1.5) continue;
        if (EVENTS.some(ev => !done[ev.id] && Math.hypot(x - ev.pos[0], z - ev.pos[1]) < 3)) continue;
        const maxT = Math.min(4, 1 + Math.floor((P.lv - 1) / 3)); const tier = Math.max(1, maxT - (Math.random() < 0.45 ? 1 : 0));
        spawnEnemy(MKIND[tier - 1], x, z, P.lv, tier); burst(x, 0.6, z, ['#9b5bff', '#3a1060'], 18, 1.2, 0.6, 0); break; } } }
  // 怪物
  for (const e of [...enemies]) {
    const a = e.a; e.t += dt;
    a.mat.emissiveIntensity = e.flash > 0 ? 1.8 : 0.35; e.flash -= dt;
    if (e.squash > 0) { e.squash -= dt; const k = Math.max(0, e.squash / 0.16), w = Math.sin(k * Math.PI); a.mesh.scale.set(1 + 0.28 * w, 1 - 0.22 * w, 1); if (e.squash <= 0) { a.mesh.scale.set(1, 1, 1); a.mat.emissive.set('#ffffff'); } }
    updStars(e, dt);
    if (e.raid) { raidBossTick(e, dt); continue; }
    if (e.boss) { updateBoss(e, dt); continue; }
    const dx = player.pos.x - a.pos.x, dz = player.pos.z - a.pos.z, d = Math.hypot(dx, dz) || 0.01;
    let vx = 0, vz = 0;
    if (e.stun > 0) e.stun -= dt;
    a.mesh.rotation.z = e.stun > 0 ? Math.sin(e.t * 28) * 0.18 : 0;
    if (e.kb[0] || e.kb[1]) { vx = e.kb[0]; vz = e.kb[1]; const f = Math.exp(-dt * 6.5); e.kb[0] *= f; e.kb[1] *= f; if (Math.hypot(e.kb[0], e.kb[1]) < 0.4) e.kb = [0, 0]; }
    else if (e.stun > 0) { vx = vz = 0; }
    else if (d < 7.5 && P.alive) {
      let sp = e.spd; if (e.slow > 0) { e.slow -= dt; sp *= 0.5; }
      if (e.kind === 'pill') { e.dash -= dt; if (e.dash < 0) { e.dash = 2.4; e.dashT = 0.35; a.play3d('Attack', 0.35); } if (e.dashT > 0) { e.dashT -= dt; sp *= 3.3; } }
      if (e.kind === 'vape' && d < 6 && d > 2) { sp *= 0.35; e.shoot -= dt; if (e.shoot < 0) { e.shoot = 2.6; a.play3d('Attack', 0.4); fire(a.pos.x, a.pos.z, dx / d * 4.2, dz / d * 4.2, e.dmg, '#d0c8ff', 'e', { size: 0.45 }); } }
      vx = dx / d * sp; vz = dz / d * sp; a.face(dx, dz);
    } else { if (e.t > e.wt) { e.wt = e.t + 1.5 + Math.random() * 2; const an = Math.random() * 6.28; e.wx = Math.cos(an) * 0.7; e.wz = Math.sin(an) * 0.7; } vx = e.wx; vz = e.wz; if (vx || vz) a.face(vx, vz); }
    const sd = Math.hypot(a.pos.x - SAFE[0], a.pos.z - SAFE[1]); if (sd < SAFE_R + 0.4) { vx = (a.pos.x - SAFE[0]) / sd * 2.5; vz = (a.pos.z - SAFE[1]) / sd * 2.5; }
    const nx = a.pos.x + vx * dt, nz = Math.min(a.pos.z + vz * dt, 27.1);   // 毒品怪只在校園裡，不會跑到校外馬路
    if (free(nx, a.pos.z, 0.25)) a.pos.x = nx; else { e.wx *= -1; e.kb[0] = 0; } if (free(a.pos.x, nz, 0.25)) a.pos.z = nz; else { e.wz *= -1; e.kb[1] = 0; }
    a.moving = Math.hypot(vx, vz) > 0.1;
    if (d < 0.5 && !(e.stun > 0)) { if (P.inv <= 0) a.play3d('Attack'); hurtPlayer(e.dmg); }
  }
  updateShots(dt); updCore(dt); updStreet(dt); updGear(dt); raidUpdate(dt);
  // 掉落物
  for (let i = drops.length - 1; i >= 0; i--) { const d = drops[i]; d.t += dt; d.s.position.y = 0.4 + Math.sin(d.t * 4) * 0.08;
    if (Math.hypot(player.pos.x - d.s.position.x, player.pos.z - d.s.position.z) < 0.7) { const heal = Math.round(ST.hp() * 0.35 * (IT('nurse') ? 1.5 : 1)); P.hp = Math.min(ST.hp(), P.hp + heal); P.mp = Math.min(ST.mp(), P.mp + ST.mp() * 0.4); dmgNum(player.pos.x, 1.8, player.pos.z, `+${heal} 健康補給`, '#8fffc0', true); burst(player.pos.x, 1, player.pos.z, ['#8fffc0', '#ffffff', '#ffe28a'], 24, 1.6, 0.7, -1); SFX.ok(); d.t = 99; }
    if (d.t > 15) { scene.remove(d.s); drops.splice(i, 1); } }
}

// ================= 魔王 =================
function updateBoss(e, dt) {
  const a = e.a, B = e.boss, ar = B.ar, p2 = !!e.rage;
  // 分階段：第一階段只用前兩種招式 → 65% 以下使出全部招式 → 30% 問答 → 狂暴模式
  if (!e.quizDone && e.hp > 0 && e.hp <= e.hpMax * 0.3 && P.alive) { bossQuiz(e); return; }
  { const st = e.rage ? 3 : e.hp > e.hpMax * 0.65 ? 1 : 2; if (st !== e.stage) { if (st === 2) { toast(`⚠️ ${B.name}使出新招式了！`, 1800); SFX.bossIn(); burst(a.pos.x, 1.5, a.pos.z, [BCOL[e.kind], '#ffffff'], 60, 2.6, 0.8, 0); } e.stage = st; } }
  if (e.rage && Math.random() < dt * 8) burst(a.pos.x + (Math.random() - .5), 0.3, a.pos.z + (Math.random() - .5), ['#ff3030', '#ff9a3a'], 2, 0.8, 0.6, 2);
  const dx = player.pos.x - a.pos.x, dz = player.pos.z - a.pos.z, d = Math.hypot(dx, dz) || 0.01;
  if (e.stunImm > 0) e.stunImm -= dt; e.poise = Math.max(0, (e.poise || 0) - dt * 1.6);
  if (e.kb && (e.kb[0] || e.kb[1])) { const nx = a.pos.x + e.kb[0] * dt, nz = a.pos.z + e.kb[1] * dt; if (Math.hypot(nx - ar[0], nz - ar[1]) < 6) { a.pos.x = nx; a.pos.z = nz; }
    const f = Math.exp(-dt * 7); e.kb[0] *= f; e.kb[1] *= f; if (Math.hypot(e.kb[0], e.kb[1]) < 0.3) e.kb = [0, 0]; }
  if (e.flinch > 0) e.flinch -= dt;
  // 環境效果（煙霧／變暗）
  { const hz = e.haze > 0, dk = e.dark > 0; if (hz) e.haze -= dt; if (dk) e.dark -= dt; const k = Math.min(1, dt * 2.5);
    scene.fog.near += ((hz ? 16 : 20) - scene.fog.near) * k; scene.fog.far += ((hz ? 27 : 48) - scene.fog.far) * k;
    matComp.uniforms.iso.value += ((dk ? 0.92 : 0) - matComp.uniforms.iso.value) * k; }
  // 偷竊魔王隱身：本體變透明，但頭上的「● REC」監視器標記一直看得到
  if (e.vanish > 0 || e.rec) { if (!e.rec) { const c = cvs(48, 16), g = c.getContext('2d'); g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, 0, 48, 16); g.fillStyle = '#ff2a2a'; g.beginPath(); g.arc(8, 8, 4, 0, 7); g.fill(); g.font = 'bold 11px monospace'; g.fillText('REC', 16, 12);
      e.rec = new THREE.Sprite(new THREE.SpriteMaterial({ map: ptex(c), depthTest: false, fog: false })); e.rec.scale.set(1.2, 0.4, 1); e.rec.renderOrder = 25; scene.add(e.rec); }
    const on = e.vanish > 0; if (on) e.vanish -= dt; a.mat.transparent = true; a.mat.opacity += ((on ? 0.12 : 1) - a.mat.opacity) * Math.min(1, dt * 8);
    e.rec.visible = on && Math.floor(T0 * 3) % 2 === 0; e.rec.position.set(a.pos.x, 3.4, a.pos.z); }
  // 闖紅燈魔王的「紅燈停」：變紅燈時玩家只要移動就會受傷
  if (e.redT > 0) { e.redT -= dt; e.redHit = (e.redHit || 0) - dt; const red = e.redT < e.redDur - 0.9;
    a.mat.emissive.set(red ? '#ff3030' : '#ffbf1f'); a.mat.emissiveIntensity = 0.9;
    if (red && !e.redShown) { e.redShown = true; toast('🔴 紅燈！停下來，不要動！', 1500); SFX.whistle(); }
    if (red && player.moving && e.redHit <= 0 && P.alive) { e.redHit = 0.8; hurtPlayer(B.dmg); dmgNum(player.pos.x, 2.2, player.pos.z, '紅燈要停！', '#ff4d4d'); }
    if (e.redT <= 0) { a.mat.emissive.set('#ffffff'); toast('🟢 綠燈了，可以走！', 1000); burst(a.pos.x, 2, a.pos.z, ['#2bff6a', '#ffffff'], 30, 2, 0.6, 0); }
    a.moving = false; return; }
  if (e.stun > 0) { e.stun -= dt; a.moving = false; a.mesh.rotation.z = Math.sin(e.t * 18) * 0.1; return; }   // 暈眩：不能移動、不能出招、也不會撞傷人
  a.mesh.rotation.z = e.flinch > 0 ? -0.12 : 0;
  a.face(dx, dz);
  if (e.jit > 0 && e.charge <= 0) {   // 咖啡因亢奮：連續短衝刺，每次衝完射三發
    e.jitT -= dt; if (e.jitT <= 0) { const side = (e.jit % 2 ? 1 : -1) * 0.9, an = Math.atan2(dz, dx) + side; e.charge = 0.42 + 0.5; e.cvx = Math.cos(an) * 10; e.cvz = Math.sin(an) * 10; e.jit--; e.jitT = 0.75;
      setTimeout(() => { if (boss === e && state === 'battle') for (let i = 0; i < 3; i++) { const aa = Math.atan2(player.pos.z - a.pos.z, player.pos.x - a.pos.x) + (i - 1) * 0.25; fire(a.pos.x, a.pos.z, Math.cos(aa) * 5.5, Math.sin(aa) * 5.5, B.dmg, BCOL[e.kind], 'e', { tex: 'b_packet', size: 0.38, spin: true }); } }, 480); } }
  if (e.charge > 0) {
    e.charge -= dt;
    if (e.charge < 0.5) { const nx = a.pos.x + e.cvx * dt, nz = a.pos.z + e.cvz * dt; if (free(nx, a.pos.z, 0.5) && Math.hypot(nx - ar[0], a.pos.z - ar[1]) < 6.5) a.pos.x = nx; if (free(a.pos.x, nz, 0.5) && Math.hypot(a.pos.x - ar[0], nz - ar[1]) < 6.5) a.pos.z = nz; if (Math.random() < 0.5) burst(a.pos.x, 0.3, a.pos.z, ['#ffffff'], 3, 0.6, 0.4, 0); }
    else e.flash = 0.06;
  } else if (e.spin > 0) {
    e.spin -= dt; e.spinA += dt * 2.6; e.spinT -= dt;
    if (e.spinT < 0) { e.spinT = p2 ? 0.08 : 0.11; for (const k of [0, Math.PI * 2 / 3, Math.PI * 4 / 3]) fire(a.pos.x, a.pos.z, Math.cos(e.spinA + k) * 4.2, Math.sin(e.spinA + k) * 4.2, B.dmg, BCOL[e.kind], 'e', { size: 0.42 }); }
  } else {
    const sp = B.spd * (e.rage ? 1.25 : 1); let vx = dx / d * sp, vz = dz / d * sp; if (d < 2.3) vx = vz = 0;
    const nx = a.pos.x + vx * dt, nz = a.pos.z + vz * dt;
    if (Math.hypot(nx - ar[0], nz - ar[1]) < 5.5) { if (free(nx, a.pos.z, 0.5)) a.pos.x = nx; if (free(a.pos.x, nz, 0.5)) a.pos.z = nz; }
    a.moving = !!(vx || vz);
    e.cdT -= dt * (e.rage ? 1.6 : 1);
    if (e.cdT <= 0) { e.cdT = B.cd;
      const uq = [...new Set(B.moves)], allow = (e.stage || 1) === 1 ? uq.slice(0, Math.min(2, uq.length)) : uq; let mv = B.moves[0];
      for (let k = 0; k < B.moves.length; k++) { mv = B.moves[e.mi++ % B.moves.length]; if (allow.includes(mv)) break; }
      bossMove(e, mv);
      if (e.rage && Math.random() < 0.35) { const m2 = uq.filter(x => x !== mv); if (m2.length) setTimeout(() => { if (boss === e && state === 'battle' && e.hp > 0) bossMove(e, m2[Math.floor(Math.random() * m2.length)]); }, 750); } }   // 狂暴：有時連續出兩招
  }
  if (d < 0.95) hurtPlayer(Math.round(B.dmg * 1.4));
}
// 地面預警：紅圈閃爍、內圈長大，時間到才爆（以遊戲時間計）
function warn(x, z, r, delay, col, boom) {
  const ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.08, r, 28), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(1.6), transparent: true, depthWrite: false }));
  const disc = new THREE.Mesh(new THREE.CircleGeometry(r, 28), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.35, depthWrite: false }));
  ring.rotation.x = disc.rotation.x = -Math.PI / 2; ring.position.set(x, 0.07, z); disc.position.set(x, 0.065, z); scene.add(ring, disc); let done = false;
  fxPush(ring, delay, k => { disc.scale.setScalar(Math.max(0.05, k)); ring.material.opacity = (Math.floor(k * delay * 8) % 2) ? 1 : 0.4;
    if (k >= 1 && !done) { done = true; scene.remove(disc); disc.material.dispose(); if (boss && state === 'battle') boom(); } });
}
function laneWarn(x, z, w, delay, cb) {   // 整條車道閃紅光：車子要衝過來了
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.95), new THREE.MeshBasicMaterial({ color: '#ff3030', transparent: true, opacity: 0.3, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.07, z); scene.add(m); let done = false;
  fxPush(m, delay, k => { m.material.opacity = (Math.floor(k * delay * 8) % 2) ? 0.5 : 0.15; if (k >= 1 && !done) { done = true; if (boss && state === 'battle') cb(); } });
}
const inR = (x, z, r) => Math.hypot(player.pos.x - x, player.pos.z - z) < r - 0.2;   // 只算身體中心
function arenaPt(r = 5.3) { const ar = ARENA_C; for (let t = 0; t < 20; t++) { const an = Math.random() * 6.28, d = Math.sqrt(Math.random()) * r; const x = ar[0] + Math.cos(an) * d, z = ar[1] + Math.sin(an) * d; return [x, z]; } }
function bossMove(e, mv) {
  const a = e.a, B = e.boss, col = BCOL[e.kind], p2 = !!e.rage;
  a.play3d('Attack', 0.55);   // 魔王出招時身體做出攻擊動作
  const dx = player.pos.x - a.pos.x, dz = player.pos.z - a.pos.z, d = Math.hypot(dx, dz) || 1;
  if (mv === 'ring') { const n = p2 ? 18 : 12, off = Math.random(); for (let i = 0; i < n; i++) { const an = off + i / n * 6.283; fire(a.pos.x, a.pos.z, Math.cos(an) * 4, Math.sin(an) * 4, B.dmg, col, 'e', { size: 0.46 }); } SFX.boss(); }
  if (mv === 'spread') { const n = p2 ? 7 : 5, base = Math.atan2(dz, dx); for (let i = 0; i < n; i++) { const an = base + (i - (n - 1) / 2) * 0.24; fire(a.pos.x, a.pos.z, Math.cos(an) * 5.2, Math.sin(an) * 5.2, B.dmg, col, 'e', { size: 0.42 }); } SFX.boss(); }
  if (mv === 'charge') { e.charge = 1.1; e.cvx = dx / d * 8.5; e.cvz = dz / d * 8.5; tone(180, 0.5, 'sawtooth', 0.05, 420); }
  if (mv === 'summon') { const n = p2 ? 4 : 3; for (let i = 0; i < n; i++) { const an = Math.random() * 6.28, x = a.pos.x + Math.cos(an) * 1.8, z = a.pos.z + Math.sin(an) * 1.8; if (free(x, z, 0.3)) { spawnEnemy(e.kind, x, z, P.lv, 2); burst(x, 0.6, z, ['#9b5bff'], 14, 1, .5, 0); } } }
  if (mv === 'smoke') { const n = p2 ? 4 : 3; for (let i = 0; i < n; i++) addZone(player.pos.x + (i ? (Math.random() - .5) * 5 : 0), player.pos.z + (i ? (Math.random() - .5) * 5 : 0), 1.35, Math.round(B.dmg * 0.6)); tone(120, 0.6, 'triangle', 0.05, 60); }
  if (mv === 'spiral') { e.spin = p2 ? 2.6 : 2.0; e.spinA = Math.random() * 6; e.spinT = 0; }
  if (mv === 'teleport') { burst(a.pos.x, 1.4, a.pos.z, ['#9b5bff', '#5ad1ff'], 60, 2.4, 0.7, 0); const ar = B.ar;
    for (let t = 0; t < 30; t++) { const an = Math.random() * 6.28, x = player.pos.x + Math.cos(an) * 4, z = player.pos.z + Math.sin(an) * 4; if (free(x, z, 0.5) && Math.hypot(x - ar[0], z - ar[1]) < 5.5) { a.pos.set(x, 0, z); break; } }
    burst(a.pos.x, 1.4, a.pos.z, ['#9b5bff', '#5ad1ff'], 60, 2.4, 0.7, 0); setTimeout(() => { if (boss === e && state === 'battle') bossMove(e, 'spread'); }, 450); }
  const ax = a.pos.x, az = a.pos.z, aim = Math.atan2(dz, dx), D = B.dmg, later = (ms, f) => setTimeout(() => { if (boss === e && state === 'battle') f(); }, ms);
  // ===== 闖紅燈魔王：不守交通規則 =====
  if (mv === 'carrush') { const n = p2 ? 4 : 3; SFX.boss(); toast('🚗 車道亮紅光了，快離開車道！', 1300);
    for (let k = 0; k < n; k++) { const z = player.pos.z + (k - (n - 1) / 2) * 1.8, dir = k % 2 ? -1 : 1;
      laneWarn(B.ar[0], z, 13, 1.0 + k * 0.3, () => { fire(B.ar[0] - dir * 7.5, z, dir * 13, 0, Math.round(D * 1.3), col, 'e', { tex: dir > 0 ? 'b_car' : 'b_carL', size: 1.4, r: 0.9, life: 1.3 }); SFX.honk(); }); } }
  if (mv === 'redlight') { e.redDur = e.redT = p2 ? 3.6 : 3.0; e.redShown = false; toast('🟡 黃燈！準備停下來……', 900); }
  if (mv === 'honk') { const w = p2 ? 3 : 2; for (let k = 0; k < w; k++) later(k * 380, () => { const n = 16, off = Math.random() * 6.28; SFX.honk();
      for (let i = 0; i < n; i++) { if (i % 8 === 0) continue; const an = off + i / n * 6.283; fire(a.pos.x, a.pos.z, Math.cos(an) * 4.2, Math.sin(an) * 4.2, D, col, 'e', { tex: 'b_note', size: 0.45 }); } }); }
  // ===== 偷竊魔王：偷東西 =====
  if (mv === 'snatch') { const n = p2 ? 5 : 4; for (let i = 0; i < n; i++) later(i * 160, () => { const an = aim + (Math.random() - .5) * 2.2; fire(a.pos.x, a.pos.z, Math.cos(an) * 4, Math.sin(an) * 4, Math.round(D * 0.7), col, 'e', { tex: 'b_hand', size: 0.55, life: 3.6, homeP: 2, homeDelay: 0.3, drain: 0.25 }); }); }
  if (mv === 'coins') { const arms = p2 ? 3 : 2; for (let k = 0; k < 14; k++) later(k * 90, () => { for (let j = 0; j < arms; j++) { const an = k * 0.35 + j * 6.283 / arms; fire(a.pos.x, a.pos.z, Math.cos(an) * 4.5, Math.sin(an) * 4.5, Math.round(D * 0.6), col, 'e', { tex: 'b_coin', size: 0.36, spin: true }); } osc({ f: 1800 + k * 40, d: 0.05, type: 'triangle', v: 0.03 }); }); }
  if (mv === 'vanish') { e.vanish = p2 ? 4 : 3.2; const [x, z] = arenaPt(4.5); burst(ax, 1.4, az, ['#4a4a6a', '#c8a06a'], 40, 2, 0.6, 0); a.pos.set(x, 0, z);
    toast('📹 偷竊魔王躲起來了……但監視器都拍得到！', 1600); later(1400, () => bossMove(e, 'snatch')); }
  // ===== 糖果魔王：陌生人用糖果引誘 =====
  if (mv === 'candyrain') { const n = p2 ? 8 : 5; SFX.boss();
    for (let i = 0; i < n; i++) { const [x, z] = i === 0 ? [player.pos.x, player.pos.z] : [player.pos.x + (Math.random() - .5) * 6, player.pos.z + (Math.random() - .5) * 6];
      warn(x, z, 0.95, 0.9 + i * 0.12, '#ff6fb0', () => { burst(x, 0.6, z, ['#ff6fb0', '#ffd23f', '#ffffff'], 26, 2.4, 0.5, -3); if (inR(x, z, 1.05)) hurtPlayer(D); osc({ f: 900, f2: 300, d: 0.15, type: 'triangle', v: 0.08 });
        for (let k = 0; k < 4; k++) { const an = k * 1.571 + 0.78; fire(x, z, Math.cos(an) * 3, Math.sin(an) * 3, Math.round(D * 0.5), col, 'e', { tex: 'b_candy', size: 0.34, life: 1.1, spin: true }); } }); } }
  if (mv === 'lolli') { const n = p2 ? 5 : 3; for (let i = 0; i < n; i++) later(i * 180, () => { const an = aim + (i - (n - 1) / 2) * 0.5; fire(a.pos.x, a.pos.z, Math.cos(an) * 3.4, Math.sin(an) * 3.4, D, col, 'e', { tex: 'b_lolli', size: 0.6, life: 4, spin: true, homeP: 1.6 }); osc({ f: 1200, d: 0.08, type: 'triangle', v: 0.05 }); }); }
  if (mv === 'lure') { const n = p2 ? 6 : 4; toast('🍬 地上的糖果別亂撿，靠近會撲上來！', 1600);
    for (let i = 0; i < n; i++) { const an = Math.random() * 6.28, r = 2.6 + Math.random() * 1.5; fire(player.pos.x + Math.cos(an) * r, player.pos.z + Math.sin(an) * r, 0, 0, Math.round(D * 1.2), col, 'e', { tex: 'b_candy', size: 0.5, life: 6, lure: true, hop: true }); } }
  // ===== 咖啡包魔王：摻毒咖啡包 =====
  if (mv === 'packet') { const n = p2 ? 4 : 3; SFX.boss();
    for (let i = 0; i < n; i++) { const tx = player.pos.x + (i ? (Math.random() - .5) * 4.5 : 0), tz = player.pos.z + (i ? (Math.random() - .5) * 4.5 : 0);
      warn(tx, tz, 1.3, 0.85, '#8a5a32', () => {});
      fire(ax, az, 0, 0, D, col, 'e', { tex: 'b_packet', size: 0.55, life: 2, spin: true, lob: { x0: ax, z0: az, x: tx, z: tz, T: 0.85, h: 3 }, land: (x, z) => {
        burst(x, 0.4, z, ['#8a5a32', '#c8a06a', '#ff4d6d'], 26, 2.2, 0.5, -2); if (inR(x, z, 1.3)) hurtPlayer(D);
        addZone(x, z, 1.3, 0, 'e', '#6b4226', { slow: 0.8, pc: ['#8a5a32', '#c8a06a'] }); } }); } }
  if (mv === 'jitter') { e.jit = p2 ? 4 : 3; e.jitT = 0; toast('☕ 咖啡因亢奮：連續衝刺！', 1300); }
  // ===== 電子煙魔王：煙霧 =====
  if (mv === 'vaporring') { const rings = p2 ? 3 : 2; SFX.boss();
    for (let r = 0; r < rings; r++) later(r * 500, () => { const n = 20, gap = aim + Math.PI + (Math.random() - .5); for (let i = 0; i < n; i++) { const an = gap + i / n * 6.283; if (i < 3) continue;
      fire(a.pos.x, a.pos.z, Math.cos(an) * 2.4, Math.sin(an) * 2.4, D, col, 'e', { tex: 'b_puff', size: 0.62, life: 4.5 }); } }); }
  if (mv === 'haze') { e.haze = 5; toast('💨 煙霧讓視線變模糊了！', 1500); for (let i = 0; i < (p2 ? 5 : 3); i++) later(i * 400, () => { const an = Math.random() * 6.28; fire(a.pos.x, a.pos.z, Math.cos(an) * 1.6, Math.sin(an) * 1.6, D, col, 'e', { tex: 'b_puff', size: 0.8, life: 5, homeP: 0.9 }); }); }
  // ===== 越界魔王：不尊重身體界線 =====
  if (mv === 'grab') { const n = p2 ? 5 : 3; toast('✋ 不舒服的碰觸，大聲說「不要」並躲開！', 1400); SFX.boss();
    for (let i = 0; i < n; i++) later(i * 200, () => { const an = aim + (i - (n - 1) / 2) * 0.5; fire(a.pos.x, a.pos.z, Math.cos(an) * 3.6, Math.sin(an) * 3.6, D, col, 'e', { tex: 'b_hand', size: 0.62, life: 3.8, homeP: 1.8, homeDelay: 0.35 }); osc({ f: 500, f2: 300, d: 0.08, type: 'triangle', v: 0.04 }); }); }
  if (mv === 'tease') { const n = p2 ? 7 : 5; SFX.boss(); toast('💬 取笑別人身體的話，也是性騷擾！', 1300);
    for (let i = 0; i < n; i++) { const an = aim + (i - (n - 1) / 2) * 0.3, b = fire(ax, az, Math.cos(an) * 3.6, Math.sin(an) * 3.6, D, col, 'e', { tex: 'b_bubble', size: 0.5, wave: 1.1, ph: i, life: 4 }); b.s.material.color.set('#ff8fb0').multiplyScalar(1.6); } }
  if (mv === 'boundary') { const n = p2 ? 20 : 16, cx = player.pos.x, cz = player.pos.z, gap = Math.random() * n | 0; toast('🫧 守住你的身體界線！快從缺口離開', 1500);
    for (let i = 0; i < n; i++) { if (i === gap || i === (gap + 1) % n || (!p2 && i === (gap + 2) % n)) continue; const an = i / n * 6.283;
      fire(cx + Math.cos(an) * 4, cz + Math.sin(an) * 4, 0, 0, D, col, 'e', { tex: 'b_hand', size: 0.55, life: 3.4, shrink: [cx, cz, 2.6], arm: 0.6, rot: -an - 1.57 }); } }
  if (mv === 'peek') { const n = p2 ? 4 : 3; toast('📸 偷拍是違法的！快躲開閃光', 1400);
    for (let i = 0; i < n; i++) { const [x, z] = i === 0 ? [player.pos.x, player.pos.z] : [player.pos.x + (Math.random() - .5) * 5, player.pos.z + (Math.random() - .5) * 5];
      warn(x, z, 1.25, 0.8 + i * 0.22, '#ffffff', () => { burst(x, 0.8, z, ['#ffffff', '#fff6c8', '#ff8fb0'], 30, 3, 0.35, 0); shake = Math.max(shake, 0.12); osc({ f: 2600, d: 0.05, type: 'square', v: 0.04 }); if (inR(x, z, 1.3)) hurtPlayer(D); }); } }
  // ===== 假面網友魔王：網路誘騙與威脅 =====
  if (mv === 'chat') { const n = p2 ? 6 : 4; for (let i = 0; i < n; i++) later(i * 150, () => { const an = aim + (Math.random() - .5) * 2.6, b = fire(a.pos.x, a.pos.z, Math.cos(an) * 3.8, Math.sin(an) * 3.8, D, col, 'e', { tex: 'b_bubble', size: 0.55, life: 4, homeP: 2.2, homeDelay: 0.4 }); b.s.material.color.set('#7ad7ff').multiplyScalar(1.6); osc({ f: 1568, d: 0.06, v: 0.05 }); }); }
  if (mv === 'gift') { const n = p2 ? 6 : 4; toast('🎁 送點數、送禮物再跟你要照片，是誘騙的陷阱！', 1700);
    for (let i = 0; i < n; i++) { const an = Math.random() * 6.28, r = 2.6 + Math.random() * 1.5; fire(player.pos.x + Math.cos(an) * r, player.pos.z + Math.sin(an) * r, 0, 0, Math.round(D * 1.2), col, 'e', { tex: 'b_coin', size: 0.5, life: 6, lure: true, hop: true }); } }
  if (mv === 'threat') { const n = p2 ? 14 : 10; SFX.boss(); toast('⛓️ 被威脅不要怕！不是你的錯，馬上告訴大人', 1700);
    for (let i = 0; i < n; i++) { const an = i / n * 6.283; fire(ax, az, Math.cos(an) * 5, Math.sin(an) * 5, D, '#7a5aff', 'e', { tex: 'b_whisp', size: 0.5, life: 3.5, stopAim: [0.35, 1.1 + i * 0.05, 7], slow: 1, slowCol: '#7a5aff' }); } }
  if (mv === 'snap') { const n = p2 ? 10 : 7, cx = player.pos.x, cz = player.pos.z, off = Math.random() * 6.28; toast('📷 有人偷偷側錄！找沒有閃光的空隙', 1500);
    for (let i = 0; i < n; i++) { const an = off + i / n * 6.283, x = cx + Math.cos(an) * 2.2, z = cz + Math.sin(an) * 2.2;
      warn(x, z, 1.0, 0.6 + i * 0.12, '#ffffff', () => { burst(x, 0.8, z, ['#ffffff', '#c8f0ff'], 16, 2.4, 0.3, 0); osc({ f: 2400, d: 0.04, type: 'square', v: 0.03 }); if (inR(x, z, 1.05)) hurtPlayer(D); }); }
    later(600 + n * 120, () => warn(cx, cz, 1.2, 0.5, '#ffffff', () => { burst(cx, 0.8, cz, ['#ffffff'], 24, 3, 0.3, 0); if (inR(cx, cz, 1.25)) hurtPlayer(D); })); }
  // ===== 網路藥丸魔王：網友的假身分 =====
  if (mv === 'msg') { const n = p2 ? 6 : 4; for (let i = 0; i < n; i++) later(i * 150, () => { const an = aim + (Math.random() - .5) * 2.6; fire(a.pos.x, a.pos.z, Math.cos(an) * 3.8, Math.sin(an) * 3.8, D, col, 'e', { tex: 'b_bubble', size: 0.55, life: 4, homeP: 2.2, homeDelay: 0.4 }); osc({ f: 1568, d: 0.06, v: 0.05 }); osc({ f: 2093, d: 0.06, v: 0.04, t: 0.06 }); }); }
  if (mv === 'decoy') { toast('📱 網路上的人，不一定是他說的那個人！', 1700); const spots = [];
    for (let k = 0; k < 3; k++) { const an = aim + Math.PI + (k - 1) * 1.3, x = player.pos.x + Math.cos(an) * 4, z = player.pos.z + Math.sin(an) * 4; if (Math.hypot(x - B.ar[0], z - B.ar[1]) < 5.5) spots.push([x, z]); }
    while (spots.length < 3) spots.push(arenaPt(4.5)); const real = (Math.random() * 3) | 0;
    burst(ax, 1.4, az, ['#9b5bff', '#5ad1ff'], 50, 2.4, 0.6, 0);
    spots.forEach(([x, z], k) => { if (k === real) { a.pos.set(x, 0, z); return; }
      const fake = new Actor(e.rage ? rageAtlas(e.kind) : atlasOf(e.kind, true), { cols: 2, rows: 1, h: 2.7, glow: 0.6 }); fake.pos.set(x, 0, z); tryAttach3D(fake, e.kind, 'bosses'); fake.shadow.scale.setScalar(2.4); fake.mat.transparent = true; fake.mat.opacity = 0.85; scene.add(fake.root);
      let shot = false; const holder = { material: fake.mat };
      fxPush(holder, 2.4, kk => { fake.update(0.016); if (kk > 0.3 && !shot) { shot = true; for (let i = 0; i < 3; i++) { const an = Math.atan2(player.pos.z - z, player.pos.x - x) + (i - 1) * 0.3; fire(x, z, Math.cos(an) * 4.5, Math.sin(an) * 4.5, Math.round(D * 0.6), col, 'e', { tex: 'b_pillp', size: 0.42, spin: true }); } }
        fake.mat.opacity = kk > 0.8 ? (1 - kk) / 0.2 * 0.85 : 0.85; if (kk >= 1) { scene.remove(fake.root); } }); });
    later(700, () => { for (let i = 0; i < 3; i++) { const an = Math.atan2(player.pos.z - a.pos.z, player.pos.x - a.pos.x) + (i - 1) * 0.3; fire(a.pos.x, a.pos.z, Math.cos(an) * 4.5, Math.sin(an) * 4.5, D, col, 'e', { tex: 'b_pillp', size: 0.42, spin: true }); } }); }
  // ===== 冷漠魔王：冷眼旁觀 =====
  if (mv === 'iceline') { const lines = p2 ? 3 : 2; SFX.boss();
    for (let l = 0; l < lines; l++) { const an = aim + (l - (lines - 1) / 2) * 0.55; for (let k = 1; k <= 7; k++) { const x = ax + Math.cos(an) * k * 1.05, z = az + Math.sin(an) * k * 1.05;
      warn(x, z, 0.6, 0.6 + k * 0.09, '#9fe8ff', () => { burst(x, 0.5, z, ['#dff8ff', '#9fe8ff', '#ffffff'], 12, 1.8, 0.45, -3); if (inR(x, z, 0.7)) { hurtPlayer(D); P.slowT = Math.max(P.slowT || 0, 1.5); P.slowCol = '#9fe8ff'; } }); } } }
  if (mv === 'freeze') { const n = p2 ? 4 : 3; toast('❄️ 冷漠會讓人寸步難行，踩到冰會變慢！', 1500);
    for (let i = 0; i < n; i++) addZone(player.pos.x + (i ? (Math.random() - .5) * 5 : 0), player.pos.z + (i ? (Math.random() - .5) * 5 : 0), 1.45, Math.round(D * 0.3), 'e', '#9fe8ff', { slow: 1.2, pc: ['#dff8ff', '#9fe8ff'] }); }
  if (mv === 'icering') { const n = p2 ? 14 : 10; SFX.boss(); for (let i = 0; i < n; i++) { const an = i / n * 6.283; fire(ax, az, Math.cos(an) * 5, Math.sin(an) * 5, D, col, 'e', { tex: 'b_ice', size: 0.5, rot: -an + 1.57, life: 3.5, stopAim: [0.35, 1.1 + i * 0.05, 7], slow: 1, slowCol: '#9fe8ff' }); } }
  // ===== 排擠魔王：被排擠的包圍圈 =====
  if (mv === 'encircle') { const n = p2 ? 22 : 18, cx = player.pos.x, cz = player.pos.z, gap = Math.random() * n | 0; toast('🚫 被排擠的包圍圈縮小了，快從缺口逃出去！', 1600);
    for (let i = 0; i < n; i++) { if (i === gap || i === (gap + 1) % n || (!p2 && i === (gap + 2) % n)) continue; const an = i / n * 6.283;
      fire(cx + Math.cos(an) * 4.2, cz + Math.sin(an) * 4.2, 0, 0, D, col, 'e', { tex: 'b_whisp', size: 0.5, life: 3.4, shrink: [cx, cz, 2.6], arm: 0.6 }); } }
  if (mv === 'whisper') { const n = p2 ? 7 : 5; SFX.boss(); for (let i = 0; i < n; i++) { const an = aim + (i - (n - 1) / 2) * 0.32; fire(ax, az, Math.cos(an) * 3.4, Math.sin(an) * 3.4, D, col, 'e', { tex: 'b_whisp', size: 0.42, wave: 1.2, ph: i, life: 4 }); } }
  // ===== 拳頭魔王：暴力 =====
  if (mv === 'slam') { const r = p2 ? 3.2 : 2.6; warn(ax, az, r, 0.75, '#ff6a4a', () => { shake = 0.5; burst(ax, 0.3, az, ['#ff6a4a', '#ffd23f', '#ffffff'], 60, 4, 0.6, -3); if (inR(ax, az, r)) hurtPlayer(Math.round(D * 1.4)); SFX.hit();
      for (let w = 0; w < 2; w++) later(w * 260, () => { const n = 16; for (let i = 0; i < n; i++) { const an = i / n * 6.283 + w * 0.2; fire(ax, az, Math.cos(an) * 5.2, Math.sin(an) * 5.2, D, col, 'e', { size: 0.4 }); } }); }); }
  if (mv === 'fists') { const n = p2 ? 5 : 3; SFX.boss(); for (let i = 0; i < n; i++) later(i * 120, () => { const an = aim + (i - (n - 1) / 2) * 0.42; fire(a.pos.x, a.pos.z, Math.cos(an) * 7, Math.sin(an) * 7, Math.round(D * 1.2), col, 'e', { tex: 'b_fistp', size: 0.85, r: 0.45, rot: -an }); }); }
  // ===== 孤立魔王：把你和大家隔開 =====
  if (mv === 'isolate') { const cx = player.pos.x, cz = player.pos.z, base = Math.random() * 3.14; toast('🧱 孤立的牆把你和大家隔開了！', 1500);
    for (let l = 0; l < 2; l++) { const an = base + l * 1.571, ux = Math.cos(an), uz = Math.sin(an), off = (l ? -1 : 1) * 1.6;
      for (let k = -9; k <= 9; k++) { const x = cx + ux * k * 0.62 - uz * off, z = cz + uz * k * 0.62 + ux * off; if (Math.hypot(x - B.ar[0], z - B.ar[1]) > 6.6) continue;
        fire(x, z, 0, 0, D, col, 'e', { tex: 'b_orb', size: 0.42, life: 4.2, arm: 0.7 }); } } }
  if (mv === 'darken') { e.dark = 5.5; toast('🌑 四周變暗了……被孤立的感覺好可怕', 1500); later(600, () => bossMove(e, 'whisper')); }
  // ===== 小圈圈魔王：集體冷落 =====
  if (mv === 'silence') { const rings = p2 ? 3 : 2; SFX.boss(); toast('🤐「不說話挑戰」其實是在傷害人！找沉默之牆的缺口', 1700);
    for (let r = 0; r < rings; r++) later(r * 520, () => { const n = 20, gap = Math.random() * n | 0;
      for (let i = 0; i < n; i++) { if (i === gap || i === (gap + 1) % n || (!p2 && i === (gap + 2) % n)) continue; const an = i / n * 6.283 + r * 0.15;
        fire(a.pos.x, a.pos.z, Math.cos(an) * 3.2, Math.sin(an) * 3.2, D, col, 'e', { tex: 'b_orb', size: 0.42, life: 3.6 }); } }); }
  // ===== 推擠魔王：一再推人 =====
  if (mv === 'shove') { const n = p2 ? 9 : 7, gap = (Math.random() * (n - 2) | 0) + 1, ux = Math.cos(aim), uz = Math.sin(aim); SFX.boss(); toast('✋ 推人很危險！從手掌之間的空隙躲開', 1500);
    for (let w = 0; w < (p2 ? 2 : 1); w++) later(w * 650, () => { for (let i = 0; i < n; i++) { if (i === gap) continue; const off = (i - (n - 1) / 2) * 0.72;
      fire(ax - uz * off, az + ux * off, ux * 5.6, uz * 5.6, Math.round(D * 1.1), col, 'e', { tex: 'b_hand', size: 0.6, life: 2.6, rot: -aim - 1.57 }); } }); }
  if (mv === 'sand') { const n = p2 ? 5 : 3; toast('🏖️ 被踢沙子會看不清楚，踩到沙堆會變慢！', 1500);
    for (let i = 0; i < n; i++) { const tx = player.pos.x + (i ? (Math.random() - .5) * 4.5 : 0), tz = player.pos.z + (i ? (Math.random() - .5) * 4.5 : 0); warn(tx, tz, 1.1, 0.8, '#e8c890', () => {});
      later(800, () => { burst(tx, 0.4, tz, ['#e8c890', '#c8a060', '#fff0c8'], 24, 2.4, 0.5, -3); if (inR(tx, tz, 1.15)) hurtPlayer(D); addZone(tx, tz, 1.2, Math.round(D * 0.25), 'e', '#e8c890', { slow: 1.0, pc: ['#e8c890', '#c8a060'] }); }); } }
  // ===== 破壞魔王：搞破壞 =====
  if (mv === 'quake') { const n = p2 ? 9 : 6; shake = 0.3; SFX.boss();
    for (let i = 0; i < n; i++) { const [x, z] = i === 0 ? [player.pos.x, player.pos.z] : arenaPt(5.4);
      warn(x, z, 1.1, 0.7 + i * 0.16, '#ff8a2a', () => { shake = Math.max(shake, 0.2); burst(x, 0.4, z, ['#e8343f', '#ffd23f', '#2f6fc4', '#8a6a4a'], 30, 3, 0.6, -4); if (inR(x, z, 1.15)) hurtPlayer(D); }); } }
  if (mv === 'debris') { const n = p2 ? 4 : 3; SFX.boss();
    for (let i = 0; i < n; i++) { const tx = player.pos.x + (i ? (Math.random() - .5) * 4 : 0), tz = player.pos.z + (i ? (Math.random() - .5) * 4 : 0); warn(tx, tz, 0.9, 0.8, '#ff8a2a', () => {});
      fire(ax, az, 0, 0, D, col, 'e', { tex: 'brick', size: 0.6, life: 2, spin: true, lob: { x0: ax, z0: az, x: tx, z: tz, T: 0.8, h: 3.5 }, land: (x, z) => {
        if (inR(x, z, 0.95)) hurtPlayer(D); burst(x, 0.4, z, ['#e8343f', '#ffd23f', '#2f6fc4'], 20, 2.4, 0.5, -3);
        for (let k = 0; k < 6; k++) { const an = k / 6 * 6.283; fire(x, z, Math.cos(an) * 4, Math.sin(an) * 4, Math.round(D * 0.5), col, 'e', { tex: 'brick', size: 0.3, life: 1, spin: true }); } } }); } }
}
const OFF_BATTLE = new THREE.Vector3(0, 14, 15.5);
// ================= 異空間競技場 =================
const arenaG = new THREE.Group(); arenaG.position.set(ARENA_C[0], 0, ARENA_C[1]); arenaG.visible = false; scene.add(arenaG);
const AR = { tint: [] };
{
  SEED = 77;
  const { c, g } = noiseTile(16, 16, '#4a3d6e', [['#3d3160', 40], ['#5a4c80', 30], ['#6a5a92', 8]]); g.fillStyle = '#2c2248'; g.fillRect(0, 0, 16, 1); g.fillRect(0, 0, 1, 16); g.fillRect(8, 8, 8, 1); g.fillRect(8, 8, 1, 8);
  const ft = ptex(c); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(9, 9);
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(ARENA_R + 0.4, ARENA_R - 1.4, 1.6, 40), [new THREE.MeshStandardMaterial({ map: ptex(c, [24, 1]), roughness: 1 }), new THREE.MeshStandardMaterial({ map: ft, roughness: 1 }), new THREE.MeshStandardMaterial({ color: '#2a2040' })]);
  floor.position.y = -0.8; floor.receiveShadow = true; arenaG.add(floor);
  // 魔法陣
  const mc = cvs(96, 96), mg2 = mc.getContext('2d'); mg2.strokeStyle = '#fff'; mg2.lineWidth = 2;
  for (const r of [46, 40, 22]) { mg2.beginPath(); mg2.arc(48, 48, r, 0, 7); mg2.stroke(); }
  mg2.beginPath(); for (let i = 0; i <= 6; i++) { const a = -Math.PI / 2 + i * 4 * Math.PI / 5 * 1.0; const x = 48 + Math.cos(a * 1) * 40, y = 48 + Math.sin(a * 1) * 40; i ? mg2.lineTo(x, y) : mg2.moveTo(x, y); } mg2.stroke();
  mg2.font = 'bold 7px sans-serif'; mg2.fillStyle = '#fff'; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; mg2.fillRect(48 + Math.cos(a) * 43 - 1, 48 + Math.sin(a) * 43 - 1, 3, 3); }
  { const d = mg2.getImageData(0, 0, 96, 96); for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 90 ? 255 : 0; mg2.putImageData(d, 0, 0); }
  const circ = new THREE.Mesh(new THREE.PlaneGeometry(ARENA_R * 1.85, ARENA_R * 1.85), new THREE.MeshBasicMaterial({ map: ptex(mc), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: .3 }));
  circ.rotation.x = -Math.PI / 2; circ.position.y = 0.02; arenaG.add(circ); AR.circ = circ; AR.tint.push(circ.material);
  const edge = new THREE.Mesh(new THREE.RingGeometry(ARENA_R - 0.15, ARENA_R + 0.35, 64), new THREE.MeshBasicMaterial({ transparent: true, opacity: .6, blending: THREE.AdditiveBlending, depthWrite: false })); edge.rotation.x = -Math.PI / 2; edge.position.y = 0.03; arenaG.add(edge); AR.tint.push(edge.material);
  // 斷柱與水晶
  const stoneM = new THREE.MeshStandardMaterial({ map: ptex(c), roughness: 1 });
  AR.crystals = [];
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + 0.2, r = ARENA_R + 0.9, h = 1.4 + rnd() * 2.4;
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.8, h, 0.8), stoneM); col.position.set(Math.cos(a) * r, h / 2 - 0.2, Math.sin(a) * r); col.rotation.y = rnd(); col.castShadow = col.receiveShadow = true; arenaG.add(col);
    const cm = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 2.2, flatShading: true });
    const cr = new THREE.Mesh(new THREE.OctahedronGeometry(0.35), cm); cr.position.set(col.position.x, h + 0.5, col.position.z); arenaG.add(cr); AR.crystals.push(cr); AR.tint.push(cm); }
  // 漂浮岩塊
  AR.rocks = [];
  for (let i = 0; i < 18; i++) { const a = rnd() * 6.283, r = 11 + rnd() * 14; const k = 0.6 + rnd() * 2.2;
    const m = new THREE.Mesh(new THREE.DodecahedronGeometry(k, 0), stoneM); m.position.set(Math.cos(a) * r, -2 - rnd() * 7 + (rnd() < .3 ? 6 : 0), Math.sin(a) * r); m.rotation.set(rnd() * 3, rnd() * 3, 0); m.castShadow = true; arenaG.add(m); AR.rocks.push({ m, y: m.position.y, s: 0.3 + rnd() * 0.6, p: rnd() * 6 }); }
  // 星空與上升光點
  const n = 700, sg = new THREE.BufferGeometry(), sp = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const th = rnd() * 6.283, ph = Math.acos(2 * rnd() - 1), r = 45 + rnd() * 10; sp.set([Math.sin(ph) * Math.cos(th) * r, Math.cos(ph) * r * 0.8, Math.sin(ph) * Math.sin(th) * r], i * 3); }
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); arenaG.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: 0.18, fog: false, transparent: true, opacity: .9 })));
  const m2 = 160, ug = new THREE.BufferGeometry(), up = new Float32Array(m2 * 3); for (let i = 0; i < m2; i++) { const a = rnd() * 6.283, r = rnd() * (ARENA_R + 2); up.set([Math.cos(a) * r, rnd() * 6, Math.sin(a) * r], i * 3); }
  ug.setAttribute('position', new THREE.BufferAttribute(up, 3)); const upm = new THREE.PointsMaterial({ size: 0.09, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }); AR.motes = new THREE.Points(ug, upm); arenaG.add(AR.motes); AR.tint.push(upm);
  AR.light = new THREE.PointLight('#ffffff', 4, 16, 1.4); AR.light.position.y = 3; arenaG.add(AR.light);
}
const SAVE_ENV = {};
function enterArena(ev) {
  ARENA = ev.id; arenaG.visible = true;
  const col = new THREE.Color(BCOL[ev.boss.kind]);
  for (const m of AR.tint) { if (m.emissive) m.emissive.copy(col); else m.color.copy(col).multiplyScalar(m === AR.circ.material ? 0.8 : 1.4); }
  AR.light.color.copy(col);
  Object.assign(SAVE_ENV, { bg: scene.background.clone(), fogc: scene.fog.color.clone(), near: scene.fog.near, far: scene.fog.far, hs: hemi.color.clone(), hg: hemi.groundColor.clone(), hi: hemi.intensity, sc: sun.color.clone(), si: sun.intensity });
  const dark = new THREE.Color('#0c0618').lerp(col, 0.05);
  scene.background = dark; scene.fog.color.copy(dark); scene.fog.near = 20; scene.fog.far = 48;
  hemi.color.set('#b8a8ff'); hemi.groundColor.set('#2a1a40'); hemi.intensity = 1.0; sun.color.set('#e8dcff'); sun.intensity = 2.6;
  sun.position.set(ARENA_C[0] - 32, 20, ARENA_C[1]); sun.target.position.set(ARENA_C[0], 0, ARENA_C[1]);
  dust.visible = false;
}
function exitArena() {
  gearOff();
  matComp.uniforms.iso.value = 0; P.slowT = 0; MUS.force = null; ARENA = null; arenaG.visible = false; dust.visible = true;
  scene.background = SAVE_ENV.bg; scene.fog.color.copy(SAVE_ENV.fogc); scene.fog.near = SAVE_ENV.near; scene.fog.far = SAVE_ENV.far;
  hemi.color.copy(SAVE_ENV.hs); hemi.groundColor.copy(SAVE_ENV.hg); hemi.intensity = SAVE_ENV.hi; sun.color.copy(SAVE_ENV.sc); sun.intensity = SAVE_ENV.si;
  sun.position.set(-14, 20, 14); sun.target.position.set(18, 0, 14);
}
function updateArena(dt) {
  if (!arenaG.visible) return;
  AR.circ.rotation.z += dt * 0.25; AR.crystals.forEach((c, i) => { c.rotation.y += dt * 1.5; c.position.y += Math.sin(T0 * 2 + i) * dt * 0.3; });
  for (const r of AR.rocks) { r.m.position.y = r.y + Math.sin(T0 * r.s + r.p) * 0.6; r.m.rotation.y += dt * r.s * 0.3; }
  const p = AR.motes.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) + dt * 0.8; if (y > 6) y = 0; p.setY(i, y); } p.needsUpdate = true;
}
const snapCam = () => { cam.target.copy(cam.wantT); cam.off.copy(cam.wantO); };
async function warpTo(fn) { SFX.warp(); burst(player.pos.x, 1, player.pos.z, ['#b57bff', '#ffffff', '#5ad1ff'], 80, 3, 1, 0); await tweenU('warp', 1, 950); fn(); snapCam(); await sleep(250); await tweenU('warp', 0, 950); }
function bossBattle(ev) {
  return new Promise(async res => {
    clearEnemies(true); state = 'cut';
    $('#fact').classList.add('hide');
    await warpTo(() => { enterArena(ev); player.pos.set(ARENA_C[0], 0, ARENA_C[1] + 3.4); player.dir = 'up'; cam.wantT.set(ARENA_C[0], 0, ARENA_C[1] + 2); cam.wantO.copy(OFF_BATTLE); });
    const [ax, az] = ARENA_C;
    boss = spawnEnemy(ev.boss.kind, ax, az - 1, P.lv, 4, { ...ev.boss, ar: ARENA_C }); boss.evId = ev.id; boss.stage = 1;
    $('#bossname').textContent = '👿 ' + ev.boss.name; $('#bossbar').classList.remove('hide');
    burst(ax, 1.5, az - 1, ['#9b5bff', '#ff4d6d', '#3a1060', BCOL[ev.boss.kind]], 160, 3.6, 1.4, 0); SFX.bossIn(); shake = 0.45;
    toast('被捲入異空間了！打倒' + ev.boss.name + '！', 2200);
    gearBattle(ev);
    state = 'battle';
    bossRes = async win => {
      bossRes = null; const bhp = boss ? Math.max(0, boss.hp / boss.hpMax) : 0; if (boss && enemies.includes(boss)) removeEnemy(boss); boss = null; clearEnemies(win);
      $('#bossbar').classList.add('hide'); state = 'cut'; held.atk = held.mag = false;
      if (win) {
        P.victory = true; player.dir = 'down'; cam.wantT.set(player.pos.x, 0.9, player.pos.z); cam.wantO.set(0, 3.4, 8);
        SFX.victory(); for (let k = 0; k < 6; k++) setTimeout(() => burst(player.pos.x + (Math.random() - .5) * 6, 3 + Math.random() * 2, player.pos.z - 1 - Math.random() * 3, [BCOL[ev.boss.kind], '#ffe28a', '#ffffff', '#8fffc0'], 90, 3, 1.8, -2), 300 + k * 380);
        P.hp = ST.hp(); const lv0 = P.lv, x = Math.round(NEED(P.lv) * 0.5 * (P.cls === ev.club ? 1.5 : 1)); gainXP(x);
        await sleep(1300);
        await battleResult(true, ev, { x, lv0, club: P.cls === ev.club });
        P.victory = false;
      } else {
        P.downed = true; SFX.defeat(); tweenU('danger', 0.85, 1200); cam.wantT.set(player.pos.x, 0.5, player.pos.z); cam.wantO.set(0, 3.6, 8.5);
        await sleep(1400);
        await battleResult(false, ev, { bossHp: bhp });
      }
      res(win);
    };
  });
}

// ================= 社團教室（場景）=================
const ROOMS = {}, ACT = {};
// 性騷擾防治、性剝削防制兩章的角色
const EVX = Object.fromEntries(EVENTS.map(e => [e.id, e]));
ACT.cheng = makeHuman('cheng', EVX.h1.pos[0], EVX.h1.pos[1]); ACT.wen = makeHuman('wen', EVX.h1.pos[0] + 1.3, EVX.h1.pos[1] - 0.2); ACT.wen.dir = 'side'; ACT.wen.flip = true; ACT.cheng.dir = 'side';
ACT.ling = makeHuman('ling', EVX.x1.pos[0], EVX.x1.pos[1]);
// 關係霸凌（不說話挑戰）、肢體霸凌（公園溜滑梯）兩章的角色
ACT.xinyu = makeHuman('xinyu', EVX.r3.pos[0], EVX.r3.pos[1]); ACT.xuan = makeHuman('xuan', EVX.r3.pos[0] + 1.5, EVX.r3.pos[1] + 0.1); ACT.xinyu.dir = 'side'; ACT.xuan.dir = 'side'; ACT.xuan.flip = true;
ACT.qiang = makeHuman('qiang', EVX.p3.pos[0], EVX.p3.pos[1]); ACT.ding = makeHuman('ding', EVX.p3.pos[0] + 1.4, EVX.p3.pos[1] + 0.2); ACT.qiang.dir = 'side'; ACT.ding.dir = 'side'; ACT.ding.flip = true;
function buildRoom(key, cx, cz, floorC, wallC, sign, signBg, props) {
  const g = new THREE.Group(); g.position.set(cx, 0, cz); scene.add(g);
  const add = (geo, m, x, y, z) => { const me = new THREE.Mesh(geo, m); me.position.set(x, y, z); me.castShadow = me.receiveShadow = true; g.add(me); return me; };
  const ft = ptex(floorC); ft.wrapS = ft.wrapT = THREE.RepeatWrapping; ft.repeat.set(10, 8);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), new THREE.MeshStandardMaterial({ map: ft, roughness: .8 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; g.add(fl);
  const wt = ptex(wallC); wt.wrapS = wt.wrapT = THREE.RepeatWrapping;
  const wm = () => { const m = new THREE.MeshStandardMaterial({ map: wt.clone(), roughness: .95 }); m.map.needsUpdate = true; return m; };
  const back = add(boxUV(new THREE.BoxGeometry(10.4, 3.4, 0.3), 10.4, 3.4, 0.3, 1.7), wm(), 0, 1.7, -4.1);
  add(boxUV(new THREE.BoxGeometry(0.3, 3.4, 8.4), 0.3, 3.4, 8.4, 1.7), wm(), -5.1, 1.7, 0); add(boxUV(new THREE.BoxGeometry(0.3, 3.4, 8.4), 0.3, 3.4, 8.4, 1.7), wm(), 5.1, 1.7, 0);
  const sb = banner(sign, 120, 22, signBg, '#1a1222'); const sm = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.66), new THREE.MeshStandardMaterial({ map: ptex(sb), emissive: '#fff', emissiveIntensity: .25, emissiveMap: ptex(sb) })); sm.position.set(0, 2.75, -3.94); g.add(sm);
  const L = new THREE.PointLight('#fff0d8', 9, 14, 1.3); L.position.set(0, 3.2, 0.5); g.add(L);
  const L2 = new THREE.PointLight('#ffe8c8', 5, 12, 1.3); L2.position.set(0, 2.2, 3.5); g.add(L2);
  props(g, add);
  ROOMS[key] = { c: [cx, cz], stand: [cx - 1.5, cz + 0.6], npc: [cx, cz + 0.4], victim: [cx + 1.15, cz + 0.1], g };
}
const cM = c => new THREE.MeshStandardMaterial({ color: c, roughness: .7 });
const cvsFill = (w, h, f) => { const c = cvs(w, h); f(c.getContext('2d')); return c; };
SEED = 321;
{ const wood2 = noiseTile(16, 16, '#c9935a', [['#b98552', 30], ['#d6a26a', 20]]); wood2.g.fillStyle = '#9a6a3a'; for (let y = 0; y < 16; y += 4) wood2.g.fillRect(0, y, 16, 1);
  const wallW = noiseTile(16, 16, '#f2e6cc', [['#e6d8bc', 20]]); wallW.g.fillStyle = '#d8c8a8'; wallW.g.fillRect(0, 12, 16, 4);
  // 音樂教室（合唱團）
  buildRoom('music', 220, 220, wood2.c, wallW.c, '合唱團　音樂教室', '#ffd23f', (g, add) => {
    add(new THREE.BoxGeometry(2, 1.1, 0.7), cM('#1a1a22'), -3.3, 0.55, -3.4); add(new THREE.BoxGeometry(1.9, 0.08, 0.3), cM('#ffffff'), -3.3, 1.12, -3.0);
    for (let i = 0; i < 9; i++) add(new THREE.BoxGeometry(0.08, 0.02, 0.18), cM('#111'), -4.1 + i * 0.2, 1.17, -3.0);
    for (let i = 0; i < 3; i++) add(new THREE.BoxGeometry(5, 0.3 * (i + 1), 0.7), cM(['#aa7a4e', '#9a6a44', '#8a5a3a'][i]), 1.2, 0.15 * (i + 1), -2.2 - i * 0.7);
    const staff = cvsFill(48, 24, g2 => { g2.fillStyle = '#fff'; g2.fillRect(0, 0, 48, 24); g2.fillStyle = '#333'; for (let y = 5; y < 20; y += 3) g2.fillRect(2, y, 44, 1); g2.fillStyle = '#d23b3b'; for (const [x, y] of [[8, 9], [16, 12], [24, 8], [32, 14], [40, 10]]) { g2.fillRect(x, y, 3, 2); g2.fillRect(x + 2, y - 6, 1, 7); } });
    const pm = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.2), new THREE.MeshStandardMaterial({ map: ptex(staff) })); pm.position.set(3, 1.8, -3.94); g.add(pm);
    for (const x of [-4.2, 4.2]) { add(new THREE.CylinderGeometry(0.03, 0.03, 1.1), cM('#333'), x, 0.55, -1.0); add(new THREE.BoxGeometry(0.5, 0.35, 0.04), cM('#333'), x, 1.15, -1.0); }
  });
  // 舞蹈教室（熱舞社）
  const mirror = cvsFill(32, 16, g2 => { const gr = g2.createLinearGradient(0, 0, 32, 16); gr.addColorStop(0, '#cfeeff'); gr.addColorStop(1, '#8fc6e8'); g2.fillStyle = gr; g2.fillRect(0, 0, 32, 16); g2.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 6; i++) { g2.fillRect(4 + i, 12 - i, 1, 1); g2.fillRect(18 + i, 12 - i, 1, 1); } g2.fillStyle = '#7a8aa0'; g2.fillRect(15, 0, 1, 16); });
  buildRoom('dance', 260, 220, wood2.c, wallW.c, '熱舞社　舞蹈教室', '#c07bff', (g, add) => {
    const mm = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 2.2), new THREE.MeshStandardMaterial({ map: ptex(mirror), roughness: .15, metalness: .3, emissive: '#bfe6ff', emissiveIntensity: .2 })); mm.position.set(0, 1.4, -3.93); g.add(mm);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 9.4), cM('#c9a060')); bar.rotation.z = Math.PI / 2; bar.position.set(0, 1.0, -3.6); g.add(bar);
    for (const x of [-4.2, 4.2]) { add(new THREE.BoxGeometry(0.7, 1.2, 0.6), cM('#222'), x, 0.6, -2.8); add(new THREE.CylinderGeometry(0.22, 0.22, 0.02, 16), cM('#555'), x, 0.75, -2.49).rotation.x = Math.PI / 2; }
    for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.CircleGeometry(0.35, 16), new THREE.MeshBasicMaterial({ color: ['#ff5fa2', '#ffd23f', '#5ad1ff', '#8fffc0', '#c07bff'][i], transparent: true, opacity: .35 })); s.rotation.x = -Math.PI / 2; s.position.set(-3 + i * 1.5, 0.02, 1.2); g.add(s); }
  });
  // 體育館（籃球隊）
  const gymF = noiseTile(16, 16, '#d9a05a', [['#c99050', 30], ['#e6b06a', 20]]); gymF.g.fillStyle = '#b07a3a'; for (let x = 0; x < 16; x += 4) gymF.g.fillRect(x, 0, 1, 16);
  const gymW = noiseTile(16, 16, '#dfe6ee', [['#cfd8e2', 20]]); gymW.g.fillStyle = '#2f6fc4'; gymW.g.fillRect(0, 10, 16, 2);
  buildRoom('gym', 220, 260, gymF.c, gymW.c, '籃球隊　體育館', '#ff7a1a', (g, add) => {
    add(new THREE.BoxGeometry(0.15, 3.0, 0.15), cM('#3a3f55'), 2.6, 1.5, -3.7);
    const bb = add(new THREE.BoxGeometry(1.6, 1.0, 0.06), cM('#ffffff'), 2.6, 2.7, -3.55); add(new THREE.BoxGeometry(0.6, 0.45, 0.02), cM('#d23b3b'), 2.6, 2.55, -3.51);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.03, 8, 20), new THREE.MeshStandardMaterial({ color: '#ff6a1a', emissive: '#ff6a1a', emissiveIntensity: .4 })); rim.rotation.x = Math.PI / 2; rim.position.set(2.6, 2.35, -3.2); g.add(rim);
    const net = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.18, 0.4, 12, 1, true), new THREE.MeshBasicMaterial({ color: '#ffffff', wireframe: true, transparent: true, opacity: .7 })); net.position.set(2.6, 2.13, -3.2); g.add(net);
    const key = new THREE.Mesh(new THREE.RingGeometry(1.6, 1.68, 40, 1, 0, Math.PI), new THREE.MeshBasicMaterial({ color: '#ffffff' })); key.rotation.x = -Math.PI / 2; key.position.set(2.6, 0.02, -3.6); g.add(key);
    add(new THREE.BoxGeometry(3, 0.4, 0.5), cM('#2f6fc4'), -2.8, 0.2, -3.4);
    for (let i = 0; i < 4; i++) { const s = wSprite('bball', 0.38, 1.0); g.add(s); s.position.set(-3.8 + i * 0.5, 0.62, -3.3); }
  });
  // 積木教室（積木社）
  buildRoom('blocks', 260, 260, wood2.c, wallW.c, '積木社　積木教室', '#e8343f', (g, add) => {
    const BC = ['#e8343f', '#ffd23f', '#2f6fc4', '#3fd46a', '#ff8a2a'];
    for (const tx of [-3, 3]) { add(new THREE.BoxGeometry(2.4, 0.1, 1.2), cM('#c9935a'), tx, 0.75, -2.8); for (const dx of [-1.05, 1.05]) for (const dz of [-0.5, 0.5]) add(new THREE.BoxGeometry(0.08, 0.75, 0.08), cM('#8a6440'), tx + dx, 0.37, -2.8 + dz); }
    for (let i = 0; i < 12; i++) add(new THREE.BoxGeometry(0.3, 0.2, 0.3), cM(BC[i % 5]), -3.6 + (i % 4) * 0.35, 0.9 + Math.floor(i / 4) * 0.2, -2.9);
    for (let i = 0; i < 9; i++) add(new THREE.BoxGeometry(0.45, 0.25, 0.3), cM(BC[(i + 2) % 5]), 2.4 + (i % 3) * 0.4, 0.92 + Math.floor(i / 3) * 0.25, -2.85);
    for (let i = 0; i < 14; i++) { const b = add(new THREE.BoxGeometry(0.3, 0.18, 0.3), cM(BC[i % 5]), 0.6 + (rnd() - .5) * 2.4, 0.09, 0.3 + (rnd() - .5) * 1.6); b.rotation.y = rnd() * 3; }
    for (let i = 0; i < 4; i++) add(new THREE.BoxGeometry(1.6, 0.06, 0.5), cM('#a8703a'), 0, 0.6 + i * 0.55, -3.7);
  });
}
for (const ev of EVENTS) if (ev.room) { const R = ROOMS[ev.room];
  ACT[ev.npc] = makeHuman(ev.npc, R.npc[0], R.npc[1]); ACT[ev.victim] = makeHuman(ev.victim, R.victim[0], R.victim[1]);
  ACT[ev.npc].dir = 'side'; ACT[ev.npc].flip = false; ACT[ev.victim].dir = 'side'; ACT[ev.victim].flip = true; }

// ---------- 勝利／失敗畫面 ----------
function battleResult(win, ev, o) {
  return new Promise(res => {
    const r = $('#result'); r.className = win ? 'win' : 'lose';
    $('#rtitle').textContent = win ? '戰鬥勝利！' : '戰鬥失敗……';
    const rows = win ? [
      ['👿 擊敗', ev.boss.name], ['✨ 獲得經驗值', `+${o.x} EXP` + (o.club ? '（社團加成）' : '')],
      ['💎 找回', '光之碎片 ×1'], ...(P.lv > o.lv0 ? [['⬆️ 等級提升', `Lv ${o.lv0} → Lv ${P.lv}`]] : []),
      ['❤️ 過關獎勵', `體力全部恢復（${ST.hp()}）`] ]
      : [['👿 對手', ev.boss.name + `（還剩 ${Math.max(1, Math.round(100 * (o.bossHp || 0)))}% 體力）`], ['💡 小提醒', '多打毒品怪練等級，或找校園角色聊天增加能力'], ['🏥 接下來', '回到司令台休息，體力會全部恢復']];
    $('#rrows').innerHTML = rows.map(([a, b]) => `<div class="rr"><span>${a}</span><b>${b}</b></div>`).join('');
    const ok = $('#rok'); ok.textContent = win ? '繼續 ▶' : '回到校園 ▶'; ok.classList.add('hide');
    r.classList.remove('hide');
    setTimeout(() => ok.classList.remove('hide'), win ? 1500 : 1200);
    ok.onclick = () => { if (ok.classList.contains('hide')) return; r.classList.add('hide'); SFX.sel(); res(); };
  });
}

// ================= 劇情 =================
function showSpirits(on, around) {
  for (const [a, dx, L] of [[devil, -0.95, devilLight], [angel, 0.95, angelLight]]) {
    if (on) { a.visible = true; a.pos.set(around.pos.x + dx, 0, around.pos.z + 0.25); L.position.set(a.pos.x, 1.4, a.pos.z - 1.0); L.intensity = 2.2; a.halo.visible = true; burst(a.pos.x, 1.3, a.pos.z, a === devil ? ['#9b5bff', '#3a1060'] : ['#ffffff', '#ffe28a', '#bfe2ff'], 40, 1.6, 0.9, 0); }
    else { if (a.root.visible) burst(a.pos.x, 1.3, a.pos.z, a === devil ? ['#9b5bff'] : ['#ffffff'], 30, 1.4, .8, 0); a.visible = false; a.halo.visible = false; L.intensity = 0; }
  }
}
async function spiritsFor(id, around) { const r = LINE[id].role; if ((r === 'devil' || r === 'angel') && !devil.root.visible) showSpirits(true, around); }
async function rewindFx() {
  hideDlg(); SFX.rewind(); $('#rw').classList.remove('hide');
  await tweenU('rewind', 1, 600);
  await say('rw-02', { noWait: true }); await sleep(800);
  await tweenU('danger', 0, 300); await tweenU('rewind', 0, 700); $('#rw').classList.add('hide');
}
function quizCgFor(ev, role) {
  const okOp = ev.options.find(o => o.ok);
  const ids = [...(ev.intro || []), ...((okOp && okOp.lines) || [])];
  for (let i = ids.length - 1; i >= 0; i--) if (LINE[ids[i]] && LINE[ids[i]].role === role && STORY_CG_INDEX[ids[i]]) return ids[i];
  return null;
}
async function runLines(ids, around) { preloadStoryCG(ids); for (const id of ids) { await spiritsFor(id, around); await say(id); } }
function setupScene(ev, t) {
  const npc = ev.room ? ACT[ev.npc] : { e1: uncle, e2: hao, e3: yun, e4: null, e5: kai, t1: xiang, s1: SHOP.hu, h1: ACT.cheng, x1: ACT.ling, r3: ACT.xinyu, p3: ACT.qiang }[ev.id];
  const focusObj = npc || { pos: new THREE.Vector3(ev.pos[0], 0, ev.pos[1]) };
  if (ev.room) { const R = ROOMS[ev.room]; player.pos.set(R.stand[0], 0, R.stand[1]); const v = ACT[ev.victim]; v.dir = 'side'; v.flip = true; }
  else player.pos.set(t.stand[0], 0, t.stand[1]);
  if (npc) { player.faceTo(npc); npc.faceTo(player); } else { player.dir = 'up'; }
  if (ev.id === 'e5') { yu.dir = 'side'; yu.flip = true; }
  camCut(player, focusObj); markers[ev.id].g.visible = false;
  const item = ITEMS[ev.id]; if (npc) { item.visible = true; item.position.set(npc.pos.x + 0.45, 1.15, npc.pos.z + 0.15); }
  else { item.visible = true; item.position.set(25.3, 1.3, 25.6); item.rotation.x = -0.32; }
  if (ev.id === 't1') item.position.set(npc.pos.x + 0.6, 0.35, 31.6);   // 球滾到馬路上
  return { npc, item };
}
async function startEvent(t) {
  if (state !== 'explore') return; state = 'cut'; path = []; player.moving = false; held.atk = held.mag = false; $('#prompt').classList.add('hide');
  MUS.scene = 'story';
  if (t.ev === 'teacher') return endingOrHint();
  if (t.ev.talk) { MUS.scene = null; clearNear(); return npcTalk(t.ev.talk); }
  if (t.ev.special === 'raid') { clearNear(); return openRaidLobby(); }
  const ev = t.ev;
  for (const e of [...enemies]) if (Math.hypot(e.a.pos.x - player.pos.x, e.a.pos.z - player.pos.z) < 9) { burst(e.a.pos.x, 0.6, e.a.pos.z, ['#9b5bff', '#ffffff'], 12, 1, .5, 0); removeEnemy(e); }
  for (const b of bullets) scene.remove(b.s); bullets.length = 0;
  if (P.lv < ev.req) {
    camCut(player, { pos: new THREE.Vector3(ev.pos[0], 0, ev.pos[1]) }); await sleep(400);
    showSpirits(true, player); await say('lock'); hideDlg(); showSpirits(false);
    toast(`挑戰「${ev.boss.name}」需要 Lv ${ev.req}（你現在 Lv ${P.lv}）`, 3200); camExplore(); state = 'explore'; return;
  }
  if (ev.room) { await fadeTo(1); }
  let { npc, item } = setupScene(ev, t);
  if (ev.room) { snapCam(); await sleep(200); await fadeTo(0); if (P.cls === ev.club) toast(`${CL().icon} 這裡是你的社團！完成後會得到更多經驗值`, 3000); }
  const okOp = ev.options.find(o => o.ok);
  const lastIntroId = (ev.intro && ev.intro.length) ? ev.intro[ev.intro.length - 1] : null;
  const lastOkId = (okOp && okOp.lines && okOp.lines.length) ? okOp.lines[okOp.lines.length - 1] : lastIntroId;
  preloadStoryCG([...(ev.intro || []), ...(ev.options || []).flatMap(o => o.lines || [])]);
  await sleep(700);
  // 每一關卡打魔王前，皆進入含劇情插圖的情境問答
  await chapter(CHAPTERS[ev.id], ev.title);
  await runLines(ev.intro, player);
  for (;;) {
    await say('ask', { noWait: true, cg: lastIntroId, keepCg: true });
    const i = await choose(ev.options.map(o => o.t));
    const op = ev.options[i];
    if (op.ok) { SFX.ok(); burst(player.pos.x, 1.2, player.pos.z, ['#ffe28a', '#ffffff', '#8fffc0'], 60, 2.4, 1.2, -1); await runLines(op.lines.slice(0, 1), player); break; }
    SFX.bad(); tweenU('danger', 1, 900); player.dizzy = true;
    await runLines(op.lines, player); player.dizzy = false;
    await say('rw-01', { keepCg: true }); await rewindFx(); await say('rw-03', { cg: lastIntroId, keepCg: true });
  }
  prog[ev.id] = 'fight'; save();
  // 魔王戰
  showSpirits(true, player); await say(ev.id + '-boss', { keepCg: true }); hideDlg(); showSpirits(false);
  item.visible = false; camExplore();
  const win = await bossBattle(ev);
  if (!win) {
    await sleep(700); await warpTo(() => { exitArena(); respawn(); refreshHUD(); camCut(player, teacher); cam.wantO.copy(OFF_CUT); });
    showSpirits(true, player); await say('bt-lose'); hideDlg(); showSpirits(false); camExplore(); state = 'explore'; spawnT = 3; return;
  }
  SFX.badge(); await sleep(1200);
  await warpTo(() => { exitArena(); ({ npc, item } = setupScene(ev, t)); item.visible = false; P.alive = true; });
  await sleep(600);
  showSpirits(true, player); await say(ev.id + '-down'); await say('shard'); await say('bt-win');
  await runLines(okOp.lines.slice(1), player);
  for (const qz of ev.quizzes) for (;;) {
    // 問答插圖只用「出題者本人」說話的那張，避免插圖人物和對話框名字、頭像不一致
    const qzCg = quizCgFor(ev, LINE[qz.q].role);
    if (qzCg) await say(qz.q, { noWait: true, cg: qzCg, keepCg: true });
    else { hideStoryCG(); await say(qz.q, { noWait: true }); }
    const i = await choose(qz.opts);
    if (i === qz.ans) { SFX.ok(); await say(qz.ok, { keepCg: true }); break; }
    SFX.bad(); await say('qz-no', { noWait: true, keepCg: true }); await choose(['我再想一想'], qz.hint);
  }
  hideDlg(); showSpirits(false);
  if (ev.id === 'e4') { item.visible = true; item.position.set(24.5, 0.62, 24.1); item.rotation.x = -1.1; }
  if (ev.id === 'e1') { burst(uncle.pos.x, 1, uncle.pos.z, ['#888', '#555'], 50, 1.5, 1, 0); }
  done[ev.id] = true; delete prog[ev.id]; save();
  await say('badge', { noWait: true }); await badgeCard(ev);
  hideDlg(); refreshHUD();
  if (ev.room) { await fadeTo(1); player.pos.set(t.stand[0], 0, t.stand[1]); player.dir = 'down'; camExplore(); cam.wantT.set(player.pos.x, 0, player.pos.z); snapCam(); await fadeTo(0); }
  if (EVENTS.filter(e => done[e.id]).length === 2 && !P.mid) { P.mid = 1; save(); await midStory(); }
  camExplore(); state = 'explore'; spawnT = 3;
  if (allDone()) toast('所有徽章都到手了！回司令台找蔡主任', 3000);
}
function badgeCard(ev) {
  return new Promise(res => {
    SFX.badge(); burst(player.pos.x, 2, player.pos.z, [ev.badgeColor, '#ffffff', '#ffe28a'], 120, 3.5, 1.8, -2);
    const c = $('#cardbadge'), g = c.getContext('2d'); g.clearRect(0, 0, 24, 24); g.drawImage(drawBadge(ev.badgeColor), 0, 0); c.classList.remove('hide'); $('#cardicon').classList.add('hide'); $('#cardok').textContent = '收下徽章！';
    $('#cardt').textContent = `獲得「${ev.badge}」`; $('#cards').textContent = (ev.tag ? ev.tag + '｜' : '') + '技巧：' + ev.skill; $('#cardk').textContent = '📘 ' + ev.card;
    $('#card').classList.remove('hide'); $('#cardok').onclick = () => { $('#card').classList.add('hide'); res(); };
  });
}
function clearNear() { for (const e of [...enemies]) if (Math.hypot(e.a.pos.x - player.pos.x, e.a.pos.z - player.pos.z) < 9) { burst(e.a.pos.x, 0.6, e.a.pos.z, ['#9b5bff', '#ffffff'], 12, 1, .5, 0); removeEnemy(e); } for (const b of bullets) scene.remove(b.s); bullets.length = 0; }
function chapter(n, t) { const c = $('#chap'); c.querySelector('.n').textContent = n; c.querySelector('.t').textContent = t; c.classList.remove('hide'); c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; SFX.chapter(); return sleep(2600).then(() => c.classList.add('hide')); }
function showCard(o) {
  return new Promise(res => {
    SFX.badge(); burst(player.pos.x, 2, player.pos.z, ['#ffe28a', '#ffffff', '#8fd6ff'], 100, 3.2, 1.6, -2);
    $('#cardbadge').classList.add('hide'); const ic = $('#cardicon'); ic.textContent = o.icon; ic.classList.remove('hide');
    $('#cardt').textContent = o.title; $('#cards').textContent = o.skill; $('#cardk').textContent = o.know; $('#cardok').textContent = '收下！';
    $('#card').classList.remove('hide'); $('#cardok').onclick = () => { $('#card').classList.add('hide'); res(); };
  });
}
async function askNpcQ(n, q) {
  let first = true;
  for (;;) {
    await say(q.q, { noWait: true });
    const i = await choose(q.opts);
    if (i === q.ans) { SFX.ok(); burst(player.pos.x, 1.5, player.pos.z, ['#ffe28a', '#ffffff'], 30, 2, .8, -1); await say(n.ok);
      if (first && n.gain) { P.qa[n.gain.stat] += n.gain.per; if (n.gain.stat === 'hp') P.hp += n.gain.per; save(); SFX.gain(); dmgNum(player.pos.x, 2.1, player.pos.z, `${n.gain.label} +${n.gain.per}`, '#8fffc0', true); toast(`💪 答對了！${n.gain.label}永久 +${n.gain.per}`, 1800); }
      else if (first) { const x = Math.max(10, Math.round(NEED(P.lv) * 0.25)); gainXP(x); dmgNum(player.pos.x, 2, player.pos.z, '+' + x + ' EXP', '#ffe28a', true); }
      await say(q.why); return; }
    SFX.bad(); first = false; await say(n.no); await say(q.why);
  }
}
async function npcTalk(n) {
  if (n.practice) return practiceTalk(n);
  if (n.topics) return topicTalk(n);
  const a = NPCA[n.id];
  for (const dx of [1.2, -1.2]) if (free(n.pos[0] + dx, n.pos[1])) { player.pos.set(n.pos[0] + dx, 0, n.pos[1]); break; }
  player.faceTo(a); a.faceTo(player); camCut(player, a); await sleep(550);
  if (await gearTalk(n, a)) return;
  if (n.id === 'nurse' && P.hp < ST.hp()) {   // 護理師阿姨：幫你包紮，體力全滿
    await say('n-heal'); P.hp = ST.hp(); SFX.gain(); burst(player.pos.x, 1, player.pos.z, ['#8fffc0', '#ffffff', '#ff9ad5'], 50, 2, 1, -1); dmgNum(player.pos.x, 2, player.pos.z, '體力全滿！', '#8fffc0', true);
    if (P.items[n.id]) { hideDlg(); a.dir = 'down'; camExplore(); state = 'explore'; return; } }
  if (P.items[n.id]) { await say(n.done); hideDlg(); a.dir = 'down'; camExplore(); state = 'explore'; return; }
  await runLines(n.intro, player);
  for (const q of n.quiz) await askNpcQ(n, q);
  await say(n.end); P.items[n.id] = 1; save(); hideDlg();
  await showCard({ icon: n.reward.icon, title: `獲得「${n.reward.name}」`, skill: n.reward.desc, know: `📘 ${ROLE[n.id].name.replace(/\(.*\)/, '')}的問答全部完成！把學到的校園安全知識，也分享給家人和朋友吧。` });
  const left = NPCS.filter(x => !x.practice && !P.items[x.id]).length;
  hideDlg(); a.dir = 'down'; camExplore(); state = 'explore';
  toast(left ? `校園裡還有 ${left} 位角色等你去聊聊` : '所有角色的問答都完成了！', 2600);
}
// ---------- 反毒小博士：練習大決戰題庫 ----------
const PQ = { pool: [] }, PQ_TAG = { '基本': '反毒常識', '新興': '新興毒品', '拒絕': '拒絕方法' };
const pracXP = () => Math.round(3 * (4 + 1.5 * P.lv) * 1.2);   // 約等於打倒 3 隻同等級的小怪
async function practiceTalk(n) {
  const a = NPCA[n.id];
  for (const dx of [1.2, -1.2]) if (free(n.pos[0] + dx, n.pos[1])) { player.pos.set(n.pos[0] + dx, 0, n.pos[1]); break; }
  player.faceTo(a); a.faceTo(player); camCut(player, a); await sleep(550);
  const pr = P.prac || (P.prac = { n: 0, win: 0 });
  if (!pr.n) { await say('Q-01'); await say('Q-02'); }
  for (;;) {
    await say('Q-03', { noWait: true });
    if (await choose([`📝 挑戰 3 題（全對 +${pracXP()} EXP）`, '下次再來'], null, true)) { await say('Q-bye'); break; }
    pr.n++; let ok = 0;
    for (let k = 0; k < 3; k++) {
      if (!PQ.pool.length) PQ.pool = RAID_QUIZ.map((_, i) => i).sort(() => Math.random() - 0.5);
      const q = RAID_QUIZ[PQ.pool.pop()];
      LINE.__pq = { id: '__pq', role: 'drq', text: `第 ${k + 1} 題【${PQ_TAG[q.c] || '反毒'}】${q.q}` };
      await say('__pq', { noWait: true });
      const i = await choose(q.o);
      LINE.__pw = { id: '__pw', role: 'drq', text: (i === 0 ? '答對了！' : '答錯了，正確答案是「' + q.o[0] + '」。') + q.e };
      if (i === 0) { ok++; SFX.ok(); burst(player.pos.x, 1.5, player.pos.z, ['#c84dff', '#ffe28a', '#ffffff'], 30, 2, .8, -1); dmgNum(player.pos.x, 2.1, player.pos.z, `✔ ${ok} / 3`, '#ffe28a', true); await say('__pw'); }
      else { SFX.bad(); await say('__pw'); break; }
    }
    if (ok === 3) { pr.win++; const x = pracXP(); await say('Q-ok'); gainXP(x); SFX.gain(); burst(player.pos.x, 1.2, player.pos.z, ['#ffe28a', '#ffffff', '#c84dff'], 70, 2.6, 1, -1);
      dmgNum(player.pos.x, 2.2, player.pos.z, `+${x} EXP`, '#ffe28a', true); toast(`📝 三題全對！獲得 ${x} 經驗值`, 2200); }
    else await say('Q-no');
    save();
  }
  hideDlg(); a.dir = 'down'; camExplore(); state = 'explore';
}
async function topicTalk(n) {
  const a = NPCA[n.id];
  for (const dx of [1.2, -1.2]) if (free(n.pos[0] + dx, n.pos[1])) { player.pos.set(n.pos[0] + dx, 0, n.pos[1]); break; }
  player.faceTo(a); a.faceTo(player); camCut(player, a); await sleep(550);
  if (await gearTalk(n, a)) return;
  const dn = P.topics[n.id] || (P.topics[n.id] = []);
  if (dn.length >= n.topics.length) { await say(n.done); hideDlg(); a.dir = 'down'; camExplore(); state = 'explore'; return; }
  if (!dn.length) await say(n.intro[0]);
  for (;;) {
    const left = n.topics.map((x, i) => i).filter(i => !dn.includes(i)); if (!left.length) break;
    await say(n.intro[1], { noWait: true });
    const opts = left.map(i => '💬 ' + n.topics[i].t).concat(['👋 下次再聊']);
    const pick = await choose(opts, `${n.kind}話題・答對可以永久增加${n.gain.label}（還剩 ${left.length} 個話題）`, true);
    if (pick === opts.length - 1) break;
    const tp = n.topics[left[pick]];
    await runLines(tp.talk, player); await askNpcQ(n, tp);
    dn.push(left[pick]); save();
  }
  hideDlg();
  if (dn.length >= n.topics.length && !P.items[n.id]) {
    await say(n.end); P.items[n.id] = 1; P.qa[n.reward.stat] += n.reward.val; if (n.reward.stat === 'hp') P.hp += n.reward.val; save(); hideDlg();
    await showCard({ icon: n.reward.icon, title: `獲得「${n.reward.name}」`, skill: n.reward.desc, know: `📘 ${n.kind}的三個話題都聊完了！把學到的方法分享給家人和朋友吧。` });
  }
  hideDlg(); a.dir = 'down'; camExplore(); state = 'explore';
}
async function midStory() {
  hideDlg(); camCut(player, player); cam.wantO.set(0, 3.8, 8.5);
  tweenU('danger', 0.55, 1200); await say('mid-01');
  showSpirits(true, player); shake = 0.4; SFX.bossIn();
  await say('mid-02'); await say('mid-03'); await say('mid-04'); await say('mid-05');
  hideDlg(); showSpirits(false); await tweenU('danger', 0, 900);
}
async function reviewQuiz() {
  const pool = [...NPCS.filter(n => !n.practice).flatMap(n => n.quiz || n.topics), ...EVENTS.flatMap(e => e.quizzes)].sort(() => Math.random() - 0.5).slice(0, 5);
  let score = 0, k = 0;
  for (const q of pool) {
    k++; toast(`大複習 第 ${k} / 5 題`, 1400);
    await say(q.q, { noWait: true });
    const i = await choose(q.opts);
    if (i === q.ans) { score++; SFX.ok(); burst(player.pos.x, 1.5, player.pos.z, ['#ffe28a', '#ffffff'], 30, 2, .8, -1); toast('⭕ 答對了！', 1200); await sleep(900); }
    else { SFX.bad(); toast('正確答案：' + q.opts[q.ans], 3000); await sleep(2400); }
  }
  hideDlg(); return score;
}
async function endingOrHint() {
  clearEnemies(true);
  player.pos.set(13.5, 0, 13.7); player.faceTo(teacher); teacher.faceTo(player); camCut(player, teacher); await sleep(600);
  if (!allDone()) { await say('ed-00'); hideDlg(); camExplore(); state = 'explore'; return; }
  markers.end.g.visible = false;
  await say('ed-01'); await say('ed-02');
  showSpirits(true, player); await say('ed-03'); await say('ed-04');
  devil.visible = false; devil.halo.visible = false; devilLight.intensity = 0; for (let i = 0; i < 3; i++) setTimeout(() => burst(devil.pos.x, 1.3, devil.pos.z, ['#9b5bff', '#3a1060', '#ff4d6d'], 70, 2, 1.4, 0), i * 250);
  await say('ed-05');
  const pr = NPCA.principal; burst(pr.pos.x, 1, pr.pos.z, ['#ffffff'], 20, 1, .5, 0); pr.pos.set(12.2, 0, 12.9); pr.faceTo(player); burst(12.2, 1, 12.9, ['#ffe28a', '#ffffff'], 40, 1.6, .8, 0);
  await say('pr-e1'); await say('rv-01');
  const score = await reviewQuiz();
  await say('rv-02'); await say('ed-06'); await say('ed-06b');
  angel.visible = false; angel.halo.visible = false; angelLight.intensity = 0;
  for (let i = 0; i < 8; i++) setTimeout(() => { burst(13.5 + (Math.random() - .5) * 8, 4 + Math.random() * 2, 12 + (Math.random() - .5) * 4, ['#ff5fa2', '#ffd23f', '#5ad1ff', '#8fffc0', '#ffffff'], 110, 3.2, 2, -2); tone(200 + Math.random() * 200, 0.4, 'sawtooth', 0.03, 60); }, i * 450);
  SFX.badge(); await say('ed-07'); await say('pr-e2'); await say('ed-08'); hideDlg();
  $('#certmsg').textContent = `恭喜你擊退 ${EVENTS.length} 個魔王，學會拒絕毒品、阻止霸凌與惡意行為、遵守交通與法律、守護身體界線與網路安全！`;
  const bd = $('#certbd'); bd.innerHTML = ''; for (const ev of EVENTS) bd.appendChild(drawBadge(ev.badgeColor));
  $('#certscore').textContent = `${CL().icon} ${CL().name}　·　大複習答對 ${score} / 5 題　·　收集角色禮物 ${NPCS.filter(n => !n.practice && P.items[n.id]).length} / ${NPCS.filter(n => !n.practice).length}`;
  $('#certdate').textContent = `最終等級 Lv ${P.lv}　·　` + new Date().toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' });
  $('#cert').classList.remove('hide'); state = 'end';
}
$('#again').onclick = () => {
  for (const k in done) delete done[k]; for (const k in prog) delete prog[k];
  Object.assign(P, { lv: 1, xp: 0, bp: 0, bm: 0, seen: {}, items: {}, gear: {}, qa: { atk: 0, mag: 0, hp: 0 }, topics: {}, mid: 0, up: 0 }); const pr = NPCA.principal; pr.pos.set(10.6, 0, 10.0); P.hp = ST.hp(); P.mp = ST.mp(); save();
  $('#cert').classList.add('hide'); refreshHUD(); camExplore(); player.pos.set(15.2, 0, 13.6); state = 'explore'; spawnT = 2;
};

// ================= 開始 =================
const PB = drawHuman(PAL.me_b, 'down', 0), PG = drawHuman(PAL.me_g, 'down', 0);
$('#pb').getContext('2d').drawImage(PB, 0, 0); $('#pg').getContext('2d').drawImage(PG, 0, 0);
function buildClubs() {
  const grid = $('#clubgrid'); grid.innerHTML = '';
  const bar = v => `<i style="width:${Math.round(Math.min(1, v / 1.25) * 100)}%"></i>`;
  for (const [k, C] of Object.entries(CLASSES)) {
    const b = document.createElement('button'); b.className = 'btn club';
    const cv = drawHuman(playerPal(gender, k), 'down', 0);
    b.innerHTML = `<div class="pv"></div><div><div class="nm">${C.icon} ${C.name}</div><div class="cb">${C.club}</div>
      <div class="sk">⚔ <b>${C.pn}</b>：${C.pd}<br>✨ <b>${C.mn}</b>：${C.md}</div>
      <div class="role ${C.role}">${C.role === 'boss' ? '🎯 擅長打魔王，清小怪比較慢' : '🌀 擅長清小怪，打魔王比較慢'}</div>
      <div class="st"><span>清小怪</span>${bar(C.mobBar)}<span>打魔王</span>${bar(C.bossBar)}<span>體力</span>${bar(C.hp)}<span>速度</span>${bar(C.spd)}</div></div>`;
    const pv = b.querySelector('.pv'); pv.appendChild(cv);
    // 社團立繪（avatars/club_{b|g}_{社團}.webp）；載入失敗就保留像素小人
    const im = new Image(); im.className = 'clubimg'; im.alt = '';
    im.onload = () => { cv.remove(); pv.appendChild(im); };
    im.src = `avatars/club_${gender === 'g' ? 'g' : 'b'}_${k}.webp`;
    if (P.cls === k) b.classList.add('cur');
    b.onclick = e => { e.stopPropagation(); if (performance.now() - clubsShownAt < 900) return; ac(); SFX.sel(); startGame(k); };
    grid.appendChild(b);
  }
}
let clubsShownAt = 0;
document.querySelectorAll('#pick .btn').forEach(b => b.onclick = e => {
  e.stopPropagation(); ac(); SFX.sel(); gender = b.dataset.g;
  $('#title').classList.add('hide'); buildClubs();
  const cl = $('#clubs'); clubsShownAt = performance.now();
  cl.classList.remove('hide'); cl.classList.add('locked'); setTimeout(() => cl.classList.remove('locked'), 900);
});
$('#clubBack').onclick = () => { $('#clubs').classList.add('hide'); $('#title').classList.remove('hide'); };
let started = false;
async function startGame(cls) {
  if (started) return; started = true;
  if (P.cls && P.cls !== cls) toast('換社團囉！等級和進度都保留', 2000);
  P.cls = cls; save(); const C = CL();
  if (matchMedia('(pointer: coarse)').matches) document.body.classList.add('touch');
  const mid = gender === 'b' ? 'me_b' : 'me_g'; PAL[mid] = playerPal(gender, cls);
  player = makeHuman(mid, 15.2, 13.6); player.dir = 'side'; player.flip = true; setupHeld();
  P.hp = ST.hp(); P.mp = ST.mp();
  $('#bAtk').innerHTML = `⚔<small>${C.pn}</small>`; $('#bMag').innerHTML = `${C.icon}<small>${C.mn}</small>`;
  $('#keyhint').textContent = `方向鍵 移動　Z ${C.pn}　X ${C.mn}　空白鍵 對話　🎮 搖桿：A ${C.pn}　B ${C.mn}　Y 對話`;
  $('#sCls').textContent = C.icon + ' ' + C.name;
  await fadeTo(1); $('#clubs').classList.add('hide'); $('#hud').classList.remove('hide'); $('#acts').classList.remove('hide'); $('#keyhint').classList.remove('hide'); refreshHUD();
  cam.target.set(14.3, 0.7, 13.4); cam.off.copy(OFF_CUT); camCut(player, teacher); MUS.scene = 'story';
  await fadeTo(0);
  state = 'cut';
  const fresh = P.lv === 1 && P.xp === 0 && !EVENTS.some(ev => done[ev.id]);
  if (fresh) { await say('op-01'); await say('op-02'); await say('op-03'); showSpirits(true, player); await say('op-04'); await say('op-05'); await say('op-08'); await say('op-09'); await say('op-07'); showSpirits(false); await say('op-10'); await say('op-11'); await say('op-06'); hideDlg();
    toast(document.body.classList.contains('touch') ? `左手拖曳移動，右下角 ⚔ ${C.pn}、${C.icon} ${C.mn}` : `方向鍵移動，Z ${C.pn}，X ${C.mn}，靠近人物按「空白鍵」對話；搖桿：A ${C.pn}、B ${C.mn}、Y 對話`, 4200); }
  else toast(`歡迎回來，${C.name}！目前 Lv ${P.lv}`, 2400);
  camExplore(); state = 'explore';
}

// ---------- 選單導覽（鍵盤／搖桿）----------
let uiIdx = 0, uiKey = '', uiAt = 0;
function uiItems() {
  const vis = s => { const el = $(s); return el && !el.classList.contains('hide') ? el : null; };
  let c;
  if ((c = vis('#result'))) return { items: $('#rok').classList.contains('hide') ? [] : [$('#rok')], cols: 1 };
  if ((c = vis('#bq'))) return { items: [...c.querySelectorAll('.btn')].filter(b => !b.disabled && !b.classList.contains('hide')), cols: 1 };
  if ((c = vis('#choices'))) return { items: [...c.querySelectorAll('.btn')], cols: 1 };
  if ((c = vis('#lvup'))) return { items: [...c.querySelectorAll('.btn')], cols: 2 };
  if ((c = vis('#card'))) return { items: [$('#cardok')], cols: 1 };
  if ((c = vis('#cert'))) return { items: [$('#again')], cols: 1 };
  if ((c = vis('#voice'))) return { items: [...c.querySelectorAll('.btn')], cols: 2 };
  if ((c = vis('#clubs'))) { if (c.classList.contains('locked')) return { items: [], cols: 1 };
    const cols = getComputedStyle($('#clubgrid')).gridTemplateColumns.split(' ').length; return { items: [...c.querySelectorAll('#clubgrid .club'), $('#clubBack')], cols }; }
  if ((c = vis('#title')) && !$('#pick').classList.contains('hide')) return { items: [...c.querySelectorAll('#pick .btn')], cols: 2 };
  return null;
}
function uiSync() {
  const u = uiItems(), key = u && u.items.length ? u.items.map(b => b.textContent).join('|') : '';
  if (key !== uiKey) { uiKey = key; uiIdx = 0; P.zLock = true; uiAt = performance.now(); }
  document.querySelectorAll('.btn.focus').forEach(b => { if (!u || u.items[uiIdx] !== b || inputMode === 'pointer') b.classList.remove('focus'); });
  if (u && u.items.length && inputMode !== 'pointer') { const b = u.items[Math.min(uiIdx, u.items.length - 1)]; if (b && !b.classList.contains('focus')) { b.classList.add('focus'); b.scrollIntoView({ block: 'nearest' }); } }
  return u && u.items.length ? u : null;
}
function uiNav(dir) {
  const u = uiSync(); if (!u) return false;
  const n = u.items.length, c = u.cols;
  if (dir === 'left') uiIdx = (uiIdx - 1 + n) % n;
  else if (dir === 'right') uiIdx = (uiIdx + 1) % n;
  else if (dir === 'up') uiIdx = c === 1 ? (uiIdx - 1 + n) % n : Math.max(0, uiIdx - c);
  else if (dir === 'down') uiIdx = c === 1 ? (uiIdx + 1) % n : Math.min(n - 1, uiIdx + c);
  SFX.blip(); uiSync(); return true;
}
function uiConfirm() {
  const u = uiSync(); if (!u) return false;
  if (performance.now() - uiAt < 600) return true;
  const b = u.items[Math.min(uiIdx, u.items.length - 1)]; P.zLock = true;
  if (b.onpointerdown) b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); else b.click();
  return true;
}
// ---------- 遊戲搖桿（Xbox／藍牙搖桿，標準按鍵配置）----------
let padWarned = false;
addEventListener('gamepadconnected', e => { toast('🎮 已連接搖桿！左搖桿或十字鍵移動，A 物攻，B 魔攻，Y 對話／確定', 3500); });
function pollPad(dt) {
  let gps = [];
  try { gps = navigator.getGamepads ? navigator.getGamepads() : []; } catch (e) { if (!padWarned) { padWarned = true; console.warn('這個頁面不允許使用搖桿'); } return; }
  let g = null; for (const x of gps) if (x && x.connected) { g = x; break; }
  if (!g) { pad.mx = pad.mz = 0; pad.atk = pad.mag = false; return; }
  const bt = i => !!(g.buttons[i] && g.buttons[i].pressed);
  let ax = g.axes[0] || 0, ay = g.axes[1] || 0; if (Math.hypot(ax, ay) < 0.25) ax = ay = 0;
  const dx = (bt(15) ? 1 : 0) - (bt(14) ? 1 : 0), dy = (bt(13) ? 1 : 0) - (bt(12) ? 1 : 0); if (dx || dy) { ax = dx; ay = dy; }
  pad.mx = ax; pad.mz = ay;
  // A＝物攻　B／X＝魔攻　Y＝對話／確定（Start 也可確定）；標題與選社團畫面 A 也能確定
  const A = bt(0), B = bt(1) || bt(2), Y = bt(3), S = bt(9);
  if (A || B || Y || S || ax || ay) { inputMode = 'pad'; document.body.classList.add('keys'); }
  if ((Y && !pad.prev.Y) || (S && !pad.prev.S) || (A && !pad.prev.A && state === 'title')) onOK();
  pad.atk = A; pad.mag = B;
  const dir = Math.max(Math.abs(ax), Math.abs(ay)) > 0.6 ? (Math.abs(ax) > Math.abs(ay) ? (ax > 0 ? 'right' : 'left') : (ay > 0 ? 'down' : 'up')) : null;
  if (dir && uiItems() && uiItems().items.length) { if (dir !== pad.prev.dir) { pad.navT = 0.35; uiNav(dir); } else { pad.navT -= dt; if (pad.navT <= 0) { pad.navT = 0.16; uiNav(dir); } } }
  pad.prev = { A, B, Y, S, dir };
}
addEventListener('pointerdown', () => { inputMode = 'pointer'; uiSync(); }, true);

// ================= 主迴圈 =================
const clock = new THREE.Clock(); let T0 = 0, uiN = 0;
function loop() {
  const rawDt = clock.getDelta(); let dt = Math.min(0.05, rawDt); gfxMonitor(rawDt, state === 'explore' || state === 'battle'); hitStopCd -= dt; if (hitStop > 0) { hitStop -= dt; dt *= 0.12; } T0 += dt;
  pollPad(dt); if ((++uiN % 3) === 0 || inputMode === 'pad') uiSync(); if (state === 'explore') MUS.scene = null; musAuto(dt);
  if (state === 'title') { cam.wantT.set(18 + Math.sin(T0 * 0.15) * 7, 0, 15 + Math.cos(T0 * 0.12) * 4); cam.wantO.set(Math.sin(T0 * .1) * 3, 9.5, 12); }
  if ((state === 'explore' || state === 'battle') && P.alive) { updatePlayer(dt); updateCombat(dt); }
  if (RAGEFX.length || +$('#ragev').style.opacity) updRage(dt);
  if (state === 'explore' && P.up > 0) openLevelUp();
  for (const a of [teacher, uncle, hao, yun, kai, yu, devil, angel, player]) if (a) a.update(dt);
  for (const k in ACT) ACT[k].update(dt);
  for (const e of enemies) e.a.update(dt);
  for (const k in NPCA) NPCA[k].update(dt);
  updateFx(dt); updateArena(dt);
  if (player && player.dizzy) player.mesh.rotation.z = Math.sin(T0 * 6) * 0.12; else if (player) player.mesh.rotation.z = 0;
  if (player) { if (player.kickT > 0) { player.kickT -= dt; player.mesh.rotation.z = (player.flip ? 1 : -1) * 0.28; }
    if (player.spinT > 0) { player.spinT -= dt; player.mesh.rotation.y = (1 - player.spinT / 0.34) * Math.PI * 4; } else player.mesh.rotation.y = 0;
    if (P.downed) { player.mesh.rotation.z = (player.flip ? -1 : 1) * 1.35; player.mesh.position.y = 0.05; }
    if (P.victory) { player.mesh.position.y = Math.abs(Math.sin(T0 * 7)) * 0.38; if (Math.random() < 0.15) burst(player.pos.x, 1.6, player.pos.z, ['#ffe28a', '#ffffff'], 4, 1.2, 0.6, 0); } }
  updateHeld();
  if (player) { const tgt = player.model3d || player.mesh; tgt.visible = (P.inv > 0 && state !== 'cut') ? Math.floor(T0 * 20) % 2 === 0 : true; if (player.model3d) player.mesh.visible = false; }   // 受傷無敵時閃爍（有 3D 模型就閃 3D 模型）
  for (const a of [devil, angel]) if (a.root.visible) {   // 光暈跟著角色，放在身體正後方（離鏡頭較遠的一側）
    const by = a.mesh.position.y + 0.45; a.halo.visible = true; a.halo.position.set(a.pos.x, by, a.pos.z - 0.35); a.halo.scale.setScalar(1.75 + Math.sin(T0 * 2.4) * 0.1); a.halo.material.opacity = 0.8 + Math.sin(T0 * 2.4) * 0.12; }
  if (angel.root.visible) angelLight.position.set(angel.pos.x, 1.4, angel.pos.z - 1.0);
  if (devil.root.visible) { devilLight.position.set(devil.pos.x, 1.4, devil.pos.z - 1.0); devil.mesh.rotation.z = Math.sin(T0 * 2) * .08; }
  for (const k in markers) { const m = markers[k]; m.ex.position.y = 2.55 + Math.sin(T0 * 3) * 0.12; m.ring.scale.setScalar(1 + (T0 * 0.8 % 1) * 0.6); m.ring.material.opacity = 0.8 * (1 - T0 * 0.8 % 1); }
  for (const k in ITEMS) { const it = ITEMS[k]; if (k === 't1' && it.visible) it.position.y = 0.32 + Math.abs(Math.sin(T0 * 4)) * 0.12; else if (k !== 'e4' && it.visible) it.position.y = 1.15 + Math.sin(T0 * 3) * 0.06; }
  if (window.__flag) { const p = window.__flag.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, Math.sin(x * 5 + T0 * 4) * 0.06 * (x + 0.45)); } p.needsUpdate = true; }
  const dp = dust.geometry.attributes.position; for (let i = 0; i < dp.count; i++) { let y = dp.getY(i) + dt * 0.15; if (y > 4) y = 0; dp.setY(i, y); dp.setX(i, dp.getX(i) + Math.sin(T0 + i) * dt * 0.05); } dp.needsUpdate = true;
  for (let i = bursts.length - 1; i >= 0; i--) { const b = bursts[i]; b.t += dt; const p = b.pts.geometry.attributes.position; for (let j = 0; j < p.count; j++) { const v = b.v[j]; v[1] += b.grav * dt; p.setXYZ(j, p.getX(j) + v[0] * dt, p.getY(j) + v[1] * dt, p.getZ(j) + v[2] * dt); v[0] *= 0.985; v[2] *= 0.985; } p.needsUpdate = true; b.pts.material.opacity = Math.max(0, 1 - b.t / b.life); if (b.t > b.life) { scene.remove(b.pts); b.pts.geometry.dispose(); bursts.splice(i, 1); } }
  LAMPS.forEach((l, i) => l.material.emissiveIntensity = 2.2 + Math.sin(T0 * 2 + i) * 0.2);
  updateCam(dt, state === 'cut' || state === 'end');
  if (shake > 0) { shake -= dt; camera.position.x += (Math.random() - .5) * shake * 0.6; camera.position.y += (Math.random() - .5) * shake * 0.6; }
  matComp.uniforms.time.value = T0;
  document.body.classList.toggle('cut', state === 'cut' || state === 'end' || state === 'title'); document.body.classList.toggle('battle', state === 'battle');
  placePrompt(); drawMini(T0); if (player) updStats();
  { const f = player ? player.pos : cam.target; LIGHTS.update(dt, f.x, f.z);
    if (!ARENA) { const sx = Math.round(cam.target.x / 4) * 4, sz = Math.round(cam.target.z / 4) * 4; if (sun.target.position.x !== sx || sun.target.position.z !== sz) { sun.target.position.set(sx, 0, sz); sun.position.set(sx - 32, 20, sz); } } }   // 陰影範圍跟著鏡頭走
  renderFrame();
}
// 主迴圈防護：任何單一錯誤都不會讓整個遊戲停住
let loopErrN = 0;
let lastF = 0;
function safeLoop(now) { requestAnimationFrame(safeLoop);
  if (now && now - lastF < 13) return; lastF = now || 0;   // 最多每秒 60 幀：120Hz 螢幕（iPad Pro）不用多算一倍
  try { loop(); } catch (err) { if (loopErrN++ < 5) console.error('[loop]', err); } }
(document.fonts ? Promise.race([document.fonts.ready, sleep(2500)]) : sleep(10)).then(() => {
  $('#loadmsg').textContent = P.lv > 1 ? `上次玩到 Lv ${P.lv}，選擇角色繼續冒險！` : '選擇你的角色，開始冒險！'; $('#pick').classList.remove('hide'); $('#bVoice2').classList.remove('hide'); $('#bGallery2').classList.remove('hide');
});
loadVoice();
gfxApply(GFX.tier, true);
safeLoop();
window.__r = renderer; window.__scene = scene; window.__game = { setupHeld, TR, STREET, showSpirits, bossMove, spawnEnemy, CLASSES, startGame, NPCS, NPCA, npcTalk, inArena: () => !!ARENA, state: () => state, done, prog, P, EVENTS, startEvent, activeTargets, player: () => player, tryAdvance, enemies, gainXP, doAttack, doMagic, boss: () => boss, ST, free, atlasOf, spiritAtlas, drawMonster, blocked, minimapPaint, TOPIC_NPCS, ACT, setupScene };
