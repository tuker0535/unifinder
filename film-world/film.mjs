// UniFinder promo, 62 s. render(t) draws any moment from t alone, so the pictures can be made in any order. 120 BPM: a beat is 0.5 s, a bar is 2 s.
import { grad } from '/source/grad.mjs';
const J = async f => (await fetch(f)).json(), [D, LAND, LOGO, GI, AI, TAPS] = await Promise.all([J('points.json'), J('land.json'), fetch('/source/logo-for-white.svg').then(r => r.text()), J('plates/glass/info.json'), J('plates/afford/info.json'), J('plates/phone/taps.json')]);
const $ = i => document.getElementById(i), BLUE = '#1F5BFF', NAVY = '#0A1A3F', WHITE = '#FFFFFF', NIGHT = '#02040B', W = 1920, H = 1080, S = devicePixelRatio || 1, RD = Math.PI / 180;
const cv = $('cv'), c = cv.getContext('2d'); cv.width = W * S; cv.height = H * S;
const nf = new Intl.NumberFormat('en-US'), cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), p = (t, a, b) => cl((t - a) / (b - a)), mix = (a, b, q) => a + (b - a) * q;
const bez = (x1, y1, x2, y2) => x => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1, m = x; for (let i = 0; i < 26; i++) { m = (lo + hi) / 2; const v = 3 * m * (1 - m) ** 2 * x1 + 3 * m * m * (1 - m) * x2 + m ** 3; v < x ? lo = m : hi = m; } return 3 * m * (1 - m) ** 2 * y1 + 3 * m * m * (1 - m) * y2 + m ** 3; };
const E = bez(.66, 0, .16, 1), O = bez(.16, 1, .3, 1), I = bez(.7, 0, .84, 0), G = bez(.45, 0, .2, 1), back = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), col = (a, b, q) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(mix(v, B[i], q))).join()})`; };

// the mark ----------------------------------------------------------------------------------------------------------------
const GL = { R: 148, ring: 44, hw: 58, len: 100, fl: 13, tilt: -12, a: 200, b: 75, th: 10, bw: 108, slit: 12, gap: 14, cord: 12, ox: 40, hang: 66, tw: 36, tn: 20, thh: 56, btn: 15, rb: 10, c1: 10, c2: 16 }, gg = grad(GL), BX = gg.box, SL = Object.fromEntries(['lens', 'board', 'base', 'cordTop', 'cordHang', 'button', 'tuft'].map(k => [k, new Path2D(gg[k])])), RI = GL.R - GL.ring;
const ONWHITE = { lens: BLUE, hat: NAVY, top: BLUE, hang: BLUE }, ONNIGHT = { lens: WHITE, hat: WHITE, top: BLUE, hang: WHITE }, cmix = (a, b, q) => Object.fromEntries(Object.keys(a).map(k => [k, col(a[k], b[k], q)]));
// draw: how much of the ring is there; hat: how far the cap still is above the ring (0 = on it)
function mark(x, y, s, m, { al = 1, draw = 1, hat = 0, rot = 0 } = {}) { c.save(); c.globalAlpha *= al; c.translate(x, y); c.scale(s, s);
  if (draw > 0) { c.save(); c.fillStyle = m.lens; if (draw < 1) { const a = Math.min(1, draw / .72), h = p(draw, .66, 1); c.save(); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, GL.R + .5, -Math.PI * .75, -Math.PI * .75 + a * Math.PI * 2); c.closePath(); c.clip(); c.fill(SL.lens, 'evenodd'); c.restore(); if (h > 0) { c.save(); c.rotate(Math.PI / 4); c.beginPath(); c.rect(GL.R - 12, -90, 12 + (GL.len + 30) * h, 180); c.clip(); c.rotate(-Math.PI / 4); c.fill(SL.lens, 'evenodd'); c.restore(); } } else c.fill(SL.lens, 'evenodd'); c.restore(); }
  if (hat < 1) { c.save(); c.translate(-hat * 60, -hat * 760); c.rotate(rot); c.globalAlpha *= 1 - p(hat, .7, 1); for (const [k, f] of [['base', m.hat], ['cordHang', m.hang], ['tuft', m.hang], ['board', m.hat], ['cordTop', m.top], ['button', m.top]]) { c.fillStyle = f; c.fill(SL[k], 'evenodd'); } c.restore(); } c.restore(); }
const LET = [...new DOMParser().parseFromString(LOGO, 'image/svg+xml').querySelectorAll('#Uni path,#Finder path')].map(e => ({ d: new Path2D(e.getAttribute('d')), f: e.getAttribute('fill') }));
const LK = 1.3, LX = (W - 1087.96 * LK) / 2, LY = (H - 272 * LK) / 2, MK = 272 / (BX[3] - BX[1]), lockPose = dy => ({ x: LX - BX[0] * MK * LK, y: LY + dy - BX[1] * MK * LK, s: MK * LK });
const SOLO = { x: W / 2 - 20, y: 610, s: 1.75 };
function letters(t, t0, dy, gone = 0) { LET.forEach((l, i) => { const q = O(p(t, t0 + i * .04, t0 + i * .04 + .85)); if (q <= 0) return; c.save(); c.globalAlpha = q * (1 - gone); c.translate(LX - (1 - q) * 100, LY + dy); c.scale(LK, LK); c.fillStyle = l.f; c.fill(l.d, 'evenodd'); c.restore(); }); }

// the globe: every university is one light --------------------------------------------------------------------------------
const PT = D.p.map(([la, lo, st], i) => { const h = Math.abs(Math.sin(i * 12.9898 + la * 78.233) * 43758.5453) % 1, C = Math.cos(la * RD); return { x: C * Math.cos(lo * RD), y: C * Math.sin(lo * RD), z: Math.sin(la * RD), r: .75 + Math.min(st, 420) / 210, h }; }), LV = LAND.map(R => { const o = []; for (let i = 0; i < R.length - 1; i++) { const [a, b] = R[i], [e, f] = R[i + 1], n = Math.max(1, Math.ceil(Math.hypot(e - a, f - b) / 4)); for (let j = 0; j < n; j++) { const lo = mix(a, e, j / n) * RD, la = mix(b, f, j / n) * RD; o.push([Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)]); } } return o; });
const glow = (() => { const a = document.createElement('canvas'); a.width = a.height = 64; const g = a.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.16, 'rgba(196,216,255,.95)'); r.addColorStop(.36, 'rgba(84,136,255,.42)'); r.addColorStop(1, 'rgba(31,91,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return a; })();
function globe(X, Y, R, lon, lat, lit, al = 1, rim = 1) { if (al <= 0) return; const cl0 = Math.cos(lon * RD), sl = Math.sin(lon * RD), ct = Math.cos(lat * RD), st = Math.sin(lat * RD), pr = v => { const a = v[0] * cl0 + v[1] * sl, y = -v[0] * sl + v[1] * cl0; return [y, v[2] * ct - a * st, a * ct + v[2] * st]; };
  c.save(); c.globalAlpha = al; if (rim > 0) { const g = c.createRadialGradient(X, Y, R * .985, X, Y, R * 1.16); g.addColorStop(0, `rgba(92,146,255,${.62 * rim})`); g.addColorStop(.16, `rgba(48,104,255,${.27 * rim})`); g.addColorStop(1, 'rgba(31,91,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(X, Y, R * 1.16, 0, 7); c.fill(); }
  const s = c.createRadialGradient(X, Y - R * .62, R * .1, X, Y, R); s.addColorStop(0, '#0C1C4A'); s.addColorStop(.6, '#071230'); s.addColorStop(1, '#040A1D'); c.fillStyle = s; c.beginPath(); c.arc(X, Y, R, 0, 7); c.fill(); c.save(); c.beginPath(); c.arc(X, Y, R, 0, 7); c.clip();
  const coast = new Path2D(), soil = new Path2D(); for (const P of LV) { const q = P.map(pr), n = q.length; let s = q.findIndex((a, i) => a[2] > 0 && q[(i + n - 1) % n][2] <= 0); if (s < 0) { if (q[0][2] <= 0) continue; q.forEach((a, i) => { soil[i ? 'lineTo' : 'moveTo'](X + a[0] * R, Y - a[1] * R); coast[i ? 'lineTo' : 'moveTo'](X + a[0] * R, Y - a[1] * R); }); soil.closePath(); coast.closePath(); continue; } const cut = (a, b) => { const k = a[2] / (a[2] - b[2]), x = mix(a[0], b[0], k), y = mix(a[1], b[1], k), l = Math.hypot(x, y) || 1; return [x / l, y / l]; }; let first = 1, end = null, A0 = null; const arc = (u, v) => { let a = Math.atan2(u[1], u[0]), d = Math.atan2(v[1], v[0]) - a; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; for (let j = 1; j <= 24; j++) soil.lineTo(X + Math.cos(a + d * j / 24) * R, Y - Math.sin(a + d * j / 24) * R); }; for (let j = 0; j < n; j++) { const i = (s + j) % n, a = q[i], b = q[(i + 1) % n], z = q[(i + n - 1) % n]; if (a[2] <= 0) continue; if (z[2] <= 0) { const e = cut(z, a); if (first) { soil.moveTo(X + e[0] * R, Y - e[1] * R); A0 = e; first = 0; } else arc(end, e); coast.moveTo(X + e[0] * R, Y - e[1] * R); } soil.lineTo(X + a[0] * R, Y - a[1] * R); coast.lineTo(X + a[0] * R, Y - a[1] * R); if (b[2] <= 0) { end = cut(a, b); soil.lineTo(X + end[0] * R, Y - end[1] * R); coast.lineTo(X + end[0] * R, Y - end[1] * R); } } if (end && A0) arc(end, A0); soil.closePath(); } c.fillStyle = 'rgba(70,116,232,.19)'; c.fill(soil); c.strokeStyle = 'rgba(130,168,255,.30)'; c.lineWidth = Math.max(.7, R / 900); c.stroke(coast);
  c.globalCompositeOperation = 'lighter'; const k = Math.max(1.35, 1.2 + R / 560); let n = 0; for (const u of PT) { const q = lit(u); if (q <= 0) continue; n++; const v = pr([u.x, u.y, u.z]); if (v[2] < .02) continue; const x = X + v[0] * R, y = Y - v[1] * R; if (y > H + 20 || y < -20 || x < -20 || x > W + 20) continue; const e = Math.min(1, v[2] * 3), r = u.r * k * (1 + 2.2 * (q < 1 ? Math.sin(q * Math.PI) : 0)); c.globalAlpha = al * e * Math.min(1, q * 3) * .7; c.drawImage(glow, x - r * 1.7, y - r * 1.7, r * 3.4, r * 3.4); }
  c.restore(); c.restore(); return n; }

// pictures of the real site ------------------------------------------------------------------------------------------------
const BM = new Map(); const pic = f => { let q = BM.get(f); if (q) { BM.delete(f); BM.set(f, q); } else { q = fetch('plates/' + f + '.jpg').then(r => { if (!r.ok) throw Error(f); return r.blob(); }).then(b => createImageBitmap(b)); BM.set(f, q); if (BM.size > 12) for (const [k, v] of BM) { if (k == f || KEEP.has(k)) continue; BM.delete(k); v.then(b => b.close()).catch(() => { }); break; } } return q; }, KEEP = new Set(), four = i => String(i).padStart(4, '0');
async function put(el, f, crop) { const k = f + (crop || ''); if (el._f == k) return; const b = await pic(f), w = Math.round((el._w || el.offsetWidth || 1920) * S), h = Math.round((el._h || el.offsetHeight || 1080) * S), x = el.getContext('2d'); if (el.width != w || el.height != h) { el.width = w; el.height = h; } x.imageSmoothingQuality = 'high'; if (crop) { const [a, d, e] = crop, sw = e * b.width, sh = sw * h / w; x.drawImage(b, a * b.width, d * b.height, sw, sh, 0, 0, w, h); } else x.drawImage(b, 0, 0, w, h); el._f = k; }
async function parts(el, f, L) {
  if (el._f == f) return; const b = await pic(f), k = b.width / 1280, x = el.getContext('2d');
  el.width = Math.round(el._w * S); el.height = Math.round(el._h * S); x.imageSmoothingQuality = 'high';
  for (const [a, d, w, hh, X, Y, w2] of L) x.drawImage(b, a * k, d * k, w * k, hh * k, X * S, Y * S, w2 * S, hh * w2 / w * S);
  el._f = f;
}
let cardN = 0; async function card(el, L) {
  const id = ++cardN, B = await Promise.all(L.map(l => pic(l.f))); if (id != cardN) return;
  const w = 1680, h = 945, x = el.getContext('2d'); if (el.width != w * S) { el.width = w * S; el.height = h * S; }
  x.setTransform(S, 0, 0, S, 0, 0); x.clearRect(0, 0, w, h); x.imageSmoothingQuality = 'high';
  x.save(); x.beginPath(); x.roundRect(0, 0, w, h, 44); x.clip();
  L.forEach((l, i) => {
    x.save(); x.translate(l.x * w, l.y * h); x.scale(l.k, l.k); x.translate(-l.x * w, -l.y * h);
    if (l.q < 1) { x.beginPath(); x.arc(l.x * w, l.y * h, l.q * 1780, 0, 7); x.clip(); }
    x.drawImage(B[i], 0, 0, w, h); x.restore();
  });
  x.restore();
}
const frame = (n, t, t0, last) => `${n}/${four(cl(Math.round((t - t0) * 60), 0, last))}`;
const show = (e, on, css) => { e = typeof e == 'string' ? $(e) : e; e.style.visibility = on ? 'visible' : 'hidden'; if (on && css) Object.assign(e.style, css); return e; };

// type ---------------------------------------------------------------------------------------------------------------------
const TX = {}; function text(id, str, x, y, size, cls = '', mid = 0) { const e = document.createElement('div'); e.className = 't ' + cls; e.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;${mid ? 'width:1920px;text-align:center;left:0' : ''}`; e.innerHTML = str.split(' ').map((w, i, a) => `<span>${w}${i < a.length - 1 ? '&nbsp;' : ''}</span>`).join(''); document.body.append(e); TX[id] = { e, s: [...e.children], size }; return e; }
function say(id, t, a, b = 1e9, set) { const T = TX[id]; if (t < a || t > b + .4) { T.e.style.visibility = 'hidden'; return; } T.e.style.visibility = 'visible'; if (set != null) { if (!T.one) { T.e.innerHTML = '<span></span>'; T.s = [T.e.firstChild]; T.one = 1; } T.s[0].textContent = set; } const out = I(p(t, b, b + .35)); T.s.forEach((s, i) => { const q = O(p(t, a + i * .075, a + i * .075 + .85)); s.style.opacity = q * (1 - out); s.style.transform = `translateY(${(1 - q) * T.size * .4 - out * T.size * .25}px) scale(${mix(.97, 1, q)})`; const bl = (1 - q) * 12 + out * 9; s.style.filter = bl > .15 ? `blur(${bl}px)` : 'none'; }); }
text('one', 'One decision.', 0, 452, 168, 'w', 1);
text('cnt', '0', 0, 96, 270, 'w num', 1); text('opt', 'options.', 0, 372, 120, 'w', 1);
text('start', 'Where do you start?', 0, 210, 164, 'w', 1);
text('w1', 'The whole world.', 0, 372, 176, '', 1); text('w2', 'On one map.', 0, 560, 176, '', 1);
text('drag', 'Drag the glass.', 108, 104, 108); text('gn', '0', 100, 360, 250, 'num'); text('gl', 'universities within 150 km of', 114, 626, 46); text('g1', 'Osaka', 112, 686, 84); text('g2', 'Tokyo', 112, 686, 84); text('g3', 'Seoul', 112, 686, 84);
text('bud', 'Set your budget.', 0, 214, 168, '', 1);
text('q1', 'How far from home?', 0, 92, 124, '', 1); text('q3', 'What time is it there?', 0, 92, 124, '', 1);
text('c1', 'Look around', 108, 384, 132, 'w'); text('c2', 'before you go.', 108, 530, 132, 'w'); text('c3', 'The University of Tokyo', 104, 880, 84, 'w'); text('c4', 'Real campus, in 3D.', 108, 984, 40, 'w');
text('s1', 'Side by side.', 0, 106, 140, 'w', 1); text('s2', 'The best in green.', 0, 106, 140, 'w g', 1);
text('p1', 'Not sure yet?', 128, 456, 148); text('p2', 'Six short', 128, 380, 160); text('p3', 'questions.', 128, 550, 160); text('p4', 'Your best', 128, 380, 160); text('p5', 'match.', 128, 550, 160);
text('end', 'Find your place.', 0, 716, 92, '', 1); text('url', 'unifinder-web.pages.dev', 0, 852, 46, '', 1).style.cssText += ';color:#1F5BFF;font-weight:600;letter-spacing:-.02em'; text('crd', 'Photos: Wikimedia Commons. Maps: OpenStreetMap, OpenMapTiles, OpenFreeMap.', 0, 1016, 24, '', 1).style.cssText += ';color:#616C90;font-weight:500;letter-spacing:0';

// the grid at the end: [x, y, w, h] in columns and rows
const TILE = [['m', 0, 0, 2, 2, 'glass/0216', [.30, 0, .70], ''], ['n', 2, 0, 1, 1, '', 0, '<strong>38,703</strong><p>universities</p>'], ['l', 3, 0, 1, 1, '', 0, '<strong>216</strong><p>countries</p>'], ['m', 2, 1, 2, 1, 'campus/0170', [0, .1, 1], ''], ['m', 0, 2, 1, 1, 'ask-clock/0100', [.28, .12, .5], ''], ['m', 1, 2, 1, 1, 'afford/0095', [[104, 386, 348, 40, 34, 36, 338], [330, 440, 420, 95, 30, 108, 357], [104, 545, 412, 33, 34, 218, 338]], ''], ['m', 2, 2, 1, 1, 'compare/0179', [.728, .031, .258], ''], ['m', 3, 2, 1, 1, 'ask-home/0130', [.1, .0, .56], '']], CW = 417, RH = 284, GP = 24;
$('bento').innerHTML = TILE.map(([k, x, y, w, h, f, , t]) => `<div class="b ${k == 'm' ? '' : k}" style="left:${90 + x * (CW + GP)}px;top:${90 + y * (RH + GP)}px;width:${w * CW + (w - 1) * GP}px;height:${h * RH + (h - 1) * GP}px">${f ? '<canvas></canvas>' : ''}${t}</div>`).join('');
const BT = [...$('bento').children]; TILE.forEach((a, i) => { const cv = BT[i].querySelector('canvas'); if (cv) { cv._w = a[3] * CW + (a[3] - 1) * GP; cv._h = a[4] * RH + (a[4] - 1) * GP; } });
const win = $('win').firstChild, cmp = $('cmp').firstChild, full = $('full').firstChild, AC = $('card').firstChild, PC = [...$('phone').querySelectorAll('canvas')]; for (const e of [win, cmp, full]) { e._w = 1920; e._h = 1080; } PC.forEach(e => { e._w = 446; e._h = 919.5; });
const V0 = [452, 178, 768], MINI = [779.61, 243.09, 420.38, 273.59];

// the phone: [from, picture, tap x, tap y, tap time]
const PH = [[47.9, 'studya', TAPS.study, 49], [49.06, 'studyb', [340, 764], 49.45], [49.55, 'wherea', TAPS.where, 50], [50.06, 'whereb', [340, 764], 50.3], [50.4, 'home', [340, 764], 50.75], [50.85, 'moneya', TAPS.money, 51.2], [51.3, 'carea', TAPS.care, 51.5], [51.56, 'careb', [340, 764], 51.8], [51.9, 'langa', TAPS.lang, 52.1], [52.16, 'langb', [320, 764], 52.4], [52.5, 'match', 0, 0]];
const SLIDE = new Set(['wherea', 'home', 'moneya', 'carea', 'langa', 'match']);

window.DURATION = 62.4;
window.render = async t => { const J = [];
  c.setTransform(S, 0, 0, S, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); cv.style.zIndex = t > 57 ? 7 : 3;
  // background
  const night = t < 12 ? 1 : t < 38 ? 0 : t < 48 ? 1 : 0; $('bg').style.background = t < 12 ? NIGHT : t < 37.9 ? '#fff' : t < 38.4 ? col('#ffffff', '#060B1C', p(t, 37.9, 38.4)) : t < 47.75 ? '#060B1C' : t < 48.1 ? col('#060B1C', '#ffffff', p(t, 47.75, 48.1)) : t < 53.8 ? '#fff' : t < 54.2 ? col('#ffffff', '#EAF0FC', p(t, 53.8, 54.2)) : t < 57.5 ? '#EAF0FC' : col('#EAF0FC', '#ffffff', p(t, 57.5, 58));

  // 1  one decision, 38,703 options
  say('one', t, .5, 2.45);
  if (t > 2.3 && t < 13) { const r = G(p(t, 2.4, 5.6)), f = E(p(t, 10.15, 11.75)), R0 = mix(1500, 1010, r), ri = SOLO.s * RI, R = Math.exp(mix(Math.log(R0), Math.log(ri + 1), f)), X = mix(W / 2, SOLO.x, f), Y = mix(mix(2500, 1530, r), SOLO.y, f), lon = 126 - 8.6 * (t - 2.4), lat = mix(-20, 14, f);
    if (t < 12.9) globe(X, Y, R, lon, lat, u => p(t, 3 + u.h * 3.6, 3.45 + u.h * 3.6), t < 12 ? (x => x * x * (3 - 2 * x))(p(t, 2.3, 3.1)) : 1 - p(t, 12, 12.45), 1 - .7 * f); }
  { let n = 0; if (t > 3 && t < 8.2) for (const u of PT) if (t > 3 + u.h * 3.6) n++; const v = n == PT.length ? D.total : Math.round(n * D.total / PT.length); say('cnt', t, 3.4, 7.6, nf.format(v)); } say('opt', t, 4.4, 7.65); say('start', t, 8.05, 10.35);

  // 2  the globe is the lens of the logo
  const lp = lockPose(0), lq = E(p(t, 12.45, 13.35)), zq = I(p(t, 14.7, 15.45)); if (t > 10.9 && t < 15.5) { const on = t >= 12, hit = on ? 1 + .055 * (1 - O(p(t, 12, 12.7))) : 1, dr = G(p(t, 11.05, 11.9)), hd = on ? 0 : 1 - I(p(t, 11.55, 12)); let x = mix(SOLO.x, lp.x, lq), y = mix(SOLO.y, lp.y, lq), s = mix(SOLO.s, lp.s, lq) * hit;
    if (on) { const rr = 2400 * O(p(t, 12, 12.4)); $('bg').style.background = NIGHT; c.save(); c.globalCompositeOperation = 'destination-over'; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, rr, 0, 7); c.fill(); c.restore(); if (rr > 2300) $('bg').style.background = '#fff'; }
    c.save(); if (zq > 0) { const k = Math.exp(zq * Math.log(24)); c.translate(mix(x, W / 2, E(p(t, 14.7, 15.4))), mix(y, H / 2, E(p(t, 14.7, 15.4)))); c.scale(k, k); c.translate(-x, -y); }
    c.save(); c.beginPath(); c.rect(x + 150 * s, -4000, 9000, 9000); if (lq > 0) { c.clip(); letters(t, 12.8, 0, p(t, 14.75, 15)); } c.restore(); mark(x, y, s, on ? ONWHITE : ONNIGHT, { draw: dr, hat: hd, rot: -.35 * hd }); c.restore(); }

  // 3  the real map, then into it
  say('w1', t, 15.45, 16.85); say('w2', t, 15.9, 16.9);
  { const a = O(p(t, 17.15, 18.9)), d = E(p(t, 19.05, 20)), k = 1280 / V0[2] * 1920 / 1500, w0 = 210, h0 = 118, s = Math.exp(mix(0, Math.log(k), d)), fx = 210 + (V0[0] + V0[2] / 2) / 1280 * 1500, fy = 118 + (V0[1] + V0[2] * 9 / 32) / 720 * 843.75, on = t > 17.05 && t < 20.02;
    show('win', on || (t > 38.2 && t < 40.75)); if (on) { J.push(put(win, 'world/0000')); const tx = (W / 2 - fx) * d, ty = (H / 2 - fy) * d; Object.assign($('win').style, { opacity: 1, transformOrigin: `${fx - 210}px ${fy - 118}px`, transform: `translate(${tx}px,${ty + (1 - a) * 1150}px) rotateX(${(1 - a) * 58}deg) scale(${s * mix(.9, 1, a) * mix(1, 1.02, p(t, 18.4, 19.4) * (1 - d))})` }); } }

  // 4  the glass
  full.style.borderRadius = '0'; const onG = t >= 20 && t < 26.35, onA = t >= 26 && t < 32.75, onC = t >= 39.75 && t < 44.05; if (onG && t < 26.02) { J.push(put(full, frame('glass', t, 20, 359))); const o = I(p(t, 25.65, 26)); show('full', 1, { opacity: 1 - o, transform: `translate(${-W * .03 * o}px,${-H * .03 * o}px) scale(${1 + .06 * o})`, borderRadius: 0, clipPath: 'none', boxShadow: 'none' }); }
  { const i = cl(Math.round((t - 20) * 60), 0, 359), g = GI[i]; say('drag', t, 21.1, 25.6); say('gn', t, 21.3, 25.6, g ? nf.format(g.n) : ''); say('gl', t, 21.4, 25.65); say('g1', t, 21.5, 22.55); say('g2', t, 23.6, 24.3); say('g3', t, 25.0, 25.65);
    if (t > 22 && t < 25.7 && g) { const k = 1920 / V0[2], a = 1.95, x = (g.x - V0[0]) * k + Math.cos(a) * g.r * k * 1.08, y = (g.y - V0[1]) * k + Math.sin(a) * g.r * k * 1.08, q = O(p(t, 22, 22.5)), pr = p(t, 22.5, 22.6) * (1 - p(t, 25.5, 25.6)); show('cur', 1, { opacity: q * (1 - p(t, 25.55, 25.7)), transform: `translate(${x - 14 - (1 - q) * 260}px,${y - 8 + (1 - q) * 180}px) scale(${1 - .13 * pr})` }); } else show('cur', 0); }

  // 5  the budget
  say('bud', t, 26.05, 27.85); if (onA && t >= 26.02) { const i = cl(Math.round((t - 26) * 60), 0, 359), a = O(p(t, 26, 26.8)), k = E(p(t, 31.5, 32.25)); J.push(put(full, 'afford/' + four(i))); const s = mix(1, 1680 / 1920, k), x = 120 * k, y = 262 * k;
    show('full', 1, { opacity: a, transform: `translate(${x}px,${y + (1 - a) * 140}px) scale(${s})`, borderRadius: 44 * k / s + 'px', clipPath: 'none', boxShadow: k > 0 ? `0 ${40 * k}px ${110 * k}px rgba(10,30,90,${.22 * k})` : 'none' });
    full.style.borderRadius = 44 * k / s + 'px'; const g = AI[i], SM = x => x * x * (3 - 2 * x), z = t - 26, v = z < .5 ? 100 : mix(mix(100, 55, SM(p(z, .5, 1.8))), 24, SM(p(z, 2.7, 4.7))); if (g && t > 26.3 && t < 31.3) { const f = 1920 / g.v[2], q = O(p(t, 26.25, 26.6)); show('cur', 1, { opacity: q * (1 - p(t, 30.9, 31.2)), transform: `translate(${(453 + 7.34 * v - g.v[0]) * f - 14 + (1 - q) * 160}px,${(633 - g.v[1]) * f - 4 + (1 - q) * 160 + (1 - a) * 140}px) scale(${1 - .13 * p(t, 26.45, 26.52) * (1 - p(t, 30.75, 30.85))})` }); } }
  // 6  two questions, one card
  say('q1', t, 32.2, 34.75); say('q3', t, 35, 37.6);
  if (t >= 32.4 && t < 38.3) { const o = I(p(t, 37.75, 38.25)); show('card', 1, { opacity: 1 - o, transform: `translateY(${o * 160}px) scale(${1 - .06 * o})` }); const L = [['afford/0359', 0, 0, 0], ['ask-home', 32.5, .53, .24], ['ask-clock', 35, .47, .22]]; J.push(card(AC, L.map(([n, t0, x, y], i) => { const nx = L[i + 1]; return t >= t0 && (!nx || t < nx[1] + .75) && { f: i ? frame(n, t, t0, 131) : n, x, y, q: i ? G(p(t, t0, t0 + .7)) : 1, k: 1 + .012 * (i ? t - t0 : 0) }; }).filter(Boolean))); } else show('card', 0);

  // 7  the campus
  say('c1', t, 38.35, 39.3); say('c2', t, 38.5, 39.35); if (t > 38.2 && t < 40.75) { J.push(put(win, 'campus/page')); const a = O(p(t, 38.22, 39.5)), d = E(p(t, 39.55, 40.6)), px = 1500 / 1280, cx = (MINI[0] + MINI[2] / 2) * px, cy = (MINI[1] + MINI[3] / 2) * px, k = Math.exp(mix(Math.log(.74), Math.log(1920 / (MINI[2] * px)), d)), X0 = 1752, Y0 = 520; Object.assign($('win').style, { opacity: 1 - p(t, 40.45, 40.7), transformOrigin: `${cx}px ${cy}px`, transform: `translate(${mix(X0, W / 2, d) - 210 - cx + (1 - a) * 700}px,${mix(Y0, H / 2, d) - 118 - cy}px) rotateY(${-24 * (1 - d) - 20 * (1 - a)}deg) rotateX(${5 * (1 - d)}deg) scale(${k})` }); }
  if (t >= 40.2 && t < 44.02) { J.push(put(full, frame('campus', t, 39.95, 299))); show('full', 1, { opacity: p(t, 40.3, 40.62), transform: 'none', borderRadius: 0, clipPath: 'none', boxShadow: 'none' }); } show('scrim', t > 40.7 && t < 44.02, { opacity: p(t, 40.7, 41.2) }); say('c3', t, 40.9, 43.65); say('c4', t, 41.2, 43.65);
  if (!(onG && t < 26.02) && !(onA && t >= 26.02) && !(t >= 40.2 && t < 44.02)) show('full', 0); if (t >= 32.5 && t < 40) show('full', 0);
  if (!((t > 22 && t < 25.7) || (t > 26.3 && t < 31.3))) show('cur', 0);

  // 8  side by side
  say('s1', t, 44.05, 45.7); say('s2', t, 46, 47.55); { const on = t >= 44 && t < 48.1; show('cmp', on); if (on) { J.push(put(cmp, frame('compare', t, 44.3, 179), [0, .038, 1])); const a = O(p(t, 44, 45.1)), o = I(p(t, 47.6, 48)); Object.assign($('cmp').style, { opacity: 1 - o, transformOrigin: '50% 0', transform: `translateY(${(1 - a) * 900 - o * 60}px) rotateX(${(1 - a) * 50}deg) scale(${1 + .012 * (t - 44) - .04 * o})` }); } }

  // 9  the phone
  say('p1', t, 48.1, 49.75); say('p2', t, 50, 52.15); say('p3', t, 50.12, 52.2); say('p4', t, 52.5, 53.5); say('p5', t, 52.62, 53.5);
  { const on = t > 47.95 && t < 54.05; show('phone', on); if (on) { const a = O(p(t, 47.97, 49)), o = I(p(t, 53.6, 54.02)), z = G(p(t, 52.4, 53.4)); Object.assign($('phone').style, { opacity: 1 - o, transform: `translateY(${(1 - a) * 1100 - o * 90}px) rotate(${(1 - a) * 7}deg) scale(${mix(1, 1.05, z) - .05 * o})` });
      let i = 0; while (i < PH.length - 1 && t >= PH[i + 1][0]) i++; const [t0, n, tap, tt] = PH[i], pv = i ? PH[i - 1][1] : n, sl = SLIDE.has(n) ? G(p(t, t0, t0 + .26)) : p(t, t0, t0 + .08); const sc = n == 'match' && t > 52.95; J.push(put(PC[0], 'phone/' + (sc ? 'match' : pv))); J.push(put(PC[1], 'phone/' + (sc ? 'match2' : n))); PC[0].style.transform = SLIDE.has(n) ? `translateX(${-sl * 150}px)` : ''; PC[1].style.opacity = SLIDE.has(n) ? 1 : sl; PC[1].style.transform = SLIDE.has(n) ? `translateX(${(1 - sl) * 446}px)` : '';
      if (sc) { const q = G(p(t, 52.95, 53.4)); PC[0].style.transform = ''; PC[1].style.transform = `translateY(${(1 - q) * 60}px)`; PC[1].style.opacity = p(q, 0, .7); }
      const T = $('touch'), k = 446 / 390; if (tap) { const q = p(t, tt - .16, tt), u = p(t, tt, tt + .22); T.style.opacity = q * (1 - u); T.style.left = tap[0] * k + 'px'; T.style.top = tap[1] * k + 'px'; T.style.transform = `scale(${mix(1.5, .82, q) + u * .5})`; } else T.style.opacity = 0; } }

  // 10  everything at once
  { const on = t > 53.9 && t < 58.02; show('bento', on); if (on) { TILE.forEach((a, i) => a[5] && J.push((Array.isArray(a[6][0]) ? parts : put)(BT[i].querySelector('canvas'), a[5], a[6]))); $('bento').style.transform = `scale(${mix(1.16, 1, O(p(t, 54, 57.4)))})`; const M = lockPose(-70), o = I(p(t, 57.3, 57.98)); BT.forEach((e, i) => { const b = [0, 1, 2, 3, 4, 5, 6, 7][i], q = back(p(t, 54 + b * .125, 54.6 + b * .125)), bx = e.offsetLeft + e.offsetWidth / 2, by = e.offsetTop + e.offsetHeight / 2; e.style.opacity = Math.min(1, q * 1.6) * (1 - p(o, .75, 1)); e.style.transform = `translate(${(M.x - bx) * o}px,${(M.y - by) * o + (1 - q) * 120}px) scale(${mix(mix(.82, 1, q), .06, o)}) rotate(${o * (i % 2 ? 24 : -24)}deg)`; }); } }

  // 11  the logo
  if (t >= 57.6) { const M = lockPose(-70), on = t >= 58, hd = on ? 0 : 1 - I(p(t, 57.6, 58)); c.save(); c.beginPath(); c.rect(M.x + 150 * M.s, 0, W, H); c.clip(); letters(t, 58.1, -70); c.restore(); mark(M.x, M.y, M.s * (on ? 1 + .06 * (1 - O(p(t, 58, 58.7))) : mix(.5, 1, O(p(t, 57.7, 58)))), ONWHITE, { al: p(t, 57.7, 57.85), hat: hd, rot: -.35 * hd }); }
  say('end', t, 58.9); say('url', t, 59.6); say('crd', t, 60);
  await Promise.all(J);
};
// sound, on the same clock: [time, name, dB]
window.CUES = [[2.5, 'air', -24], [10.3, 'air', -20], [12, 'thump', -11], [12.45, 'glide', -25], [14.75, 'air', -18], [17.15, 'air', -21], [19.15, 'air', -18], [22.55, 'click', -20], [22.7, 'glide', -25], [24.4, 'glide', -26], [26.5, 'click', -20], [27.9, 'air', -21], [32.5, 'air', -23], [35, 'air', -23], [39.6, 'air', -18], [44, 'air', -20], [46.05, 'pop', -18], [46.13, 'pop', -20], [46.21, 'pop', -20], [46.37, 'pop', -21], [48, 'air', -22], ...PH.filter(a => a[2]).map(a => [a[3], 'pop', -21]), [52.5, 'pop', -14], ...TILE.map((_, i) => [54 + i * .125, 'pop', -23 + i * .4]), [57.35, 'air', -18], [58, 'thump', -11]];
await Promise.all(['400', '500', '600', '650', '700'].map(w => document.fonts.load(w + ' 40px Figtree'))); await document.fonts.ready; TILE.forEach(a => a[5] && KEEP.add(a[5]));
window.FACTS = { total: D.total, countries: D.countries, lights: PT.length, glass: [130, 235, 340].map(i => GI[i] && GI[i].n) }; await window.render(0); window.READY = true;
if (!new URLSearchParams(location.search).has('capture')) { const t0 = performance.now() - 1000 * (+new URLSearchParams(location.search).get('t') || 0); const go = async () => { await window.render(((performance.now() - t0) / 1000) % (window.DURATION + 1)).catch(e => console.log(e.message)); requestAnimationFrame(go); }; go(); }
