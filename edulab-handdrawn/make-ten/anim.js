/* 凑十法：9 + 4（十格盒里 9 个，盒外 4 个 → 拆 4 为 1 + 3 → 10 + 3 = 13） */
const PROBLEM = {
  src: 'problem.png', srcW: 1500, srcH: 160,
  boxes: {
    nine: [[218, 44, 423, 116]],
    four: [[641, 44, 846, 116]],
    ask: [[880, 44, 1168, 116]],
  },
};

const TAGS = {
  intro: ['01', '审题 · 读条件', 'Read the problem'],
  split: ['02', '拆数凑十', 'Split to make ten'],
  sum: ['03', '十加几', 'Ten plus the rest'],
  outro: ['04', '方法小结', 'Recap'],
};

const BX = 150, BY = 330, CELL = 96;
const CELLS = [];
for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) CELLS.push([BX + (c + 0.5) * CELL, BY + (r + 0.5) * CELL]);
const OUT = [[720, 390], [830, 390], [720, 510], [830, 510]];

function egg(x, y, p = 1, col = C.yellow) {
  if (p <= 0.01) return;
  grp(p, () => {
    fillPts(ellPts(x, y, 30, 38, 0, TAU, 40), '#fffdf4', 1);
    draw(ellPts(x, y, 30, 38, 0, TAU, 40), { c: col, w: 4, p: 1, single: true, rough: 0.35 });
  });
}

function tenFrame(st) {
  const p = st.frame === undefined ? 1 : st.frame;
  for (let i = 0; i < 10; i++) {
    const [cx, cy] = CELLS[i], x0 = cx - CELL / 2, y0 = cy - CELL / 2;
    const box = [[x0, y0], [x0 + CELL, y0], [x0 + CELL, y0 + CELL], [x0, y0 + CELL], [x0, y0]];
    const isLast = i === 9;
    if (isLast && st.emptyGlow) fillPts(box.slice(0, 4), C.green, 0.18 * st.emptyGlow);
    draw(box, { c: isLast && st.emptyGlow ? C.green : C.ink, w: isLast && st.emptyGlow ? 5 : 3, p, rough: 0.4, single: true });
  }
  if (st.full) draw([[BX, BY], [BX + 5 * CELL, BY], [BX + 5 * CELL, BY + 2 * CELL], [BX, BY + 2 * CELL], [BX, BY]], { c: C.red, w: 7, p: st.full, single: true, rough: 0.3 });
}

const SC = {};

SC.intro = (lt, S) => {
  const { P, at } = S;
  txt('凑十法 · 9 + 4', 960, 150, { size: 62, p: P(0.2, 0.9) });
  txt('Make ten: 9 + 4', 960, 202, { size: 34, f: EN, c: C.blue, p: P(0.6, 0.8) });
  problemCard(P(0.4, 0.7));
  const B = PROBLEM.boxes;
  hiBox(B.nine, C.blue, at(0, 0.25), lt);
  hiBox(B.four, C.red, at(0, 0.65), lt);
  hiBox(B.ask, C.green, at(1, 0.2), lt);
  if (lt > at(2, 0.3)) chip('先凑满十', 590, C.green, P(at(2, 0.3), 0.6));
};

SC.split = (lt, S) => {
  const { P, at } = S;
  const fly = eio(P(at(1, 0.15), Math.max(0.8, S.dur(1) * 0.65)));
  const shift = eio(P(at(2, 0.25), 0.9));
  tenFrame({ emptyGlow: P(at(0, 0.15), 0.6) * (1 - fly), full: P(at(3, 0.2), 0.8) });
  for (let i = 0; i < 9; i++) egg(CELLS[i][0], CELLS[i][1], P(0.1 + i * 0.04, 0.4), C.blue);
  if (fly >= 1) egg(CELLS[9][0], CELLS[9][1], 1, C.red);
  else if (fly > 0) {
    const x = OUT[0][0] + (CELLS[9][0] - OUT[0][0]) * fly;
    const y = OUT[0][1] + (CELLS[9][1] - OUT[0][1]) * fly - Math.sin(PI * fly) * 120;
    egg(x, y, 1, C.red);
  } else egg(OUT[0][0], OUT[0][1], 1, C.red);
  for (let j = 1; j < 4; j++) {
    const [x0, y0] = OUT[j];
    const x = x0 + (720 + (j - 1) * 90 - x0) * shift;
    const y = y0 + (620 - y0) * shift;
    egg(x, y, 1, C.green);
  }
  if (lt > at(0, 0.2)) txt('差 1 格', 582, 250, { size: 42, f: MF, c: C.green, pop: P(at(0, 0.2), 0.5) });
  if (lt > at(2, 0.3)) {
    txt('4 = 1 + 3', 760, 250, { size: 48, f: MF, c: C.red, pop: P(at(2, 0.3), 0.6) });
    txt('剩 3 个', 810, 700, { size: 40, f: MF, c: C.green, pop: P(at(2, 0.45), 0.5) });
  }
  if (lt > at(3, 0.2)) txt('满 10 格！', 380, 250, { size: 50, f: MF, c: C.red, pop: P(at(3, 0.25), 0.6) });
  board(1);
  bl(0, '拆一拆 Split:', 0, lt, { c: C.gray, size: 32 });
  bl(1, '9 差 1 就到 10', at(0, 0.2), lt, { c: C.green });
  bl(2, '把 4 拆成 1 和 3', at(2, 0.2), lt, { c: C.red, size: 44 });
  bl(4, '9 + 1 = 10', at(3, 0.15), lt, { c: C.green, size: 46 });
  bl(6, '10 + 3 = ?', at(3, 0.6), lt, { c: C.red });
};

SC.sum = (lt, S) => {
  const { P, at } = S;
  tenFrame({ full: 1 });
  for (let i = 0; i < 10; i++) egg(CELLS[i][0], CELLS[i][1], 1, i === 9 ? C.red : C.blue);
  const slideE = lt > at(1, 0.1) ? eio(P(at(1, 0.1), Math.max(0.9, S.dur(1) * 0.7))) : 0;
  for (let j = 0; j < 3; j++) egg(720 + j * 90 + 60 * slideE, 620, 1, C.green);
  txt('10 个', 380, 250, { size: 48, f: MF, c: C.blue, pop: P(at(0, 0.15), 0.5) });
  txt('3 个', 810, 700, { size: 44, f: MF, c: C.green, pop: P(at(0, 0.4), 0.5) });
  if (lt > at(1, 0.1)) {
    const e = eio(P(at(1, 0.1), Math.max(0.9, S.dur(1) * 0.7)));
    flyText('+', [620, 420], [680, 590], e, { c: C.red, size: 64 });
    slideSeg([BX + 5 * CELL, BY + 2 * CELL], [BX + 5 * CELL, BY + 2 * CELL],
             [BX + 5 * CELL + 60, BY + 2 * CELL], [BX + 5 * CELL + 60, BY + 2 * CELL], e, { c: C.red, w: 8 });
  }
  board(1);
  bl(0, '合起来 Add up:', 0, lt, { c: C.gray, size: 32 });
  bl(1, '盒里 10 个 + 盒外 3 个', at(0, 0.2), lt, { c: C.blue });
  bl(3, '10 + 3 = 13', at(1, 0.15), lt, { c: C.green, size: 48 });
  bl(5, '9 + 4 = 13', at(1, 0.5), lt, { c: C.red, size: 54 });
  stamp(1540, 775, '9 + 4 = 13', P(at(1, 0.65), 0.5), C.red, 52);
};

SC.outro = (lt, S) => {
  const { P, at } = S;
  tenFrame({ full: 1 });
  for (let i = 0; i < 10; i++) egg(CELLS[i][0], CELLS[i][1], 1, i === 9 ? C.red : C.blue);
  for (let j = 0; j < 3; j++) egg(720 + j * 90, 620, 1, C.green);
  if (lt > at(0, 0.25)) {
    const e = eio(P(at(0, 0.25), 0.9));
    flyText('差几拆几', [560, 580], [560, 250], e, { c: C.red, size: 48 });
  }
  board(1);
  bl(0, '一句话记住 Remember:', 0, lt, { c: C.gray, size: 32 });
  bl(1, '看谁差几，就拆出几', at(0, 0.3), lt, { c: C.green, size: 44 });
  bl(3, '见 9 想 1', at(1, 0.15), lt, { c: C.red, size: 50 });
  bl(4, '先凑满 10，再加剩下的', at(1, 0.45), lt, { c: C.blue });
  stamp(1540, 785, '见 9 想 1', P(at(1, 0.55), 0.5), C.red, 54);
};
