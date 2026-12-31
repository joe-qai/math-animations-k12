/* 数益坊 · 学习进度、错题本与间隔重复（纯前端，localStorage，无外部依赖）
 * 键名与家庭学习站统一约定：
 *   learn:wrong:math  错题集合 { "<lessonId>:q1": { count, last, streak } }
 *   learn:srs:math    间隔重复 { "<lessonId>:q1": { box, due } }  Leitner 1/2/4/7/15 天
 *   learn:daily:math  每日记录 { "YYYY-MM-DD": { lessons, right, wrong } }，仅留近 60 天
 *   learn:done:math   已完成课时 ID 数组
 *   learn:streak      三站共用总打卡 { last, days }
 *   learn:goal:math   今日目标 { questions: 10, lessons: 1 }
 */
(function (root) {
  'use strict';

  var K = {
    wrong: 'learn:wrong:math',
    srs: 'learn:srs:math',
    daily: 'learn:daily:math',
    done: 'learn:done:math',
    streak: 'learn:streak',
    goal: 'learn:goal:math'
  };
  var STEPS = [1, 2, 4, 7, 15];

  function read(key, fallback) {
    try {
      var raw = root.localStorage.getItem(key);
      if (!raw) return fallback;
      var val = JSON.parse(raw);
      return val && typeof val === 'object' ? val : fallback;
    } catch (e) { return fallback; }
  }
  function write(key, val) {
    try { root.localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function today(d) {
    var t = d ? new Date(d) : new Date();
    var m = t.getMonth() + 1, day = t.getDate();
    return t.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }
  function addDays(dateStr, n) {
    var t = new Date(dateStr + 'T00:00:00');
    t.setDate(t.getDate() + n);
    return today(t);
  }
  function pruneDaily(daily) {
    var keys = Object.keys(daily).sort();
    while (keys.length > 60) { delete daily[keys.shift()]; }
    return daily;
  }
  function bumpDaily(delta) {
    var daily = pruneDaily(read(K.daily, {}));
    var d = today();
    var cur = daily[d] || { lessons: 0, right: 0, wrong: 0 };
    cur.lessons += delta.lessons || 0;
    cur.right += delta.right || 0;
    cur.wrong += delta.wrong || 0;
    daily[d] = cur;
    write(K.daily, daily);
    // 三站共用总打卡：同一天只增加一次
    var st = read(K.streak, { last: '', days: 0 });
    if (st.last !== d) {
      st.days = st.last === addDays(d, -1) ? (st.days || 0) + 1 : 1;
      st.last = d;
      write(K.streak, st);
    }
  }
  function getWrong() { return read(K.wrong, {}); }
  function getSrs() { return read(K.srs, {}); }
  function getDone() { var v = read(K.done, []); return Array.isArray(v) ? v : []; }

  function recordWrong(qid) {
    if (!qid) return;
    var w = getWrong(), s = getSrs();
    var item = w[qid] || { count: 0, last: '', streak: 0 };
    item.count += 1;
    item.last = today();
    item.streak = 0;
    w[qid] = item;
    s[qid] = { box: 0, due: addDays(today(), STEPS[0]) };
    write(K.wrong, w); write(K.srs, s);
    bumpDaily({ wrong: 1 });
  }
  function recordRight(qid) {
    if (!qid) return;
    var w = getWrong(), s = getSrs(), cur = s[qid] || { box: 0, due: today() };
    var box = Math.min((cur.box || 0) + 1, STEPS.length - 1);
    s[qid] = { box: box, due: addDays(today(), STEPS[box]) };
    write(K.srs, s);
    if (w[qid]) {
      w[qid].streak = (w[qid].streak || 0) + 1;
      if (w[qid].streak >= 2) delete w[qid]; // 连对 2 次移出错题本
      write(K.wrong, w);
    }
    bumpDaily({ right: 1 });
  }
  function markLessonDone(lessonId) {
    if (!lessonId) return;
    var done = getDone();
    if (done.indexOf(lessonId) === -1) {
      done.push(lessonId);
      write(K.done, done);
      bumpDaily({ lessons: 1 });
    }
  }
  function isDone(lessonId) { return getDone().indexOf(lessonId) !== -1; }
  function dueWrong(limit) {
    var w = getWrong(), s = getSrs(), d = today(), out = [];
    Object.keys(w).forEach(function (qid) {
      var item = s[qid];
      if (!item || !item.due || item.due <= d) out.push(qid);
    });
    out.sort(function (a, b) { return (w[a].last || '') < (w[b].last || '') ? -1 : 1; });
    return limit ? out.slice(0, limit) : out;
  }
  function streakDays() { var st = read(K.streak, { last: '', days: 0 }); return st.days || 0; }
  function last7() {
    var daily = read(K.daily, {}), out = [];
    for (var i = 6; i >= 0; i -= 1) {
      var d = addDays(today(), -i);
      out.push({ date: d, right: (daily[d] || {}).right || 0, wrong: (daily[d] || {}).wrong || 0 });
    }
    return out;
  }
  function exportJSON() {
    return JSON.stringify({
      version: 1, subject: 'math', exportedAt: new Date().toISOString(),
      wrong: getWrong(), srs: getSrs(), daily: read(K.daily, {}),
      done: getDone(), streak: read(K.streak, { last: '', days: 0 }),
      goal: read(K.goal, { questions: 10, lessons: 1 })
    }, null, 2);
  }
  function importJSON(text) {
    var obj = JSON.parse(text);
    if (!obj || typeof obj !== 'object' || obj.subject !== 'math') throw new Error('不是数益坊学习记录');
    if (obj.wrong) write(K.wrong, obj.wrong);
    if (obj.srs) write(K.srs, obj.srs);
    if (obj.daily) write(K.daily, pruneDaily(obj.daily));
    if (Array.isArray(obj.done)) write(K.done, obj.done);
    if (obj.streak) write(K.streak, obj.streak);
    if (obj.goal) write(K.goal, obj.goal);
    return true;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function renderPanel() {
    var hosts = document.querySelectorAll('[data-progress-panel]');
    if (!hosts.length) return;
    var w = getWrong(), done = getDone(), week = last7(), days = streakDays();
    var max = Math.max(1, week.reduce(function (m, x) { return Math.max(m, x.right + x.wrong); }, 0));
    var bars = week.map(function (x) {
      var h = Math.round((x.right + x.wrong) / max * 26);
      return '<span class="lp-bar" title="' + x.date + '：答对 ' + x.right + ' 题" style="height:' + Math.max(2, h) + 'px"></span>';
    }).join('');
    var html = '<div class="lp-stats">' +
      '<div><b>' + days + '</b><small>连续打卡天</small></div>' +
      '<div><b>' + done.length + '</b><small>已完成课时</small></div>' +
      '<div><b>' + Object.keys(w).length + '</b><small>待复习错题</small></div>' +
      '<div class="lp-week" aria-label="近 7 天答题">' + bars + '</div>' +
      '</div><div class="lp-actions">' +
      '<a class="btn btn-primary" href="review.html">错题重练 →</a>' +
      '<button type="button" class="btn-ghost" data-lp-export>导出记录</button>' +
      '<button type="button" class="btn-ghost" data-lp-import>导入记录</button>' +
      '<input type="file" accept="application/json,.json" data-lp-file hidden>' +
      '</div>';
    Array.prototype.slice.call(hosts).forEach(function (el) { el.innerHTML = html; });
    Array.prototype.slice.call(document.querySelectorAll('[data-lp-export]')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var blob = new Blob([exportJSON()], { type: 'application/json' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'shuyifang-math-progress.json';
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      });
    });
    Array.prototype.slice.call(document.querySelectorAll('[data-lp-import]')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var file = document.querySelector('[data-lp-file]');
        if (file) file.click();
      });
    });
    Array.prototype.slice.call(document.querySelectorAll('[data-lp-file]')).forEach(function (inp) {
      inp.addEventListener('change', function () {
        var f = inp.files && inp.files[0];
        if (!f) return;
        var fr = new FileReader();
        fr.onload = function () {
          try { importJSON(String(fr.result)); renderPanel(); alert('学习记录已导入。'); }
          catch (e) { alert('导入失败：' + e.message); }
        };
        fr.readAsText(f);
      });
    });
  }
  function renderLessonBadge() {
    var main = document.querySelector('[data-lesson-id]');
    if (!main) return;
    var id = main.getAttribute('data-lesson-id');
    var host = document.querySelector('[data-lesson-progress]');
    if (!host) return;
    function paint() {
      var done = isDone(id);
      host.innerHTML = '<button type="button" class="lp-done ' + (done ? 'is-done' : '') + '" data-lp-done>' +
        (done ? '✓ 已学完这一课' : '标记学完这一课') + '</button>';
      host.querySelector('[data-lp-done]').addEventListener('click', function () {
        markLessonDone(id); paint();
      });
    }
    paint();
  }

  root.LearnProgress = {
    KEYS: K, STEPS: STEPS, today: today, addDays: addDays,
    recordWrong: recordWrong, recordRight: recordRight,
    markLessonDone: markLessonDone, isDone: isDone,
    dueWrong: dueWrong, streakDays: streakDays, last7: last7,
    getWrong: getWrong, getSrs: getSrs, getDone: getDone,
    exportJSON: exportJSON, importJSON: importJSON,
    renderPanel: renderPanel, renderLessonBadge: renderLessonBadge
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { renderPanel(); renderLessonBadge(); });
  } else { renderPanel(); renderLessonBadge(); }
}(window));
