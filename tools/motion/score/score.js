 
 
 
 
 
 
const fs = require('fs'), path = require('path');
const A = require('../analyze.js'), { v, ang, pct, lowpass, load, series, smooth, turns, clip, coord } = A;
const BANDS = require('./bands.js');
const FS = 60, R2D = 180 / Math.PI;
const args = process.argv.slice(2), dir = args[0] && !args[0].startsWith('--') ? args[0] : path.join(__dirname, '..', 'out', 'score');
const opt = k => args.includes(k) ? args[args.indexOf(k) + 1] : null;

const CARDS = [
  ['start', '起步撑杖'], ['glide', '直滑'], ['turn', '普通转弯'], ['carve', '深压切弯'], ['edge', '换刃'], ['takeoff', '起跳'], ['air', '空中'],
  ['land', '落地'], ['stop', '刹停'], ['tuck', '团身和前后压板'], ['terrain', '蘑菇和地形'],
];
const GEARS = { ski: '双板', board: '单板' };

 
function cardsOf(d, tr) {
  const n = d.n, sc = d.sc || {}, c = Array.from({ length: n }, () => new Set());
  const air = i => d.flag[i] & 1, sp = i => d.s('speed', i);
  const evT = type => d.ev.filter(e => e[1] === type).map(e => Math.round(e[0] * FS));
  const deep = /Deep/.test(sc.ctl || '');
  for (let i = 0; i < n; i++) {
    if (air(i)) { c[i].add('air'); continue; }
    if (d.p('dp', i) > 0 || (sc.base === 'start' || sc.base === 'standjump') && i < 4 * FS && sp(i) < 6) c[i].add('start');
    if (d.p('tuck', i) > 0.5 || Math.abs(d.p('fa', i)) > 0.3) c[i].add('tuck');
    if (sc.base && /^stop/.test(sc.base) && i / FS > (sc.acc || 6) && sp(i) > 0.3) c[i].add('stop');
    if (/^(moguls|gully)$/.test(sc.base || '')) c[i].add('terrain');
    if (Math.abs(d.p('lean', i)) < 0.1 && sp(i) > 4 && d.p('dp', i) <= 0 && d.p('tuck', i) < 0.5) c[i].add('glide');
  }
  for (const t of tr.list) for (let i = t.i0; i < t.i1; i++) c[i].add(deep ? 'carve' : 'turn');
  for (let k = 1; k < tr.list.length; k++) if (tr.list[k - 1].i1 === tr.list[k].i0) { const i0 = tr.list[k].i0; for (let i = Math.max(0, i0 - 9); i < Math.min(n, i0 + 9); i++) c[i].add('edge'); }
  for (const i0 of evT('takeoff')) for (let i = Math.max(0, i0 - 24); i < i0; i++) c[i].add('takeoff');
  for (const i0 of evT('land')) for (let i = i0; i < Math.min(n, i0 + 48); i++) c[i].add('land');
  return c;
}

 
 
const col = (F, k) => F[k];
function skiBase(F) {         
  const [X, , Z, P] = F; let lo = 9, line = -9;
  for (const z of [-0.75, -0.6, -0.3, 0, 0.3, 0.6, 0.75]) { let e = 9; for (const x of [-0.055, 0.055]) { const y = P[1] + X[1] * x + Z[1] * z; lo = Math.min(lo, y); e = Math.min(e, y); } line = Math.max(line, e); }
  return { lo, line };
}
function hard(d, S, cards) {
  const n = d.n, board = (d.vars || {}).ride === 'b', out = [];
  const add = (id, i, val, lim, what) => out.push({ id, i, t: i / FS, val: +val.toFixed(2), lim, what, cards: [...cards[i]] });
  const worst = {};
  const note = (id, i, val, lim, bad, what) => { if (!bad) return; const w = worst[id] = worst[id] || { n: 0 }; w.n++; if (!w.i || Math.abs(val) > Math.abs(w.val)) Object.assign(w, { i, val, lim, what }); };
  for (let i = 0; i < n; i++) {
    const J = k => d.j(k, i), airF = d.flag[i] & 1, ff = d.ff && d.ff[i], hf = d.hf && d.hf[i];
    if (ff && !airF && !board) {
      const tb = d.skb && d.skb[i], a = tb ? { lo: tb[0][0], line: tb[0][1] } : skiBase(ff[0]), b = tb ? { lo: tb[1][0], line: tb[1][1] } : skiBase(ff[1]), lo = Math.min(a.lo, b.lo) * 100, hi = Math.max(a.lo, b.lo) * 100, line = (a.lo < b.lo ? a.line : b.line) * 100;
      note('H1', i, lo, 1, lo > 1, '承重的板离雪 ' + lo.toFixed(1) + ' cm');
      note('H1', i, hi, 3, hi > 3, '内侧板离雪 ' + hi.toFixed(1) + ' cm');
       
       
      const pw = d.SK.includes('powder') ? d.s('powder', i) : 0, sink = 100 * 0.18 * pw * pw * 1.4 + (d.fl ? 100 * Math.max(0, d.fl[i][7] || 0) : 0);       
      note('H1', i, -lo - sink, 1, lo < -1 - sink, '板陷进雪 ' + (-lo).toFixed(1) + ' cm' + (sink > 0.5 ? '（粉雪允许 ' + sink.toFixed(1) + '）' : ''));
      const sa = ang(ff[0][2], ff[1][2]); note('H2', i, sa, 1, sa > 1, '两板夹角 ' + sa.toFixed(1) + '°');
       
      for (const [sd, F, o] of [['L', ff[0], -1], ['R', ff[1], 1]]) { const g = J('grip' + sd), tp = J('tip' + sd), [X, , Z, P] = F;
        for (let u = 0.1; u <= 1.0001; u += 0.1) { const q = v.add(g, v.mul(v.sub(tp, g), u)); if (q[1] > 0.6) continue; const dd = v.sub(q, P), z = v.dot(dd, Z); if (z < -0.96 || z > 0.8) continue;
          if (v.dot(dd, F[1]) > 0.15) continue;       
          const Xh = v.norm([X[0], 0, X[2]]), outD = o * v.dot(dd, Xh) * 100;       
          note('H4', i, outD, 7, outD < 7, (sd === 'L' ? '左' : '右') + '杖身离自己的板外侧只有 ' + outD.toFixed(1) + ' cm'); } }
    }
     
     
     
    const pfr = d.pf && d.pf[i];
    if (pfr && !board && !airF && !(d.fl && d.fl[i][11] > 0.05)) for (const [sd, k] of [['L', 0], ['R', 1]]) { const s = v.dot(pfr[k][0], d.bas[i][3]); note('H5', i, s, 0, s < -0.3, (sd === 'L' ? '左' : '右') + '手手背朝里（拳翻过来了）'); }
    else if (hf && !board && !airF && !(d.fl && d.fl[i][11] > 0.05)) for (const [sd, k, o] of [['L', 0, -1], ['R', 1, 1]]) { const Y = hf[k][1], lat = d.bas[i][3];        
      const s = o * v.dot(Y, lat) * BANDS.HAND_SIGN; note('H5', i, s, 0, s < -0.3, (sd === 'L' ? '左' : '右') + '手掌心朝外（拳翻过来或左右手装反）'); }
     
     
    if (!board && !airF && d.PK.includes('tuck') && d.p('tuck', i) > 0.6) { const X = d.bas[i][3], Y = d.bas[i][4], half = v.len(v.sub(J('shL'), J('shR'))) / 2, mid = v.mul(v.add(J('shL'), J('shR')), 0.5);
      for (const [sd, o] of [['L', -1], ['R', 1]]) { const nm = sd === 'L' ? '左' : '右', g = J('grip' + sd), tp = J('tip' + sd), sh = J('sh' + sd), pit = v.add(v.add(sh, v.mul(Y, -0.07)), v.mul(X, -o * 0.03));
        const ax = v.sub(tp, g), u = Math.max(0, Math.min(1, v.dot(v.sub(pit, g), ax) / v.dot(ax, ax))), gap = v.len(v.sub(pit, v.add(g, v.mul(ax, u)))) * 100;
        note('H9', i, gap, 6, gap > 6, nm + '杖没从腋下夹着过：杖身离腋窝 ' + gap.toFixed(0) + ' cm');
        const gx = Math.abs(v.dot(v.sub(g, mid), X)); note('H9', i, gx * 100, half * 100, gx > half, nm + '拳在肩的外面（应在两腋之间）：离中线 ' + (gx * 100).toFixed(0) + ' cm');
        const wr = ang(v.sub(J('wrist' + sd), J('elbow' + sd)), v.sub(g, J('wrist' + sd))); note('H9', i, wr, 35, wr > 35, nm + '手腕折了 ' + wr.toFixed(0) + '°'); } }
     
    for (const sd of ['L', 'R']) { const kn = S.deg['knee' + sd][i], el = S.deg['elbow' + sd][i];
      note('H6', i, kn, 150, kn > 150, (sd === 'L' ? '左' : '右') + '膝弯到 ' + kn.toFixed(0) + '°'); note('H6', i, el, 150, el > 150, (sd === 'L' ? '左' : '右') + '肘弯到 ' + el.toFixed(0) + '°');
      const h = J('hip' + sd), k = J('knee' + sd), a = J('ankle' + sd), mid = v.mul(v.add(h, a), 0.5), fwd = ff ? v.mul(ff[sd === 'L' ? 0 : 1][2], -1) : [0, 0, -1], kf = v.dot(v.sub(k, mid), fwd) * 100;
      if (kn > 15) note('H6', i, kf, 0, kf < -1, (sd === 'L' ? '左' : '右') + '膝往后折（反关节）'); }
  }
   
  const cl = clip(d); for (const k in cl) if (cl[k].frames > 0 && !/入雪|腿伸直/.test(k) && !(board && /雪杖/.test(k))) { const i = Math.round(cl[k].at * FS); note('H3', i, cl[k].worst * 100, 0.5, true, k + ' 穿进去 ' + (cl[k].worst * 100).toFixed(1) + ' cm（' + cl[k].frames + ' 帧）'); }
   
  const co = coord(d, S, turns(d, S)); const bootLim = board ? 12 : 5;       
  if (co.boot.latP99 > bootLim) note('H7', 0, co.boot.latP99, bootLim, true, '小腿在靴子里侧歪 ' + co.boot.latP99.toFixed(1) + '°');
  for (const id in worst) { const w = worst[id]; out.push({ id, i: w.i, t: +(w.i / FS).toFixed(2), val: +(+w.val).toFixed(2), lim: w.lim, what: w.what, frames: w.n, cards: [...cards[w.i]] }); }
  return { list: out.filter(x => x.frames), co };
}

 
function band(x, b) { if (x == null || !isFinite(x)) return null; const [lo, hi] = b.r, w = Math.max(1e-6, (b.w != null ? b.w : hi - lo)); const dd = x < lo ? lo - x : x > hi ? x - hi : 0; return 100 * Math.max(0, 1 - dd / w); }

 
const SEGM = [['pelvis', 'pelvis', 0.14], ['pelvis', 'neck', 0.36], ['head', 'head', 0.08], ['hipL', 'kneeL', 0.1], ['hipR', 'kneeR', 0.1], ['kneeL', 'ankleL', 0.045], ['kneeR', 'ankleR', 0.045], ['footL', 'footL', 0.015], ['footR', 'footR', 0.015], ['shL', 'elbowL', 0.028], ['shR', 'elbowR', 0.028], ['elbowL', 'gripL', 0.022], ['elbowR', 'gripR', 0.022]];
function com(d, i) { let c = [0, 0, 0], m = 0; for (const [a, b, w] of SEGM) { c = v.add(c, v.mul(v.add(d.j(a, i), d.j(b, i)), w / 2)); m += w; } return v.mul(c, 1 / m); }

 
 
 
 
 
 
 
 
function upper(d) {
  const n = d.n, mk = () => new Array(n), wrap = a => a - 360 * Math.round(a / 360), U = { shRoll: mk(), shYaw: mk(), line: mk(), legRoll: mk(), headRoll: mk(), shYawV: mk(), skiYawV: mk() };
  const roll = x => Math.atan2(-x[1], Math.hypot(x[0], x[2])) * R2D;
  for (let i = 0; i < n; i++) {
    const J = k => d.j(k, i), sh = v.sub(J('shR'), J('shL')), hbX = d.bas[i][5], F = d.root[i][1], Rt = v.cross(F, d.root[i][2]);
    U.shRoll[i] = roll(sh); U.shYaw[i] = Math.atan2(sh[2], sh[0]) * R2D; U.headRoll[i] = roll(hbX);
    const pel = J('pelvis'), tr = v.sub(J('neck'), pel), leg = v.sub(pel, v.mul(v.add(J('footL'), J('footR')), 0.5));
    U.line[i] = (Math.atan2(leg[0], leg[1]) - Math.atan2(tr[0], tr[1])) * R2D;
    U.legRoll[i] = Math.atan2(leg[0], leg[1]) * R2D;       
    const i0 = Math.max(0, i - 2), i1 = Math.min(n - 1, i + 2), vel = v.mul(v.sub(d.root[i1][0], d.root[i0][0]), FS / (i1 - i0)), sp = v.len(vel);
    if (sp < 1 || sp > 80) { U.shYawV[i] = U.skiYawV[i] = null; continue; }       
    U.skiYawV[i] = -Math.atan2(v.dot(vel, Rt), v.dot(vel, F)) * R2D; U.shYawV[i] = wrap(U.shYaw[i] + U.skiYawV[i]);
  }
  return U;
}

 
function metrics(d, S, tr, cards, co, sm) {
  const n = d.n, gear = (d.vars || {}).ride === 'b' ? 'board' : 'ski', L = d.LEN, leg = L.thigh + L.shin, out = [];   // [card, layer, id, value]
  const U = upper(d);
  const put = (card, layer, id, x) => { if (x != null && isFinite(x)) out.push([card, layer, id, x]); };
  const inC = (i, c) => cards[i].has(c), frames = c => { const r = []; for (let i = 0; i < n; i++) if (inC(i, c)) r.push(i); return r; };
  const minutes = c => frames(c).length / FS / 60;
   
  for (const [c] of CARDS) { const m = minutes(c); if (m < 0.05) continue; const k = sm.jolts.filter(j => inC(j.i, c)).length; put(c, 'F', 'F1', k / m); }
   
  const dK = ['kneeL', 'kneeR'].map(k => S.deg[k].map((x, i) => i ? Math.abs(x - S.deg[k][i - 1]) * FS : 0));
  const hv = S.deg.headYaw.map((x, i) => i ? Math.abs(x - S.deg.headYaw[i - 1]) * FS : 0);
  const d2 = k => S.pos[k].map((q, i) => i > 1 ? v.len(v.add(v.sub(q, v.mul(S.pos[k][i - 1], 2)), S.pos[k][i - 2])) * 1000 : 0);
  const D2 = ['p_head', 'p_gripL', 'p_gripR', 'p_pelvis'].map(d2);
  for (const [c] of CARDS) { const f = frames(c); if (f.length < 20) continue;
    if (c !== 'land') put(c, 'F', 'F3k', pct(f.map(i => Math.max(dK[0][i], dK[1][i])), 0.99));
    put(c, 'F', 'F3h', pct(f.map(i => hv[i]), 0.99));
    put(c, 'F', 'F4', Math.max(...f.map(i => Math.max(D2[0][i], D2[1][i], D2[2][i], D2[3][i]))));
  }
   
  if (co.lags['躯干侧倾']) put('turn', 'F', 'F6', -co.lags['躯干侧倾'].lag);
  if (co.lags['输入（玩家的转向）']) put('turn', 'F', 'F7', -co.lags['输入（玩家的转向）'].lag);
   
  for (const t of tr.list) { const c = cards[Math.floor((t.i0 + t.i1) / 2)].has('carve') ? 'carve' : 'turn', mid = q => { const a = t.c[q].slice(13, 20); return a.reduce((s, x) => s + x, 0) / a.length; };
    const apex = Math.floor((t.i0 + t.i1) / 2), J = k => d.j(k, apex), hip = v.mul(v.add(J('hipL'), J('hipR')), 0.5);
     
     
     
    { let sum = 0, fr = 0, k = 0; for (let i = t.i0 + Math.floor(0.4 * (t.i1 - t.i0)); i <= t.i0 + Math.ceil(0.6 * (t.i1 - t.i0)); i++) { const ln = d.s('lean', i); if (Math.abs(ln) < 0.1) continue;
        const c_ = com(d, i), aL = d.j('ankleL', i), aR = d.j('ankleR', i), sg = Math.sign(ln), inn = sg > 0 ? aR : aL, out = sg > 0 ? aL : aR;
        const gy = (aL[1] + aR[1]) / 2, gx = c_[0] - (c_[1] - gy) * Math.tan(ln), sp = (gx - inn[0]) / ((out[0] - inn[0]) || 1e-6), w = Math.abs(out[0] - inn[0]) * 100;
        sum += Math.max(0, -sp * w, (sp - 1) * w - 3); fr += sp; k++; }
      if (k) { put(c, 'R', 'R0', sum / k); put(c, 'R', 'R0s', fr / k); } }
    put(c, 'R', 'Rincl', Math.abs(mid('incl'))); put(c, 'R', 'RkLong', mid('kneeO')); put(c, 'R', 'RkShort', mid('kneeI')); put(c, 'R', 'RhipH', mid('hipH'));
    put(c, 'R', 'RhandH', ((J('gripL')[1] + J('gripR')[1]) / 2 - hip[1]) / leg); put(c, 'R', 'Rspr', v.len(v.sub(J('gripL'), J('gripR'))) / leg);
    put(c, 'R', 'Rtwist', Math.abs(mid('twist'))); put(c, 'R', 'Rperiod', 2 * t.T);
     
    { const s = t.side, m0 = t.i0 + Math.floor(0.4 * (t.i1 - t.i0)), m1 = t.i0 + Math.ceil(0.6 * (t.i1 - t.i0)), avg = f => { let a = 0, k = 0; for (let i = m0; i <= m1; i++) { const x = f(i); if (x != null) { a += x; k++; } } return k ? a / k : null; };
      put(c, 'R', 'Rshline', avg(i => s * U.line[i]));
       
       
      { const lg = avg(i => s * U.legRoll[i]), ln = avg(i => s * U.line[i]), sp = avg(i => d.s('speed', i)); if (lg != null && lg > 12) { const u = Math.max(0, Math.min(1, (sp - 4) / 9)), tgt = 0.15 + 0.35 * u * u * (3 - 2 * u); put(c, 'R', 'Rtrunk', (lg - ln) / lg - tgt); put(c, 'R', sp < 10 ? 'RtrunkSlow' : 'RtrunkFast', (lg - ln) / lg); } }                                      
       
      { const a = Math.max(0, t.i0 - 15), b = Math.min(n, t.i1 + 15), Ln = [], Sh = []; for (let i = a; i < b; i++) { Ln.push(U.legRoll[i]); Sh.push(U.shRoll[i]); } const x = A.xlag(Ln, Sh, 24); if (x.r >= 0.8 && Math.abs(x.lag) < 0.39) put(c, 'R', 'Rshlead', -x.lag); }
      put(c, 'R', 'Rshyaw', avg(i => U.shYawV[i] == null ? null : s * U.shYawV[i]));        
      { const y = []; for (let i = t.i0; i < t.i1; i++) y.push(U.shYaw[i]); const m = y.reduce((p, q) => p + q, 0) / y.length; put(c, 'R', 'Rshfree', Math.sqrt(y.reduce((p, q) => p + (q - m) ** 2, 0) / y.length)); }       
       
      { const ln = avg(i => Math.abs(d.p('lean', i)) * R2D); if (ln > 6) put(c, 'R', 'Rheadk', avg(i => Math.abs(U.headRoll[i])) / ln); const h = []; for (let i = t.i0; i < t.i1; i++) h.push(Math.abs(U.headRoll[i])); put(c, 'R', 'Rheadabs', pct(h, 0.95)); } }
     
    if (gear === 'ski') { put(c, 'E', 'E3el', (S.deg.elbowL[apex] + S.deg.elbowR[apex]) / 2); put(c, 'E', 'E3fwd', ((J('chest')[2] - J('gripL')[2]) + (J('chest')[2] - J('gripR')[2])) / 2); }
    const kO = t.c.kneeO, still = kO.filter((x, k) => k && Math.abs(x - kO[k - 1]) * 32 / t.T < 20).length / (kO.length - 1); put(c, 'E', 'E4', still);
  }
   
  { const ok = i => (d.flag[i] & 2) && !(d.flag[i] & 1) && !(d.s('crash', i) > 0) && !(d.p('dp', i) > 0), al = i => Math.abs(d.p('lean', i)); let pk = 0;
    for (let i = 1; i < n - 18; i++) { if (!ok(i)) { pk = 0; continue; } pk = Math.max(pk, al(i - 1)); if (!(al(i - 1) >= 0.05 && al(i) < 0.05)) continue; const big = pk > 0.15, side = Math.sign(d.p('lean', i - 1)); pk = 0; if (!big) continue;
       
      { let m = 0, good = true, cnt = 0; for (let k = i; k <= i + 18; k++) { if (!ok(k)) good = false; if (d.p('tuck', k) > 0.4) continue; m = Math.max(m, Math.max(0, Math.abs(U.line[k]) - 0.6 * Math.abs(U.legRoll[k]))); cnt++; } if (good && cnt >= 6) put('edge', 'R', 'Rshline0', m); }       
       
      if (i + 30 < n) { let stay = true; for (let k = i; k <= i + 24; k++) if (al(k) >= 0.08 || !ok(k)) stay = false; if (stay) { let m = 0; for (let k = i; k <= i + 30; k++) m = Math.max(m, -side * U.shRoll[k]); put('turn', 'R', 'Rshtip', m); } } } }
   
  for (let k = 1; k < tr.list.length; k++) { const b = tr.list[k]; if (tr.list[k - 1].i1 !== b.i0) continue; const i0 = b.i0, zc = (x, i) => i - 1 + x(i - 1) / ((x(i - 1) - x(i)) || 1e-9); let best = null;
    for (let i = Math.max(1, i0 - 30); i <= Math.min(n - 1, i0 + 30); i++) if (U.shRoll[i - 1] * b.side <= 0 && U.shRoll[i] * b.side > 0) { const z = zc(j => U.shRoll[j], i); if (best == null || Math.abs(z - i0) < Math.abs(best - i0)) best = z; }
    if (best != null) { let lz = null; for (let i = Math.max(1, i0 - 30); i <= Math.min(n - 1, i0 + 30); i++) if (U.legRoll[i - 1] * b.side <= 0 && U.legRoll[i] * b.side > 0) { const z = zc(j => U.legRoll[j], i); if (lz == null || Math.abs(z - i0) < Math.abs(lz - i0)) lz = z; } if (lz != null) put('edge', 'R', 'Rshlead0', (lz - best) / FS); } }
   
  for (let k = 1; k < tr.list.length; k++) { const b = tr.list[k]; if (tr.list[k - 1].i1 !== b.i0) continue; const i0 = b.i0, zc = (x, i) => i - 1 + x(i - 1) / ((x(i - 1) - x(i)) || 1e-9), eg = i => S.deg.edgeL[i] + S.deg.edgeR[i];
    const near = g => { let z0 = null; for (let i = Math.max(1, i0 - 30); i <= Math.min(n - 1, i0 + 30); i++) if (g(i - 1) * g(i) < 0) { const z = zc(g, i); if (z0 == null || Math.abs(z - i0) < Math.abs(z0 - i0)) z0 = z; } return z0; };
    const zb = near(i => U.legRoll[i]), ze = near(eg); if (zb != null && ze != null) put('edge', 'R', 'Rcomlead', (ze - zb) / FS); }
   
  for (const c of ['turn', 'carve']) { const L_ = tr.list.filter(t => t.side < 0 && cards[t.i0 + 1].has(c)), R_ = tr.list.filter(t => t.side > 0 && cards[t.i0 + 1].has(c)); if (L_.length < 2 || R_.length < 2) continue;
    const m = (ts, q) => ts.reduce((s, t) => s + t.c[q].slice(13, 20).reduce((a, x) => a + x, 0) / 7, 0) / ts.length;
    put(c, 'E', 'E5', Math.max(...['kneeO', 'incl'].map(q => Math.abs(m(L_, q) - m(R_, q)) / Math.max(5, (Math.abs(m(L_, q)) + Math.abs(m(R_, q))) / 2)))); }
   
  if (tr.list.length >= 3) { const a = tr.list[0].i0, b = tr.list[tr.list.length - 1].i1, ry = i => Math.atan2(d.root[i][1][0], -d.root[i][1][2]) * R2D;
    const tv = [], ch = []; for (let i = a; i < b; i++) { tv.push(ry(i)); ch.push(ry(i) + S.deg.chestYaw[i] - S.deg.chestYaw[a]); }
    const sd = x => { const m = x.reduce((s, y) => s + y, 0) / x.length; return Math.sqrt(x.reduce((s, y) => s + (y - m) ** 2, 0) / x.length); };
    if (sd(tv) > 3) put(tr.list.some(t => cards[t.i0 + 1].has('carve')) ? 'carve' : 'turn', 'E', 'E1', sd(ch) / sd(tv)); }
   
  { const f = frames('glide'); if (f.length > 60) { const hy = i => d.j('head', i)[1], y = f.map(i => { let s = 0, k = 0; for (let j = Math.max(0, i - 15); j <= Math.min(n - 1, i + 15); j++) { s += hy(j); k++; } return hy(i) - s / k; }); put('glide', 'E', 'E2', (pct(y, 0.95) - pct(y, 0.05)) * 100); } }
   
  for (const e of d.ev.filter(e => e[1] === 'takeoff')) { const i = Math.round(e[0] * FS); if (i < 2) continue; put('takeoff', 'R', 'RpopK', (S.deg.kneeL[i] + S.deg.kneeR[i]) / 2);
    let mx = 0; for (let k = Math.max(0, i - 48); k < i; k++) mx = Math.max(mx, (S.deg.kneeL[k] + S.deg.kneeR[k]) / 2); put('takeoff', 'R', 'RcrouchK', mx); }
  for (const e of d.ev.filter(e => e[1] === 'land')) { const i = Math.round(e[0] * FS); let mx = 0, at = i; for (let k = i; k < Math.min(n, i + 48); k++) { const q = (S.deg.kneeL[k] + S.deg.kneeR[k]) / 2; if (q > mx) { mx = q; at = k; } }
    const airT = e[3] || 0; put('land', 'R', 'RlandK', mx); put('land', 'R', 'Rabsorb', (at - i) / FS); out.push(['land', 'X', 'airT', airT]); }
   
  { const f = frames('stop'); if (f.length) { const last = f[f.length - 1], w = []; for (let i = last; i < Math.min(n, last + 30); i++) w.push(d.j('pelvis', i)[0]); if (w.length > 10) put('stop', 'E', 'Estill', (Math.max(...w) - Math.min(...w)) * 100); } }
  return out;
}

 
function scoreAll(dir) {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort(), per = {}, hardAll = [], samples = [], cover = {};
  for (const f of files) {
    const d = load(path.join(dir, f)); d.sc = d.sc || {}; const gear = (d.vars || {}).ride === 'b' ? 'board' : 'ski';
    const S = series(d), tr = turns(d, S), cards = cardsOf(d, tr), sm = smooth(d, S), H = hard(d, S, cards);
    for (const h of H.list) for (const c of h.cards.length ? h.cards : ['glide']) hardAll.push(Object.assign({ scn: d.id, gear, card: c }, h));
    for (const [c, layer, id, x] of metrics(d, S, tr, cards, H.co, sm)) samples.push({ scn: d.id, gear, card: c, layer, id, x, style: d.sc.style });
     
    for (let i = 0; i < d.n; i++) for (const c of cards[i]) { const s = d.s('speed', i), b = s < 8 ? '低速' : s < 15 ? '中速' : '高速', k = gear + '|' + c; cover[k] = cover[k] || { 低速: 0, 中速: 0, 高速: 0 }; cover[k][b] += 1 / FS; }
  }
   
  const res = {};
  for (const g of Object.keys(GEARS)) for (const [c, zh] of CARDS) {
    const key = g + '|' + c, sm_ = samples.filter(s => s.gear === g && s.card === c), hs = hardAll.filter(h => h.gear === g && h.card === c);
    const lay = {}, det = [];
    for (const L of ['F', 'R', 'E']) { let ws = 0, s = 0;
      const ids = [...new Set(sm_.filter(x => x.layer === L).map(x => x.id))];
      for (const id of ids) { const b = BANDS.get(id, g, c); if (!b) continue; const xs = sm_.filter(x => x.layer === L && x.id === id).map(x => x.x), med = pct(xs, 0.5), p = band(med, b);
        if (p == null) continue; s += p * b.conf; ws += b.conf; det.push({ layer: L, id, zh: b.zh, n: xs.length, med: +med.toFixed(3), lo: +pct(xs, 0.1).toFixed(3), hi: +pct(xs, 0.9).toFixed(3), band: b.r, src: b.src, score: Math.round(p) }); }
      lay[L] = ws ? s / ws : null; }
    const has = Object.values(lay).some(x => x != null) || hs.length;
    if (!has && !(cover[key])) continue;
    const W = { F: 0.35, R: 0.40, E: 0.25 }; let tw = 0, ts = 0; for (const L in W) if (lay[L] != null) { ts += W[L] * lay[L]; tw += W[L]; }
    const fail = hs.length > 0, total = fail ? 0 : tw ? ts / tw : null;
    res[key] = { gear: g, card: c, zh, fail, total: total == null ? null : Math.round(total), F: lay.F == null ? null : Math.round(lay.F), R: lay.R == null ? null : Math.round(lay.R), E: lay.E == null ? null : Math.round(lay.E), hard: hs.sort((a, b) => b.frames - a.frames).slice(0, 8), det, cover: cover[key] || null };
  }
  return { at: new Date(0).toISOString(), dir, scenarios: files.length, cards: res };
}
module.exports = { scoreAll, band, CARDS, GEARS, upper };
if (require.main === module) {
  const R = scoreAll(dir), base = path.join(__dirname, 'baseline.json');
  if (opt('--json')) fs.writeFileSync(opt('--json'), JSON.stringify(R, null, 1));
  const B = fs.existsSync(base) ? JSON.parse(fs.readFileSync(base, 'utf8')) : null;
  let bad = 0; console.log(`场景 ${R.scenarios} 个\n${'卡'.padEnd(14)}硬规则   F    R    E   总分  比基线`);
  for (const k in R.cards) { const r = R.cards[k], b = B && B.cards[k], dlt = b && r.total != null && b.total != null ? r.total - b.total : null, gate = r.fail || (r.total != null && r.total < 80) || (dlt != null && dlt < -3);
    if (gate) bad++;
    console.log(`${(GEARS[r.gear] + r.zh).padEnd(12)} ${r.fail ? '不过 ' : '过   '} ${String(r.F ?? '–').padStart(4)} ${String(r.R ?? '–').padStart(4)} ${String(r.E ?? '–').padStart(4)} ${String(r.total ?? '–').padStart(5)}  ${dlt == null ? '' : (dlt >= 0 ? '+' : '') + dlt}${gate ? '  ← 拦下' : ''}`);
    for (const h of r.hard.slice(0, 3)) console.log(`      ${h.id} ${h.what}（${h.scn} ${h.t}s，共 ${h.frames} 帧）`); }
  if (args.includes('--baseline')) { fs.writeFileSync(base, JSON.stringify(R, null, 1)); console.log('已存成新的基线'); }
  if (opt('--html')) require('./report.js').write(R, B, opt('--html'));
  process.exitCode = bad ? 1 : 0;
}
