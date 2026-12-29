/* 100 以内加减法：36 + 27 = 63，63 − 27 = 36（小棒捆十、竖式进位与退位） */
const PROBLEM = {
  src: 'problem.png', srcW: 1500, srcH: 160,
  boxes: {
    thirtysix: [[110, 38, 360, 120]],
    twentyseven: [[430, 38, 700, 120]],
    ask: [[900, 38, 1420, 120]],
  },
};
const TAGS = {
  intro: ['01', '审题 · 两个班', 'Read the problem'],
  estimate: ['02', '先估一估', 'Estimate'],
  sticks: ['03', '小棒：满十捆一捆', 'Bundle ten'],
  add: ['04', '竖式加法：满十进一', 'Carry one'],
  sub: ['05', '竖式减法：借一当十', 'Borrow one'],
  outro: ['06', '四句口诀', 'Recap'],
};

function bundle(x, y, col = C.blue, p = 1) {
  if (p <= 0.01) return;
  grp(p, () => {
    for (let i = 0; i < 10; i++) {
      const xx = x + i * 10;
      fillPts([[xx-5, y-70], [xx+5, y-70], [xx+5, y+70], [xx-5, y+70]], col, 0.7);
      draw([[xx-5, y-70], [xx+5, y-70], [xx+5, y+70], [xx-5, y+70], [xx-5, y-70]], { c: C.ink, w: 2, p: 1, single: true, rough: 0.2 });
    }
    draw([[x-14, y-32], [x+104, y-32]], { c: C.red, w: 7, p: 1, single: true });
    draw([[x-14, y+32], [x+104, y+32]], { c: C.red, w: 7, p: 1, single: true });
  });
}
function loose(x, y, n, col = C.green, p = 1) {
  for (let i = 0; i < n; i++) {
    const xx = x + i * 26;
    grp(clamp(p - i * 0.05), () => {
      fillPts([[xx-8, y-50], [xx+8, y-50], [xx+8, y+50], [xx-8, y+50]], col, 0.75);
      draw([[xx-8, y-50], [xx+8, y-50], [xx+8, y+50], [xx-8, y+50], [xx-8, y-50]], { c: C.ink, w: 2, p: 1, single: true });
    });
  }
}
function digits(x, y, top, bot, line, p = 1, carry = 0, borrow = 0) {
  grp(p, () => {
    txt(top, x, y, { size: 84, f: MF, c: C.ink, p: 1 });
    txt(bot, x, y + 118, { size: 84, f: MF, c: C.ink, p: 1 });
    draw([[x-140, y + 155], [x+140, y + 155]], { c: C.ink, w: 5, p: 1, single: true });
    txt(line, x, y + 255, { size: 92, f: MF, c: C.red, p: 1 });
    if (carry) txt('1', x - 70, y + 90, { size: 40, f: MF, c: C.red, p: 1 });
    if (borrow) txt('·', x - 95, y - 10, { size: 60, f: MF, c: C.red, p: 1 });
  });
}

const SC = {};
SC.intro = (lt, S) => {
  const { P, at } = S;
  txt('100 以内加减法', 960, 150, { size: 62, p: P(0.2, 0.9) });
  txt('Carry and borrow: 36 + 27', 960, 202, { size: 34, f: EN, c: C.blue, p: P(0.6, 0.8) });
  problemCard(P(0.4, 0.7));
  hiBox(PROBLEM.boxes.thirtysix, C.blue, at(1, 0.2), lt);
  hiBox(PROBLEM.boxes.twentyseven, C.green, at(1, 0.5), lt);
  hiBox(PROBLEM.boxes.ask, C.red, at(0, 0.3), lt);
  if (lt > at(2, 0.2)) chip('数位对齐，从个位算起', 960, C.blue, P(at(2, 0.2), 0.6));
};
SC.estimate = (lt, S) => {
  const { P, at } = S;
  txt('先估一估', 960, 200, { size: 58, p: P(0.2, 0.7) });
  const m = eio(P(at(0, 0.2), 1.1));
  txt('36', 480 + 80 * m, 370, { size: 76, f: MF, c: C.blue, p: 1 });
  arrow([[560, 370], [640, 370]], { c: C.blue, w: 5, p: m });
  txt('40', 760, 370, { size: 76, f: MF, c: C.red, pop: P(at(0, 0.5), 0.6) });
  txt('27', 1080 + 80 * m, 370, { size: 76, f: MF, c: C.green, p: 1 });
  arrow([[1160, 370], [1240, 370]], { c: C.green, w: 5, p: m });
  txt('30', 1360, 370, { size: 76, f: MF, c: C.red, pop: P(at(0, 0.6), 0.6) });
  txt('40 + 30 = 70', 960, 560, { size: 64, f: MF, c: C.purple, pop: P(at(1, 0.2), 0.7) });
  stamp(960, 720, '答案在六十多', P(at(1, 0.5), 0.6), C.red, 54, 0);
};
SC.sticks = (lt, S) => {
  const { P, at } = S;
  const all = S.dur(0) + S.dur(1) + S.dur(2);
  const flow = eio(P(0.1, all - 0.4));
  bundle(100 + 160 * flow, 430, C.blue, 1);
  bundle(310 + 160 * flow, 430, C.blue, 1);
  bundle(520 + 160 * flow, 430, C.blue, 1);
  for (let i = 0; i < 6; i++) loose(760 + i * 28, 430, 1, C.green, clamp(flow * 3 - i * 0.08));
  bundle(1180, 620, C.purple, P(at(1, 0.2), 0.5)); loose(1400, 620, 7, C.yellow, P(at(1, 0.3), 0.5));
  txt('36', 540, 300, { size: 54, f: MF, c: C.blue, pop: P(0.4, 0.5) });
  txt('27', 1360, 300, { size: 54, f: MF, c: C.yellow, pop: P(at(1, 0.4), 0.5) });
  const carry = eio(P(at(2, 0.15), S.dur(2) * 0.8));
  if (carry > 0) {
    const bx = 900 + (260 - 900) * carry, by = 430 + (250 - 430) * carry;
    bubble(bx, by, '捆成 1 个十', carry, { c: C.red });
    txt('10 根 → 1 捆，送到十位', 960, 760, { size: 46, f: MF, c: C.red, pop: P(at(2, 0.4), 0.6) });
  }
};
SC.add = (lt, S) => {
  const { P, at } = S;
  const all = S.dur(0) + S.dur(1) + S.dur(2);
  const flow = eio(P(0.15, all - 0.5));
  // 左侧：6 根与 7 根散棒逐根滑入、满十捆成一捆飞向十位
  for (let i = 0; i < 6; i++) loose(150 + i * 28, 430 + 40 * Math.sin(PI * flow), 1, C.green, P(0.1 + i * 0.04, 0.5));
  for (let i = 0; i < 7; i++) loose(150 + i * 28, 610 - 40 * Math.sin(PI * flow), 1, C.yellow, P(0.2 + i * 0.04, 0.5));
  if (flow > 0.55) {
    const k = (flow - 0.55) / 0.45;
    bubble(220 + 480 * k, 470 - 120 * Math.sin(PI * k), '进 1', k, { c: C.red });
  }
  txt('竖式加法：满十进一', 960, 190, { size: 56, p: P(0.2, 0.7) });
  digits(820, 300, '36', '27', '?', P(at(0, 0.2), 0.7), lt > at(1, 0.2) ? 1 : 0);
  if (lt > at(1, 0.3)) txt('6 + 7 = 13，个位写 3，进 1', 1320, 390, { size: 42, f: MF, c: C.red, pop: P(at(1, 0.3), 0.5) });
  if (lt > at(2, 0.2)) {
    txt('63', 820, 620, { size: 96, f: MF, c: C.red, pop: P(at(2, 0.2), 0.7) });
    txt('3 + 2 + 1 = 6', 1320, 600, { size: 44, f: MF, c: C.blue, pop: P(at(2, 0.3), 0.5) });
  }
};
SC.sub = (lt, S) => {
  const { P, at } = S;
  const all = S.dur(0) + S.dur(1) + S.dur(2);
  const flow = eio(P(0.15, all - 0.5));
  // 左侧：一捆十从左向右滑来并拆开成 10 根，持续运动
  bundle(150 + 220 * flow, 430 - 60 * Math.sin(PI * flow), C.purple, 1 - flow * 0.7);
  loose(150, 600, Math.round(10 * flow), C.yellow, 1);
  txt('竖式减法：借一当十', 960, 190, { size: 56, p: P(0.2, 0.7) });
  const b = lt > at(1, 0.2) ? 1 : 0;
  digits(820, 300, '63', '27', lt > at(2, 0.35) ? '36' : '?', P(at(0, 0.2), 0.7), 0, b);
  if (lt > at(0, 0.4)) txt('3 减 7 不够', 1320, 350, { size: 44, f: MF, c: C.red, pop: P(at(0, 0.4), 0.5) });
  const m = eio(P(at(1, 0.2), 0.9));
  if (m > 0) {
    arrow([[1280, 470], [1280 - 160 * m, 470]], { c: C.purple, w: 6, p: m });
    txt('借 1 个十 → 13 − 7 = 6', 1360, 540, { size: 40, f: MF, c: C.purple, pop: P(at(1, 0.4), 0.5) });
  }
  if (lt > at(2, 0.3)) txt('十位 5 − 2 = 3', 1360, 650, { size: 42, f: MF, c: C.blue, pop: P(at(2, 0.3), 0.5) });
};
SC.outro = (lt, S) => {
  const { P, at } = S;
  txt('竖式四句口诀', 960, 200, { size: 60, p: P(0.2, 0.7) });
  const items = [['数位对齐', C.blue], ['从个位算起', C.green], ['满十进一', C.red], ['借一当十', C.purple]];
  items.forEach(([s, c], i) => {
    const x = 380 + i * 390, pp = P(at(0, 0.2) + i * 0.2, 0.6);
    grp(pp, () => {
      draw([[x-160, 350], [x+160, 350], [x+160, 560], [x-160, 560], [x-160, 350]], { c, w: 6, p: 1, single: true });
      txt(s, x, 460, { size: 44, c, p: 1 });
    });
  });
  if (lt > at(1, 0.2)) stamp(960, 720, '36 + 27 = 63', P(at(1, 0.2), 0.6), C.red, 56, 0);
};
