/* 除数是两位数的除法：84÷21=4，96÷22=4……8（试商、乘减比、调商） */
const PROBLEM = {
  src: 'problem.png', srcW: 1500, srcH: 160,
  boxes: {
    eightyfour: [[110, 38, 430, 120]],
    twentyone: [[460, 38, 760, 120]],
    ask: [[900, 38, 1320, 120]],
  },
};
const TAGS = {
  intro: ['01', '审题 · 分书', 'Read the problem'],
  try: ['02', '看成整十数试商', 'Try a quotient'],
  adjust: ['03', '乘减比，调商', 'Multiply, subtract, compare'],
  steps: ['04', '试商四步', 'Four steps'],
  outro: ['05', '余数要比除数小', 'Recap'],
};
function bookRows(rows, per, x0, y0, p = 1) {
  for (let r = 0; r < rows; r++) for (let c = 0; c < per; c++) {
    const pp = clamp(p - (r * per + c) * 0.002);
    if (pp <= 0.01) continue;
    const x = x0 + c * 28, y = y0 + r * 56;
    fillPts([[x, y], [x+22, y], [x+22, y+42], [x, y+42]], C.blue, 0.55 * pp);
    draw([[x, y], [x+22, y], [x+22, y+42], [x, y+42], [x, y]], { c: C.ink, w: 1.5, p: pp, single: true });
  }
}
function bar(n, x, y, w, col, p = 1) {
  const len = w * n / 100;
  fillPts([[x, y], [x+len, y], [x+len, y+48], [x, y+48]], col, 0.7 * p);
  draw([[x, y], [x+len, y], [x+len, y+48], [x, y+48], [x, y]], { c: C.ink, w: 3, p, single: true });
  txt(String(n), x + len / 2, y + 32, { size: 34, f: MF, c: C.ink, p });
}

const SC = {};
SC.intro = (lt, S) => {
  const { P, at } = S;
  txt('除数是两位数的除法', 960, 150, { size: 62, p: P(0.2, 0.9) });
  txt('Two-digit divisors: 84 ÷ 21', 960, 202, { size: 34, f: EN, c: C.blue, p: P(0.6, 0.8) });
  problemCard(P(0.4, 0.7));
  hiBox(PROBLEM.boxes.eightyfour, C.blue, at(0, 0.2), lt);
  hiBox(PROBLEM.boxes.twentyone, C.green, at(0, 0.5), lt);
  hiBox(PROBLEM.boxes.ask, C.red, at(1, 0.2), lt);
  bookRows(4, 21, 340, 350, P(at(2, 0.2), 1.4));
  txt('每行 21 本', 1040, 420, { size: 44, f: MF, c: C.green, pop: P(at(2, 0.4), 0.5) });
  txt('4 行 = 4 个班', 1040, 520, { size: 44, f: MF, c: C.red, pop: P(at(2, 0.7), 0.5) });
};
SC.try = (lt, S) => {
  const { P, at } = S;
  const all = S.dur(0) + S.dur(1) + S.dur(2);
  const flow = eio(P(0.1, all - 0.4));
  bookRows(4, 21, 220, 350, flow);
  txt('把 21 看成 20 来试商', 960, 200, { size: 56, p: P(0.2, 0.7) });
  const m = eio(P(at(0, 0.25), 1.0));
  txt('21', 480 + 80 * m, 390, { size: 76, f: MF, c: C.blue, p: 1 });
  arrow([[560, 390], [640, 390]], { c: C.blue, w: 5, p: m });
  txt('20', 760, 390, { size: 76, f: MF, c: C.red, pop: P(at(0, 0.5), 0.5) });
  txt('84 里有 4 个 20', 1240, 390, { size: 46, f: MF, c: C.purple, pop: P(at(0, 0.6), 0.6) });
  txt('试商 4', 960, 540, { size: 64, f: MF, c: C.red, pop: P(at(1, 0.2), 0.6) });
  bar(84, 460, 610, 950, C.green, P(at(1, 0.4), 0.7));
  if (lt > at(2, 0.2)) stamp(960, 760, '21 × 4 = 84，余 0 ✓', P(at(2, 0.2), 0.6), C.red, 50, 0);
};
SC.adjust = (lt, S) => {
  const { P, at } = S;
  txt('96 ÷ 22：乘一乘 · 减一减 · 比一比', 960, 185, { size: 52, p: P(0.2, 0.7) });
  bar(96, 360, 290, 1100, C.blue, P(at(0, 0.1), S.dur(0) * 0.8));
  txt('被除数 96', 360, 260, { size: 34, f: MF, c: C.blue, p: 1 });
  bar(88, 360, 380, 1100, C.green, P(at(1, 0.1), S.dur(1) * 0.45));
  txt('22 × 4 = 88', 360, 350, { size: 34, f: MF, c: C.green, p: 1 });
  bar(8, 360, 470, 1100, C.yellow, P(at(1, 0.5), S.dur(1) * 0.45));
  txt('余 8', 360, 440, { size: 34, f: MF, c: C.red, p: 1 });
  // 左侧：余 8 与除数 22 的尺子持续伸缩对比
  const cmp = eio(P(at(2, 0.1), S.dur(2) * 0.8));
  bar(8, 200, 540, 700, C.yellow, cmp);
  bar(22, 200, 600, 700, C.blue, cmp);
  if (lt > at(2, 0.2)) {
    txt('8 < 22，商 4 合适', 1300, 490, { size: 42, f: MF, c: C.green, pop: P(at(2, 0.2), 0.6) });
    stamp(1300, 600, '96 ÷ 22 = 4……8', P(at(2, 0.4), 0.6), C.red, 42, 0);
  }
  if (lt > at(3, 0.1)) {
    bar(Math.round(30 * eio(P(at(3, 0.1), S.dur(3) * 0.8))), 200, 700, 700, C.red, 1);
    txt('试商 3：余 30 > 22，商小了 ↑', 1300, 660, { size: 36, f: MF, c: C.red, pop: P(at(3, 0.3), 0.5) });
  }
  if (lt > at(4, 0.1)) {
    bar(Math.round(110 * eio(P(at(4, 0.1), S.dur(4) * 0.8))), 200, 790, 700, C.purple, 1);
    txt('试商 5：110 > 96，商大了 ↓', 1300, 790, { size: 36, f: MF, c: C.purple, pop: P(at(4, 0.3), 0.5) });
  }
};
SC.steps = (lt, S) => {
  const { P, at } = S;
  const all = S.dur(0) + S.dur(1);
  txt('试商四步', 960, 200, { size: 60, p: P(0.2, 0.7) });
  const items = [['看整十', '22 → 20', C.blue], ['乘一乘', '22 × 4 = 88', C.green], ['减一减', '96 − 88 = 8', C.yellow], ['比一比', '8 < 22 ✓', C.red]];
  const slide = eio(P(0.15, all - 0.4));
  items.forEach(([a, b, c], i) => {
    const x = 200 + i * 415 - 120 * (1 - slide), pp = clamp((slide - i * 0.08) * 2);
    grp(pp, () => {
      draw([[x-170, 340], [x+170, 340], [x+170, 580], [x-170, 580], [x-170, 340]], { c, w: 6, p: 1, single: true });
      txt(a, x, 420, { size: 48, c, p: 1 });
      txt(b, x, 520, { size: 38, f: MF, c: C.ink, p: 1 });
    });
  });
  if (lt > at(1, 0.2)) stamp(960, 730, '用原来的除数去乘！', P(at(1, 0.2), 0.6), C.red, 50, 0);
};
SC.outro = (lt, S) => {
  const { P, at } = S;
  txt('余数的尺子', 960, 200, { size: 60, p: P(0.2, 0.7) });
  bar(22, 300, 340, 1200, C.blue, P(at(0, 0.2), 0.8));
  txt('除数 22', 300, 310, { size: 36, f: MF, c: C.blue, p: 1 });
  bar(8, 300, 470, 1200, C.green, P(at(0, 0.45), 0.8));
  txt('余数 8', 300, 440, { size: 36, f: MF, c: C.green, p: 1 });
  txt('余数 < 除数', 960, 640, { size: 66, f: MF, c: C.red, pop: P(at(0, 0.6), 0.6) });
  if (lt > at(1, 0.2)) {
    txt('商大 ↓ 往下调', 560, 760, { size: 46, f: MF, c: C.purple, pop: P(at(1, 0.2), 0.6) });
    txt('商小 ↑ 往上调', 1360, 760, { size: 46, f: MF, c: C.red, pop: P(at(1, 0.45), 0.6) });
  }
};
