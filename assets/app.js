/* CSP 备考首页 */
(function () {
  'use strict';
  const C = window.CSP || {};
  const K = 'csp.';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function getStore(key, dft) {
    try { const r = localStorage.getItem(K + key); return r === null ? dft : JSON.parse(r); } catch (e) { return dft; }
  }
  function setStore(key, val) { try { localStorage.setItem(K + key, JSON.stringify(val)); } catch (e) { } }
  function isChecked(id) { return !!getStore('chk', {})[id]; }
  function toggle(id) {
    const m = getStore('chk', {}); m[id] = !m[id]; setStore('chk', m); return m[id];
  }

  function render() {
    // 倒计时（预计第 45 次：2027-03-29，仅估算，以官网为准）
    const target = new Date('2027-03-29T00:00:00+08:00');
    const days = Math.ceil((target - new Date()) / 86400000);
    const cd = document.getElementById('countdown');
    if (cd) cd.innerHTML = '距预计第 45 次 CSP（2027-03-29） <b>' + (days > 0 ? days : 0) + '</b> 天 <span style="opacity:.7">· 以官网通知为准</span>';

    // 赛制
    const ex = C.exam || {};
    document.getElementById('examSub').textContent = ex.short || '';
    document.getElementById('metrics').innerHTML = [
      ['5 题', '每题 100 分，总分 500'],
      ['4 小时', '240 分钟上机'],
      ['3 次/年', '约 3 月 / 9 月 / 12 月'],
      ['以官网为准', 'cspro.org 报名'],
    ].map(function (x) { return '<div class="metric"><div class="v">' + esc(x[0]) + '</div><div class="k">' + esc(x[1]) + '</div></div>'; }).join('');
    document.getElementById('facts').innerHTML = (ex.facts || []).map(function (f) {
      return '<div class="card" style="padding:13px 16px"><b style="font-size:14px">' + esc(f.k) + '</b><p style="margin:3px 0 0;font-size:13.5px;color:var(--ink2)">' + esc(f.v) + '</p></div>';
    }).join('');

    // 五题策略
    document.getElementById('strategyGrid').innerHTML = (C.strategy || []).map(function (s) {
      return '<div class="strat"><div class="q">' + esc(s.name) + ' <span class="tag">' + esc(s.tag) + '</span></div>' +
        '<div class="t">建议 ' + esc(s.target) + '</div>' +
        '<p><b>考点：</b>' + esc(s.points) + '</p>' +
        '<div class="tip">' + esc(s.tip) + '</div></div>';
    }).join('');

    // 知识地图
    document.getElementById('modules').innerHTML = (C.modules || []).map(function (m) {
      const items = (m.items || []).map(function (it) {
        const id = 'know.' + m.id + '.' + it.id;
        const on = isChecked(id);
        return '<li class="' + (on ? 'done' : '') + '" data-id="' + esc(id) + '"><input type="checkbox" ' + (on ? 'checked' : '') + '>' +
          '<div><div class="n">' + esc(it.name) + '</div><div class="d">' + esc(it.desc || '') + '</div></div></li>';
      }).join('');
      const doneN = (m.items || []).filter(function (it) { return isChecked('know.' + m.id + '.' + it.id); }).length;
      const pct = m.items.length ? Math.round(doneN * 100 / m.items.length) : 0;
      return '<div class="mod" data-mod="' + m.id + '"><div class="mod-head" style="border-left:4px solid ' + m.color + '">' +
        '<h3>' + esc(m.name) + '</h3><span class="bar"><i style="width:' + pct + '%"></i></span><span class="dn">' + doneN + '/' + (m.items || []).length + ' ▾</span></div>' +
        '<div class="mod-body"><p class="mod-desc">' + esc(m.desc || '') + '</p><ul class="checklist">' + items + '</ul></div></div>';
    }).join('');
    document.querySelectorAll('.mod-head').forEach(function (h) {
      h.addEventListener('click', function () { h.parentElement.classList.toggle('open'); });
    });
    const first = document.querySelector('.mod'); if (first) first.classList.add('open');

    // 刷题计划
    const pl = C.plan || {};
    document.getElementById('planSub').textContent = pl.title || '';
    document.getElementById('planBox').innerHTML = (pl.steps || []).map(function (st) {
      const items = (st.items || []).map(function (it) {
        const id = 'plan.' + it.id; const on = isChecked(id);
        return '<li class="' + (on ? 'done' : '') + '" data-id="' + esc(id) + '"><input type="checkbox" ' + (on ? 'checked' : '') + '>' +
          '<div><div class="n">' + esc(it.name) + '</div><div class="d">' + esc(it.desc || '') + '</div></div></li>';
      }).join('');
      return '<div class="stage"><h3>' + esc(st.name) + '</h3><ul>' + items + '</ul></div>';
    }).join('');

    // 资料
    document.getElementById('resGrid').innerHTML = (C.resources || []).map(function (r) {
      const cls = r.tag === '官方' ? 'official' : (r.tag === '注意区分' ? 'warn2' : '');
      return '<div class="res"><span class="tag ' + cls + '">' + esc(r.tag || '') + '</span><div><b><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.name) + ' ↗</a></b><p>' + esc(r.desc || '') + '</p></div></div>';
    }).join('');

    // 交互
    document.querySelectorAll('li[data-id] input').forEach(function (inp) {
      inp.addEventListener('change', function () {
        const li = inp.closest('li'); const id = li.getAttribute('data-id');
        toggle(id);
        li.classList.toggle('done', inp.checked);
        updateProgress();
      });
    });
    document.getElementById('updated').textContent = C.updated || '';
    updateProgress();
  }

  function updateProgress() {
    // 知识地图总进度
    let t = 0, d = 0;
    (C.modules || []).forEach(function (m) { (m.items || []).forEach(function (it) { t++; if (isChecked('know.' + m.id + '.' + it.id)) d++; }); });
    document.getElementById('mapDone').textContent = d + ' / ' + t;
    document.getElementById('mapBar').style.width = (t ? d * 100 / t : 0) + '%';
    document.getElementById('mapPct').textContent = Math.round(t ? d * 100 / t : 0) + '%';
    // 每个模块的小进度条
    document.querySelectorAll('.mod').forEach(function (el) {
      const id = el.getAttribute('data-mod');
      const m = (C.modules || []).find(function (x) { return x.id === id; });
      if (!m) return;
      const dn = (m.items || []).filter(function (it) { return isChecked('know.' + m.id + '.' + it.id); }).length;
      const pct = m.items.length ? Math.round(dn * 100 / m.items.length) : 0;
      const bar = el.querySelector('.mod-head .bar i'); if (bar) bar.style.width = pct + '%';
      const dnEl = el.querySelector('.dn'); if (dnEl) dnEl.textContent = dn + '/' + m.items.length + ' ▾';
    });
    // 刷题进度
    let pt = 0, pd = 0;
    (C.plan && C.plan.steps || []).forEach(function (st) { (st.items || []).forEach(function (it) { pt++; if (isChecked('plan.' + it.id)) pd++; }); });
    document.getElementById('planDone').textContent = pd + ' / ' + pt;
    document.getElementById('planBar').style.width = (pt ? pd * 100 / pt : 0) + '%';
    document.getElementById('planPct').textContent = Math.round(pt ? pd * 100 / pt : 0) + '%';
  }

  document.addEventListener('DOMContentLoaded', render);
})();
