/* 两位数乘两位数：23 × 14 = 322（座位阵拆分、竖式分层、第二层错位） */
const PROBLEM = {
  src: 'problem.png', srcW: 1500, srcH: 160,
  boxes: {
    twentythree: [[110, 38, 430, 120]],
    fourteen: [[460, 38, 760, 120]],
    ask: [[900, 38, 1320, 120]],
  },
};
const TAGS = {
  intro: ['01', '审题 · 礼堂座位', 'Read the problem'],
  estimate: ['02', '先估一估', 'Estimate'],
  split: ['03', '拆成十排和四排', 'Split 14'],
  layer1: ['04', '第一层：个位乘', 'Ones layer'],
  layer2: ['05', '第二层：十位乘，错位', 'Tens layer'],
  outro: ['06', '三步口诀', 'Recap'],
};
const X0 = 260, Y0 = 260, CW = 46, CH = 30;
function seatGrid(rows, x0, y0, col, p = 1) {
  for (let r = 0; r < rows; r++) for (let c = 0; c < 23; c++) {
    const pp = clamp(p - (r * 23 + c) * 0.0016);
    if (pp <= 0.01) continue;
    const x = x0 + c * CW, y = y0 + r * CH;
    fillPts([[x, y], [x+34, y], [x+34, y+20], [x, y+20]], col, 0.55 * pp);
    draw([[x, y], [x+34, y], [x+34, y+20], [x, y+20], [x, y]], { c: C.ink, w: 1.5, p: pp, single: true, rough: 0.1 });
  }
}
function colMul(x, y, rows, p = 1, shift = 0) {
  grp(p, () => {
    const sx = x + shift * CW;
    txt('23', sx, y, { size: 66, f: MF, c: C.ink, p: 1 });
    txt('× 14', sx, y + 90, { size: 66, f: MF, c: C.ink, p: 1 });
    draw([[sx-90, y+122], [sx+150, y+122]], { c: C.ink, w: 5, p: 1, single: true });
    rows.forEach(([s, c], i) => txt(s, sx, y + 200 + i * 86, { size: 62, f: MF, c, p: 1 }));
    if (rows.length > 1) {
      draw([[sx-90, y + 200 + rows.length * 86 - 42], [sx+150, y + 200 + rows.length * 86 - 42]], { c: C.red, w: 5, p: 1, single: true });
    }
  });
}

const SC = {};
SC.intro = (lt, S) => {
  const { P, at } = S;
  txt('两位数乘两位数 · 23 × 14', 960, 150, { size: 62, p: P(0.2, 0.9) });
  txt('Seats in rows: 23 × 14', 960, 202, { size: 34, f: EN, c: C.blue, p: P(0.6, 0.8) });
  problemCard(P(0.4, 0.7));
  hiBox(PROBLEM.boxes.twentythree, C.blue, at(0, 0.2), lt);
  hiBox(PROBLEM.boxes.fourteen, C.green, at(0, 0.5), lt);
  hiBox(PROBLEM.boxes.ask, C.red, at(1, 0.2), lt);
  seatGrid(4, X0, Y0, C.blue, P(at(1, 0.3), 1.5));
  if (lt > at(2, 0.2)) chip('拆开来算', 960, C.red, P(at(2, 0.2), 0.6));
};
SC.estimate = (lt, S) => {
  const { P, at } = S;
  txt('先估一估', 960, 200, { size: 58, p: P(0.2, 0.7) });
  const m = eio(P(at(0, 0.2), 1.0));
  txt('23', 460 + 90 * m, 390, { size: 76, f: MF, c: C.blue, p: 1 });
  arrow([[540, 390], [640, 390]], { c: C.blue, w: 5, p: m });
  txt('20', 760, 390, { size: 76, f: MF, c: C.red, pop: P(at(0, 0.5), 0.5) });
  txt('14', 1080 + 90 * m, 390, { size: 76, f: MF, c: C.green, p: 1 });
  arrow([[1160, 390], [1260, 390]], { c: C.green, w: 5, p: m });
  txt('10', 1380, 390, { size: 76, f: MF, c: C.red, pop: P(at(0, 0.6), 0.5) });
  txt('20 × 10 = 200', 960, 580, { size: 64, f: MF, c: C.purple, pop: P(at(1, 0.2), 0.7) });
  stamp(960, 740, '真答案 > 200', P(at(1, 0.5), 0.6), C.red, 54, 0);
};
SC.split = (lt, S) => {
  const { P, at } = S;
  const all = S.dur(0) + S.dur(1) + S.dur(2) + S.dur(3);
  const m = eio(P(0.1, all - 0.4));
  seatGrid(Math.round(10 * m), X0, Y0, C.blue, 1);
  seatGrid(Math.round(4 * m), X0, Y0 + 10 * CH + 26, C.green, 1);
  txt('10 排', 1420, Y0 + 140, { size: 48, f: MF, c: C.blue, pop: P(at(1, 0.2), 0.5) });
  txt('23 × 10 = 230', 1420, Y0 + 210, { size: 44, f: MF, c: C.blue, pop: P(at(1, 0.4), 0.5) });
  txt('4 排', 1420, Y0 + 420, { size: 48, f: MF, c: C.green, pop: P(at(2, 0.2), 0.5) });
  txt('23 × 4 = 92', 1420, Y0 + 490, { size: 44, f: MF, c: C.green, pop: P(at(2, 0.4), 0.5) });
  if (lt > at(3, 0.2)) stamp(960, 795, '230 + 92 = 322', P(at(3, 0.2), 0.6), C.red, 56, 0);
};
SC.layer1 = (lt, S) => {
  const { P, at } = S;
  const all = S.dur(0) + S.dur(1) + S.dur(2);
  const flow = eio(P(0.1, all - 0.2));
  // 左侧：4 组，每组 23 个点逐格铺开（贯穿整幕）
  for (let g = 0; g < 4; g++) for (let c = 0; c < 23; c++) {
    const pp = clamp(flow * 100 - (g * 23 + c) * 0.9);
    if (pp <= 0.01) continue;
    const x = 130 + c * 26, y = 400 + g * 80;
    fillPts([[x, y], [x+18, y], [x+18, y+40], [x, y+40]], C.yellow, 0.7 * pp);
  }
  txt('第一层：个位 4 乘 23', 960, 190, { size: 56, p: P(0.2, 0.7) });
  colMul(520, 270, lt > at(2, 0.2) ? [['92', C.red]] : [['?', C.gray]], P(at(0, 0.2), 0.7));
  if (lt > at(1, 0.2)) txt('3 × 4 = 12，写 2 进 1', 1080, 340, { size: 44, f: MF, c: C.red, pop: P(at(1, 0.2), 0.6) });
  if (lt > at(1, 0.55)) txt('2 × 4 + 1 = 9', 1080, 440, { size: 44, f: MF, c: C.blue, pop: P(at(1, 0.55), 0.6) });
  if (lt > at(2, 0.3)) stamp(1080, 600, '第一层 92', P(at(2, 0.3), 0.6), C.red, 50, 0);
};
SC.layer2 = (lt, S) => {
  const { P, at } = S;
  const all = S.dur(0) + S.dur(1) + S.dur(2) + S.dur(3);
  const sh = eio(P(0.15, all - 0.5));
  const showAll = lt > at(2, 0.25);
  txt('第二层：十位 1 乘 23，错位！', 960, 180, { size: 54, p: P(0.2, 0.7) });
  colMul(440, 250, showAll ? [['92', C.blue], ['230', C.red], ['322', C.green]] : [['92', C.blue], ['23', C.red]], 1, sh);
  // 左侧：第二层 23 个十持续右移一格，直观演示「错位」
  bubble(180 + 260 * sh, 660, '23 个十', 1, { c: C.red });
  if (lt > at(0, 0.35)) txt('1 在十位 = 10', 1220, 340, { size: 46, f: MF, c: C.purple, pop: P(at(0, 0.35), 0.5) });
  if (sh > 0.3) {
    arrow([[1200, 490], [1200 + 80 * sh, 490]], { c: C.red, w: 6, p: sh });
    txt('末位对准十位', 1320, 490, { size: 40, f: MF, c: C.red, pop: sh });
  }
  if (lt > at(3, 0.2)) {
    bubble(1350, 680, '不错位 → 115 ✗', P(at(3, 0.2), 0.6), { c: C.gray });
    txt('差了十倍！', 1350, 770, { size: 42, f: MF, c: C.red, pop: P(at(3, 0.35), 0.5) });
    // 左侧：错误层从右向左滑回
    bubble(620 - 320 * eio(P(at(3, 0.2), 0.9)), 770, '92 + 23 = 115', P(at(3, 0.2), 0.6), { c: C.gray });
  }
};
SC.outro = (lt, S) => {
  const { P, at } = S;
  txt('三步口诀', 960, 200, { size: 60, p: P(0.2, 0.7) });
  const items = [['拆开算', '14 = 10 + 4', C.blue], ['分层乘', '92 与 230', C.green], ['错位加', '末位对十位', C.red]];
  items.forEach(([a, b, c], i) => {
    const x = 420 + i * 540, pp = P(at(0, 0.2) + i * 0.2, 0.6);
    grp(pp, () => {
      draw([[x-210, 340], [x+210, 340], [x+210, 580], [x-210, 580], [x-210, 340]], { c, w: 6, p: 1, single: true });
      txt(a, x, 420, { size: 56, c, p: 1 });
      txt(b, x, 520, { size: 40, f: MF, c: C.ink, p: 1 });
    });
  });
  if (lt > at(1, 0.2)) stamp(960, 730, '23 × 14 = 322', P(at(1, 0.2), 0.6), C.red, 60, 0);
};
