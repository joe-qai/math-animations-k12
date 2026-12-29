/* 退位减法：13 − 9（破十法：拆 13 为 10+3 → 10−9=1 → 1+3=4） */
const PROBLEM = {
  src: 'problem.png', srcW: 1500, srcH: 160,
  boxes: {
    thirteen: [[110, 38, 430, 120]],
    nine: [[460, 38, 760, 120]],
    ask: [[900, 38, 1320, 120]],
  },
};

const TAGS = {
  intro: ['01', '审题 · 十三减九', 'Read the problem'],
  split: ['02', '拆：十三分成十和三', 'Split 13'],
  subtract: ['03', '减：十减九剩一', '10 minus 9'],
  add: ['04', '加：一加三得四', 'Add the rest'],
  outro: ['05', '破十法口诀', 'Recap'],
};

const BX = 210, BY = 420, GAP = 62;
function stick(x, y, col = C.blue, p = 1) {
  if (p <= 0.01) return;
  grp(p, () => {
    const w = 22, h = 118;
    fillPts([[x - w/2, y - h/2], [x + w/2, y - h/2], [x + w/2, y + h/2], [x - w/2, y + h/2]], col, 0.85);
    draw([[x - w/2, y - h/2], [x + w/2, y - h/2], [x + w/2, y + h/2], [x - w/2, y + h/2], [x - w/2, y - h/2]], { c: C.ink, w: 3, p: 1, single: true, rough: 0.35 });
  });
}
function cross(x, y, p) {
  if (p <= 0.01) return;
  draw([[x - 18, y - 32], [x + 18, y + 32]], { c: C.red, w: 6, p, single: true });
  draw([[x + 18, y - 32], [x - 18, y + 32]], { c: C.red, w: 6, p, single: true });
}
function bundle(p) {
  if (p <= 0.01) return;
  for (let i = 0; i < 10; i++) stick(BX + i * 12, BY, C.blue, p);
  draw([[BX - 24, BY - 28], [BX + 9 * 12 + 24, BY - 28]], { c: C.red, w: 9, p, single: true });
  draw([[BX - 24, BY + 28], [BX + 9 * 12 + 24, BY + 28]], { c: C.red, w: 9, p, single: true });
}
function spread(p) {
  for (let i = 0; i < 10; i++) {
    const x = BX + i * GAP + (BX - (BX + i * 12)) * (1 - p);
    stick(x, BY, i === 9 ? C.yellow : C.blue, 1);
  }
}

const SC = {};
SC.intro = (lt, S) => {
  const { P, at } = S;
  txt('退位减法 · 13 − 9', 960, 150, { size: 62, p: P(0.2, 0.9) });
  txt('Break a ten: 13 − 9', 960, 202, { size: 34, f: EN, c: C.blue, p: P(0.6, 0.8) });
  problemCard(P(0.4, 0.7));
  hiBox(PROBLEM.boxes.thirteen, C.blue, at(0, 0.2), lt);
  hiBox(PROBLEM.boxes.nine, C.red, at(0, 0.6), lt);
  hiBox(PROBLEM.boxes.ask, C.green, at(1, 0.2), lt);
  bundle(P(at(0, 0.3), 0.8));
  for (let i = 0; i < 3; i++) stick(1040 + i * 70, BY, C.green, P(at(0, 0.5) + i * 0.08, 0.5));
  txt('1 捆十根', BX + 50, BY + 120, { size: 40, f: MF, c: C.blue, pop: P(at(0, 0.7), 0.5) });
  txt('3 根零头', 1110, BY + 120, { size: 40, f: MF, c: C.green, pop: P(at(1, 0.3), 0.5) });
  if (lt > at(1, 0.4)) bubble(1420, 350, '不够减！', P(at(1, 0.4), 0.5), { c: C.red });
  if (lt > at(2, 0.2)) chip('把十拆开，破十法', 960, C.red, P(at(2, 0.2), 0.6));
};

SC.split = (lt, S) => {
  const { P, at } = S;
  const sp = eio(P(at(0, 0.3), 1.5));
  spread(sp);
  for (let i = 0; i < 3; i++) stick(1060 + i * 80, BY, C.green, 1);
  txt('13 = 10 + 3', 960, 250, { size: 62, f: MF, c: C.red, pop: P(at(1, 0.2), 0.7) });
  if (lt > at(0, 0.5)) txt('十根', BX + 4.5 * GAP, BY + 120, { size: 42, f: MF, c: C.blue, pop: P(at(0, 0.5), 0.5) });
  if (lt > at(1, 0.4)) txt('三根', 1140, BY + 120, { size: 42, f: MF, c: C.green, pop: P(at(1, 0.4), 0.5) });
  if (lt > at(2, 0.2)) {
    glow([[BX - 30, BY - 90], [BX + 8 * GAP + 30, BY - 90]], C.red, P(at(2, 0.2), 0.7), 14);
    txt('从 10 里拿走 9', 640, 305, { size: 44, f: MF, c: C.red, pop: P(at(2, 0.2), 0.6) });
  }
};

SC.subtract = (lt, S) => {
  const { P, at } = S;
  spread(1);
  for (let i = 0; i < 3; i++) stick(1060 + i * 80, BY, C.green, 1);
  for (let i = 0; i < 9; i++) cross(BX + i * GAP, BY, P(at(0, 0.15) + i * 0.07, 0.35));
  txt('10 − 9 = 1', 960, 250, { size: 62, f: MF, c: C.red, pop: P(at(1, 0.2), 0.7) });
  const k = P(at(1, 0.3), 0.8);
  if (k > 0) grp(k, () => circ(BX + 9 * GAP, BY, 58, { c: C.yellow, w: 7, p: 1, single: true }));
  txt('退下一个十', 700, 650, { size: 44, f: MF, c: C.purple, pop: P(at(2, 0.2), 0.6) });
  if (lt > at(2, 0.4)) chip('个位不够减 → 向十位借', 960, C.purple, P(at(2, 0.4), 0.6));
};

SC.add = (lt, S) => {
  const { P, at } = S;
  const m = eio(P(at(0, 0.25), 1.2));
  stick(BX + 9 * GAP, BY, C.yellow, 1);
  for (let i = 0; i < 3; i++) {
    const x = 1060 + i * 80 + (BX + 10 * GAP + i * 80 - (1060 + i * 80)) * m;
    stick(x, BY, C.green, 1);
  }
  const base = BX + 9 * GAP;
  for (let i = 0; i < 4; i++) {
    const x = 700 + i * 110;
    stick(x, 620, C.yellow, P(at(1, 0.15) + i * 0.08, 0.45));
  }
  txt('1 + 3 = 4', 960, 250, { size: 62, f: MF, c: C.green, pop: P(at(1, 0.2), 0.7) });
  if (lt > at(1, 0.45)) stamp(960, 775, '13 − 9 = 4', P(at(1, 0.45), 0.6), C.red, 58);
  if (lt > at(2, 0.2)) txt('验算：9 + 4 = 13 ✓', 960, 330, { size: 44, f: MF, c: C.blue, pop: P(at(2, 0.2), 0.6) });
};

SC.outro = (lt, S) => {
  const { P, at } = S;
  txt('破十法：拆 · 减 · 加', 960, 220, { size: 62, p: P(0.2, 0.8) });
  const steps = [['拆', '13 = 10 + 3', C.blue], ['减', '10 − 9 = 1', C.red], ['加', '1 + 3 = 4', C.green]];
  steps.forEach(([a, b, c], i) => {
    const x = 420 + i * 540, pp = P(at(0, 0.25) + i * 0.2, 0.6);
    grp(pp, () => {
      fillPts([[x-210, 340], [x+210, 340], [x+210, 590], [x-210, 590]], C.paper, 1);
      draw([[x-210, 340], [x+210, 340], [x+210, 590], [x-210, 590], [x-210, 340]], { c, w: 6, p: 1, single: true });
      txt(a, x, 415, { size: 72, c, p: 1 });
      txt(b, x, 520, { size: 44, f: MF, c: C.ink, p: 1 });
    });
  });
  if (lt > at(1, 0.2)) stamp(960, 720, '见 9 想 1', P(at(1, 0.2), 0.6), C.red, 64, 0);
};
