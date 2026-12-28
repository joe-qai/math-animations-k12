/* 平均数：移多补少（120 / 130 / 140 / 150 → 135） */
const PROBLEM = {
  src: 'problem.png', srcW: 1500, srcH: 240,
  boxes: {
    nums: [[554, 44, 1028, 116]],
    ask: [[1260, 44, 1456, 116], [34, 124, 184, 196]],
  },
};

const TAGS = {
  intro: ['01', '审题 · 读条件', 'Read the problem'],
  move: ['02', '移多补少', 'Move the extra'],
  calc: ['03', '列式计算', 'Compute'],
  outro: ['04', '范围与小结', 'Range and recap'],
};

const BASE = 730, K = 3;
const XS = [180, 380, 580, 780], BW = 120;
const VAL = [120, 130, 140, 150], AVG = 135;
const COLS = [C.blue, C.green, C.yellow, C.red];

function barH(v) { return (BASE - 730 + v * K); }
function barPts(i, v) {
  const x = XS[i], h = barH(v);
  return [[x, BASE], [x + BW, BASE], [x + BW, BASE - h], [x, BASE - h]];
}

function fig(st) {
  const g = st.glow || {};
  const vals = st.vals || VAL;
  const show = st.show === undefined ? 1 : st.show;
  for (let i = 0; i < 4; i++) {
    const p = clamp(show * 4 - i);
    if (p <= 0) continue;
    const v = vals[i];
    const pts = barPts(i, v);
    fillPts(pts, COLS[i], 0.28);
    draw(pts.concat([pts[0]]), { c: COLS[i], w: 5, p, seed: i + 1, rough: 0.5 });
    txt(String(v), XS[i] + BW / 2, BASE - barH(v) - 30, { size: 40, f: MF, c: COLS[i], pop: p });
    txt(['同学甲', '同学乙', '同学丙', '同学丁'][i], XS[i] + BW / 2, BASE + 36, { size: 30, c: C.gray, pop: p });
  }
  if (st.avgLine) {
    const y = BASE - AVG * K;
    draw([[100, y], [960, y]], { c: C.red, w: 4, dash: [14, 10], p: st.avgLine, single: true, rough: 0.3 });
    txt('135', 100, y - 18, { size: 38, f: MF, c: C.red, al: 'left', pop: st.avgLine });
  }
  if (st.chips) {
    st.chips.forEach(([x, y, label, col], k) => {
      fillPts([[x - 34, y - 20], [x + 34, y - 20], [x + 34, y + 20], [x - 34, y + 20]], col, 0.9);
      txt(label, x, y + 2, { size: 32, f: MF, c: '#ffffff', pop: 1 });
    });
  }
  if (st.call) {
    Object.entries(st.call).forEach(([k, [x, y, label, col]]) => {
      txt(label, x, y, { size: 36, f: MF, c: col, pop: 1 });
    });
  }
}

const SC = {};

SC.intro = (lt, S) => {
  const { P, at } = S;
  txt('平均数 · 移多补少', 960, 150, { size: 62, p: P(0.2, 0.9) });
  txt('Average: move the extra to the shorter bars', 960, 202, { size: 34, f: EN, c: C.blue, p: P(0.6, 0.8) });
  problemCard(P(0.4, 0.7));
  const B = PROBLEM.boxes;
  hiBox(B.nums, C.blue, at(0, 0.25), lt);
  hiBox(B.ask, C.red, at(1, 0.2), lt);
  if (lt > at(2, 0.3)) chip('移多补少', 590, C.green, P(at(2, 0.3), 0.6));
};

SC.move = (lt, S) => {
  const { P, at } = S;
  const s1 = eio(P(at(2, 0.15), Math.max(0.9, S.dur(2) * 0.7)));
  const s2 = eio(P(at(4, 0.15), Math.max(0.9, S.dur(4) * 0.7)));
  const vals = [
    120 + 15 * s1,
    130 + 5 * s2,
    140 - 5 * s2,
    150 - 15 * s1,
  ];
  const chips = [];
  if (s1 > 0 && s1 < 1) {
    const x = 840 + (240 - 840) * s1, y = 240 - Math.sin(PI * s1) * 90;
    chips.push([x, y, '15', C.red]);
  }
  if (s2 > 0 && s2 < 1) {
    const x = 640 + (440 - 640) * s2, y = 260 - Math.sin(PI * s2) * 70;
    chips.push([x, y, '5', C.yellow]);
  }
  const call = {};
  if (lt >= at(1, 0.2) && lt < at(2, 0.3)) {
    call.a = [840, 210, '多 15', C.red]; call.b = [230, 300, '少 15', C.blue];
  }
  if (lt >= at(3, 0.2) && lt < at(4, 0.3)) {
    call.c = [640, 230, '多 5', C.yellow]; call.d = [440, 265, '少 5', C.green];
  }
  fig({ show: P(0.1, 1.4), vals, avgLine: P(at(0, 0.5), 0.8), chips, call,
    glow: { a: bump(lt, at(1, 0.1)), d: bump(lt, at(2, 0.1)), c: bump(lt, at(3, 0.1)), b: bump(lt, at(4, 0.1)) } });
  board(1);
  bl(0, '移多补少 Move the extra:', 0, lt, { c: C.gray, size: 32 });
  bl(1, '150 比 135 多 15', at(1, 0.15), lt, { c: C.red });
  bl(2, '120 比 135 少 15 ⇒ 移 15', at(2, 0.2), lt, { c: C.blue });
  bl(4, '140 多 5，130 少 5', at(3, 0.2), lt, { c: C.yellow });
  bl(5, '再移 5 ⇒ 四根一样高', at(4, 0.2), lt, { c: C.green, size: 44 });
};

SC.calc = (lt, S) => {
  const { P, at } = S;
  fig({ vals: [AVG, AVG, AVG, AVG], avgLine: 1 });
  if (lt > at(0, 0.2)) stamp(560, 210, '135 个', P(at(0, 0.2), 0.6), C.red, 52);
  if (lt > at(1, 0.05)) {
    const e = eio(P(at(1, 0.05), Math.max(0.9, S.dur(1) * 0.65)));
    flyText('540 ÷ 4', [560, 560], [560, 290], e, { c: C.green, size: 46 });
    slideSeg([120, BASE - AVG * K], [920, BASE - AVG * K], [120, BASE - AVG * K], [920, BASE - AVG * K], e, { c: C.red, w: 7 });
  }
  board(1);
  bl(0, '算一算 Compute:', 0, lt, { c: C.gray, size: 32 });
  bl(1, '移平以后：135 个', at(0, 0.2), lt, { c: C.red, size: 44 });
  bl(3, '总数 = 120 + 130 + 140 + 150 = 540', at(1, 0.15), lt);
  bl(4, '平均数 = 540 ÷ 4 = 135', at(1, 0.55), lt, { c: C.green, size: 46 });
  stamp(1540, 770, '平均数 = 135', P(at(1, 0.7), 0.5), C.red, 48);
};

SC.outro = (lt, S) => {
  const { P, at } = S;
  fig({ vals: [AVG, AVG, AVG, AVG], avgLine: 1 });
  if (lt > at(0, 0.2)) {
    const yMax = BASE - 150 * K, yMin = BASE - 120 * K;
    draw([[100, yMax], [960, yMax]], { c: C.blue, w: 3, dash: [10, 8], p: P(at(0, 0.2), 0.6), single: true });
    draw([[100, yMin], [960, yMin]], { c: C.blue, w: 3, dash: [10, 8], p: P(at(0, 0.2), 0.6), single: true });
    txt('最大值 150', 130, yMax - 20, { size: 32, f: MF, c: C.blue, al: 'left', pop: P(at(0, 0.3), 0.5) });
    txt('最小值 120', 130, yMin + 32, { size: 32, f: MF, c: C.blue, al: 'left', pop: P(at(0, 0.3), 0.5) });
  }
  board(1);
  bl(0, '一句话记住 Remember:', 0, lt, { c: C.gray, size: 32 });
  bl(1, '平均数 = 总数 ÷ 份数', 0.1, lt, { c: C.red, size: 46 });
  bl(3, '不大于最大值，不小于最小值', at(0, 0.25), lt, { c: C.blue, size: 42 });
  bl(5, '一组数全都相等时', at(1, 0.15), lt);
  bl(6, '平均数才恰好等于它们', at(1, 0.5), lt, { c: C.green });
  stamp(1540, 785, '最小值 ≤ 平均数 ≤ 最大值', P(at(0, 0.6), 0.5), C.red, 38);
};
