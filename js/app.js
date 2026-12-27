/* 의학용어 코넬 노트 (오스틴 초음파사 선수과목) — 메타인지 학습 앱 (의존성 없음, 정적 호스팅용) */
(function () {
  'use strict';

  // ---------- 데이터 ----------
  var SK = ['wp', 'bs', 'us'];
  var AREA_ORDER = ['과목 지도와 단어 구조', '접두사·접미사', '철자·발음·복수·약어', '몸의 구성과 방향', '순환·호흡·혈액', '소화·비뇨·생식', '근골격·피부·신경·감각', '내분비·종양·약리', '영상 원리와 기술 용어', '복부·소부위·근골격', '산부인과·혈관·심장', '보고서·임상 소통'];
  var TOPICS = (window.TOPICS || []).map(function (t, i) { return [t, i]; }).sort(function (a, b) {
    function k(t) { return SK.indexOf(t.s) * 100 + (AREA_ORDER.indexOf(t.area) < 0 ? 99 : AREA_ORDER.indexOf(t.area)); }
    return k(a[0]) - k(b[0]) || a[1] - b[1];
  }).map(function (x) { return x[0]; });
  var BY = {};
  TOPICS.forEach(function (t, i) { t.idx = i; BY[t.id] = t; });
  var SUBJ = { wp: '용어 구조·원리', bs: '신체계통별 용어', us: '초음파·영상 실무 용어' };
  var SCOLOR = { wp: 'var(--wp)', bs: 'var(--bs)', us: 'var(--us)' };
  var AREAS = { wp: [], bs: [], us: [] };
  TOPICS.forEach(function (t) { if (AREAS[t.s].indexOf(t.area) < 0) AREAS[t.s].push(t.area); });
  var TOTAL_CUES = TOPICS.reduce(function (a, t) { return a + t.cues.length; }, 0);
  // 고유 용어(여러 주제에 나온 용어는 하나로)와 단어 요소
  var TERMS = {};
  TOPICS.forEach(function (t) { (t.terms || []).forEach(function (v) { var k = v.t.toLowerCase(); if (!TERMS[k]) TERMS[k] = { t: v.t, parts: v.parts, ko: v.ko, pron: v.pron, s: t.s, topics: [] }; TERMS[k].topics.push(t.id); }); });
  var TERM_N = Object.keys(TERMS).length;
  var PARTS = {};
  TOPICS.forEach(function (t) { (t.parts || []).forEach(function (p) { var k = p.p.toLowerCase(); if (!PARTS[k]) PARTS[k] = { p: p.p, k: p.k, ko: p.ko, ex: p.ex, topics: [] }; PARTS[k].topics.push(t.id); }); });
  var PART_N = Object.keys(PARTS).length;
  var KIND = { prefix: '접두사', root: '어근', cf: '결합형', suffix: '접미사' };
  var DIALOGS = TOPICS.reduce(function (a, t) { return a + (t.notes.match(/~~~dialog/g) || []).length; }, 0);

  var KEY = 'mt-v1';
  var DAY = 86400000;
  var INTERVALS = [0, 1, 3, 7, 14, 30]; // Leitner 상자별 복습 간격(일)
  var GRADE_LABEL = ['모름', '애매', '기억'];

  // ---------- 상태 ----------
  function blank() {
    return { v: 1, cues: {}, sessions: [], essays: {}, drafts: {}, memos: {}, reflections: {}, seen: {}, terms: {}, theme: null };
  }
  var S = (function () {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && typeof raw === 'object') { var b = blank(); for (var k in b) if (raw[k] === undefined) raw[k] = b[k]; return raw; }
    } catch (e) {}
    return blank();
  })();
  var saveTimer = null;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('브라우저 저장 공간에 기록하지 못했습니다'); }
    updateBadge();
  }
  function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(save, 400); }

  // ---------- 유틸 ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function inline(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'); }
  function now() { return Date.now(); }
  function pct(x) { return Math.round(x * 100); }
  function ago(t) {
    if (!t) return '없음';
    var d = Math.floor((now() - t) / DAY);
    if (d <= 0) return '오늘';
    if (d === 1) return '어제';
    if (d < 30) return d + '일 전';
    return Math.floor(d / 30) + '달 전';
  }
  function inDays(t) {
    var d = Math.ceil((t - now()) / DAY);
    return d <= 0 ? '지금' : d + '일 후';
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function avg(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : 0; }
  function norm(s) { return String(s).toLowerCase().replace(/[\s·\-_.,:;'"()\[\]{}\/]/g, ''); }
  var toastTimer = null;
  function toast(msg) {
    var el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.hidden = true; }, 2200);
  }

  // ---------- 미니 마크다운 ----------
  function md(src) {
    var lines = String(src).split('\n');
    var out = [], i = 0, para = [], list = null;
    function flushPara() { if (para.length) { out.push('<p>' + para.map(inline).join('<br>') + '</p>'); para = []; } }
    function flushList() { if (list) { out.push('<ul>' + list.join('') + '</ul>'); list = null; } }
    function flush() { flushPara(); flushList(); }
    while (i < lines.length) {
      var l = lines[i];
      if (/^\s*~~~/.test(l)) {
        flush(); var code = []; i++;
        var lang = (l.match(/~~~\s*([\w-]*)/) || [])[1];
        while (i < lines.length && !/^\s*~~~/.test(lines[i])) { code.push(lines[i]); i++; }
        out.push(lang === 'dialog' ? dialog(code) : '<pre>' + esc(code.join('\n')) + '</pre>'); i++; continue;
      }
      if (/^###\s/.test(l)) { flush(); out.push('<h4>' + inline(l.replace(/^###\s+/, '')) + '</h4>'); i++; continue; }
      if (/^##\s/.test(l)) { flush(); out.push('<h3>' + inline(l.replace(/^##\s+/, '')) + '</h3>'); i++; continue; }
      if (/^\s*\|/.test(l)) {
        flush(); var rows = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push(lines[i]); i++; }
        out.push(table(rows)); continue;
      }
      if (/^>\s?/.test(l)) {
        flush(); var tip = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) { tip.push(lines[i].replace(/^>\s?/, '')); i++; }
        out.push('<div class="tip">' + tip.map(inline).join('<br>') + '</div>'); continue;
      }
      var m = l.match(/^(\s*)[-*]\s+(.*)$/);
      if (m) { flushPara(); if (!list) list = []; list.push('<li' + (m[1].length >= 2 ? ' class="sub"' : '') + '>' + inline(m[2]) + '</li>'); i++; continue; }
      if (!l.trim()) { flush(); i++; continue; }
      flushList(); para.push(l.trim()); i++;
    }
    flush();
    return out.join('\n');
  }
  function sayBtn(text) { return '<button class="say" type="button" data-act="say" data-t="' + esc(text) + '" aria-label="발음 듣기" title="발음 듣기">🔊</button>'; }
  function dialog(lines) {
    var rows = lines.map(function (l) {
      var m = l.match(/^\s*([A-Z][\w .'-]{0,20}):\s+(.*)$/);
      if (m) return '<div class="dl"><span class="sp">' + esc(m[1]) + '</span><span class="en">' + inline(m[2]) + '</span>' + sayBtn(m[2]) + '</div>';
      var k = l.match(/^\s*→\s*(.*)$/);
      if (k) return '<div class="ko">' + inline(k[1]) + '</div>';
      return l.trim() ? '<div class="dl"><span class="en">' + inline(l) + '</span></div>' : '';
    }).join('');
    var all = lines.map(function (l) { var m = l.match(/^\s*[A-Z][\w .'-]{0,20}:\s+(.*)$/); return m ? m[1] : ''; }).filter(Boolean).join(' ');
    return '<div class="dialog"><div class="dialog-bar"><button class="btn sm" type="button" data-act="kotgl">해석 가리기</button><button class="btn sm" type="button" data-act="say" data-t="' + esc(all) + '">🔊 전체 듣기</button></div>' + rows + '</div>';
  }
  // 브라우저 음성 합성(en-US). 지원하지 않는 브라우저에서는 안내만 한다.
  function speak(text) {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') { toast('이 브라우저는 음성 듣기를 지원하지 않습니다'); return; }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(String(text).replace(/\*\*/g, ''));
    u.lang = 'en-US'; u.rate = S.rate || 0.95;
    var vs = window.speechSynthesis.getVoices().filter(function (v) { return /^en-US/i.test(v.lang); });
    if (vs.length) u.voice = vs.filter(function (v) { return /natural|google|samantha|aria|jenny/i.test(v.name); })[0] || vs[0];
    window.speechSynthesis.speak(u);
  }
  function cells(r) { return r.trim().replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map(function (c) { return c.trim(); }); }
  function table(rows) {
    var head = null, body = [];
    function isSep(r) { return /^[\s|:\-]+$/.test(r) && /-{2,}/.test(r); }
    rows.forEach(function (r, k) {
      if (isSep(r)) return;
      if (k === 0 && rows[1] && isSep(rows[1])) head = cells(r); else body.push(cells(r));
    });
    var h = '<div class="tbl"><table>';
    if (head) h += '<thead><tr>' + head.map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') + '</tr></thead>';
    h += '<tbody>' + body.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    return h;
  }

  // ---------- 학습 지표 ----------
  function ck(t, i) { return t.id + '#' + i; }
  function cueState(t, i) { return S.cues[ck(t, i)] || null; }
  function grade(t, i, g, conf) {
    var k = ck(t, i), c = S.cues[k] || { box: 0, hist: [] };
    if (g === 0) c.box = 1;
    else if (g === 1) c.box = Math.max(1, c.box);
    else c.box = Math.min(5, c.box + 1);
    var days = INTERVALS[c.box];
    if (g === 1) days = Math.max(1, Math.round(days / 2));
    c.due = now() + days * DAY;
    c.last = now();
    var h = { t: now(), g: g };
    if (conf === 0 || conf === 1) h.c = conf;
    c.hist.push(h);
    if (c.hist.length > 40) c.hist = c.hist.slice(-40);
    S.cues[k] = c;
  }
  function mastery(t) { return avg(t.cues.map(function (_, i) { var c = cueState(t, i); return c ? c.box / 5 : 0; })); }
  function studiedCount(t) { return t.cues.filter(function (_, i) { return cueState(t, i); }).length; }
  function dueList(t) {
    var n = now(), r = [];
    t.cues.forEach(function (_, i) { var c = cueState(t, i); if (c && c.due <= n) r.push(i); });
    return r;
  }
  function totalDue() { return TOPICS.reduce(function (a, t) { return a + dueList(t).length; }, 0); }
  function lastTouched(t) {
    var m = S.seen[t.id] || 0;
    t.cues.forEach(function (_, i) { var c = cueState(t, i); if (c && c.last > m) m = c.last; });
    return m;
  }
  function lastStudied(t) {
    var m = 0;
    t.cues.forEach(function (_, i) { var c = cueState(t, i); if (c && c.last > m) m = c.last; });
    return m;
  }
  function level(t) {
    if (!studiedCount(t)) return 0;
    var m = mastery(t);
    return m < 0.4 ? 1 : m < 0.75 ? 2 : 3;
  }
  function topicSessions(t) { return S.sessions.filter(function (s) { return s.topic === t.id; }); }
  function topicGap(t) {
    var ss = topicSessions(t).filter(function (s) { return s.mode !== 'review'; });
    return ss.length ? avg(ss.map(function (s) { return s.conf - s.actual; })) : null;
  }
  function verdict(gap) {
    if (gap > 15) return { cls: 'over', text: '과신: 예상보다 ' + Math.round(gap) + '%p 덜 기억했습니다. 안다고 느낀 부분을 다시 확인하세요.' };
    if (gap < -15) return { cls: 'under', text: '과소평가: 예상보다 ' + Math.round(-gap) + '%p 더 기억했습니다. 생각보다 잘 알고 있습니다.' };
    return { cls: 'ok', text: '보정 적정: 예상과 실제 차이가 ' + Math.round(Math.abs(gap)) + '%p 이내입니다.' };
  }
  function allHist() {
    var r = [];
    Object.keys(S.cues).forEach(function (k) { (S.cues[k].hist || []).forEach(function (h) { r.push(h); }); });
    return r;
  }
  function matrix() {
    var m = { sr: 0, sw: 0, ur: 0, uw: 0 };
    allHist().forEach(function (h) {
      if (h.c !== 0 && h.c !== 1) return;
      var right = h.g === 2;
      if (h.c === 1) right ? m.sr++ : m.sw++; else right ? m.ur++ : m.uw++;
    });
    m.n = m.sr + m.sw + m.ur + m.uw;
    m.acc = m.n ? (m.sr + m.uw) / m.n : null;
    return m;
  }
  function weakTopics(n) {
    return TOPICS.filter(function (t) { return studiedCount(t); })
      .sort(function (a, b) { return mastery(a) - mastery(b); }).slice(0, n);
  }
  function staleTopics(n) {
    return TOPICS.filter(function (t) { return lastStudied(t); })
      .sort(function (a, b) { return lastStudied(a) - lastStudied(b); }).slice(0, n);
  }
  function overTopics(n) {
    return TOPICS.map(function (t) { return { t: t, g: topicGap(t) }; })
      .filter(function (x) { return x.g !== null && x.g > 10; })
      .sort(function (a, b) { return b.g - a.g; }).slice(0, n);
  }

  // ---------- 라우터 ----------
  var app = document.getElementById('app');
  var view = { on: {}, key: null, input: null, leave: null };
  function route() {
    if (view.leave) try { view.leave(); } catch (e) {}
    view = { on: {}, key: null, input: null, leave: null };
    var parts = (location.hash.replace(/^#\/?/, '') || '').split('/').map(decodeURIComponent);
    var name = parts[0] || 'home', nav = name;
    if (name === 'home') Home();
    else if (name === 'list') List();
    else if (name === 'topic' && BY[parts[1]]) {
      nav = 'list';
      if (parts[2] === 'recall') Recall(BY[parts[1]]);
      else if (parts[2] === 'essay') Essay(BY[parts[1]]);
      else Topic(BY[parts[1]]);
    }
    else if (name === 'review') Review();
    else if (name === 'meta') Meta();
    else if (name === 'guide') Guide();
    else { nav = ''; app.innerHTML = '<div class="card"><h1>페이지를 찾을 수 없습니다</h1><p><a href="#/">홈으로</a></p></div>'; }
    document.querySelectorAll('#nav a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-nav') === nav); });
    window.scrollTo(0, 0);
    updateBadge();
  }
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  window.addEventListener('hashchange', route);
  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (el && el.getAttribute('data-act') === 'say') { e.preventDefault(); speak(el.getAttribute('data-t')); return; }
    if (el && el.getAttribute('data-act') === 'kotgl') {
      e.preventDefault(); var d = el.closest('.dialog'); d.classList.toggle('hide-ko');
      el.textContent = d.classList.contains('hide-ko') ? '해석 보이기' : '해석 가리기'; return;
    }
    if (el && view.on[el.getAttribute('data-act')]) { e.preventDefault(); view.on[el.getAttribute('data-act')](el, e); }
  });
  app.addEventListener('input', function (e) { if (view.input) view.input(e.target, e); });
  app.addEventListener('change', function (e) { if (view.change) view.change(e.target, e); });
  document.addEventListener('keydown', function (e) {
    if (!view.key || e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'textarea' || tag === 'input' || tag === 'select') return;
    view.key(e);
  });

  function updateBadge() {
    var b = document.getElementById('dueBadge');
    if (!b) return;
    var n = totalDue();
    b.hidden = !n; b.textContent = n > 99 ? '99+' : n;
  }

  // ---------- 공통 조각 ----------
  function tag(t) { return '<span class="tag ' + t.s + '">' + SUBJ[t.s] + '</span>'; }
  function bar(v, color) { return '<div class="bar"><i style="width:' + pct(v) + '%' + (color ? ';background:' + color : '') + '"></i></div>'; }
  function tile(t) {
    var d = dueList(t).length;
    return '<a class="tile lvl-' + level(t) + '" href="#/topic/' + t.id + '"><div class="t">' + esc(t.title) + '</div>' +
      '<div class="m"><span>숙달 ' + pct(mastery(t)) + '%</span>' + (d ? '<span class="due">복습 ' + d + '</span>' : '<span>' + (lastTouched(t) ? ago(lastTouched(t)) : '미학습') + '</span>') + '</div></a>';
  }
  function topicLinks(list, extra) {
    if (!list.length) return '<p class="empty">아직 기록이 없습니다.</p>';
    return '<ul class="plain">' + list.map(function (x) {
      var t = x.t || x;
      return '<li class="row"><a href="#/topic/' + t.id + '">' + esc(t.title) + '</a><span class="spacer"></span><span class="muted small">' + extra(x) + '</span></li>';
    }).join('') + '</ul>';
  }
  function subjectMastery(s) { return avg(TOPICS.filter(function (t) { return t.s === s; }).map(mastery)); }

  // ---------- 홈 ----------
  function cnt(s) { return TOPICS.filter(function (t) { return t.s === s; }).length; }
  function Home() {
    var studied = TOPICS.filter(function (t) { return studiedCount(t); }).length;
    var cuesSeen = Object.keys(S.cues).length;
    var due = totalDue();
    var gaps = S.sessions.filter(function (s) { return s.mode !== 'review'; }).map(function (s) { return s.conf - s.actual; });
    var gapTxt = gaps.length ? (avg(gaps) > 0 ? '+' : '') + Math.round(avg(gaps)) + '%p' : '—';
    var h = '';
    h += '<section class="hero">';
    h += '<div class="card"><h1>아는 것과 안다고 착각하는 것을 구분하는 의학용어 학습 (오스틴 초음파사 선수과목)</h1>' +
      '<p class="muted">Austin Community College 초음파 프로그램이 인정하는 의학용어 과목(HPRS 1106 Essentials of Medical Terminology 또는 동등 과목)의 범위를 ' + TOPICS.length + '개 주제(용어 구조·원리 ' + cnt('wp') + ', 신체계통별 용어 ' + cnt('bs') + ', 초음파·영상 실무 용어 ' + cnt('us') + ')의 코넬 노트로 정리했습니다. 용어를 외웠는지가 아니라 <b>처음 보는 용어를 요소로 나눠 뜻을 끌어낼 수 있는지, 비슷한 요소·철자를 구분하는지, 의뢰서·초음파 보고서 문장 속에서 해석하고 산출할 수 있는지</b>를 점검하세요. 노트를 읽기 전에 먼저 떠올리고, 예상과 실제를 비교해 자신의 판단을 보정하세요.</p>' +
      '<div class="loop"><span>예측</span><b>→</b><span>회상</span><b>→</b><span>채점</span><b>→</b><span>보정</span><b>→</b><span>간격 복습</span><b>→</b><span>답안 연습</span></div>' +
      '<div class="row mt"><a class="btn primary" href="#/review">' + (due ? '오늘 복습 ' + due + '문항' : '복습·퀴즈 시작') + '</a>' +
      '<a class="btn" href="#/topic/' + pickNext().id + '">다음 주제 학습</a><a class="btn" href="#/guide">사용법</a></div></div>';
    h += '<div class="card"><div class="grid g2">' +
      stat(studied + '/' + TOPICS.length, '학습한 주제') + stat(cuesSeen + '/' + TOTAL_CUES, '점검한 단서 문항') +
      stat(due, '지금 복습할 문항') + stat(gapTxt, '평균 보정 오차(예상−실제)') + stat(Object.keys(S.terms).filter(function (k) { return S.terms[k] === 1 && TERMS[k]; }).length + '/' + TERM_N, '아는 용어') + stat(PART_N, '단어 요소(접두사·어근·접미사)') + '</div>' +
      '<p class="small muted mt">보정 오차가 + 이면 과신, − 이면 과소평가 경향입니다.</p></div>';
    h += '</section>';

    h += '<section class="grid g2 mt">';
    h += '<div class="card"><h2>약점 주제</h2>' + topicLinks(weakTopics(5), function (t) { return '숙달 ' + pct(mastery(t)) + '%'; }) + '</div>';
    var ov = overTopics(5);
    h += '<div class="card"><h2>' + (ov.length ? '과신 주의 주제' : '오래 안 본 주제') + '</h2>' +
      (ov.length ? topicLinks(ov, function (x) { return '+' + Math.round(x.g) + '%p'; }) : topicLinks(staleTopics(5), function (t) { return ago(lastStudied(t)); })) + '</div>';
    h += '</section>';

    SK.forEach(function (s) {
      h += '<div class="subj-head"><span class="tag ' + s + '">' + SUBJ[s] + '</span><h2 style="margin:0">' + SUBJ[s] + '</h2><span class="spacer"></span><span class="muted small">평균 숙달 ' + pct(subjectMastery(s)) + '%</span></div>';
      AREAS[s].forEach(function (a) {
        var ts = TOPICS.filter(function (t) { return t.s === s && t.area === a; });
        h += '<div class="area"><h3>' + esc(a) + ' · ' + ts.length + '</h3><div class="tiles">' + ts.map(tile).join('') + '</div></div>';
      });
    });
    app.innerHTML = h;
  }
  function stat(v, l) { return '<div><div class="stat">' + esc(v) + '</div><div class="stat-label">' + esc(l) + '</div></div>'; }
  function pickNext() {
    var un = TOPICS.filter(function (t) { return !lastTouched(t); });
    return un[0] || weakTopics(1)[0] || TOPICS[0];
  }

  // ---------- 주제 목록 ----------
  var listState = { q: '', s: 'all', sort: 'def' };
  function List() {
    app.innerHTML = '<h1>주제 목록</h1>' +
      '<div class="list-filters"><input type="search" id="q" placeholder="주제·용어·단서 질문 검색 (예: -ectomy, hepat, 담낭, Doppler, 복수형)" value="' + esc(listState.q) + '">' +
      '<div class="seg" id="seg">' + [['all', '전체'], ['wp', '구조·원리'], ['bs', '신체계통'], ['us', '초음파 실무']].map(function (x) { return '<button type="button" data-act="seg" data-v="' + x[0] + '" class="' + (listState.s === x[0] ? 'on' : '') + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<select id="sort"><option value="def">기본 순서</option><option value="weak">숙달 낮은 순</option><option value="stale">오래 안 본 순</option><option value="due">복습 많은 순</option></select></div>' +
      '<div class="card tlist" id="tl"></div>';
    document.getElementById('sort').value = listState.sort;
    function draw() {
      var q = norm(listState.q);
      var ts = TOPICS.filter(function (t) {
        if (listState.s !== 'all' && t.s !== listState.s) return false;
        if (!q) return true;
        var hay = norm([t.title, t.area, t.kw.join(' '), t.sum, t.cues.map(function (c) { return c[0] + ' ' + c[1]; }).join(' '), (t.terms || []).map(function (v) { return v.t + ' ' + v.ko; }).join(' '), (t.parts || []).map(function (p) { return p.p + ' ' + p.ko; }).join(' ')].join(' '));
        return hay.indexOf(q) >= 0;
      });
      if (listState.sort === 'weak') ts.sort(function (a, b) { return mastery(a) - mastery(b); });
      if (listState.sort === 'stale') ts.sort(function (a, b) { return lastTouched(a) - lastTouched(b); });
      if (listState.sort === 'due') ts.sort(function (a, b) { return dueList(b).length - dueList(a).length; });
      document.getElementById('tl').innerHTML = ts.length ? ts.map(function (t) {
        var d = dueList(t).length;
        return '<div class="li"><div>' + tag(t) + ' <a href="#/topic/' + t.id + '">' + esc(t.title) + '</a><div class="small muted">' + esc(t.area) + ' · 단서 ' + t.cues.length + '개' + (d ? ' · <span style="color:var(--bad)">복습 ' + d + '</span>' : '') + '</div></div>' +
          bar(mastery(t)) + '<div class="small muted" style="text-align:right">' + pct(mastery(t)) + '%</div></div>';
      }).join('') : '<p class="empty">검색 결과가 없습니다.</p>';
    }
    view.input = function (el) { if (el.id === 'q') { listState.q = el.value; draw(); } };
    view.change = function (el) { if (el.id === 'sort') { listState.sort = el.value; draw(); } };
    view.on.seg = function (el) {
      listState.s = el.getAttribute('data-v');
      document.querySelectorAll('#seg button').forEach(function (b) { b.classList.toggle('on', b === el); });
      draw();
    };
    draw();
  }

  // ---------- 주제(코넬 노트) ----------
  function tabs(t, on) {
    return '<nav class="tabs">' +
      '<a href="#/topic/' + t.id + '" class="' + (on === 'note' ? 'on' : '') + '">코넬 노트</a>' +
      '<a href="#/topic/' + t.id + '/recall" class="' + (on === 'recall' ? 'on' : '') + '">회상 점검</a>' +
      '<a href="#/topic/' + t.id + '/essay" class="' + (on === 'essay' ? 'on' : '') + '">답안 연습</a></nav>';
  }
  function head(t) {
    return '<div class="crumbs">' + tag(t) + ' ' + esc(t.area) + '</div><h1>' + esc(t.title) + '</h1>' +
      '<div>' + t.kw.map(function (k) { return '<span class="chip">' + esc(k) + '</span>'; }).join('') + '</div>';
  }
  var coverNotes = false;
  function Topic(t) {
    S.seen[t.id] = now(); saveSoon();
    var d = dueList(t).length, ls = lastStudied(t), gap = topicGap(t);
    var h = head(t) + tabs(t, 'note');
    h += '<div class="topic-side">' +
      mini(pct(mastery(t)) + '%', '숙달도 (' + studiedCount(t) + '/' + t.cues.length + ' 점검)') +
      mini(d ? d + '문항' : nextDueText(t), '복습') +
      mini(ago(ls), '마지막 회상') +
      mini(gap === null ? '—' : (gap > 0 ? '+' : '') + Math.round(gap) + '%p', '보정 오차') + '</div>';
    if (!ls) h += '<div class="warn-box mb">처음이라면 노트를 읽기 전에 <a href="#/topic/' + t.id + '/recall">회상 점검</a>으로 지금 아는 만큼을 먼저 확인해 보세요. 모르는 상태를 확인하고 읽으면 더 오래 남습니다.</div>';
    h += '<section class="cornell">';
    h += '<div class="cue-col"><div class="row" style="margin-bottom:8px"><div class="col-title" style="margin:0">단서 · 질문</div><span class="spacer"></span>' +
      '<button class="btn sm" data-act="cover" type="button">' + (coverNotes ? '노트 보이기' : '노트 가리기') + '</button></div>' +
      '<ol class="cue-list">' + t.cues.map(function (c, i) {
        var st = cueState(t, i);
        return '<li><button class="cue-q" type="button" data-act="cue" data-i="' + i + '">' + esc(c[0]) + '</button>' +
          '<div class="cue-a" id="ca' + i + '" hidden>' + inline(c[1]) +
          '<div class="grades">' + [0, 1, 2].map(function (g) { return '<button class="btn sm g' + g + '" type="button" data-act="cg" data-i="' + i + '" data-g="' + g + '">' + GRADE_LABEL[g] + '</button>'; }).join('') + '</div></div>' +
          (st ? '<div class="cue-hint">상자 ' + st.box + '/5 · ' + GRADE_LABEL[st.hist[st.hist.length - 1].g] + ' · ' + ago(st.last) + '</div>' : '') + '</li>';
      }).join('') + '</ol><p class="cue-hint">질문을 보고 먼저 답을 떠올린 다음 눌러서 확인하고, 스스로 채점하세요.</p></div>';
    h += '<div class="note-col"><div class="col-title">노트</div><div id="notes">' + (coverNotes ? covered() : '<div class="md">' + md(t.notes) + '</div>') + '</div></div>';
    h += '<div class="sum-col"><div class="col-title">요약</div>' +
      '<label class="small muted" for="memo">내 말로 3문장 요약 (자동 저장)</label>' +
      '<textarea id="memo" placeholder="노트를 덮고, 핵심을 내 말로 써 보세요.">' + esc(S.memos[t.id] || '') + '</textarea>' +
      '<details class="mt"><summary>모범 요약 보기</summary><p>' + inline(t.sum) + '</p></details></div>';
    h += '</section>';
    h += partsSection(t) + termSection(t);
    if (t.rel && t.rel.length) h += '<div class="mt"><span class="muted small">관련 주제 </span>' + t.rel.filter(function (r) { return BY[r]; }).map(function (r) { return '<a class="chip" href="#/topic/' + r + '">' + esc(BY[r].title) + '</a>'; }).join('') + '</div>';
    h += pager(t);
    app.innerHTML = h;
    view.on.cue = function (el) {
      var a = document.getElementById('ca' + el.getAttribute('data-i'));
      a.hidden = !a.hidden;
    };
    view.on.cg = function (el) {
      var i = +el.getAttribute('data-i'), g = +el.getAttribute('data-g');
      grade(t, i, g); save();
      el.parentNode.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b === el); });
      toast('Q' + (i + 1) + ' ' + GRADE_LABEL[g] + ' 기록 · 다음 복습 ' + inDays(cueState(t, i).due));
    };
    view.on.cover = function (el) {
      coverNotes = !coverNotes;
      document.getElementById('notes').innerHTML = coverNotes ? covered() : '<div class="md">' + md(t.notes) + '</div>';
      el.textContent = coverNotes ? '노트 보이기' : '노트 가리기';
    };
    view.input = function (el) { if (el.id === 'memo') { S.memos[t.id] = el.value; saveSoon(); } };
    view.on.vk = function (el) {
      var w = el.getAttribute('data-w'), v = +el.getAttribute('data-v');
      if (S.terms[w] === v) delete S.terms[w]; else S.terms[w] = v;
      save();
      el.parentNode.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', S.terms[w] === +b.getAttribute('data-v')); });
      var vs = document.getElementById('vsum'); if (vs) vs.textContent = termSum(t);
    };
    view.on.vcover = function (el) {
      var tb = document.getElementById(el.getAttribute('data-tb')); tb.classList.toggle('hide-ko');
      el.textContent = tb.classList.contains('hide-ko') ? '뜻 보이기' : '뜻 가리기';
    };
  }
  function termSum(t) {
    var vs = t.terms || [], k = vs.filter(function (v) { return S.terms[v.t.toLowerCase()] === 1; }).length, u = vs.filter(function (v) { return S.terms[v.t.toLowerCase()] === 0; }).length;
    return '앎 ' + k + ' · 모름 ' + u + ' · 미점검 ' + (vs.length - k - u);
  }
  function kindBadge(k) { return '<span class="band k-' + esc(k) + '">' + esc(KIND[k] || k) + '</span>'; }
  function partsSection(t) {
    if (!t.parts || !t.parts.length) return '';
    return '<section class="card mt vocab"><div class="row"><h2 style="margin:0">핵심 단어 요소 ' + t.parts.length + '</h2><span class="spacer"></span>' +
      '<button class="btn sm" type="button" data-act="vcover" data-tb="ptab">뜻 가리기</button></div>' +
      '<p class="small muted">뜻을 가리고 요소만 보고 뜻과 대표 용어를 떠올려 보세요. 요소를 알면 처음 보는 용어도 풀 수 있습니다.</p>' +
      '<div class="table-wrap"><table id="ptab"><thead><tr><th>요소</th><th>종류</th><th>뜻</th><th>대표 용어</th></tr></thead><tbody>' +
      t.parts.map(function (p) {
        return '<tr><td><b>' + esc(p.p) + '</b></td><td>' + kindBadge(p.k) + '</td><td class="vko">' + esc(p.ko) + '</td><td>' + esc(p.ex) + ' ' + sayBtn(p.ex) + '</td></tr>';
      }).join('') + '</tbody></table></div></section>';
  }
  function termSection(t) {
    if (!t.terms || !t.terms.length) return '';
    return '<section class="card mt vocab"><div class="row"><h2 style="margin:0">핵심 용어 ' + t.terms.length + '</h2><span class="spacer"></span><span class="small muted" id="vsum">' + termSum(t) + '</span>' +
      '<button class="btn sm" type="button" data-act="vcover" data-tb="vtab">뜻 가리기</button></div>' +
      '<p class="small muted"><b>뜻 가리기</b>를 켜고 용어만 보고 분해·뜻을 떠올린 뒤 <b>앎/모름</b>을 표시하세요. 🔊는 브라우저 음성(미국 영어)이라 강세가 어색할 수 있으니 발음 표기(대문자 = 강세 음절)를 기준으로 삼으세요. 같은 용어는 모든 주제에서 같이 표시됩니다.</p>' +
      '<div class="table-wrap"><table id="vtab"><thead><tr><th>용어</th><th>발음</th><th>분해</th><th>뜻</th><th>점검</th></tr></thead><tbody>' +
      t.terms.map(function (v) {
        var k = v.t.toLowerCase(), st = S.terms[k];
        return '<tr><td><b>' + esc(v.t) + '</b> ' + sayBtn(v.t) + '</td><td class="small">' + esc(v.pron) + '</td><td class="vko small">' + esc(v.parts) + '</td><td class="vko">' + esc(v.ko) + '</td>' +
          '<td class="vk"><button class="btn sm g2' + (st === 1 ? ' on' : '') + '" type="button" data-act="vk" data-w="' + esc(k) + '" data-v="1">앎</button><button class="btn sm g0' + (st === 0 ? ' on' : '') + '" type="button" data-act="vk" data-w="' + esc(k) + '" data-v="0">모름</button></td></tr>';
      }).join('') + '</tbody></table></div></section>';
  }
  function covered() { return '<div class="covered"><div><b>노트를 가렸습니다</b><br>왼쪽 질문마다 답을 소리 내어 설명해 본 뒤 눌러서 확인하세요.</div></div>'; }
  function mini(v, l) { return '<div class="mini"><div class="v">' + esc(v) + '</div><div class="l">' + esc(l) + '</div></div>'; }
  function nextDueText(t) {
    var m = Infinity;
    t.cues.forEach(function (_, i) { var c = cueState(t, i); if (c && c.due < m) m = c.due; });
    return m === Infinity ? '예정 없음' : inDays(m);
  }
  function pager(t) {
    var p = TOPICS[t.idx - 1], n = TOPICS[t.idx + 1];
    return '<div class="pager">' + (p ? '<a class="btn" href="#/topic/' + p.id + '">← ' + esc(p.title) + '</a>' : '<span></span>') +
      (n ? '<a class="btn" href="#/topic/' + n.id + '">' + esc(n.title) + ' →</a>' : '<span></span>') + '</div>';
  }

  // ---------- 회상 점검 ----------
  function Recall(t) {
    var R = { phase: 'pre', conf: 60, i: 0, shown: false, g: [], tries: [] };
    function draw() {
      var h = head(t) + tabs(t, 'recall');
      if (R.phase === 'pre') {
        h += '<div class="card predict"><h2>1단계 · 예측</h2><p>노트를 보지 않고 단서 질문 ' + t.cues.length + '개에 답합니다. 시작 전에, 몇 %를 맞힐 수 있을지 예상해 보세요. 예상과 실제의 차이가 당신의 <b>보정 오차</b>입니다.</p>' +
          '<div class="val" id="cv">' + R.conf + '%</div><input type="range" id="conf" min="0" max="100" step="5" value="' + R.conf + '" aria-label="예상 정답률">' +
          '<div class="row small muted"><span>전혀 모름</span><span class="spacer"></span><span>완벽히 앎</span></div>' +
          '<div class="row mt"><button class="btn primary" data-act="start" type="button">회상 시작</button></div></div>';
      } else if (R.phase === 'q') {
        var c = t.cues[R.i];
        h += '<div class="small muted">문항 ' + (R.i + 1) + ' / ' + t.cues.length + ' · 예상 ' + R.conf + '%</div><div class="progress"><i style="width:' + pct(R.i / t.cues.length) + '%"></i></div>';
        h += '<div class="rc-item"><div class="rc-q"><b>Q' + (R.i + 1) + '.</b> ' + esc(c[0]) + '</div>' +
          '<textarea id="try" placeholder="먼저 떠올린 답을 적어 보세요 (선택). 적어 보면 착각을 더 잘 잡아냅니다.">' + esc(R.tries[R.i] || '') + '</textarea>' +
          (R.shown ? '<div class="rc-a"><b>모범 답</b><br>' + inline(c[1]) + '</div><div class="grades">' +
            [0, 1, 2].map(function (g) { return '<button class="btn g' + g + '" type="button" data-act="g" data-g="' + g + '">' + GRADE_LABEL[g] + ' <span class="kbd">' + (g + 1) + '</span></button>'; }).join('') + '</div>' :
            '<div class="row mt"><button class="btn primary" type="button" data-act="show">답 확인 <span class="kbd">Space</span></button></div>') + '</div>';
        h += '<p class="small muted">채점 기준: <b>기억</b> 핵심을 빠짐없이 말함 · <b>애매</b> 일부만 또는 확신 없이 맞힘 · <b>모름</b> 떠올리지 못함</p>';
      } else {
        var actual = Math.round((R.g.filter(function (g) { return g === 2; }).length + 0.5 * R.g.filter(function (g) { return g === 1; }).length) / R.g.length * 100);
        var v = verdict(R.conf - actual);
        h += '<div class="card"><h2>결과 · 보정</h2><div class="result-big">' + stat(R.conf + '%', '예상') + stat(actual + '%', '실제') + stat((R.conf - actual > 0 ? '+' : '') + (R.conf - actual) + '%p', '보정 오차') + '</div>' +
          '<div class="verdict ' + v.cls + '">' + esc(v.text) + '</div>';
        h += '<h3 class="mt">문항별 결과</h3><ul class="plain">' + t.cues.map(function (c, i) {
          return '<li class="row"><span>' + esc(c[0]) + '</span><span class="spacer"></span><span class="chip ' + (R.g[i] === 2 ? 'hit' : R.g[i] === 0 ? 'miss' : '') + '">' + GRADE_LABEL[R.g[i]] + '</span></li>';
        }).join('') + '</ul>';
        h += '<h3 class="mt">성찰</h3><p class="small muted">무엇을 안다고 착각했나요? 다음엔 무엇을 다르게 공부할까요?</p><textarea id="refl" placeholder="예: -stomy와 -tomy를 안다고 생각했는데 문장 속에서 헷갈렸다. 분해 연습 블록을 소리 내어 다시 풀자."></textarea>' +
          '<div class="row mt"><button class="btn primary" data-act="refl" type="button">성찰 저장</button><a class="btn" href="#/topic/' + t.id + '">노트 다시 보기</a><a class="btn" href="#/topic/' + t.id + '/essay">답안 연습</a><button class="btn" data-act="again" type="button">다시 점검</button></div>';
        var prev = (S.reflections[t.id] || []).slice(-3).reverse();
        if (prev.length) h += '<h3 class="mt">지난 성찰</h3><ul class="plain">' + prev.map(function (r) { return '<li><span class="small muted">' + ago(r.t) + '</span><br>' + inline(r.text) + '</li>'; }).join('') + '</ul>';
        h += '</div>';
      }
      app.innerHTML = h;
      if (R.phase === 'q' && !R.shown) { var ta = document.getElementById('try'); if (ta && window.innerWidth > 860) ta.focus(); }
    }
    function finish() {
      var actual = Math.round((R.g.filter(function (g) { return g === 2; }).length + 0.5 * R.g.filter(function (g) { return g === 1; }).length) / R.g.length * 100);
      S.sessions.push({ t: now(), topic: t.id, conf: R.conf, actual: actual, mode: 'recall' });
      if (S.sessions.length > 500) S.sessions = S.sessions.slice(-500);
      save();
    }
    function doGrade(g) {
      R.g[R.i] = g; grade(t, R.i, g, null);
      R.i++; R.shown = false;
      if (R.i >= t.cues.length) { R.phase = 'res'; finish(); } else save();
      draw();
    }
    view.input = function (el) {
      if (el.id === 'conf') { R.conf = +el.value; document.getElementById('cv').textContent = R.conf + '%'; }
      if (el.id === 'try') R.tries[R.i] = el.value;
    };
    view.on.start = function () { R.phase = 'q'; draw(); };
    view.on.show = function () { R.shown = true; draw(); };
    view.on.g = function (el) { doGrade(+el.getAttribute('data-g')); };
    view.on.again = function () { R = { phase: 'pre', conf: R.conf, i: 0, shown: false, g: [], tries: [] }; draw(); };
    view.on.refl = function () {
      var v = document.getElementById('refl').value.trim();
      if (!v) { toast('성찰 내용을 적어 주세요'); return; }
      (S.reflections[t.id] = S.reflections[t.id] || []).push({ t: now(), text: v });
      save(); toast('성찰을 저장했습니다'); draw();
    };
    view.key = function (e) {
      if (R.phase !== 'q') return;
      if (!R.shown && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); R.shown = true; draw(); }
      else if (R.shown && /^[123]$/.test(e.key)) doGrade(+e.key - 1);
    };
    draw();
  }

  // ---------- 답안 연습(서술형) ----------
  function kwHit(kw, text) {
    var n = norm(text);
    var alts = String(kw).split(/[()\/]/).map(norm).filter(function (x) { return x.length >= 2; });
    if (!alts.length) alts = [norm(kw)];
    return alts.some(function (a) { return n.indexOf(a) >= 0; });
  }
  var RUBRIC = ['구조: 용어를 요소로 나눠 원리로 설명함', '정확성: 뜻·철자·단수/복수·약어가 맞음', '구분: 비슷한 요소·용어와의 차이를 밝힘', '적용: 의뢰서·보고서·환자 대화 맥락에 연결함'];
  function Essay(t) {
    var E = t.essay;
    var D = S.drafts[t.id] || { intro: '', body: '', concl: '' };
    var Z = { mode: 10, secs: 0, run: false, graded: false, pre: 60, self: [0, 0, 0, 0] };
    var tick = null;
    function timerTxt() {
      var left = Z.mode * 60 - Z.secs, neg = left < 0; left = Math.abs(left);
      return (neg ? '+' : '') + String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
    }
    function draw() {
      var h = head(t) + tabs(t, 'essay');
      h += '<div class="card"><div class="small muted">서술형 답안 과제</div><div class="essay-q">' + esc(E.q) + '</div>' +
        '<div class="row mt"><select id="mode" style="width:auto"><option value="10">답안 10분</option><option value="20">답안 20분</option><option value="3">개요 3분</option></select>' +
        '<span class="timer' + (Z.secs > Z.mode * 60 ? ' over' : '') + '" id="tm">' + timerTxt() + '</span>' +
        '<button class="btn sm" data-act="tgl" type="button">' + (Z.run ? '일시정지' : '타이머 시작') + '</button><button class="btn sm" data-act="rst" type="button">초기화</button></div>' +
        '<p class="small muted">도입(정의·분해) → 전개(구조·구분·적용) → 결론(핵심 정리) 순서로 씁니다. 설명은 한국어로, 용어는 영어 원어와 정확한 철자로 쓰세요. 초안은 자동 저장됩니다.</p></div>';
      h += '<div class="card mt essay-sec">' +
        '<label for="e-intro">1. 도입</label><textarea id="e-intro" placeholder="정의와 용어 분해, 문제의 핵심 (용어는 영어로)">' + esc(D.intro) + '</textarea>' +
        '<label for="e-body">2. 전개</label><textarea id="e-body" class="body" placeholder="요소별 설명, 비슷한 용어와의 구분, 의뢰서·보고서 문장 해석">' + esc(D.body) + '</textarea>' +
        '<label for="e-concl">3. 결론</label><textarea id="e-concl" placeholder="핵심 정리와 현장 적용 한 문장">' + esc(D.concl) + '</textarea>';
      if (!Z.graded) {
        h += '<div class="predict mt"><b>채점 전 예측</b> · 목표 용어를 몇 % 썼다고 생각하나요? <span id="pv" style="font-weight:800;color:var(--accent)">' + Z.pre + '%</span>' +
          '<input type="range" id="pre" min="0" max="100" step="5" value="' + Z.pre + '" aria-label="예상 키워드 커버율"></div>' +
          '<div class="row mt"><button class="btn primary" data-act="grade" type="button">채점하고 모범 답안 보기</button></div>';
      }
      h += '</div>';
      if (Z.graded) h += gradeView();
      var att = (S.essays[t.id] || []).slice().reverse();
      if (att.length) h += '<div class="card mt"><h3>지난 시도</h3><ul class="plain">' + att.slice(0, 8).map(function (a) {
        return '<li class="row"><span>' + ago(a.t) + '</span><span class="spacer"></span><span class="small muted">키워드 ' + a.kwHit + '/' + a.kwTotal + ' · 자기평가 ' + (a.self ? avg(a.self).toFixed(1) : '—') + '/5 · ' + Math.round(a.secs / 60) + '분 · ' + a.len + '자</span></li>';
      }).join('') + '</ul></div>';
      app.innerHTML = h;
      document.getElementById('mode').value = String(Z.mode);
    }
    function text() { return [D.intro, D.body, D.concl].join('\n'); }
    function words(x) { return x.replace(/\s+/g, '').length; }
    function gradeView() {
      var tx = text(), hits = E.kw.filter(function (k) { return kwHit(k, tx); });
      var cov = Math.round(hits.length / E.kw.length * 100);
      var v = verdict(Z.pre - cov);
      var h = '<div class="card mt"><h2>채점</h2><div class="result-big">' + stat(Z.pre + '%', '예상 커버율') + stat(cov + '%', '실제 목표 용어 커버율') + stat(words(tx) + '자', '분량(공백 제외)') + '</div>' +
        '<div class="verdict ' + v.cls + '">' + esc(v.text) + '</div>' +
        '<h3 class="mt">목표 용어</h3><div>' + E.kw.map(function (k) { return '<span class="chip ' + (kwHit(k, tx) ? 'hit' : 'miss') + '">' + esc(k) + '</span>'; }).join('') + '</div>' +
        '<p class="small muted">자동 확인은 글자 일치만 봅니다(대소문자 무시). 철자가 틀리면 놓친 것으로 나오니, 철자 점검으로도 쓰세요.</p>';
      h += '<h3 class="mt">모범 답안 흐름</h3><div class="outline"><p><b>1. 도입</b><br>' + inline(E.intro) + '</p><p><b>2. 전개</b></p><ol>' + E.body.map(function (b) { return '<li>' + inline(b) + '</li>'; }).join('') + '</ol><p><b>3. 결론</b><br>' + inline(E.concl) + '</p></div>';
      h += '<h3 class="mt">자기평가 (1~5)</h3>' + RUBRIC.map(function (r, i) {
        return '<div class="rubric-row"><span class="n">' + esc(r) + '</span><span class="dots">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-act="rb" data-i="' + i + '" data-n="' + n + '" class="' + (Z.self[i] === n ? 'on' : '') + '">' + n + '</button>'; }).join(' ') + '</span></div>';
      }).join('');
      h += '<div class="row mt"><button class="btn primary" data-act="saveatt" type="button">이 시도 저장</button><button class="btn" data-act="regrade" type="button">고쳐 쓰고 다시 채점</button><button class="btn" data-act="clear" type="button">새로 쓰기</button></div></div>';
      return h;
    }
    function stopTick() { if (tick) { clearInterval(tick); tick = null; } Z.run = false; }
    view.leave = stopTick;
    view.input = function (el) {
      if (el.id === 'e-intro') D.intro = el.value;
      else if (el.id === 'e-body') D.body = el.value;
      else if (el.id === 'e-concl') D.concl = el.value;
      else if (el.id === 'pre') { Z.pre = +el.value; document.getElementById('pv').textContent = Z.pre + '%'; return; }
      else return;
      S.drafts[t.id] = D; saveSoon();
    };
    view.change = function (el) { if (el.id === 'mode') { Z.mode = +el.value; var tm = document.getElementById('tm'); tm.textContent = timerTxt(); } };
    view.on.tgl = function (el) {
      if (Z.run) { stopTick(); el.textContent = '타이머 시작'; return; }
      Z.run = true; el.textContent = '일시정지';
      tick = setInterval(function () {
        Z.secs++;
        var tm = document.getElementById('tm');
        if (!tm) { stopTick(); return; }
        tm.textContent = timerTxt(); tm.classList.toggle('over', Z.secs > Z.mode * 60);
      }, 1000);
    };
    view.on.rst = function () { stopTick(); Z.secs = 0; draw(); };
    view.on.grade = function () {
      if (!text().trim()) { toast('답안을 먼저 써 보세요'); return; }
      stopTick(); Z.graded = true;
      var tx = text(), cov = Math.round(E.kw.filter(function (k) { return kwHit(k, tx); }).length / E.kw.length * 100);
      S.sessions.push({ t: now(), topic: t.id, conf: Z.pre, actual: cov, mode: 'essay' });
      save(); draw();
    };
    view.on.rb = function (el) { Z.self[+el.getAttribute('data-i')] = +el.getAttribute('data-n'); draw(); };
    view.on.saveatt = function () {
      if (Z.self.some(function (x) { return !x; })) { toast('자기평가 네 항목을 모두 골라 주세요'); return; }
      var tx = text();
      (S.essays[t.id] = S.essays[t.id] || []).push({ t: now(), kwHit: E.kw.filter(function (k) { return kwHit(k, tx); }).length, kwTotal: E.kw.length, self: Z.self.slice(), secs: Z.secs, len: words(tx) });
      save(); toast('시도를 저장했습니다'); draw();
    };
    view.on.regrade = function () { Z.graded = false; draw(); };
    view.on.clear = function () {
      D = { intro: '', body: '', concl: '' }; S.drafts[t.id] = D; save();
      Z = { mode: Z.mode, secs: 0, run: false, graded: false, pre: 60, self: [0, 0, 0, 0] }; draw();
    };
    draw();
  }

  // 모범 문장에서 괄호 속 한국어 설명을 빼고 영어만 읽기
  function enOnly(x) { return String(x).replace(/\([^)]*[가-힣][^)]*\)/g, '').replace(/[가-힣][^A-Za-z]*/g, ' ').replace(/\s+/g, ' ').trim(); }
  // ---------- 복습(간격 반복 + 확신 판단) ----------
  function allCards() { var r = []; TOPICS.forEach(function (t) { t.cues.forEach(function (_, i) { r.push([t, i]); }); }); return r; }
  function Review() {
    var Q = null;
    function deck(kind) {
      var all = allCards(), n = now();
      if (kind === 'due') return shuffle(all.filter(function (x) { var c = cueState(x[0], x[1]); return c && c.due <= n; })).slice(0, 40);
      if (kind === 'weak') {
        var w = all.filter(function (x) { var c = cueState(x[0], x[1]); return c && (c.box <= 2 || c.hist[c.hist.length - 1].g < 2); });
        return shuffle(w).sort(function (a, b) { return cueState(a[0], a[1]).box - cueState(b[0], b[1]).box; }).slice(0, 10);
      }
      if (kind === 'new') return all.filter(function (x) { return !cueState(x[0], x[1]); }).slice(0, 10);
      if (SK.indexOf(kind) >= 0) return shuffle(all.filter(function (x) { return x[0].s === kind; })).slice(0, 10);
      return shuffle(all).slice(0, 10);
    }
    function menu() {
      var counts = { due: deck('due').length, weak: deck('weak').length, new: allCards().filter(function (x) { return !cueState(x[0], x[1]); }).length };
      var h = '<h1>복습 · 퀴즈</h1><p class="muted">답을 보기 전에 <b>확신 있음 / 확신 없음</b>을 먼저 고릅니다. 확신했는데 틀린 문항이 바로 착각입니다.</p>';
      h += '<div class="grid g2"><div class="card mode-list"><h2>세트 고르기</h2><div class="grid">' +
        modeBtn('due', '오늘 복습할 문항', counts.due ? counts.due + '문항' : '없음', !counts.due) +
        modeBtn('weak', '약점 집중 10문', counts.weak ? '상자 1~2 또는 최근 오답' : '기록 없음', !counts.weak) +
        modeBtn('new', '아직 안 본 문항 10문', counts.new + '문항 남음', !counts.new) +
        modeBtn('rand', '전체 무작위 10문', TOTAL_CUES + '문항 중') +
        SK.map(function (s) { return modeBtn(s, SUBJ[s] + ' 무작위 10문', ''); }).join('') + modeBtn('terms', '용어 분해 퀴즈 15개', '모름 표시·미점검 용어 우선') + modeBtn('parts', '단어 요소 퀴즈 15개', PART_N + '개 요소 중') + '</div></div>';
      h += '<div class="card"><h2>간격 반복 규칙</h2><p class="small">각 문항은 1~5번 상자에 있습니다. <b>기억</b>이면 다음 상자로, <b>애매</b>면 그대로(간격 절반), <b>모름</b>이면 1번 상자로 돌아갑니다.</p>' +
        '<div class="tbl md"><table><thead><tr><th>상자</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody><tr><td>다음 복습</td><td>1일</td><td>3일</td><td>7일</td><td>14일</td><td>30일</td></tr><tr><td>문항 수</td>' +
        [1, 2, 3, 4, 5].map(function (b) { return '<td>' + Object.keys(S.cues).filter(function (k) { return S.cues[k].box === b; }).length + '</td>'; }).join('') + '</tr></tbody></table></div>' +
        '<p class="small muted mt">단축키: <span class="kbd">Y</span> 확신 있음 · <span class="kbd">N</span> 확신 없음 · <span class="kbd">1</span><span class="kbd">2</span><span class="kbd">3</span> 모름·애매·기억</p></div></div>';
      app.innerHTML = h;
    }
    function modeBtn(k, label, sub, dis) { return '<button class="btn" type="button" data-act="mode" data-k="' + k + '"' + (dis ? ' disabled' : '') + '><span>' + label + '</span><span class="small muted">' + sub + '</span></button>'; }
    function card() {
      var x = Q.cards[Q.i], t = x[0], c = t.cues[x[1]];
      var h = '<div class="flash"><div class="row small muted"><span>' + (Q.i + 1) + ' / ' + Q.cards.length + '</span><span class="spacer"></span><button class="btn sm" data-act="quit" type="button">그만하기</button></div>' +
        '<div class="progress"><i style="width:' + pct(Q.i / Q.cards.length) + '%"></i></div>' +
        '<div class="card fc"><div class="fc-topic">' + tag(t) + ' <a href="#/topic/' + t.id + '">' + esc(t.title) + '</a></div><div class="fc-q">' + esc(c[0]) + '</div>';
      if (Q.sure === null) {
        h += '<div class="fc-actions"><p class="small muted">답을 머릿속으로 떠올린 뒤, 맞힐 자신이 있는지 고르세요.</p><div class="row"><button class="btn primary" data-act="sure" data-v="1" type="button">확신 있음 <span class="kbd">Y</span></button><button class="btn" data-act="sure" data-v="0" type="button">확신 없음 <span class="kbd">N</span></button></div></div>';
      } else {
        h += '<div class="fc-a">' + inline(c[1]) + '</div><div class="fc-actions"><div class="small muted">판단: ' + (Q.sure ? '확신 있음' : '확신 없음') + '</div><div class="grades">' +
          [0, 1, 2].map(function (g) { return '<button class="btn g' + g + '" type="button" data-act="g" data-g="' + g + '">' + GRADE_LABEL[g] + ' <span class="kbd">' + (g + 1) + '</span></button>'; }).join('') + '</div></div>';
      }
      h += '</div></div>';
      app.innerHTML = h;
    }
    function result() {
      var n = Q.log.length;
      var right = Q.log.filter(function (l) { return l.g === 2; }).length, half = Q.log.filter(function (l) { return l.g === 1; }).length;
      var actual = n ? Math.round((right + 0.5 * half) / n * 100) : 0;
      var sure = n ? Math.round(Q.log.filter(function (l) { return l.c === 1; }).length / n * 100) : 0;
      var m = { sr: 0, sw: 0, ur: 0, uw: 0 };
      Q.log.forEach(function (l) { var r = l.g === 2; if (l.c) r ? m.sr++ : m.sw++; else r ? m.ur++ : m.uw++; });
      var illusions = Q.log.filter(function (l) { return l.c === 1 && l.g < 2; });
      var h = '<h1>세트 결과</h1><div class="card"><div class="result-big">' + stat(n + '문항', '푼 문항') + stat(actual + '%', '정답률') + stat(sure + '%', '확신 비율') + '</div>' +
        '<h3 class="mt">메타인지 2×2</h3>' + matrixHTML(m) +
        '<h3 class="mt">착각 문항 (확신했는데 틀림)</h3>' + (illusions.length ? '<ul class="plain">' + illusions.map(function (l) { return '<li><a href="#/topic/' + l.t.id + '">' + esc(l.t.title) + '</a><br><span class="small">' + esc(l.t.cues[l.i][0]) + '</span></li>'; }).join('') + '</ul>' : '<p class="empty">없습니다. 확신과 실제가 잘 맞았습니다.</p>') +
        '<div class="row mt"><button class="btn primary" data-act="menu" type="button">다른 세트</button><a class="btn" href="#/meta">메타인지 대시보드</a></div></div>';
      app.innerHTML = h;
    }
    function doGrade(g) {
      var x = Q.cards[Q.i];
      grade(x[0], x[1], g, Q.sure);
      Q.log.push({ t: x[0], i: x[1], g: g, c: Q.sure });
      Q.i++; Q.sure = null;
      if (Q.i >= Q.cards.length) {
        var n = Q.log.length;
        S.sessions.push({ t: now(), topic: null, conf: Math.round(Q.log.filter(function (l) { return l.c === 1; }).length / n * 100), actual: Math.round((Q.log.filter(function (l) { return l.g === 2; }).length + 0.5 * Q.log.filter(function (l) { return l.g === 1; }).length) / n * 100), mode: 'review' });
        save(); result();
      } else { save(); card(); }
    }
    view.on.mode = function (el) {
      var kk = el.getAttribute('data-k');
      if (kk === 'terms' || kk === 'parts') { TermQuiz(kk); return; }
      var cards = deck(kk);
      if (!cards.length) { toast('해당 세트에 문항이 없습니다'); return; }
      Q = { cards: cards, i: 0, sure: null, log: [] }; card();
    };
    view.on.sure = function (el) { Q.sure = +el.getAttribute('data-v'); card(); };
    view.on.g = function (el) { doGrade(+el.getAttribute('data-g')); };
    view.on.quit = function () { if (Q.log.length) result(); else menu(); };
    view.on.menu = function () { Q = null; menu(); };
    view.key = function (e) {
      if (!Q || Q.i >= Q.cards.length) return;
      var k = e.key.toLowerCase();
      if (Q.sure === null && (k === 'y' || k === 'n')) { Q.sure = k === 'y' ? 1 : 0; card(); }
      else if (Q.sure !== null && /^[123]$/.test(k)) doGrade(+k - 1);
    };
    menu();
  }
  // ---------- 용어·요소 퀴즈 ----------
  function TermQuiz(kind) {
    var keys = Object.keys(kind === 'terms' ? TERMS : PARTS), pool;
    if (kind === 'terms') {
      var unk = shuffle(keys.filter(function (k) { return S.terms[k] === 0; })), un = shuffle(keys.filter(function (k) { return S.terms[k] === undefined; })), kn = shuffle(keys.filter(function (k) { return S.terms[k] === 1; }));
      pool = unk.concat(un, kn).slice(0, 15);
    } else pool = shuffle(keys).slice(0, 15);
    var Z = { i: 0, shown: false, ok: 0 };
    function draw() {
      if (Z.i >= pool.length) {
        app.innerHTML = '<h1>' + (kind === 'terms' ? '용어 분해 퀴즈' : '단어 요소 퀴즈') + ' 결과</h1><div class="card"><div class="result-big">' + stat(pool.length + '개', '푼 문항') + stat(Z.ok + '개', '앎') + stat(pct(Z.ok / pool.length) + '%', '앎 비율') + '</div>' +
          '<div class="row mt"><button class="btn primary" data-act="tq" type="button">한 번 더</button><a class="btn" href="#/review">다른 세트</a><a class="btn" href="#/meta">메타인지</a></div></div>';
        return;
      }
      var k = pool[Z.i], h = '<div class="flash"><div class="row small muted"><span>' + (Z.i + 1) + ' / ' + pool.length + '</span><span class="spacer"></span><a class="btn sm" href="#/review">그만하기</a></div><div class="progress"><i style="width:' + pct(Z.i / pool.length) + '%"></i></div><div class="card fc">';
      if (kind === 'terms') {
        var v = TERMS[k];
        h += '<div class="fc-topic">' + tag({ s: v.s }) + ' <a href="#/topic/' + v.topics[0] + '">' + esc(BY[v.topics[0]].title) + '</a></div><div class="fc-q" style="font-size:1.6rem">' + esc(v.t) + ' ' + sayBtn(v.t) + '</div>' +
          '<p class="small muted">요소로 나누고 뜻을 소리 내어 말한 뒤 확인하세요.</p>';
        if (Z.shown) h += '<div class="fc-a"><div><b>분해</b> ' + esc(v.parts) + '</div><div><b>뜻</b> ' + esc(v.ko) + '</div><div class="small muted">발음 ' + esc(v.pron) + '</div></div>';
      } else {
        var p = PARTS[k];
        h += '<div class="fc-q" style="font-size:1.6rem">' + esc(p.p) + '</div><p class="small muted">종류와 뜻, 이 요소가 들어간 용어 하나를 떠올린 뒤 확인하세요.</p>';
        if (Z.shown) h += '<div class="fc-a"><div>' + kindBadge(p.k) + ' <b>' + esc(p.ko) + '</b></div><div class="small">예: ' + esc(p.ex) + ' ' + sayBtn(p.ex) + '</div></div>';
      }
      h += Z.shown ? '<div class="fc-actions grades"><button class="btn g0" data-act="tk" data-v="0" type="button">모름 <span class="kbd">1</span></button><button class="btn g2" data-act="tk" data-v="1" type="button">앎 <span class="kbd">2</span></button></div>'
        : '<div class="fc-actions"><button class="btn primary" data-act="ts" type="button">확인 <span class="kbd">Space</span></button></div>';
      app.innerHTML = h + '</div></div>';
    }
    function mark(v) {
      if (kind === 'terms') { S.terms[pool[Z.i]] = v; save(); }
      Z.ok += v; Z.i++; Z.shown = false; draw();
    }
    view.on.ts = function () { Z.shown = true; draw(); };
    view.on.tk = function (el) { mark(+el.getAttribute('data-v')); };
    view.on.tq = function () { TermQuiz(kind); };
    view.key = function (e) {
      if (Z.i >= pool.length) return;
      if (!Z.shown && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); Z.shown = true; draw(); }
      else if (Z.shown && (e.key === '1' || e.key === '2')) mark(+e.key - 1);
    };
    draw();
  }
  function matrixHTML(m) {
    return '<div class="matrix"><div class="h"></div><div class="h">맞음</div><div class="h">틀림·애매</div>' +
      '<div class="h">확신 있음</div><div class="good"><b>' + m.sr + '</b>아는 것</div><div class="bad"><b>' + m.sw + '</b>착각</div>' +
      '<div class="h">확신 없음</div><div class="warn"><b>' + m.ur + '</b>불안한 앎</div><div><b>' + m.uw + '</b>아는 줄 아는 모름</div></div>';
  }

  // ---------- 메타인지 대시보드 ----------
  function Meta() {
    var ss = S.sessions.filter(function (s) { return s.mode !== 'review'; });
    var m = matrix();
    var gaps = ss.map(function (s) { return s.conf - s.actual; });
    var h = '<h1>메타인지 대시보드</h1><p class="muted">기억한 양보다 <b>내 판단이 얼마나 정확한지</b>를 봅니다. 예상과 실제가 같아질수록 시험장에서 시간을 어디에 쓸지 정확히 고를 수 있습니다.</p>';
    h += '<div class="grid g4">' + [
      stat(ss.length, '예측 세션 수'),
      stat(gaps.length ? (avg(gaps) > 0 ? '+' : '') + Math.round(avg(gaps)) + '%p' : '—', '평균 보정 오차'),
      stat(gaps.length ? Math.round(avg(gaps.map(Math.abs))) + '%p' : '—', '평균 절대 오차'),
      stat(m.acc === null ? '—' : pct(m.acc) + '%', '확신 판단 정확도')
    ].map(function (x) { return '<div class="card">' + x + '</div>'; }).join('') + '</div>';
    h += '<div class="grid g2 mt"><div class="card"><h2>보정 그래프</h2><p class="small muted">점이 대각선 아래에 있으면 과신(예상 &gt; 실제), 위에 있으면 과소평가입니다.</p>' + scatter(ss) + '</div>';
    h += '<div class="card"><h2>확신 판단 2×2</h2><p class="small muted">복습에서 답을 보기 전에 고른 확신과 실제 결과입니다. 정확도 = (아는 것 + 아는 줄 아는 모름) / 전체</p>' + matrixHTML(m) +
      '<p class="small muted mt">착각(확신했는데 틀림)이 많으면 읽기만 하고 넘어간 주제입니다. 회상 점검과 답안 연습으로 다시 확인하세요.</p></div></div>';
    h += '<div class="grid g3 mt"><div class="card"><h2>과신 주제</h2>' + topicLinks(overTopics(6), function (x) { return '+' + Math.round(x.g) + '%p'; }) + '</div>' +
      '<div class="card"><h2>약점 주제</h2>' + topicLinks(weakTopics(6), function (t) { return pct(mastery(t)) + '%'; }) + '</div>' +
      '<div class="card"><h2>오래 안 본 주제</h2>' + topicLinks(staleTopics(6), function (t) { return ago(lastStudied(t)); }) + '</div></div>';
    h += '<div class="card mt"><h2>영역별 숙달도</h2><div class="heat">' + SK.map(function (s) {
      return AREAS[s].map(function (a) {
        var ts = TOPICS.filter(function (t) { return t.s === s && t.area === a; }), v = avg(ts.map(mastery));
        return '<div class="hr"><span>' + tag({ s: s }).replace(SUBJ[s], s.toUpperCase()) + ' ' + esc(a) + '</span>' + bar(v, SCOLOR[s]) + '<span class="small muted">' + pct(v) + '%</span></div>';
      }).join('');
    }).join('') + '</div></div>';
    h += termCard();
    var refl = [];
    Object.keys(S.reflections).forEach(function (id) { (S.reflections[id] || []).forEach(function (r) { if (BY[id]) refl.push({ t: BY[id], r: r }); }); });
    refl.sort(function (a, b) { return b.r.t - a.r.t; });
    h += '<div class="card mt"><h2>최근 성찰</h2>' + (refl.length ? '<ul class="plain">' + refl.slice(0, 8).map(function (x) { return '<li><a href="#/topic/' + x.t.id + '">' + esc(x.t.title) + '</a> <span class="small muted">' + ago(x.r.t) + '</span><br>' + inline(x.r.text) + '</li>'; }).join('') + '</ul>' : '<p class="empty">회상 점검을 마치고 성찰을 남기면 여기에 모입니다.</p>') + '</div>';
    h += '<div class="card mt no-print"><h2>학습 기록 관리</h2><p class="small muted">기록은 이 브라우저에만 있습니다. 다른 기기로 옮기거나 백업하려면 내보내기 파일을 쓰세요.</p>' +
      '<div class="row"><button class="btn" data-act="export" type="button">내보내기 (JSON)</button><label class="btn" for="imp">가져오기</label><input type="file" id="imp" accept="application/json,.json" hidden><span class="spacer"></span><button class="btn g0" data-act="reset" type="button">기록 초기화</button></div></div>';
    app.innerHTML = h;
    view.on.export = function () {
      var blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'medterm-cornell-notes-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    };
    view.change = function (el) {
      if (el.id !== 'imp' || !el.files[0]) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var d = JSON.parse(r.result);
          if (!d || typeof d !== 'object' || !d.cues) throw new Error('형식');
          var b = blank(); for (var k in b) if (d[k] === undefined) d[k] = b[k];
          S = d; save(); toast('기록을 가져왔습니다'); route();
        } catch (e) { toast('이 앱에서 내보낸 JSON 파일이 아닙니다'); }
      };
      r.readAsText(el.files[0]);
    };
    view.on.reset = function () {
      if (!window.confirm('모든 학습 기록을 지울까요? 되돌릴 수 없습니다. 먼저 내보내기로 백업하는 것을 권합니다.')) return;
      var th = S.theme; S = blank(); S.theme = th; save(); route();
    };
  }
  function termCard() {
    var rows = SK.map(function (s) {
      var ws = Object.keys(TERMS).filter(function (k) { return TERMS[k].s === s; });
      var kn = ws.filter(function (k) { return S.terms[k] === 1; }).length, un = ws.filter(function (k) { return S.terms[k] === 0; }).length;
      return { s: s, n: ws.length, kn: kn, un: un };
    });
    var unk = Object.keys(TERMS).filter(function (k) { return S.terms[k] === 0; });
    return '<div class="card mt"><h2>과목별 용어 점검</h2><p class="small muted">주제 화면과 용어 분해 퀴즈에서 표시한 앎/모름을 모았습니다(고유 용어 ' + TERM_N + '개, 단어 요소 ' + PART_N + '개). 점검한 용어 중 아는 비율이 낮은 과목부터 채우세요.</p><div class="heat">' +
      rows.map(function (r) {
        var chk = r.kn + r.un;
        return '<div class="hr"><span>' + tag({ s: r.s }) + ' ' + r.n + '개 · 점검 ' + chk + '</span>' + bar(chk ? r.kn / chk : 0, 'var(--good)') + '<span class="small muted">' + (chk ? pct(r.kn / chk) + '% 앎' : '—') + '</span></div>';
      }).join('') + '</div>' +
      (unk.length ? '<h3 class="mt">모름으로 표시한 용어 (' + unk.length + ')</h3><div>' + unk.slice(0, 80).map(function (k) { var v = TERMS[k]; return '<a class="chip" href="#/topic/' + v.topics[0] + '" title="' + esc(v.ko) + '">' + esc(v.t) + '</a>'; }).join('') + '</div>' : '') + '</div>';
  }
  function scatter(ss) {
    var W = 320, H = 260, P = 34, w = W - P - 10, hh = H - P - 10;
    function X(v) { return P + v / 100 * w; }
    function Y(v) { return 10 + hh - v / 100 * hh; }
    var g = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="예상 대비 실제 정답률 산점도">';
    [0, 25, 50, 75, 100].forEach(function (v) {
      g += '<line x1="' + X(0) + '" x2="' + X(100) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="var(--border)" stroke-width="1"/>';
      g += '<text x="' + (P - 6) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + v + '</text>';
      g += '<text x="' + X(v) + '" y="' + (H - 14) + '" text-anchor="middle">' + v + '</text>';
    });
    g += '<line x1="' + X(0) + '" y1="' + Y(0) + '" x2="' + X(100) + '" y2="' + Y(100) + '" stroke="var(--muted)" stroke-dasharray="4 4"/>';
    ss.slice(-120).forEach(function (s) {
      g += '<circle cx="' + X(s.conf).toFixed(1) + '" cy="' + Y(s.actual).toFixed(1) + '" r="5" fill="' + (s.mode === 'essay' ? 'var(--ds)' : 'var(--ca)') + '" fill-opacity=".7"><title>' + esc((BY[s.topic] ? BY[s.topic].title : '') + ' 예상 ' + s.conf + '% / 실제 ' + s.actual + '%') + '</title></circle>';
    });
    g += '<text x="' + (P + w / 2) + '" y="' + (H - 1) + '" text-anchor="middle">예상 %</text>';
    g += '<text x="10" y="' + (10 + hh / 2) + '" text-anchor="middle" transform="rotate(-90 10 ' + (10 + hh / 2) + ')">실제 %</text></svg>';
    g += '<div class="row small muted"><span><span style="color:var(--ca)">●</span> 회상 점검</span><span><span style="color:var(--ds)">●</span> 답안 연습 (목표 용어 커버율)</span></div>';
    if (!ss.length) g += '<p class="empty">회상 점검이나 답안 연습을 하면 점이 찍힙니다.</p>';
    return g;
  }

  // ---------- 사용법 ----------
  function Guide() {
    app.innerHTML = '<div class="card guide md">' +
      '<h1>사용법</h1><p>이 사이트는 용어를 많이 담는 것보다 <b>내가 무엇을 풀어낼 수 있고 무엇을 안다고 착각하는지 정확히 아는 것</b>(메타인지)을 목표로 합니다. 같은 시리즈의 기술사 노트처럼, 여기서 말하는 깊이는 용어 암기가 아니라 <b>왜 그 형태인지(접두사·어근·접미사의 구성 원리), 비슷한 요소·철자와 무엇이 다른지, 한국어 화자가 어디서 틀리는지, 의뢰서·초음파 보고서·환자 대화에서 해석하고 쓸 수 있는지</b>를 설명할 수 있는 것입니다.</p>' +
      '<h2>범위: 오스틴 초음파사 과정과 의학용어</h2><ul><li>Austin Community College(ACC) 초음파 프로그램 안내(2026년 12월 확인)에서 의학용어는 <b>필수 선수과목이 아니라, 대학 수준 과목을 이수하면 받는 가산점(0.5점)</b> 항목입니다. 프로그램 FAQ는 HPRS 1106 또는 동등 과목을 인정한다고 적습니다. 필수 선수과목은 MATH 1314, BIOL 2401, BIOL 2402, PHYS 1410, DMSO 1110입니다.</li>' +
      '<li>이 사이트의 뼈대는 ACC HPRS 1106 Essentials of Medical Terminology(2026 봄 강의계획서)의 학습목표 12개입니다: 용어 분해, 요소·용어 정의, 계통별 접두사·어근·접미사, 철자, 계통별 주요 구조와 기능, 단수·복수 변환, 질환, 약어, 수술·임상·검사 절차, 문맥 속 해석, 실제 적용.</li>' +
      '<li>여기에 초음파사가 현장에서 만나는 영상 용어(에코 묘사, 아티팩트, 도플러, 복부·산부인과·혈관·심장 초음파, 보고서 언어, 환자 소통)를 더했습니다. 지원 요건은 해마다 바뀌니 지원 전 ACC 공식 페이지를 다시 확인하세요.</li></ul>' +
      '<h2>코넬 노트 읽는 법</h2><ul><li><b>왼쪽 단서·질문</b>: 분해·조립, 비슷한 요소 구분, 의뢰서·보고서 문장 해석, 철자·복수·발음·약어 문항이 섞여 있습니다. 노트를 보기 전에 소리 내어 답해 보고, 눌러서 모범 답을 확인한 뒤 모름·애매·기억으로 채점합니다.</li>' +
      '<li><b>오른쪽 노트</b>: 핵심 단어 요소 표, 구조·기능 용어, 병리·시술·검사 용어 표, 한국어 화자의 함정, 초음파 현장 연결, 분해 연습, 메타인지 포인트(노란 상자)로 정리했습니다. <b>노트 가리기</b>로 단서만 보고 말해 보세요.</li>' +
      '<li><b>핵심 단어 요소</b>와 <b>핵심 용어</b>: 표의 <b>뜻 가리기</b>를 켜고 요소·용어만 보고 분해와 뜻을 떠올린 뒤 앎/모름을 표시하면 메타인지 화면에 모입니다. 🔊는 브라우저의 미국 영어 음성 합성이라 의학용어 강세가 어색할 수 있습니다. 발음 표기(대문자 음절이 강세)를 기준으로 삼으세요.</li>' +
      '<li><b>아래 요약</b>: 노트를 덮고 내 말로 3문장을 쓴 뒤 모범 요약과 비교합니다.</li></ul>' +
      '<h2>메타인지 학습 순환</h2><ol><li><b>예측</b>: 회상 점검을 시작하기 전에 몇 %를 맞힐지 예상합니다.</li><li><b>회상</b>: 노트 없이 단서 질문에 답합니다. 적거나 소리 내 말해 보면 착각이 더 잘 드러납니다.</li>' +
      '<li><b>채점</b>: 모범 답과 비교해 스스로 채점합니다. 뜻은 맞았어도 철자나 복수형이 틀렸다면 애매로 매기세요.</li><li><b>보정</b>: 예상과 실제의 차이(보정 오차)를 확인하고 성찰을 남깁니다. +15%p 이상이면 과신입니다.</li>' +
      '<li><b>간격 복습</b>: 채점 결과에 따라 문항마다 다음 복습일이 정해집니다(1·3·7·14·30일). HPRS 1106의 기말은 종합 시험이라 앞 단원을 잊지 않게 하는 이 순환이 직접 도움이 됩니다.</li><li><b>답안 연습</b>: 서술 과제를 도입-전개-결론으로 쓴 뒤 목표 용어를 몇 개 정확한 철자로 썼는지 채점합니다.</li></ol>' +
      '<h2>복습 화면</h2><p>단서 문항 세트는 답을 보기 전에 확신 있음/없음을 고릅니다. 그 결과가 네 칸으로 나뉩니다.</p><ul><li><b>아는 것</b>(확신 있음·맞음): 유지만 하면 됩니다.</li><li><b>착각</b>(확신 있음·틀림): 가장 위험합니다. 시험과 현장에서 틀린 줄 모르고 씁니다. 최우선으로 다시 공부하세요.</li>' +
      '<li><b>불안한 앎</b>(확신 없음·맞음): 회상을 반복해 확신으로 바꿉니다.</li><li><b>아는 줄 아는 모름</b>(확신 없음·틀림): 판단은 정확합니다. 새로 공부하면 됩니다.</li></ul>' +
      '<p><b>용어 분해 퀴즈</b>는 모름으로 표시한 용어와 아직 점검하지 않은 용어를 먼저 내고, <b>단어 요소 퀴즈</b>는 접두사·어근·결합형·접미사를 무작위로 냅니다.</p>' +
      '<h2>추천 하루 루틴 (30분)</h2><ol><li>복습 화면에서 오늘 복습할 문항 처리 (10분)</li><li>새 주제 1개: 회상 점검 → 노트·분해 연습 → 요소·용어 표 점검 (15분)</li><li>용어 분해 퀴즈 15개 또는 답안 연습 개요 3분 (5분)</li></ol>' +
      '<h2>단축키</h2><ul><li>회상 점검: <span class="kbd">Space</span> 답 확인, <span class="kbd">1</span><span class="kbd">2</span><span class="kbd">3</span> 모름·애매·기억</li><li>복습: <span class="kbd">Y</span>/<span class="kbd">N</span> 확신 판단, <span class="kbd">1</span><span class="kbd">2</span><span class="kbd">3</span> 채점</li><li>용어·요소 퀴즈: <span class="kbd">Space</span> 확인, <span class="kbd">1</span> 모름 <span class="kbd">2</span> 앎</li></ul>' +
      '<h2>기록 저장</h2><p>모든 기록은 이 브라우저의 localStorage에만 저장되고 어디에도 전송되지 않습니다. 브라우저 데이터를 지우면 사라지므로, 메타인지 화면에서 가끔 내보내기로 백업하세요.</p>' +
      '<h2>수록 범위</h2><ul>' + SK.map(function (s) { return '<li>' + SUBJ[s] + ' ' + cnt(s) + '개 주제: ' + AREAS[s].join(', ') + '</li>'; }).join('') + '<li>단서 질문 ' + TOTAL_CUES + '개, 핵심 용어 ' + TERM_N + '개(고유), 단어 요소 ' + PART_N + '개(고유), 답안 연습 ' + TOPICS.length + '문항</li></ul>' +
      '<p class="small muted">학습용 자료이며 진료·진단 판단에 쓰지 마세요. 용어 정의는 MedlinePlus, NCI, Merriam-Webster Medical 같은 공개 자료로, 초음파 용어와 기준은 AIUM·ACR·SRU·ASE·ARDMS 등 학회·기관 공식 자료로 확인한 것만 썼고 본문에 출처를 밝혔습니다. 임상 수치는 지침마다 다르고 개정되므로 근무지 프로토콜과 최신 지침을 따르세요. 미국에서 최종 판독은 의사가 하고 소노그래퍼는 영상과 기술 소견을 맡는 것이 일반 관행이며, 기관마다 다를 수 있습니다. 교재 문장을 옮기지 않고 새로 썼습니다.</p></div>';
  }

  // ---------- 테마 ----------
  document.getElementById('themeBtn').addEventListener('click', function () {
    var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', cur);
    S.theme = cur; save();
  });

  route();
})();
