// 인프라 마이스터 수련기 — 블로그형 렌더러 (빌드 없음)
// 글 하나 = 이런 상태였다 → 처음엔 이렇게 해 봤다(빗나감) → 다시 들여다보니 → 그래서 이렇게 했다 → 해결됐다/아직
(function () {
  'use strict';
  var LEVELS = window.LEVELS || [], RECORDS = window.RECORDS || [], QUESTS = window.QUESTS || [];
  var PROFILE = window.PROFILE || {}, NOW = window.NOW, RANK = window.RANK || { lv: 1 };
  var app = document.getElementById('app'), hero = document.getElementById('hero'), toc = document.getElementById('toc');
  var KIND = { incident: '장애', build: '구축', migration: '이전' };
  var FLAG = { solved: '', watching: '지켜보는 중', open: '원인 미확정' };
  var timer = null, observer = null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function md(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>'); }
  function lvOf(n) { return LEVELS.filter(function (l) { return l.lv === n; })[0] || { lv: n, name: 'Lv' + n }; }
  function sorted() { return RECORDS.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }); }
  function fmtDate(d) { var p = d.split('-'); return p[0] + '년 ' + Number(p[1]) + '월 ' + Number(p[2]) + '일'; }
  function readMin(r) {
    var t = [r.summary].concat(r.what || [], r.impact || [], (r.cause || []).map(function (c) { return c.t; }), r.fix || [], r.prevent || []).join('');
    return Math.max(2, Math.round(t.length / 450));
  }

  // ───────── 홈 ─────────
  function home() {
    var cur = lvOf(RANK.lv);
    hero.className = 'hero';
    hero.innerHTML = '<h1>견습부터 마이스터까지</h1>' +
      '<p>' + esc(PROFILE.role || '') + '의 수련 일지입니다.</p>' +
      '<p>집 서버와 개인 서비스를 굴리다 겪은 일을 적습니다. 어떻게 판단했고, 무엇을 해 봤고, 어디서 틀렸고, 어떻게 풀었는지.</p>' +
      '<p class="meta">지금 레벨: Lv' + cur.lv + ' ' + esc(cur.name) + ' · 글 ' + RECORDS.length + '편</p><p class="down">↓ 글 읽기</p>';

    var h = '';
    if (NOW) {
      var nr = RECORDS.filter(function (r) { return r.id === NOW.record; })[0];
      h += '<p class="now"><b>지금 하는 일 (' + esc(NOW.updated) + ')</b> — ' + esc(NOW.title) + '. ' + esc(NOW.text) +
        (nr ? ' <a href="#/r/' + esc(nr.id) + '">관련 글</a>' : '') + '</p>';
    }
    var list = sorted();
    LEVELS.forEach(function (L) {
      var recs = list.filter(function (r) { return r.level === L.lv; });
      var qs = QUESTS.filter(function (q) { return q.lv === L.lv; });
      h += '<section class="lvsec"><h2 id="lv' + L.lv + '">Lv' + L.lv + ' ' + esc(L.name) + ' <span class="yr">' + esc(L.yr || '') + '</span></h2>';
      h += '<p class="bar">' + esc(L.bar) + '</p><ul class="posts">';
      recs.forEach(function (r) {
        h += '<li><time>' + esc(r.date) + ' · ' + esc(KIND[r.kind] || '') + '</time>' + (FLAG[r.status] ? '<span class="flag ' + esc(r.status) + '">' + esc(FLAG[r.status]) + '</span>' : '') +
          '<a class="t" href="#/r/' + esc(r.id) + '">' + esc(r.title) + '</a><span class="s">' + esc(r.summary) + '</span></li>';
      });
      qs.forEach(function (q) { h += '<li class="todo"><span class="t">아직 쓰지 못한 글 — ' + esc(q.title) + '</span><span class="s">' + esc(q.note) + '</span></li>'; });
      h += '</ul></section>';
    });
    app.innerHTML = h;
    buildToc('레벨');
  }

  // ───────── 글 ─────────

  function post(id) {
    var r = RECORDS.filter(function (x) { return x.id === id; })[0];
    if (!r) { hero.className = 'hero short'; hero.innerHTML = '<h1>글을 찾을 수 없습니다</h1>'; app.innerHTML = '<p><a href="#/">목록으로</a></p>'; buildToc(); return; }
    var L = lvOf(r.level);
    hero.className = 'hero short';
    hero.innerHTML = '<p class="meta">' + fmtDate(r.date) + ' · Lv' + r.level + ' ' + esc(L.name) + ' · ' + esc(KIND[r.kind] || '') + ' · ' + readMin(r) + '분</p>' +
      '<h1>' + esc(r.title) + '</h1>';
    var story = (window.STORIES || {})[r.id] || [], n = 0, h = '';
    story.forEach(function (it) {
      if (it.h) h += '<h2 id="s' + (n++) + '">' + esc(it.h) + '</h2>';
      else if (it.p) h += '<p>' + md(it.p) + '</p>';
      else if (it.photo != null) { var p = (r.photos || [])[it.photo]; if (p) h += photoHtml(p); }
      else if (it.term && r.terminal && r.terminal.length) h += termHtml(r);
      else if (it.next) h += '<div class="next"><h2 id="s' + (n++) + '">다음엔</h2><p>' + md(it.next) + '</p></div>';
    });
    h += '<p class="tags">' + (r.tags || []).map(esc).join(' · ') + '</p>';
    var all = sorted(), i = all.map(function (x) { return x.id; }).indexOf(r.id);
    h += '<div class="pager">' + (i < all.length - 1 ? '<a href="#/r/' + esc(all[i + 1].id) + '">← ' + esc(all[i + 1].title) + '</a>' : '<span></span>') +
      (i > 0 ? '<a href="#/r/' + esc(all[i - 1].id) + '" style="text-align:right">' + esc(all[i - 1].title) + ' →</a>' : '<span></span>') + '</div>';
    app.innerHTML = h;
    bindTerm(r);
    buildToc('이 글');
  }
  function photoHtml(p) {
    return '<figure>' + (p.src && !p.pending ? '<img loading="lazy" src="' + esc(p.src) + '" alt="' + esc(p.caption) + '">' : '<div class="ph">사진 자리 — ' + esc(p.caption) + '</div>') + '<figcaption>' + esc(p.caption) + '</figcaption></figure>';
  }

  // 터미널 = 상태 화면
  function termHtml(r) {
    return '<div class="term"><div class="bar"><i></i><i></i><i></i><span>그때의 터미널</span><button id="t-play">다시 재생</button></div><pre id="t-out"></pre></div>';
  }
  function lineHtml(t) {
    return '<span class="p">$ </span>' + esc(t.cmd) + (t.note ? '  <span class="n">(' + esc(t.note) + ')</span>' : '') + '\n' + (t.out ? '<span class="o">' + esc(t.out) + '</span>\n' : '');
  }
  function bindTerm(r) {
    var out = document.getElementById('t-out'); if (!out) return;
    out.innerHTML = r.terminal.map(lineHtml).join('\n');
    document.getElementById('t-play').onclick = function () {
      clearInterval(timer);
      var i = 0, j = 0, done = '';
      timer = setInterval(function () {
        var t = r.terminal[i];
        if (!t) { clearInterval(timer); out.innerHTML = done + '<span class="p">$ </span><span class="cursor">&nbsp;</span>'; return; }
        if (j <= t.cmd.length) { out.innerHTML = done + '<span class="p">$ </span>' + esc(t.cmd.slice(0, j)) + '<span class="cursor">&nbsp;</span>'; j += 2; }
        else { done += lineHtml(t) + '\n'; out.innerHTML = done; i++; j = 0; }
      }, 28);
    };
  }

  // 떠다니는 목차
  function buildToc(title) {
        var hs = app.querySelectorAll('h2[id]');
    if (!title || hs.length < 2) { toc.innerHTML = ''; toc.classList.remove('show'); return; }
    var h = '<b>' + esc(title) + '</b><ol>';
    hs.forEach(function (x) { h += '<li><a href="#' + x.id + '" data-id="' + x.id + '">' + esc(x.textContent.replace(/\s+/g, ' ').trim()) + '</a></li>'; });
    toc.innerHTML = h + '</ol><div class="top-link"><a href="#" data-top="1">↑ 맨 위로</a></div>';
    toc.querySelectorAll('a').forEach(function (a) {
      a.onclick = function (e) {
        e.preventDefault();
        if (a.getAttribute('data-top')) window.scrollTo({ top: 0, behavior: 'smooth' });
        else document.getElementById(a.getAttribute('data-id')).scrollIntoView({ behavior: 'smooth' });
      };
    });
    onScroll();
  }
  function onScroll() {
    var start = hero.getBoundingClientRect().bottom;
    var dim = Math.min(1, Math.max(0, 1 - (start - window.innerHeight * 0.25) / (window.innerHeight * 0.6)));
    document.documentElement.style.setProperty('--dim', dim.toFixed(3));
    toc.classList.toggle('show', !!toc.innerHTML && app.getBoundingClientRect().top < window.innerHeight * 0.5);
    var cur = null;
    app.querySelectorAll('h2[id]').forEach(function (x) { if (x.getBoundingClientRect().top < window.innerHeight * 0.3) cur = x.id; });
    toc.querySelectorAll('a[data-id]').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-id') === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // ───────── 레벨 · 소개 ─────────
  function levels() {
    hero.className = 'hero short';
    hero.innerHTML = '<h1>레벨 기준</h1><p>이슈의 난이도를 실무 연차 감각에 빗대 나눴습니다. ' + esc(RANK.note || '') + '</p>';
    var h = '<ul class="lvlist">';
    LEVELS.forEach(function (L) {
      var n = RECORDS.filter(function (r) { return r.level === L.lv; }).length;
      h += '<li><h2 id="lvd' + L.lv + '">Lv' + L.lv + ' ' + esc(L.name) + (L.lv === RANK.lv ? '<span class="here">지금 여기</span>' : '') + '</h2>' +
        '<p><b>' + esc(L.bar) + '</b> <span class="mute small">(' + esc(L.yr || '') + ')</span><br>' + esc(L.desc) + '</p>' +
        '<p class="small mute">' + (L.up ? '다음 레벨 조건: ' + esc(L.up) + ' · ' : '') + '글 ' + n + '편</p></li>';
    });
    app.innerHTML = h + '</ul>';
    buildToc('레벨');
  }
  function about() {
    hero.className = 'hero short';
    hero.innerHTML = '<h1>' + esc(PROFILE.name || '') + '</h1><p>' + esc(PROFILE.role || '') + '</p>';
    var h = '<h2 id="a-me">이 블로그</h2>' + (PROFILE.lines || []).map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('');
    h += '<h2 id="a-how">쓰는 방식</h2><p>판단한 것, 해 본 것, 안 된 것, 다시 본 것, 된 것을 일어난 순서대로 적습니다. 틀린 판단도 지우지 않습니다.</p>' +
      '<p>터미널 출력은 실제 기록을 옮겼고, 모양만 다시 적은 것은 표시해 두었습니다. 회사 업무는 싣지 않습니다.</p>';
    h += '<h2 id="a-stack">써 본 것 · 배울 것</h2><dl class="facts"><dt>써 본 것</dt><dd>' + (PROFILE.stack || []).map(esc).join(', ') + '</dd>' +
      '<dt>배울 것</dt><dd>' + (PROFILE.next || []).map(esc).join(', ') + '</dd>' +
      (PROFILE.certs ? '<dt>자격</dt><dd>' + PROFILE.certs.map(esc).join(', ') + '</dd>' : '') +
      '<dt>링크</dt><dd>' + (PROFILE.links || []).map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>'; }).join(' · ') + '</dd></dl>';
    app.innerHTML = h;
    buildToc('소개');
  }

  // ───────── 라우터 ─────────
  function route() {
    clearInterval(timer);
    var parts = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    if (parts[0] && parts[0] !== 'r' && parts[0] !== 'levels' && parts[0] !== 'about') return; // 목차 앵커는 무시
    document.querySelectorAll('.top nav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#/' + (parts[0] === 'r' ? '' : parts[0])); });
    if (parts[0] === 'r' && parts[1]) post(decodeURIComponent(parts[1]));
    else if (parts[0] === 'levels') levels();
    else if (parts[0] === 'about') about();
    else home();
    window.scrollTo(0, 0);
    onScroll();
  }
  var cr = document.getElementById('bg-credit'), bt = window.BG_TODAY;
  if (cr && bt) cr.innerHTML = '오늘의 배경: <a href="' + esc(bt.url) + '" target="_blank" rel="noopener">' + esc(bt.by) + '</a> · Unsplash (배경은 하루에 한 장씩 바뀝니다)';
  window.addEventListener('hashchange', route);
  route();
})();
