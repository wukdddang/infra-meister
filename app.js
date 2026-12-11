// 인프라 마이스터 수련기 — 빌드 없는 정적 사이트
(function () {
  'use strict';
  var LEVELS = window.LEVELS || [], RECORDS = window.RECORDS || [], QUESTS = window.QUESTS || [];
  var PROFILE = window.PROFILE || {}, NOW = window.NOW, RANK = window.RANK || { lv: 1 };
  var app = document.getElementById('app');

  var KIND = { incident: '장애', build: '구축', migration: '이전' };
  var STATUS = { solved: '해결', watching: '관찰 중', open: '원인 미확정' };
  var filter = { lv: 0, kind: '', status: '' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  // `코드` 만 인라인 코드로
  function md(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>'); }
  function lvColor(lv) { return 'var(--lv' + lv + ')'; }
  function lvOf(n) { return LEVELS.filter(function (l) { return l.lv === n; })[0] || { lv: n, name: 'Lv' + n }; }
  function badge(lv) { return '<span class="badge" style="background:' + lvColor(lv) + '">' + lv + '</span>'; }
  function sorted() { return RECORDS.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }); }

  // ───────── 홈: 히어로 + 지금 + 타임라인 ─────────
  function home() {
    var cur = lvOf(RANK.lv);
    var nextLv = lvOf(RANK.lv + 1);
    var nextCount = RECORDS.filter(function (r) { return r.level === RANK.lv + 1 && r.status === 'solved'; }).length;
    var goal = 5; // 「Lv2 이슈 5개 해결」
    var pct = Math.min(100, Math.round(nextCount / goal * 100));
    var nowRec = NOW && RECORDS.filter(function (r) { return r.id === NOW.record; })[0];

    var h = '';
    h += '<section class="hero"><div>';
    h += '<p class="mute small">' + esc(PROFILE.role || '') + '</p>';
    h += '<h1>견습부터 마이스터까지,<br>만난 문제를 직접 풀어 보게 남깁니다</h1>';
    h += '<p class="mute">기록마다 <b>🧩 직접 풀어보기</b>가 있습니다. 단서를 열고 원인을 골라 본 뒤, 실제로 무슨 일이 있었는지 확인해 보세요.</p>';
    h += '</div><div class="rank">';
    h += '<div class="mute small">현재 레벨</div>';
    h += '<div class="lvnum" style="color:' + lvColor(cur.lv) + '">Lv' + cur.lv + '</div>';
    h += '<div class="lvname">' + esc(cur.name) + ' <span class="mute small">' + esc(cur.en || '') + '</span></div>';
    if (cur.up) {
      h += '<div class="bar"><i style="width:' + pct + '%"></i></div>';
      h += '<div class="mute small">다음: ' + esc(nextLv.name) + ' · ' + esc(cur.up) + ' (' + nextCount + '/' + goal + ')</div>';
    }
    h += '</div></section>';

    if (NOW) {
      h += '<div class="now"><span class="pulse"></span><b>지금</b> <span class="mute small">' + esc(NOW.updated) + ' 기준</span><br>';
      h += '<b style="color:var(--text)">' + esc(NOW.title) + '</b><br><span class="small">' + esc(NOW.text) + '</span>';
      if (nowRec) h += '<br><a class="small" href="#/r/' + esc(nowRec.id) + '">관련 기록 보기 →</a>';
      h += '</div>';
    }

    h += '<h2>타임라인</h2>';
    h += '<p class="mute small">레벨은 이슈의 난이도입니다(' + esc(RANK.note || '') + '). 아래로 갈수록 아직 만나지 못한 단계입니다.</p>';
    h += filtersHtml();
    h += '<div class="tl">';
    var list = sorted().filter(pass);
    LEVELS.forEach(function (L) {
      var recs = list.filter(function (r) { return r.level === L.lv; });
      var qs = filter.status || filter.kind ? [] : QUESTS.filter(function (q) { return q.lv === L.lv; });
      if (filter.lv && filter.lv !== L.lv) return;
      var locked = recs.length === 0;
      h += '<section class="stage' + (locked ? ' locked' : '') + '">';
      h += '<div class="stage-head">' + badge(L.lv) + '<span class="name">' + esc(L.name) + '</span><span class="yr">' + esc(L.yr || '') + ' · ' + esc(L.bar) + '</span></div>';
      recs.forEach(function (r) { h += cardHtml(r); });
      qs.forEach(function (q) { h += '<div class="card quest"><div class="t">' + esc(q.title) + '</div><div class="s">' + esc(q.note) + '</div></div>'; });
      if (!recs.length && !qs.length) h += '<div class="card quest"><div class="t">아직 없음</div></div>';
      h += '</section>';
    });
    h += '</div>';
    app.innerHTML = h;
    bindFilters();
  }

  function pass(r) {
    return (!filter.lv || r.level === filter.lv) && (!filter.kind || r.kind === filter.kind) && (!filter.status || r.status === filter.status);
  }
  function filtersHtml() {
    var h = '<div class="filters">';
    h += chip('lv', 0, '전체 레벨');
    LEVELS.forEach(function (L) { h += chip('lv', L.lv, 'Lv' + L.lv + ' ' + L.name); });
    h += '</div><div class="filters">';
    h += chip('kind', '', '전체 종류');
    Object.keys(KIND).forEach(function (k) { h += chip('kind', k, KIND[k]); });
    h += chip('status', '', '전체 상태');
    Object.keys(STATUS).forEach(function (k) { h += chip('status', k, STATUS[k]); });
    return h + '</div>';
  }
  function chip(key, val, label) {
    return '<button class="chip' + (filter[key] === val ? ' on' : '') + '" data-k="' + key + '" data-v="' + esc(val) + '">' + esc(label) + '</button>';
  }
  function bindFilters() {
    app.querySelectorAll('.chip').forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-k'), v = b.getAttribute('data-v');
        filter[k] = k === 'lv' ? Number(v) : v;
        home();
      };
    });
  }
  function cardHtml(r) {
    var extras = [];
    if (r.play) extras.push('🧩 풀어보기');
    if (r.terminal && r.terminal.length) extras.push('⌨ 터미널');
    if (r.photos && r.photos.length) extras.push('📷 사진');
    return '<a class="card" href="#/r/' + esc(r.id) + '">' +
      '<div class="meta"><span>' + esc(r.date) + '</span><span class="kind">' + esc(KIND[r.kind] || r.kind) + '</span><span class="st ' + esc(r.status) + '">' + esc(STATUS[r.status] || r.status) + '</span>' +
      (extras.length ? '<span class="has">' + extras.join(' · ') + '</span>' : '') + '</div>' +
      '<div class="t">' + esc(r.title) + '</div><div class="s">' + esc(r.summary) + '</div></a>';
  }

  // ───────── 기록 상세 ─────────
  function detail(id) {
    var r = RECORDS.filter(function (x) { return x.id === id; })[0];
    if (!r) { app.innerHTML = '<p>기록을 찾을 수 없습니다. <a href="#/">타임라인으로</a></p>'; return; }
    var L = lvOf(r.level);
    var h = '<a class="back" href="#/">← 타임라인</a>';
    h += '<div class="meta mute small" style="display:flex;gap:.5rem;align-items:center;flex-wrap:wrap">' + badge(r.level) + '<span>Lv' + r.level + ' ' + esc(L.name) + '</span><span>· ' + esc(r.date) + '</span><span class="kind">' + esc(KIND[r.kind]) + '</span><span class="st ' + esc(r.status) + '">' + esc(STATUS[r.status]) + '</span></div>';
    h += '<h1>' + esc(r.title) + '</h1>';
    h += '<p class="lead">' + esc(r.summary) + '</p>';
    h += '<div class="tags">' + (r.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>';

    if (r.play) {
      h += '<div class="modes"><button class="btn primary" id="go-play">🧩 직접 풀어보기</button><button class="btn" id="go-read">바로 읽기</button></div>';
      h += '<div id="play-box"></div>';
      h += '<div id="story" hidden>' + storyHtml(r) + '</div>';
    } else {
      h += '<div id="story">' + storyHtml(r) + '</div>';
    }
    app.innerHTML = h;
    window.scrollTo(0, 0);

    if (r.play) {
      document.getElementById('go-play').onclick = function () { startPlay(r); };
      document.getElementById('go-read').onclick = function () { reveal(); };
    } else {
      bindTerminal(r);
    }
  }

  function reveal() {
    var st = document.getElementById('story');
    if (st.hidden) { st.hidden = false; var rid = location.hash.split('/')[2]; bindTerminal(RECORDS.filter(function (x) { return x.id === rid; })[0]); }
    st.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function storyHtml(r) {
    var h = '<div class="five">';
    h += sec('무슨 일', r.what);
    h += sec('영향', r.impact);
    h += secCause(r.cause);
    h += sec('조치', r.fix);
    h += sec('재발 방지 · 배운 것', r.prevent);
    h += '</div>';
    if (r.terminal && r.terminal.length) {
      h += '<h2>⌨ 터미널 다시 보기</h2>';
      h += '<div class="term"><div class="bar2"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="sp">' + esc(r.id) + '</span><button class="btn" id="term-play" style="padding:.2rem .6rem;font-size:.8rem">▶ 재생</button><button class="btn" id="term-all" style="padding:.2rem .6rem;font-size:.8rem">전체 보기</button></div><pre id="term-out"><span class="cursor">&nbsp;</span></pre></div>';
    }
    if (r.photos && r.photos.length) {
      h += '<h2>📷 현장</h2><div class="photos">';
      r.photos.forEach(function (p) {
        h += '<figure class="photo" style="margin:0">' + (p.src && !p.pending ? '<img loading="lazy" src="' + esc(p.src) + '" alt="' + esc(p.caption) + '">' : '<div class="ph">사진 준비 중</div>') + '<figcaption>' + esc(p.caption) + '</figcaption></figure>';
      });
      h += '</div>';
    }
    if (r.lessons && r.lessons.length) {
      h += '<div class="lessons">' + r.lessons.map(function (l) { return '<span class="lesson">💡 ' + esc(l) + '</span>'; }).join('') + '</div>';
    }
    var idx = sorted().map(function (x) { return x.id; }).indexOf(r.id), all = sorted();
    h += '<div style="display:flex;justify-content:space-between;margin-top:2rem;gap:1rem" class="small">';
    h += idx < all.length - 1 ? '<a href="#/r/' + esc(all[idx + 1].id) + '">← 이전 기록</a>' : '<span></span>';
    h += idx > 0 ? '<a href="#/r/' + esc(all[idx - 1].id) + '">다음 기록 →</a>' : '<span></span>';
    h += '</div>';
    return h;
  }
  function sec(title, items) {
    if (!items || !items.length) return '';
    return '<div class="sec"><h3>' + esc(title) + '</h3><ul>' + items.map(function (t) { return '<li>' + md(t) + '</li>'; }).join('') + '</ul></div>';
  }
  function secCause(items) {
    if (!items || !items.length) return '';
    return '<div class="sec"><h3>원인 — 확인한 순서대로</h3><ul>' + items.map(function (c) {
      return '<li' + (c.guess ? ' class="guess"' : '') + '>' + md(c.t) + '</li>';
    }).join('') + '</ul></div>';
  }

  // ───────── 직접 풀어보기 ─────────
  function startPlay(r) {
    var p = r.play, box = document.getElementById('play-box');
    var h = '<div class="play"><p class="intro">' + esc(p.intro) + '</p>';
    h += '<p class="score" id="clue-count">단서 0 / ' + p.clues.length + ' 열람</p><div class="clues">';
    p.clues.forEach(function (c, i) { h += '<div class="clue" data-i="' + i + '"><button>' + esc(c.label) + '</button><pre>' + esc(c.code) + '</pre></div>'; });
    h += '</div><p><b>' + esc(p.question) + '</b></p><div class="opts">';
    p.options.forEach(function (o, i) { h += '<button class="opt" data-i="' + i + '">' + esc(o.t) + '<span class="why" hidden>' + esc(o.why) + '</span></button>'; });
    h += '</div><div id="play-end"></div></div>';
    box.innerHTML = h;
    document.getElementById('go-play').disabled = true;
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });

    var opened = 0, tries = 0, done = false;
    box.querySelectorAll('.clue button').forEach(function (b) {
      b.onclick = function () {
        var c = b.parentNode;
        if (!c.classList.contains('open')) { opened++; document.getElementById('clue-count').textContent = '단서 ' + opened + ' / ' + p.clues.length + ' 열람'; }
        c.classList.toggle('open');
      };
    });
    box.querySelectorAll('.opt').forEach(function (b) {
      b.onclick = function () {
        if (done || b.classList.contains('no')) return;
        var o = p.options[Number(b.getAttribute('data-i'))];
        tries++;
        b.classList.add(o.ok ? 'ok' : 'no');
        b.querySelector('.why').hidden = false;
        if (o.ok) {
          done = true;
          var msg = tries === 1 ? '한 번에 맞혔습니다.' : tries + '번 만에 맞혔습니다.';
          document.getElementById('play-end').innerHTML = '<p class="score">' + msg + ' 단서 ' + opened + '개를 보셨어요.</p><button class="btn primary" id="see-story">실제로 무슨 일이 있었나 보기 ↓</button>';
          document.getElementById('see-story').onclick = reveal;
        }
      };
    });
  }

  // ───────── 터미널 재생 ─────────
  var timer = null;
  function bindTerminal(r) {
    if (!r || !r.terminal || !r.terminal.length) return;
    var out = document.getElementById('term-out');
    if (!out) return;
    function lineHtml(t) {
      return '<span class="ps">$ </span><span class="cmd">' + esc(t.cmd) + '</span>' + (t.note ? '  <span class="note">[' + esc(t.note) + ']</span>' : '') + '\n' + (t.out ? '<span class="out">' + esc(t.out) + '</span>\n' : '');
    }
    function all() { clearInterval(timer); out.innerHTML = r.terminal.map(lineHtml).join('\n'); }
    function play() {
      clearInterval(timer);
      var i = 0, j = 0, done = '';
      out.innerHTML = '';
      timer = setInterval(function () {
        var t = r.terminal[i];
        if (!t) { clearInterval(timer); out.innerHTML = done + '<span class="ps">$ </span><span class="cursor">&nbsp;</span>'; return; }
        if (j <= t.cmd.length) {
          out.innerHTML = done + '<span class="ps">$ </span><span class="cmd">' + esc(t.cmd.slice(0, j)) + '</span><span class="cursor">&nbsp;</span>';
          j += 2;
        } else {
          done += lineHtml(t) + '\n';
          out.innerHTML = done;
          i++; j = 0;
        }
      }, 28);
    }
    document.getElementById('term-play').onclick = play;
    document.getElementById('term-all').onclick = all;
    all();
  }

  // ───────── 레벨 기준 ─────────
  function levels() {
    var h = '<h1>레벨 기준</h1><p class="mute">이슈의 난이도를 실무 연차 감각에 빗대 나눴습니다. ' + esc(RANK.note || '') + '</p><div class="lvtable">';
    LEVELS.forEach(function (L) {
      var n = RECORDS.filter(function (r) { return r.level === L.lv; }).length;
      h += '<div class="lvrow' + (L.lv === RANK.lv ? ' cur' : '') + '">' + badge(L.lv) + '<div><b>' + esc(L.name) + '</b> <span class="mute small">' + esc(L.en) + ' · ' + esc(L.yr || '') + '</span>' + (L.lv === RANK.lv ? ' <span class="st watching">지금 여기</span>' : '') +
        '<div>' + esc(L.bar) + '</div><div class="mute small">' + esc(L.desc) + '</div>' +
        (L.up ? '<div class="small" style="margin-top:.3rem">승급 조건: ' + esc(L.up) + '</div>' : '') +
        '<div class="small mute">기록 ' + n + '개</div></div></div>';
    });
    app.innerHTML = h + '</div>';
  }

  // ───────── 소개 ─────────
  function about() {
    var h = '<h1>' + esc(PROFILE.name || '') + ' <span class="mute small">@' + esc(PROFILE.handle || '') + '</span></h1>';
    h += '<p class="lead">' + esc(PROFILE.role || '') + '</p>';
    (PROFILE.lines || []).forEach(function (l) { h += '<p>' + esc(l) + '</p>'; });
    h += '<h2>써 본 것</h2><div class="stack">' + (PROFILE.stack || []).map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join('') + '</div>';
    h += '<h2>다음에 배울 것</h2><div class="stack">' + (PROFILE.next || []).map(function (s) { return '<span class="tag" style="opacity:.6">' + esc(s) + '</span>'; }).join('') + '</div>';
    if (PROFILE.certs) h += '<h2>자격</h2><div class="stack">' + PROFILE.certs.map(function (s) { return '<span class="tag">' + esc(s) + '</span>'; }).join('') + '</div>';
    h += '<h2>기록하는 방식</h2><div class="sec" style="counter-reset:none"><ul>' +
      '<li>모든 기록은 같은 다섯 칸: 무슨 일 · 영향 · 원인 · 조치 · 재발 방지.</li>' +
      '<li>원인 칸에는 <b>틀린 추측도 지우지 않고</b> 순서대로 남깁니다. 가장 많이 배운 칸이라서요.</li>' +
      '<li>지어낸 출력은 쓰지 않습니다. 실제 기록을 다시 적은 출력에는 표시를 붙입니다.</li>' +
      '<li>회사 업무는 싣지 않습니다. 개인 서버와 개인 서비스 이야기만 있습니다.</li></ul></div>';
    h += '<h2>링크</h2><p>' + (PROFILE.links || []).map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>'; }).join(' · ') + '</p>';
    app.innerHTML = h;
  }

  // ───────── 라우터 ─────────
  function route() {
    clearInterval(timer);
    var hsh = location.hash || '#/';
    var parts = hsh.replace(/^#\/?/, '').split('/');
    document.querySelectorAll('.top nav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#/' + (parts[0] === 'r' ? '' : parts[0])); });
    if (parts[0] === 'r' && parts[1]) detail(decodeURIComponent(parts[1]));
    else if (parts[0] === 'levels') levels();
    else if (parts[0] === 'about') about();
    else home();
  }
  window.addEventListener('hashchange', route);
  route();
})();
