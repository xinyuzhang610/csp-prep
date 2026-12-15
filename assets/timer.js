/* CSP 模考计时器：240 分钟倒计时 */
(function () {
  'use strict';
  const C = window.CSP || {};
  const mock = C.mock || { totalMinutes: 240, blocks: [] };
  let total = (mock.totalMinutes || 240) * 60; // 秒
  let remain = total;
  let timer = null;
  let running = false;

  function fmt(s) {
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(ss).padStart(2, '0');
  }

  function paint() {
    document.getElementById('big').textContent = fmt(remain);
    document.getElementById('bar').style.width = (remain / total * 100) + '%';
    document.getElementById('big').classList.toggle('low', remain <= 1800);
    const st = document.getElementById('status');
    if (remain <= 0) st.textContent = '⏰ 时间到！停笔，检查提交。';
    else if (remain <= 1800) st.textContent = '最后 30 分钟 · 检查提交与边界';
    else if (running) st.textContent = '计时中… 剩余 ' + fmt(remain) + '（可切到别的窗口，别关本页）';
  }

  function tick() {
    if (remain <= 0) return stop(true);
    remain--;
    paint();
  }

  function start() {
    if (running || remain <= 0) return;
    running = true;
    document.getElementById('btnStart').disabled = true;
    document.getElementById('btnPause').disabled = false;
    timer = setInterval(tick, 1000);
    paint();
  }
  function pause() {
    running = false;
    clearInterval(timer); timer = null;
    document.getElementById('btnStart').disabled = false;
    document.getElementById('btnPause').disabled = true;
    document.getElementById('status').textContent = '已暂停 · 剩余 ' + fmt(remain);
  }
  function stop(finished) {
    running = false; clearInterval(timer); timer = null;
    document.getElementById('btnStart').disabled = finished;
    document.getElementById('btnPause').disabled = true;
    paint();
    if (finished) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          const ctx = new AC();
          const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 880;
          o.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.6);
        }
      } catch (e) { }
    }
  }
  function reset() {
    clearInterval(timer); timer = null; running = false; remain = total;
    document.getElementById('btnStart').disabled = false;
    document.getElementById('btnPause').disabled = true;
    document.getElementById('status').textContent = '准备开始 · 总时长 ' + (mock.totalMinutes || 240) + ' 分钟';
    paint();
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('blocks').innerHTML = (mock.blocks || []).map(function (b) {
      return '<div class="block"><div class="bn">' + b.name + '</div><div class="bm">建议 ' + b.minutes + ' 分钟</div><div class="bt">' + (b.tip || '') + '</div></div>';
    }).join('');
    document.getElementById('btnStart').addEventListener('click', start);
    document.getElementById('btnPause').addEventListener('click', pause);
    document.getElementById('btnReset').addEventListener('click', reset);
    paint();
  });
})();
