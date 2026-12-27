// UniFinder film. render(t) draws any moment, so frames can be captured in any order. 120 BPM: one beat = 0.5 s.
import { grad } from '/source/grad.mjs';
const J = async f => (await fetch(f)).json(), [D, GEO, LOGO] = await Promise.all([J('/source/data.json'), J('/source/geo.json'), fetch('/source/logo-for-white.svg').then(r => r.text())]);
const $ = i => document.getElementById(i), BLUE = '#1F5BFF', NAVY = '#0A1A3F', WHITE = '#FFFFFF', W = 1920, H = 1080, S = devicePixelRatio || 1;
const cv = $('cv'), c = cv.getContext('2d'); cv.width = W * S; cv.height = H * S;
const nf = new Intl.NumberFormat('en-US'), cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), p = (t, a, b) => cl((t - a) / (b - a)), mix = (a, b, q) => a + (b - a) * q;
const bez = (x1, y1, x2, y2) => x => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1, m = x; for (let i = 0; i < 26; i++) { m = (lo + hi) / 2; const v = 3 * m * (1 - m) ** 2 * x1 + 3 * m * m * (1 - m) * x2 + m ** 3; v < x ? lo = m : hi = m; } return 3 * m * (1 - m) ** 2 * y1 + 3 * m * m * (1 - m) * y2 + m ** 3; };
const E = bez(.66, 0, .16, 1), O = bez(.16, 1, .3, 1), I = bez(.7, 0, .84, 0), back = x => x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), col = (a, b, q) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(mix(v, B[i], q))).join()})`; };
// keys: [[time, [values], ease], ...]; the ease belongs to the move that ends at that key
const keys = L => t => { if (t <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (t < L[i][0]) { const q = (L[i][2] || E)((t - L[i - 1][0]) / (L[i][0] - L[i - 1][0])); return L[i][1].map((v, j) => mix(L[i - 1][1][j], v, q)); } return L[L.length - 1][1]; };

// data
const US = D.K.indexOf('United States'), U = D.u.map(a => ({ n: a[0], c: a[2], s: a[3], k: a[4], x: a[5], y: a[6], st: a[7], mt: a[8], ci: a[17], a: a[20], us: a[4] == US, r: .75 + Math.sqrt(a[7] || 0) / 125 })).filter(u => u.x != null), find = n => U.find(u => u.n == n), TOTAL = D.u.length;
const P = { us: new Path2D(D.land.us), eu: new Path2D(D.land.eu), nb: new Path2D(D.land.nb) }, KU = .82;
let uo = -1000, uy = 430; const wx = u => u.us ? uo + u.x * KU : u.x, wy = u => u.us ? uy + u.y * KU : u.y;
const BOL = find('University of Bologna'), MIT = find('Massachusetts Institute of Technology');
const FREE = ['Finland', 'Sweden', 'Estonia', 'Denmark', 'Poland', 'Slovakia', 'Austria', 'Slovenia', 'Croatia', 'Greece', 'Cyprus', 'Malta'].map((n, i) => { const k = D.K.indexOf(n); return { n, k, p: new Path2D(GEO[n]), m: D.u.filter(a => a[4] == k && a[8] === 0).length, t: 32 + i / 6 }; });

// the mark: the same drawing code as the logo, so it can change from the logo into the working glass
const GL = { R: 148, ring: 44, hw: 58, len: 100, fl: 13, tilt: -12, a: 200, b: 75, th: 10, bw: 108, slit: 12, gap: 14, cord: 12, ox: 40, hang: 66, tw: 36, tn: 20, thh: 56, btn: 15, rb: 10, c1: 10, c2: 16 }, GT = { R: 148, ring: 25, hw: 46, len: 104, fl: 13, tilt: -14, a: 124, b: 47, th: 6, bw: 66, slit: 8, gap: 9, cord: 8, ox: 24, hang: 40, tw: 25, tn: 14, thh: 40, btn: 10, rb: 7, c1: 8, c2: 11 };
const shape = q => { const o = {}; for (const k in GL) o[k] = mix(GL[k], GT[k], q); const g = grad(o); return { ri: o.R - o.ring, box: g.box, ...Object.fromEntries(['lens', 'board', 'base', 'cordTop', 'cordHang', 'button', 'tuft'].map(k => [k, new Path2D(g[k])])) }; };
const SL = shape(0), ST = shape(1), BX = SL.box;
const ONWHITE = { lens: BLUE, hat: NAVY, top: BLUE, hang: BLUE }, ONBLUE = { lens: WHITE, hat: WHITE, top: BLUE, hang: WHITE }, cmix = (a, b, q) => Object.fromEntries(Object.keys(a).map(k => [k, col(a[k], b[k], q)]));
function mark(g, x, y, s, m, al = 1) { c.save(); c.globalAlpha *= al; c.translate(x, y); c.scale(s, s); for (const [k, f] of [['lens', m.lens], ['base', m.hat], ['cordHang', m.hang], ['tuft', m.hang], ['board', m.hat], ['cordTop', m.top], ['button', m.top]]) { c.fillStyle = f; c.fill(g[k], 'evenodd'); } c.restore(); }
// lockup
const LET = [...new DOMParser().parseFromString(LOGO, 'image/svg+xml').querySelectorAll('#Uni path,#Finder path')].map(e => ({ d: new Path2D(e.getAttribute('d')), f: e.getAttribute('fill') }));
const LK = 1.3, LX = (W - 1087.96 * LK) / 2, LY = (H - 272 * LK) / 2, MK = 272 / (BX[3] - BX[1]), lockPose = dy => ({ x: LX - BX[0] * MK * LK, y: LY + dy - BX[1] * MK * LK, s: MK * LK });
const SOLO = (() => { const s = 1.62; return { x: W / 2 - (BX[0] + BX[2]) / 2 * s, y: H / 2 - (BX[1] + BX[3]) / 2 * s, s }; })();
function letters(t, t0, dy, gone = 0) { LET.forEach((l, i) => { const q = O(p(t, t0 + i * .045, t0 + i * .045 + .8)); if (q <= 0) return; c.save(); c.globalAlpha = q * (1 - gone); c.translate(LX - (1 - q) * 90, LY + dy); c.scale(LK, LK); c.fillStyle = l.f; c.fill(l.d, 'evenodd'); c.restore(); }); }

// map
function land(cam, cols, aw = 1) { c.save(); c.globalAlpha *= aw; c.translate(W / 2 - cam[0] * cam[2], H / 2 - cam[1] * cam[2]); c.scale(cam[2], cam[2]); c.lineJoin = 'round'; c.strokeStyle = cols[2]; c.fillStyle = cols[1]; c.fill(P.nb); c.fillStyle = cols[0]; c.fill(P.eu); c.lineWidth = cols[3] / cam[2]; c.stroke(P.eu); c.translate(uo, uy); c.scale(KU, KU); c.fill(P.us); c.lineWidth = cols[3] / cam[2] / KU; c.stroke(P.us); c.restore(); }
const sx = (x, cam) => (x - cam[0]) * cam[2] + W / 2, sy = (y, cam) => (y - cam[1]) * cam[2] + H / 2;
function dots(cam, f, rf) { c.fillStyle = f; c.beginPath(); for (const u of U) { const X = sx(wx(u), cam), Y = sy(wy(u), cam), r = rf(u); if (r < .05 || X < -r || X > W + r || Y < -r || Y > H + r) continue; c.moveTo(X + r, Y); c.arc(X, Y, r, 0, 7); } c.fill(); }
const BLU = ['#4276FF', '#2E67FF', BLUE, 1.6];

// the glass: what is under it is counted with the same radius as on the page
const RW = 37.8, under = (x, y) => { let n = 0, near = null, m = 1e9; for (const u of U) { const d = Math.hypot(wx(u) - x, wy(u) - y); if (d > RW) continue; n++; const q = d * .677 - Math.sqrt(u.st || 0) / 28; if (q < m) { m = q; near = u; } } return { n, near }; };
function glass(g, x, y, ri, fx, fy, o = {}) { // screen centre, inner radius, world focus
  const { al = 1, rw = RW, lab = 0, star = null, plain = 0, cols = ONBLUE, sh = 1, fill = 1 } = o, s = ri / g.ri, z = ri / rw;
  if (sh > 0) { const gr = c.createRadialGradient(x + 10 * s, y + 24 * s, 0, x + 10 * s, y + 24 * s, 186 * s); gr.addColorStop(.78, `rgba(6,21,70,${.36 * sh})`); gr.addColorStop(1, 'rgba(6,21,70,0)'); c.fillStyle = gr; c.beginPath(); c.arc(x + 10 * s, y + 24 * s, 186 * s, 0, 7); c.fill(); }
  if (al > 0) { c.save(); c.globalAlpha = al; c.beginPath(); c.arc(x, y, (ri + 1.5) * fill, 0, 7); c.clip(); c.fillStyle = NAVY; c.fillRect(x - ri * 1.1, y - ri * 1.1, ri * 2.2, ri * 2.2);
    if (plain < 1) { c.globalAlpha = al * (1 - plain); const cam = [fx - (x - W / 2) / z, fy - (y - H / 2) / z, z]; land(cam, ['#1D3169', '#13244F', NAVY, 2.2]); const L = []; for (const u of U) { const X = sx(wx(u), cam), Y = sy(wy(u), cam); if ((X - x) ** 2 + (Y - y) ** 2 < (ri * 1.12) ** 2) L.push([u, X, Y]); }
      const k = ri / 128, dr = u => (3 + Math.sqrt(u.st || 0) / 42) * k; for (const [u, X, Y] of L) { c.fillStyle = 'rgba(110,155,255,.62)'; c.beginPath(); c.arc(X, Y, dr(u), 0, 7); c.fill(); }
      if (lab > 0) { c.globalAlpha = al * lab * (1 - plain); c.font = `600 ${17 * k}px Figtree,sans-serif`; c.textBaseline = 'middle'; c.lineJoin = 'round'; const fz = 17 * k, used = [];
        const put = (u, X, Y, nm = u.n) => { const w = c.measureText(nm).width, r = dr(u) + 5 * k; for (const [a, b] of [[X + r, Y], [X - r - w, Y], [X - w / 2, Y - r - fz / 2], [X - w / 2, Y + r + fz / 2], [X - w / 2, Y - r - fz * 1.1], [X - w * .62, Y - r - fz * 1.1], [X - w * .62, Y + r + fz * 1.1]]) { const q = [a, b - fz * .72, a + w, b + fz * .72]; if ([[0, 1], [0, 3], [2, 1], [2, 3]].some(([i, j]) => (q[i] - x) ** 2 + (q[j] - y) ** 2 > (ri - 8 * k) ** 2) || used.some(v => q[0] < v[2] + 6 * k && q[2] > v[0] - 6 * k && q[1] < v[3] + 2 && q[3] > v[1] - 2)) continue; used.push(q); c.lineWidth = 4 * k; c.strokeStyle = 'rgba(10,26,63,.85)'; c.strokeText(nm, a, b); c.fillStyle = '#fff'; c.fillText(nm, a, b); return 1; } return 0; };
        if (star) { const e = L.find(l => l[0] == star); if (e) { c.fillStyle = '#fff'; c.beginPath(); c.arc(e[1], e[2], dr(star) * 1.25, 0, 7); c.fill(); put(star, e[1], e[2]) || put(star, e[1], e[2], star.a); } }
        L.sort((a, b) => (b[0].ci || 0) - (a[0].ci || 0)); let n = 0; for (const [u, X, Y] of L.slice(0, 14)) { if (n >= 4) break; if (u != star && put(u, X, Y)) n++; } } }
    c.restore(); }
  mark(g, x, y, s, cols);
}

// type
const TX = {}; function text(id, str, x, y, size, cls = '', center = 0) { const e = document.createElement('div'); e.className = 't ' + cls; e.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;${center ? 'width:1920px;text-align:center;left:0' : ''}`; e.innerHTML = str.split(' ').map((w, i, a) => `<span>${w}${i < a.length - 1 ? '&nbsp;' : ''}</span>`).join(''); document.body.append(e); TX[id] = { e, s: [...e.children], size }; return e; }
function say(id, t, a, b = 1e9, set) { const T = TX[id]; if (t < a || t > b + .4) { T.e.style.visibility = 'hidden'; return; } T.e.style.visibility = 'visible'; if (set != null) { if (!T.one) { T.e.innerHTML = '<span></span>'; T.s = [T.e.firstChild]; T.one = 1; } T.s[0].textContent = set; } const out = I(p(t, b, b + .35)); T.s.forEach((s, i) => { const q = O(p(t, a + i * .07, a + i * .07 + .75)); s.style.opacity = q * (1 - out); s.style.transform = `translateY(${(1 - q) * T.size * .42 - out * T.size * .25}px)`; const bl = (1 - q) * 10 + out * 8; s.style.filter = bl > .15 ? `blur(${bl}px)` : 'none'; }); }
function ui(id, on, al = 1, tf = '', bl = 0) { const e = $(id); e.style.visibility = on ? 'visible' : 'hidden'; if (!on) return; e.style.opacity = al; e.style.transform = tf; e.style.filter = bl > .2 ? `blur(${bl}px)` : 'none'; }
text('one', 'This is a university.', 0, 690, 110, '', 1); text('bol', 'University of Bologna, since 1088', 0, 832, 42, '', 1); TX.bol.e.style.cssText += 'color:#616C90;font-weight:500;letter-spacing:-.01em';
text('cnt', '0', 104, 78, 236, 'num'); text('cnl', 'universities in 28 countries', 116, 326, 62);
text('which', 'Which one is yours?', 0, 455, 160, '', 1);
text('drag', 'Drag the glass.', 112, 120, 108, 'w'); text('gn', '0', 104, 360, 250, 'w num'); text('gl', 'universities around', 116, 628, 50, 'w'); text('gc', 'x', 116, 690, 68, 'w');
text('type', 'Or just type.', 0, 250, 120, 'w', 1);
text('price', 'Pick your price.', 112, 170, 108, 'w'); text('fn', '0', 104, 480, 250, 'w num'); text('fl', 'public universities, for EU students', 116, 748, 42, 'w'); text('fc', 'x', 116, 808, 68, 'w');
text('cmpt', 'Compare side by side.', 112, 92, 108, 'w'); text('m1', 'Tuition a year', 116, 246, 50, 'w'); text('m2', 'Students from abroad', 116, 246, 50, 'w');
text('ph1', 'On your', 140, 380, 150); text('ph2', 'phone too.', 140, 536, 150);
text('end', 'Find your university.', 0, 738, 74, '', 1); TX.end.e.style.cssText += 'color:#46527A;font-weight:550;letter-spacing:-.02em';
$('sug').innerHTML = [['Massachusetts Institute of Technology', 'Massachusetts'], ['Morrison Institute of Technology', 'Illinois'], ['Mitchell', 'South Dakota, 2 universities']].map(a => `<div><span>${a[0]}</span><span>${a[1]}</span></div>`).join('');
{ const m = D.u.find(a => a[0] == MIT.n); $('card').innerHTML = `<h3>${m[0]}</h3><p>${m[2]}, ${m[3]}</p>` + [['Students', nf.format(m[7])], ['From abroad', m[12] + '%'], ['Students per teacher', m[13]], ['Most graduates in', D.S[m[11]]], ['Tuition a year', '€' + nf.format(m[8])], ['Founded', m[14]]].map(a => `<div><span>${a[0]}</span><b class="num">${a[1]}</b></div>`).join(''); }
const CMP = ['University of Amsterdam', 'Technical University of Munich', 'University of Michigan-Ann Arbor'].map(n => { const a = D.u.find(a => a[0] == n); return { n, v: [a[8], a[12]] }; });
$('cmp').innerHTML = CMP.map((r, i) => `<div class="r" style="top:${372 + i * 206}px"><p><span>${r.n}</span><b class="num"></b></p><u><i></i></u></div>`).join('');

// 1: particles from the map into the logo
let PT = null; function particles() {
  const o = document.createElement('canvas').getContext('2d'), s = SOLO.s, pts = [], reg = [['cordTop', 0], ['button', 0], ['board', 1], ['tuft', 0], ['cordHang', 0], ['base', 1], ['lens', 0]]; const inside = (X, Y) => { for (const [k, f] of reg) if (o.isPointInPath(SL[k], X, Y, 'evenodd')) return f; return -1; };
  let st = 4; for (; st > 1.5; st -= .02) { let n = 0; for (let Y = BX[1]; Y < BX[3]; Y += st * 4) for (let X = BX[0]; X < BX[2]; X += st * 4) if (inside(X, Y) >= 0) n++; if (n * 16 >= U.length * 1.02) break; }
  let row = 0; for (let Y = BX[1]; Y < BX[3]; Y += st * .93, row++) for (let X = BX[0] + (row % 2) * st / 2; X < BX[2]; X += st) { const f = inside(X, Y); if (f >= 0) { const h = Math.sin(X * 12.9898 + Y * 78.233) * 43758.5453, j = h - Math.floor(h), h2 = Math.sin(X * 39.425 + Y * 11.135) * 23421.631, j2 = h2 - Math.floor(h2); pts.push([SOLO.x + (X + (j - .5) * st * .8) * s, SOLO.y + (Y + (j2 - .5) * st * .8) * s, f]); } }
  uo = -1000; uy = 430; const A = U.map(u => [sx(wx(u), CA_END), sy(wy(u), CA_END), u.r * CA_END[2] * 1.307]), n = A.length, pick = Array.from({ length: n }, (_, i) => pts[Math.floor(i * pts.length / n)]), sortXY = L => { const b = 70, q = Math.ceil(L.length / b), s = [...L].sort((a, b) => a[0] - b[0]), o = []; for (let i = 0; i < b; i++) o.push(...s.slice(i * q, (i + 1) * q).sort((a, b) => a[1] - b[1])); return o; };
  const a = sortXY(A), b = sortXY(pick); PT = a.map((v, i) => { const t = b[i]; return { x: v[0], y: v[1], r: v[2], X: t[0], Y: t[1], f: t[2], d: cl(Math.hypot(v[0] - W / 2, v[1] - H / 2) / 1000) * .55 + (i * 7919 % 97) / 97 * .12 }; }); PT.dot = st * s * .62;
}
const CA_END = [0, 500, .88];
function camA(t) { const q = E(p(t, 4, 7.2)), z = Math.exp(mix(Math.log(26), Math.log(CA_END[2]), q)), q2 = E(p(t, 4, 7)), X = mix(W / 2, sx(BOL.x, CA_END), q2), Y = mix(430, sy(BOL.y, CA_END), q2); return [BOL.x - (X - W / 2) / z, BOL.y - (Y - H / 2) / z, z]; }

// 2: cameras and stops on the blue map (world x, y, zoom). The glass always goes to a named place.
const BOS = () => [-1900 + MIT.x * KU, 330 + MIT.y * KU], ST1 = [268, 823], ST2 = [357.8, 532.9], ST3 = [561, 642];
const camB = keys([[15, [250, 600, 1.18]], [17, [155, 691, 1.5]], [18, [155, 691, 1.5]], [19, [198, 520, 1.5]], [20.5, [198, 520, 1.5]], [21.5, [268, 602, 1.5]], [22.9, [268, 602, 1.5]], [24.1, [-480, 560, 1.35]], [25.5, [-480, 560, 1.35]], [27, [-951, 448, 1.9]], [29.9, [-951, 448, 1.9]], [31.2, [195, 500, 1]], [36, [195, 500, 1]]]);
const B0 = [-1900 + 947.9 * KU, 330 + 164.4 * KU], focus = keys([[17, ST1], [18, ST1], [19, ST2], [20.5, ST2], [21.5, ST3], [25.5, ST3], [27, B0]]), inner = keys([[17, [205]], [25.5, [205]], [27, [262]]]);
const phone = () => { const f = $('app').contentWindow, d = f.document, l = d.getElementById('lens'); return { f, d, l }; };
let ready = 0;

window.DURATION = 53.6;
window.render = t => {
  c.setTransform(S, 0, 0, S, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); if (t < 40) { c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); }
  // one dot, then all of them
  let shown = 0;
  if (t < 10) { uo = -1000; uy = 430; const cam = camA(t), dim = mix(1, .16, O(p(t, 7.85, 8.5))), rr = t < 4 ? -1 : E(p(t, 3.9, 7.1)) * 1900; land(cam, ['#EEF3FF', '#F5F8FF', '#FFFFFF', 1.4], p(t, 4.6, 5.6) * mix(1, .75, p(t, 8, 8.5)) * (1 - p(t, 9.5, 9.97)));
    const D0 = u => Math.hypot(wx(u) - BOL.x, wy(u) - BOL.y); for (const u of U) { u.q = u == BOL ? back(p(t, .3, .85)) : O(cl((rr - D0(u)) / 130)); if (u == BOL ? t > .3 : rr > D0(u)) shown++; }
    c.globalAlpha = dim; dots(cam, BLUE, u => u.r * u.q * cam[2] * 1.307); c.globalAlpha = 1;
    const wh = p(t, 4.5, 5.1) * (1 - p(t, 6.5, 7.1)); if (wh > 0) { c.save(); c.globalAlpha = wh; c.translate(380, 210); c.scale(1, .52); const g = c.createRadialGradient(0, 0, 0, 0, 0, 860); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.6, 'rgba(255,255,255,.96)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(-900, -900, 1800, 1800); c.restore(); } }
  say('one', t, .95, 3.75); say('bol', t, 1.9, 3.65);
  say('cnt', t, 4.5, 7.75, nf.format(shown == U.length ? TOTAL : Math.round(shown * TOTAL / U.length))); say('cnl', t, 5, 7.7); say('which', t, 8.05, 9.85);
  if (t >= 10 && t < 12.1) { if (!PT) particles(); for (const f of [0, 1]) { c.beginPath(); const q0 = []; for (const k of PT) { if (k.f != f) continue; const q = E(p(t, 10 + k.d, 11.25 + k.d)), an = q * (1 - q) * 1.5, X0 = mix(k.x, k.X, q) - W / 2, Y0 = mix(k.y, k.Y, q) - H / 2, X = X0 * Math.cos(an) - Y0 * Math.sin(an) + W / 2, Y = X0 * Math.sin(an) + Y0 * Math.cos(an) + H / 2, r = mix(k.r, PT.dot, q); c.moveTo(X + r, Y); c.arc(X, Y, r, 0, 7); } c.fillStyle = f ? col(BLUE, NAVY, E(p(t, 10.5, 11.6))) : BLUE; c.globalAlpha = mix(.16, 1, O(p(t, 10, 10.5))) * (1 - p(t, 11.98, 12.1)); c.fill(); } c.globalAlpha = 1; }
  // the logo
  const lp = lockPose(0), lq = E(p(t, 12.2, 13.1)), hit = 1 + .05 * p(t, 12, 12.07) * (1 - O(p(t, 12.07, 12.75))), M = { x: mix(SOLO.x, lp.x, lq), y: mix(SOLO.y, lp.y, lq), s: mix(SOLO.s, lp.s, lq) };
  if (t >= 11.85 && t < 16.2) { c.save(); c.beginPath(); c.rect(M.x + 150 * M.s, 0, W, H); c.clip(); letters(t, 12.62, 0); c.restore(); mark(SL, M.x, M.y, M.s * hit, ONWHITE, p(t, 11.85, 12)); }
  // the blue world opens out of the lens
  if (t >= 15 && t < 36.3) { uo = -1900; uy = 330; const cam = camB(t), [fx, fy] = focus(t), rad = t < 16.1 ? mix(0, 2300, I(p(t, 15, 16)) * .6 + E(p(t, 15, 16)) * .4) : 1e5;
    c.save(); if (rad < 1e5) { c.beginPath(); c.arc(M.x, M.y, rad, 0, 7); c.clip(); } c.fillStyle = BLUE; c.fillRect(0, 0, W, H); land(cam, BLU);
    const off = O(p(t, 31.5, 32)); // the price filter
    const pr = cam[2] * 1.307 * .9; if (off < 1) { c.globalAlpha = .8 * (1 - off); dots(cam, '#fff', u => u.r * pr); } if (off > 0) { c.globalAlpha = .16 * off; dots(cam, '#fff', u => u.r * pr); }
    c.globalAlpha = 1; if (t > 31.9) { for (const f of FREE) { const q = O(p(t, f.t, f.t + .45)); if (q <= 0) continue; c.save(); c.globalAlpha = q; c.translate(W / 2 - cam[0] * cam[2], H / 2 - cam[1] * cam[2]); c.scale(cam[2], cam[2]); c.fillStyle = '#fff'; c.fill(f.p); c.strokeStyle = BLUE; c.lineWidth = 1.4; c.stroke(f.p); c.restore(); }
      for (const f of FREE) { const q = back(p(t, f.t + .05, f.t + .5)); if (q <= 0) continue; f.q = q; } c.fillStyle = BLUE; c.beginPath(); for (const u of U) { const f = u.mt === 0 && !u.us && FREE.find(f => f.k == u.k); if (!f || t < f.t + .05) continue; const X = sx(u.x, cam), Y = sy(u.y, cam), r = u.r * pr * 1.15 * f.q; c.moveTo(X + r, Y); c.arc(X, Y, r, 0, 7); } c.fill(); }
    if (t < 31.2) { const q = E(p(t, 15.35, 17)), mq = E(p(t, 15.5, 16.8)), g = mq >= 1 ? ST : mq <= 0 ? SL : shape(mq), ri = inner(t)[0], fl = p(t, 25.5, 27), yo = t > 25.5 && t < 27 ? -150 * Math.sin(Math.PI * E(fl)) : 0, X = mix(M.x, sx(fx, cam), q) - 700 * E(p(t, 30, 31)), Y = mix(M.y, sy(fy, cam) + yo, q), s = mix(M.s, ri / ST.ri, q);
      const still = Math.max(p(t, 16.95, 17.2) * (1 - p(t, 17.95, 18.1)), p(t, 18.95, 19.2) * (1 - p(t, 20.45, 20.6)), p(t, 21.45, 21.7), p(t, 26.95, 27.2)) * (t > 25.4 && t < 26.95 ? 0 : 1);
      glass(g, X, Y, s * g.ri, fx, fy, { al: p(t, 15.7, 15.9), fill: O(p(t, 15.7, 16.5)), lab: still, star: t > 26 ? MIT : null, sh: p(t, 15.6, 16.6) }); }
    if (t >= 35) { const q = I(p(t, 35, 36)), q1 = O(p(t, 35, 35.8)), ri = Math.exp(mix(Math.log(230), Math.log(3400), q)); glass(ST, mix(-420, 960, q1), mix(880, 540, q1), ri, 470, 600, { plain: p(t, 35.75, 35.98) }); }
    c.restore(); }
  if (t >= 16 && t < 24) { const [fx, fy] = focus(t), k = under(fx, fy); say('gn', t, 16.9, 22.6, nf.format(k.n)); say('gl', t, 17, 22.65); say('gc', t, 17.05, 22.7, k.near ? k.near.c : ''); } else { say('gn', -1, 0); say('gl', -1, 0); say('gc', -1, 0); }
  say('drag', t, 16.3, 22.55);
  // search
  say('type', t, 23.75, 25.5); { const a = O(p(t, 23.95, 24.6)), o = I(p(t, 25.55, 25.95)), n = t < 24.5 ? 0 : t < 24.75 ? 1 : t < 25 ? 2 : 3; ui('bar', t > 23.95 && t < 25.96, a * (1 - o), `translateY(${(1 - a) * 90 - o * 70}px) scale(${mix(.94, 1, a) * (1 - o * .05)})`, o * 8); $('typed').textContent = 'MIT'.slice(0, n); $('ph').style.display = n ? 'none' : ''; $('caret').style.opacity = t % 1 < .55 || (t > 24.4 && t < 25.3) ? 1 : 0; const sq = O(p(t, 25, 25.4)); $('sug').style.height = sq * 278 + 'px'; $('sug').style.opacity = sq; $('sug').firstChild.style.background = t > 25.22 ? '#EEF3FF' : 'none'; $('bar').querySelector('.go').style.transform = `scale(${1 - .06 * p(t, 25.45, 25.5) * (1 - p(t, 25.55, 25.65))})`; }
  { const a = O(p(t, 26.95, 27.75)), o = I(p(t, 29.7, 30.1)); ui('card', t > 26.95 && t < 30.1, a * (1 - o), `translateX(${(1 - a) * 220 + o * 160}px)`, o * 6); [...$('card').querySelectorAll('div')].forEach((d, i) => { const q = O(p(t, 27.2 + i * .07, 27.8 + i * .07)); d.style.opacity = q; d.style.transform = `translateY(${(1 - q) * 26}px)`; }); }
  // price
  say('price', t, 30.7, 34.55); { const a = O(p(t, 30.95, 31.5)), o = I(p(t, 34.58, 34.93)), pr = p(t, 31.42, 31.5) * (1 - p(t, 31.55, 31.7)); ui('chip', t > 30.95 && t < 35.3, a * (1 - o), `translateY(${(1 - a) * 50 - o * 30}px) scale(${1 - .05 * pr})`); $('chipt').textContent = t < 31.5 ? 'Any tuition' : 'No tuition fee'; }
  { let n = 0, nm = ''; for (const f of FREE) if (t >= f.t) { n += Math.round(f.m * O(p(t, f.t, f.t + .22))); nm = f.n; } if (t >= 34) nm = 'in 12 countries'; say('fn', t, 31.9, 34.6, nf.format(n)); say('fl', t, 32, 34.62); say('fc', t, 32, 34.64, nm); }
  // compare
  say('cmpt', t, 36.05, 39.62); say('m1', t, 36.2, 37.7); say('m2', t, 37.95, 39.65);
  if (t >= 35.98 && t < 40) { c.fillStyle = NAVY; c.fillRect(0, 0, W, H); }
  ui('cmp', t > 36 && t < 40.1, 1, '');
  if (t > 36 && t < 40.6) [...$('cmp').children].forEach((e, i) => { const a = O(p(t, 36.2 + i * .1, 37 + i * .1)), q = E(p(t, 37.75 + i * .05, 38.45 + i * .05)), v = CMP[i].v, m = [0, 1].map(k => Math.max(...CMP.map(r => r.v[k]))), g = O(p(t, 36.35 + i * .1, 37.4 + i * .1)); const o = I(p(t, 39.62 + i * .04, 39.94 + i * .04)); e.style.opacity = a * (1 - o); e.style.transform = `translateY(${(1 - a) * 60 - o * 40}px)`; e.querySelector('i').style.width = Math.max(1.4, mix(v[0] / m[0] * g, v[1] / m[1], q) * 100) + '%'; e.querySelector('b').textContent = q < .5 ? '€' + nf.format(Math.round(v[0] * mix(g, 0, q * 2))) : Math.round(v[1] * mix(0, 1, q * 2 - 1)) + '%'; });
  // phone: the navy page folds into the screen of the phone
  const on = t >= 40 && t < 48.2; { const a = O(p(t, 40.15, 41)), o = I(p(t, 47.15, 47.95)); ui('phone', on, 1, `translateY(${(1 - a) * 260 + o * 1150}px)`); } cv.style.zIndex = t >= 40 ? 5 : 2;
  const PS = 178, Px = 1100 + 16.6, Py = 50 + 17.4, Pk = 1.12;
  if (on && ready) { const { f, d, l } = phone(), y1 = d.getElementById('compare').offsetTop - 64, q = E(p(t, 41.1, 42.5)); f.scrollTo({ top: Math.round(mix(y1, PS, q)), behavior: 'instant' });
    const path = keys([[43, [0, 0]], [44.2, [-30, 86]], [44.9, [-30, 86]], [46.1, [70, 44]]])(t); if (!ready.b) { const r = l.getBoundingClientRect(), h = d.getElementById('map').getBoundingClientRect(), m = l.style.transform.match(/translate\(([\d.-]+)px, ?([\d.-]+)px/); ready.b = [+m[1], +m[2]]; }
    if (t >= 43) { const h = d.getElementById('map').getBoundingClientRect(), ev = (n, x, y) => l.dispatchEvent(new f.PointerEvent(n, { bubbles: true, cancelable: true, pointerId: 1, pointerType: 'touch', clientX: h.left + x, clientY: h.top + y })); const [bx, by] = ready.b; if (!ready.down) { l.setPointerCapture = () => { }; ev('pointerdown', bx, by); ev('pointermove', bx + 6, by + 6); ready.down = 1; } ev('pointermove', bx + path[0], by + path[1]); }
    const m = l.style.transform.match(/translate\(([\d.-]+)px, ?([\d.-]+)px/), T = $('touch'), ta = O(p(t, 42.7, 43)) * (1 - p(t, 46.3, 46.6)); T.style.opacity = ta; T.style.left = 16.6 + (+m[1]) * Pk + 'px'; T.style.top = 17.4 + (50 + 64 - PS + +m[2]) * Pk + 'px'; T.style.transform = `scale(${mix(1.5, 1, ta)})`; l.style.visibility = t >= 47 ? 'hidden' : 'visible'; { const h = d.getElementById('map').getBoundingClientRect(), b = d.getElementById('eu').getBoundingClientRect(), k = Math.min(b.width / 1000, b.height / D.he); ready.w = [(+m[1] - (b.left - h.left + (b.width - 1000 * k) * .6)) / k, (+m[2] - (b.top - h.top + (b.height - D.he * k) / 2)) / k, d.getElementById('glass').clientWidth / 2 / 6 / k]; } ready.l = [Px + m[1] * Pk, Py + (114 - PS + +m[2]) * Pk, d.getElementById('glass').clientWidth / 2 * Pk]; }
  if (t >= 40 && t < 41.2) { const q = E(p(t, 40, 40.85)), x = mix(0, Px, q), y = mix(0, Py + 114 * Pk * 0, q), w = mix(W, 436.8, q), h = mix(H, 945.28, q), r = mix(0, 60, q); c.globalAlpha = 1 - p(t, 40.42, 40.8); c.fillStyle = NAVY; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); c.globalAlpha = 1; }
  say('ph1', t, 41.2, 46.75); say('ph2', t, 41.35, 46.8);
  // the glass leaves the phone and is the logo again
  if (t >= 47) { const L = ready.l || [1250, 650, 88], ep = lockPose(-46), q = E(p(t, 47, 49)), mq = E(p(t, 47.1, 48.8)), g = mq >= 1 ? SL : shape(1 - mq), s0 = L[2] / ST.ri, s = mix(s0, ep.s, q) * (1 + .5 * Math.sin(Math.PI * q) * (1 - q * .3)), x = mix(L[0], ep.x, q), y = mix(L[1], ep.y, q) - 60 * Math.sin(Math.PI * q);
    c.save(); c.beginPath(); c.rect(ep.x + 150 * ep.s, 0, W, H); c.clip(); letters(t, 49, -46); c.restore(); if (t < 49) glass(g, x, y, s * g.ri, ready.w[0], ready.w[1], { rw: ready.w[2], al: t < 48.75 ? 1 : 0, plain: 0, fill: 1 - E(p(t, 47.75, 48.75)), sh: (1 - q) * .8, cols: cmix(ONBLUE, ONWHITE, E(p(t, 47.4, 47.95))) }); else mark(SL, ep.x, ep.y, ep.s * (1 + .03 * (1 - O(p(t, 49, 49.5)))), ONWHITE); }
  say('end', t, 50);
  // pointer
  { let X = -1, Y = 0, a = 0, pr = 0; if (t > 16.9 && t < 23.2) { const cam = camB(t), [fx, fy] = focus(t); X = sx(fx, cam) + 96; Y = sy(fy, cam) + 120; const q = O(p(t, 16.9, 17.6)); X += (1 - q) * 260; Y += (1 - q) * 240; a = q * (1 - p(t, 22.7, 22.95)); pr = p(t, 17.8, 17.9); } if (t > 30.9 && t < 32.6) { const q = E(p(t, 30.9, 31.4)), o = E(p(t, 31.8, 32.5)); X = mix(900, 430, q) + o * 200; Y = mix(900, 386, q) + o * 400; a = p(t, 30.9, 31.1) * (1 - p(t, 31.65, 31.95)); pr = p(t, 31.42, 31.5) * (1 - p(t, 31.55, 31.7)); } ui('cur', a > 0, a, `translate(${X}px,${Y}px) scale(${1 - .14 * pr})`); }
};
// sound, written next to the picture so both use one clock: [time, name, dB, alignment]
window.CUES = [[.34, 'pop', -15], [4.15, 'air', -24], [10.0, 'swarm', -25], [15.1, 'air', -23], [18.1, 'glide', -24], [20.6, 'glide', -25], [24.5, 'key', -17], [24.75, 'key', -19], [25, 'key', -17], [25.5, 'enter', -14], [25.65, 'air', -20], [27, 'pop', -19], [31.5, 'click', -14], ...FREE.map((f, i) => [f.t, 'pop', -27 + i * .35]), [35.15, 'air', -20], [40.05, 'air', -23], [43.1, 'glide', -27], [44.95, 'glide', -28], [47.1, 'air', -22]];
await Promise.all(['400', '550', '600', '650', '700'].map(w => document.fonts.load(w + ' 40px Figtree'))); await document.fonts.ready;
for (let i = 0; i < 200 && !$('app').contentDocument?.getElementById('lens')?.style.transform; i++) await new Promise(r => setTimeout(r, 50));
{ const { d } = phone(), st = d.createElement('style'); st.textContent = '::-webkit-scrollbar{display:none}html{scroll-behavior:auto!important}'; d.head.append(st); await d.fonts.ready; await new Promise(r => setTimeout(r, 300)); } ready = {}; { const f = phone().f, st = f.setTimeout.bind(f); f.setTimeout = (fn, ms, ...a) => ms == 90 ? (fn(), 0) : st(fn, ms, ...a); }
window.FACTS = { total: TOTAL, onMap: U.length, countries: new Set(D.u.map(a => a[4])).size, free: FREE.reduce((a, f) => a + f.m, 0), stops: (uo = -1900, uy = 330, [ST1, ST2, ST3, B0].map(a => { const k = under(...a); return [k.n, k.near?.c]; })) };
window.render(0); window.READY = true;
if (!new URLSearchParams(location.search).has('capture')) { const t0 = performance.now(); const go = () => { const t = ((performance.now() - t0) / 1000) % (window.DURATION + 1); window.render(Math.min(t, window.DURATION)); requestAnimationFrame(go); }; go(); }
