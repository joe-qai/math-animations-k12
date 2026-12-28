/* 三角形面积：两个完全一样的三角形拼成平行四边形（一般三角形，非直角） */
const PROBLEM = {
  src: 'problem.png', srcW: 1500, srcH: 160,
  boxes: {
    base: [[402, 44, 561, 116]],
    height: [[595, 44, 754, 116]],
    ask: [[880, 44, 1122, 116]],
  },
};

const TAGS = {
  intro: ['01', '审题 · 读条件', 'Read the problem'],
  copy: ['02', '复制与旋转', 'Copy and rotate'],
  para: ['03', '拼成平行四边形', 'Make a parallelogram'],
  outro: ['04', '公式与小结', 'Formula and recap'],
};

const K = 100;
const Ap = [180, 700], Bp = [780, 700], Cp = [400, 300];
const Mp = mid(Bp, Cp);                      // 旋转中心：边 BC 的中点
const A2p = [Bp[0] + Cp[0] - Ap[0], Bp[1] + Cp[1] - Ap[1]];   // 旋转 180° 后的 A'
const Hp = [Cp[0], Bp[1]];                   // 高的垂足
const T1 = [Ap, Bp, Cp];
const T2 = [Ap, Cp, Bp];                     // 同一三角形，反向环绕

function fig(st) {
  const g = st.glow || {};
  const triP = st.tri === undefined ? 1 : st.tri;
  glow([Ap, Bp], C.blue, g.base || 0);
  glow([Cp, Hp], C.green, g.height || 0);
  if (st.half) fillPts(T1, C.yellow, 0.16 * st.half);
  if (st.para) fillPts([Ap, Bp, A2p, Cp], C.green, 0.10 * st.para);
  draw([Ap, Bp], { c: C.blue, w: 6, p: clamp(triP * 3), seed: 1 });
  draw([Bp, Cp], { c: C.ink, w: 5, p: clamp(triP * 3 - 1), seed: 2 });
  draw([Cp, Ap], { c: C.ink, w: 5, p: clamp(triP * 3 - 2), seed: 3 });
  if (st.alt) draw([Cp, Hp], { c: C.green, w: 4, dash: [12, 10], p: st.alt, single: true, rough: 0.3 });
  ptLabel('A', Ap, -36, 30, clamp(triP * 3));
  ptLabel('B', Bp, 24, 30, clamp(triP * 3 - 1));
  ptLabel('C', Cp, -10, -42, clamp(triP * 3 - 2));
  if (st.len) {
    txt('6 米', (Ap[0] + Bp[0]) / 2, Bp[1] + 46, { size: 40, f: MF, c: C.blue, pop: st.len });
    txt('4 米', Cp[0] - 76, (Cp[1] + Hp[1]) / 2, { size: 40, f: MF, c: C.green, pop: clamp(st.len * 2 - 0.6) });
  }
  if (st.right) rightM(Hp, Ap, Cp, C.green, 24, st.right);
  if (st.mid) {
    dot(Mp[0], Mp[1], C.red, 8);
    ptLabel('M', Mp, 18, -24, st.mid, C.red);
    tickM(Bp, Mp, 1, C.red, st.mid);
    tickM(Mp, Cp, 1, C.red, st.mid);
  }
  if (st.copy !== undefined) {
    let pts = st.copy;
    if (typeof pts === 'number') pts = rotAbout(rotAbout(T2, Mp, 0, 1), Mp, 0, 1);
    draw(pts.concat([pts[0]]), { c: C.red, w: 6, rough: 0.5, p: 1, seed: 9 });
    fillPts(pts, C.red, 0.14);
  }
  if (st.paraEdge) {
    draw([Ap, A2p], { c: C.green, w: 5, p: st.paraEdge, seed: 7 });
    draw([Bp, A2p], { c: C.green, w: 5, p: clamp(st.paraEdge * 2 - 1), seed: 8 });
    ptLabel("A'", A2p, 20, -24, clamp(st.paraEdge * 2 - 1), C.green);
  }
  if (st.q) txt('?', 560, 480, { size: 90, f: MF, c: C.red, pop: st.q });
}

const SC = {};

SC.intro = (lt, S) => {
  const { P, at } = S;
  txt('三角形的面积 · 为什么除以二', 960, 150, { size: 62, p: P(0.2, 0.9) });
  txt('Area of a triangle: why divide by 2', 960, 202, { size: 34, f: EN, c: C.blue, p: P(0.6, 0.8) });
  problemCard(P(0.4, 0.7));
  const B = PROBLEM.boxes;
  hiBox(B.base, C.blue, at(0, 0.25), lt);
  hiBox(B.height, C.green, at(0, 0.65), lt);
  hiBox(B.ask, C.red, at(1, 0.2), lt);
  if (lt > at(2, 0.3)) chip('把图形变一变', 590, C.green, P(at(2, 0.4), 0.6));
};

SC.copy = (lt, S) => {
  const { P, at } = S;
  const slide = eio(P(at(0, 0.25), 1.2));
  const copyPts0 = T2.map(([x, y]) => [x + 150 * slide, y - 90 * slide]);
  const rot = eio(P(at(1, 0.15), Math.max(1.0, S.dur(1) * 0.7)));
  const copyPts = rotAbout(T2, Mp, PI * rot, 1);
  fig({ tri: 1, alt: 1, len: 1, right: 1, mid: P(at(1, 0.05), 0.5),
    copy: lt < at(1, 0.05) ? copyPts0 : copyPts,
    glow: { base: bump(lt, at(0, 0.2)), height: bump(lt, at(0, 0.6)) },
    paraEdge: P(at(1, 0.7), 0.8), para: P(at(1, 0.65), 0.8) });
  if (lt > at(0, 0.2) && lt < at(1, 0.05)) {
    txt('完全一样', 780, 420, { size: 44, c: C.red, pop: P(at(0, 0.4), 0.5) });
  }
  if (lt > at(1, 0.1)) {
    txt('旋转半圈', 620, 220, { size: 46, c: C.red, pop: P(at(1, 0.1), 0.5) });
  }
  board(1);
  bl(0, '关键一步 Key step:', 0, lt, { c: C.gray, size: 32 });
  bl(1, '复制一个完全一样的三角形', at(0, 0.2), lt, { c: C.red });
  bl(3, '绕边 BC 的中点 M 旋转 180°', at(1, 0.15), lt, { c: C.red });
  bl(5, '⇒ 两个三角形拼成平行四边形', at(1, 0.65), lt, { c: C.green, size: 44 });
};

SC.para = (lt, S) => {
  const { P, at } = S;
  fig({ tri: 1, alt: 1, len: 1, right: 1, mid: 1, para: 1, paraEdge: 1, half: 1,
    glow: { base: bump(lt, at(0, 0.1)) + bump(lt, at(1, 0.15), 1.4),
            height: bump(lt, at(1, 0.45), 1.4) } });
  if (lt > at(2, 0.2)) {
    const sweep = eio(P(at(2, 0.2), 0.9));
    const yTop = Bp[1] - (Bp[1] - Cp[1]) * sweep;
    fillPts([[Ap[0], Bp[1]], [Bp[0], Bp[1]], [A2p[0], yTop], [Cp[0], yTop]], C.green, 0.20);
    txt('24 平方米', 700, 230, { size: 56, f: MF, c: C.green, pop: P(at(2, 0.5), 0.6) });
  }
  if (lt > at(3, 0.2)) {
    draw([Bp, Cp], { c: C.red, w: 8, p: P(at(3, 0.2), 0.7), single: true, rough: 0.3 });
    txt('12 平方米', 300, 540, { size: 56, f: MF, c: C.red, pop: P(at(3, 0.55), 0.6) });
  }
  board(1);
  bl(0, '平行四边形 Parallelogram:', 0, lt, { c: C.gray, size: 32 });
  bl(1, '底 = 6 米，高 = 4 米', at(1, 0.15), lt, { c: C.blue });
  bl(2, 'S平 = 6 × 4 = 24 平方米', at(2, 0.25), lt, { c: C.green, size: 44 });
  bl(4, '一个三角形占一半', at(3, 0.15), lt);
  bl(5, 'S△ = 24 ÷ 2 = 12 平方米', at(3, 0.5), lt, { c: C.red, size: 46 });
  stamp(1540, 770, '12 平方米', P(at(3, 0.7), 0.5), C.red, 48);
};

SC.outro = (lt, S) => {
  const { P, at } = S;
  fig({ tri: 1, alt: 1, len: 1, right: 1, mid: 1, para: 1, paraEdge: 1,
    half: (lt < at(1, 0.7) ? 1 : 0),
    glow: { height: bump(lt, at(2, 0.1), 1.3) } });
  if (lt > at(1, 0.1)) {
    fillPts(T1, C.yellow, 0.22 * P(at(1, 0.1), 0.6));
    fillPts([Bp, A2p, Cp], C.red, 0.22 * P(at(1, 0.3), 0.6));
    txt('两个拼成一个', 590, 210, { size: 46, c: C.red, pop: P(at(1, 0.3), 0.6) });
  }
  if (lt > at(2, 0.25)) bubble(590, 190, '底 ⊥ 高，单位是平方米', P(at(2, 0.25), 0.6), { size: 36, c: C.green });
  board(1);
  bl(0, '一句话记住 Remember:', 0, lt, { c: C.gray, size: 32 });
  bl(1, '三角形面积 = 底 × 高 ÷ 2', at(0, 0.15), lt, { c: C.red, size: 46 });
  bl(3, '除以 2：两个一样的三角形', at(1, 0.2), lt);
  bl(4, '        才能拼成平行四边形', at(1, 0.55), lt);
  bl(6, '底和高必须互相垂直', at(2, 0.3), lt, { c: C.green });
  stamp(1520, 785, 'S = 底 × 高 ÷ 2', P(at(0, 0.55), 0.6), C.red, 48);
};
