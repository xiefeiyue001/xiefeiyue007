/* 棋谱 · 公共界面小工具：状态栏、提示、对局方式与残局列表 */
(function () {
  'use strict';
  var QP = window.QP = {};
  QP.$ = function (id) { return document.getElementById(id); };
  QP.status = function (t, cls) {
    var s = QP.$('status'), d = QP.$('turnDot');
    if (s) s.textContent = t;
    if (d) d.className = 'dot' + (cls ? ' ' + cls : '');
  };
  QP.hint = function (t) { var h = QP.$('hint'); if (h) h.textContent = t; };
  QP.meta = function (id, v) { var e = QP.$(id); if (e) e.textContent = v; };
  /* 绑定 .mode-btn[data-mode]；切换时自动显示/隐藏残局选择区 */
  QP.modes = function (onMode) {
    var btns = document.querySelectorAll('.mode-btn[data-mode]');
    Array.prototype.forEach.call(btns, function (b) {
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(btns, function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        var pick = QP.$('endPick');
        if (pick) pick.style.display = b.dataset.mode === 'end' ? 'block' : 'none';
        onMode(b.dataset.mode);
      });
    });
  };
  /* 渲染残局按钮；onPick(index)，active 为默认高亮项 */
  QP.endList = function (presets, onPick, active) {
    var list = QP.$('endList');
    if (!list) return;
    list.innerHTML = '';
    presets.forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'mode-btn' + (i === active ? ' active' : '');
      b.textContent = p.name;
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(list.children, function (c) { c.classList.remove('active'); });
        b.classList.add('active');
        onPick(i);
      });
      list.appendChild(b);
    });
  };
  /* 画布点击坐标换算 */
  QP.hitCell = function (cv, e, cols, rows, S, M) {
    var rect = cv.getBoundingClientRect();
    var k = rect.width / cv._w;
    var x = (e.clientX - rect.left) / k - M;
    var y = (e.clientY - rect.top) / k - M;
    var c = Math.floor(x / S), r = Math.floor(y / S);
    if (c < 0 || c >= cols || r < 0 || r >= rows) return -1;
    return r * cols + c;
  };
})();
