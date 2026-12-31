/* 数益坊 · 低龄友好（倍速/字幕）与课堂模式 */
(function () {
  'use strict';
  var video = document.querySelector('[data-lesson-video]');
  var tools = document.querySelector('[data-video-tools]');
  var subEl = document.querySelector('[data-video-subtitle]');
  var subBtn = document.querySelector('[data-sub-toggle]');
  var keys = Object.keys(window.MATH_SUBTITLES || {});
  var lid = (document.querySelector('[data-lesson-id]') || {}).dataset?.lessonId || '';

  /* ---------- 播放速度 ---------- */
  if (video && tools) {
    tools.addEventListener('click', function (e) {
      var rateBtn = e.target.closest('[data-rate]');
      if (rateBtn) {
        var rate = parseFloat(rateBtn.dataset.rate);
        video.playbackRate = rate;
        Array.prototype.slice.call(tools.querySelectorAll('[data-rate]')).forEach(function (b) {
          b.classList.toggle('on', b === rateBtn);
        });
        try { localStorage.setItem('learn:rate:math', String(rate)); } catch (err) {}
      }
    });
    try {
      var saved = parseFloat(localStorage.getItem('learn:rate:math'));
      if (saved && [0.75, 1, 1.25].indexOf(saved) >= 0) {
        video.playbackRate = saved;
        var b = tools.querySelector('[data-rate="' + saved + '"]');
        if (b) { Array.prototype.slice.call(tools.querySelectorAll('[data-rate]')).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); }
      }
    } catch (err) {}
  }

  /* ---------- 逐句字幕（有字幕数据的课时才显示按钮） ---------- */
  var cues = (window.MATH_SUBTITLES || {})[lid] || [];
  var subOn = false;
  function paintSub() {
    if (!subEl || !video) return;
    if (!subOn || !cues.length) { subEl.hidden = true; subEl.textContent = ''; return; }
    var t = video.currentTime, found = null;
    for (var i = 0; i < cues.length; i++) {
      if (t >= cues[i][0] && t <= cues[i][1]) { found = cues[i][2]; break; }
    }
    subEl.textContent = found || '';
    subEl.hidden = !found;
  }
  if (subBtn && subEl && video && cues.length) {
    subBtn.addEventListener('click', function () {
      subOn = !subOn;
      subBtn.classList.toggle('on', subOn);
      subBtn.setAttribute('aria-pressed', String(subOn));
      paintSub();
    });
    video.addEventListener('timeupdate', paintSub);
    video.addEventListener('seeked', paintSub);
    video.addEventListener('play', paintSub);
  }

  /* ---------- 课堂模式 ---------- */
  var toggleBtn = document.querySelector('[data-classroom-toggle]');
  var quizBtn = document.querySelector('[data-classroom-quiz]');
  var overlay = document.querySelector('[data-classroom-overlay]');
  var timerEl = overlay && overlay.querySelector('[data-cq-timer]');
  var promptEl = overlay && overlay.querySelector('[data-cq-prompt]');
  var optsEl = overlay && overlay.querySelector('[data-cq-options]');
  var fbEl = overlay && overlay.querySelector('[data-cq-feedback]');
  var tick = null, left = 30, activeCard = null;

  function setClassroom(on) {
    document.body.classList.toggle('classroom', on);
    if (toggleBtn) toggleBtn.textContent = on ? '退出课堂模式' : '课堂模式';
    var url = new URL(window.location.href);
    if (on) url.searchParams.set('classroom', '1'); else url.searchParams.delete('classroom');
    try { history.replaceState(null, '', url.toString()); } catch (err) {}
  }
  if (new URLSearchParams(window.location.search).get('classroom') === '1') setClassroom(true);
  if (toggleBtn) toggleBtn.addEventListener('click', function () {
    setClassroom(!document.body.classList.contains('classroom'));
  });

  function closeQuiz() {
    if (tick) { clearInterval(tick); tick = null; }
    if (overlay) overlay.hidden = true;
    document.body.classList.remove('cq-open');
    activeCard = null;
  }
  function openQuiz() {
    if (!overlay || !optsEl) return;
    var cards = Array.prototype.slice.call(document.querySelectorAll('.quiz .q:not(.is-done)'));
    if (!cards.length) {
      promptEl.textContent = '这一课的随堂题都做完啦，可以进入下一节～';
      optsEl.innerHTML = '';
      fbEl.textContent = '';
    } else {
      activeCard = cards[0];
      promptEl.textContent = activeCard.querySelector('.q-prompt').textContent;
      var opts = Array.prototype.slice.call(activeCard.querySelectorAll('.option'));
      optsEl.innerHTML = '';
      opts.forEach(function (o) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'cq-option';
        b.innerHTML = '<span class="key">' + o.querySelector('.key').textContent + '</span><span>' + o.querySelector('span:last-child').textContent + '</span>';
        b.addEventListener('click', function () {
          o.click();
          fbEl.innerHTML = activeCard.querySelector('.feedback').textContent || '已提交';
          fbEl.className = 'cq-feedback ' + (o.classList.contains('is-correct') ? 'ok' : 'no');
          if (tick) { clearInterval(tick); tick = null; }
          optsEl.querySelectorAll('.cq-option').forEach(function (x) { x.disabled = true; });
        });
        optsEl.appendChild(b);
      });
      fbEl.textContent = ''; fbEl.className = 'cq-feedback';
      left = 30; timerEl.textContent = '30 秒';
      if (tick) clearInterval(tick);
      tick = setInterval(function () {
        left--;
        timerEl.textContent = Math.max(0, left) + ' 秒';
        if (left <= 0) { clearInterval(tick); tick = null; closeQuiz(); }
      }, 1000);
    }
    overlay.hidden = false;
    document.body.classList.add('cq-open');
  }
  if (quizBtn) quizBtn.addEventListener('click', function () {
    if (video && !video.paused) video.pause();
    openQuiz();
  });
  var closeBtn = overlay && overlay.querySelector('[data-cq-close]');
  if (closeBtn) closeBtn.addEventListener('click', closeQuiz);
  if (overlay) overlay.addEventListener('click', function (e) { if (e.target === overlay) closeQuiz(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && overlay && !overlay.hidden) closeQuiz(); });
}());
