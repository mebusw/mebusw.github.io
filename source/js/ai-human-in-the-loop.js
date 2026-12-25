/* =========================================================
   AI 人在回路 · AI Human in the Loop
   极简 vanilla JS：打字机 + 滚动入场 + 目录
   约 60 行，无依赖，可直接放进 Hexo 的 source/js/
   ========================================================= */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. 打字机 ---------- */
  function typewriter(el) {
    var raw = el.getAttribute('data-typewriter') || el.textContent;
    el.textContent = '';
    var words = raw.split(/(\s+)/);
    var t = 0, i = 0;
    words.forEach(function (w) {
      if (/^\s+$/.test(w)) { el.appendChild(document.createTextNode(w)); return; }
      var word = document.createElement('span');
      word.className = 'hl-word';
      word.style.whiteSpace = 'nowrap';
      Array.prototype.forEach.call(w, function (ch) {
        var s = document.createElement('span');
        s.className = 'hl-char';
        s.textContent = ch;
        /* 每个字：--d 累计延迟，--h 该字停留时长（中文按 2x 权重更均匀） */
        var dur = /[\u4e00-\u9fff]/.test(ch) ? 110 : 55;
        s.style.setProperty('--d', t + 'ms');
        s.style.setProperty('--h', dur + 'ms');
        t += dur;
        word.appendChild(s);
        i++;
      });
      el.appendChild(word);
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { el.classList.add('hl-on'); });
    });
  }

  /* ---------- 2. 滚动入场 ---------- */
  function reveal() {
    var els = document.querySelectorAll('.hl-reveal');
    if (!('IntersectionObserver' in window) || reduce) {
      els.forEach(function (e) { e.classList.add('hl-shown'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('hl-shown');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- 3. 自动目录 ---------- */
  function toc() {
    var box = document.querySelector('[data-hl-toc]');
    if (!box) return;
    var heads = [].slice.call(document.querySelectorAll('.hl-slide h2, .hl-slide h3'));
    if (!heads.length) { box.remove(); return; }
    var html = '<ul>';
    heads.forEach(function (h, i) {
      var id = h.id || ('hl-' + i);
      h.id = id;
      html += '<li class="' + (h.tagName === 'H3' ? 'hl-sub' : '') + '"><a href="#' + id + '">' +
        h.textContent.replace(/<[^>]+>/g, '') + '</a></li>';
    });
    box.innerHTML = html + '</ul>';
  }

  /* ---------- 4. 启动 ---------- */
  function init() {
    document.querySelectorAll('[data-typewriter]').forEach(typewriter);
    reveal();
    toc();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else { init(); }
})();
