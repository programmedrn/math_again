(function () {
  'use strict';

  // ---------- 저장소 ----------
  const KEY = 'mathAgain.v1';
  const blank = () => ({ version: 1, topics: {}, problems: {}, log: [], journal: {}, lastTopic: null, updatedAt: 0 });
  let S = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      return Object.assign(blank(), JSON.parse(raw));
    } catch (e) {
      console.error(e);
      return blank();
    }
  }
  function persist() { localStorage.setItem(KEY, JSON.stringify(S)); }
  function save() { S.updatedAt = Date.now(); persist(); schedulePush(); }

  // ---------- Gist 동기화 (기기 간) ----------
  // 토큰과 Gist id는 기록(S)과 따로 저장한다: 백업 파일이나 Gist에 토큰이 섞이지 않도록.
  const SYNC_KEY = 'mathAgain.sync';
  const GIST_FILE = 'math-again.json';
  let SY = (() => { try { return JSON.parse(localStorage.getItem(SYNC_KEY)) || {}; } catch (e) { return {}; } })();
  const saveSync = () => localStorage.setItem(SYNC_KEY, JSON.stringify(SY));
  let syncing = false, again = false, pushTimer = null, syncMsg = '', syncErr = false;

  function setSync(msg, err) {
    syncMsg = msg; syncErr = !!err;
    const dot = document.getElementById('sync-dot');
    if (dot) { dot.className = 'sync-dot ' + (err ? 'err' : syncing ? 'busy' : 'ok'); dot.title = msg; dot.hidden = !SY.token; }
    const m = document.getElementById('sy-msg');
    if (m) { m.textContent = msg; m.classList.toggle('bad', !!err); }
  }
  function schedulePush() {
    if (!SY.token) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => syncNow(), 3000);
  }
  async function gh(path, opts) {
    const r = await fetch('https://api.github.com' + path, Object.assign({}, opts, {
      headers: { Authorization: 'Bearer ' + SY.token, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' },
    }));
    if (!r.ok) {
      if (r.status === 401) throw new Error('토큰이 올바르지 않거나 만료됐어');
      if (r.status === 403 || r.status === 404) throw new Error('Gist 권한이 없어(토큰 권한 확인) · ' + r.status);
      throw new Error('GitHub 응답 ' + r.status);
    }
    return r.status === 204 ? null : r.json();
  }
  async function findGist() {
    for (let page = 1; page <= 10; page++) {
      const list = await gh('/gists?per_page=100&page=' + page);
      const g = list.find((x) => x.files && x.files[GIST_FILE]);
      if (g) return g.id;
      if (list.length < 100) break;
    }
    return null;
  }
  async function readGist(id) {
    const g = await gh('/gists/' + id);
    const f = g.files && g.files[GIST_FILE];
    if (!f) return null;
    const txt = f.truncated ? await (await fetch(f.raw_url)).text() : f.content;
    return JSON.parse(txt);
  }
  // 두 기록 합치기: 채점 기록·활동 로그·일지 날짜는 합집합, 나머지는 최근에 바뀐 쪽을 따른다.
  function merge(a, b) {
    const newer = (b.updatedAt || 0) > (a.updatedAt || 0) ? b : a;
    const older = newer === a ? b : a;
    const out = Object.assign(blank(), older, newer);
    const ot = older.topics || {}, nt = newer.topics || {};
    out.topics = Object.assign({}, ot, nt);
    Object.keys(out.topics).forEach((id) => {
      if (ot[id] && nt[id]) out.topics[id] = Object.assign({}, nt[id], { visits: Math.max(ot[id].visits || 0, nt[id].visits || 0) });
    });
    const op = older.problems || {}, np = newer.problems || {};
    out.problems = {};
    new Set(Object.keys(op).concat(Object.keys(np))).forEach((k) => {
      const x = op[k] || { attempts: [] }, y = np[k] || { attempts: [] };
      const seen = new Set();
      const att = (x.attempts || []).concat(y.attempts || []).filter((t) => {
        const key = t.t + t.result; if (seen.has(key)) return false; seen.add(key); return true;
      }).sort((p, q) => p.t - q.t);
      out.problems[k] = { attempts: att, work: (np[k] ? y.work : x.work) || '' };
      const imgs = [...new Set((x.images || []).concat(y.images || []))].filter((id) => !(older.imgDel || {})[id] && !(newer.imgDel || {})[id]);
      if (imgs.length) out.problems[k].images = imgs;
    });
    out.imgDel = Object.assign({}, older.imgDel, newer.imgDel);
    out.imgGist = newer.imgGist || older.imgGist;
    const seenLog = new Set();
    out.log = (older.log || []).concat(newer.log || []).filter((e) => {
      const key = e.t + '|' + e.type + '|' + (e.tid || '') + '|' + (e.i == null ? '' : e.i);
      if (seenLog.has(key)) return false; seenLog.add(key); return true;
    }).sort((p, q) => p.t - q.t).slice(-5000);
    out.journal = Object.assign({}, older.journal, newer.journal);
    out.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
    return out;
  }
  // opts.force: Gist를 읽지 않고 이 기기 기록으로 덮어쓴다(가져오기·초기화 뒤). opts.rerender: 바뀌면 화면 갱신.
  async function syncNow(opts) {
    opts = opts || {};
    if (!SY.token) return;
    if (syncing) { again = true; return; }
    clearTimeout(pushTimer);
    syncing = true; setSync('동기화 중…');
    let changed = false;
    try {
      if (!SY.gistId) { SY.gistId = await findGist(); saveSync(); }
      let remoteTxt = null;
      if (SY.gistId && !opts.force) {
        const remote = await readGist(SY.gistId);
        if (remote && remote.topics) {
          remoteTxt = JSON.stringify(remote);
          const before = JSON.stringify(S);
          S = merge(S, remote);
          persist();
          changed = JSON.stringify(S) !== before;
        }
      }
      const content = JSON.stringify(S);
      const body = { files: { [GIST_FILE]: { content } } };
      if (!SY.gistId) {
        const g = await gh('/gists', { method: 'POST', body: JSON.stringify(Object.assign({ description: 'Math Again 자습 기록 (자동 동기화)', public: false }, body)) });
        SY.gistId = g.id;
      } else if (content !== remoteTxt) {
        await gh('/gists/' + SY.gistId, { method: 'PATCH', body: JSON.stringify(body) });
      }
      await syncImages();
      SY.last = Date.now(); saveSync();
      syncing = false;
      setSync('동기화됨 ' + fmtTime(SY.last));
      const typing = document.activeElement && /TEXTAREA|INPUT/.test(document.activeElement.tagName);
      if ((changed || imgChanged) && opts.rerender && !typing) route();
      else if (imgChanged) hydrateImages(document);
      imgChanged = false;
    } catch (e) {
      syncing = false;
      setSync('동기화 실패: ' + e.message, true);
    } finally {
      syncing = false;
      if (again) { again = false; schedulePush(); }
    }
  }

  // ---------- 풀이 사진 ----------
  // 사진은 localStorage(약 5MB)에 넣지 않고 IndexedDB에 저장한다. 기록(S)에는 사진 id만 둔다.
  // 동기화: 기록 Gist와 별도인 '사진 Gist'에 사진 한 장당 파일 하나(img-<id>.txt, data URL)로 올린다.
  // 기록 Gist를 매번 읽을 때 사진까지 내려받지 않도록 분리했다.
  const IMG_README = 'math-again-photos.md';
  let dbp = null, imgChanged = false;
  function db() {
    if (!dbp) dbp = new Promise((res, rej) => {
      const r = indexedDB.open('mathAgain.img', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('imgs', { keyPath: 'id' });
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  async function idb(mode, fn) {
    const d = await db();
    return new Promise((res, rej) => {
      const tx = d.transaction('imgs', mode), st = tx.objectStore('imgs');
      const r = fn(st);
      tx.oncomplete = () => res(r && r.result);
      tx.onerror = () => rej(tx.error);
    });
  }
  const imgGet = (id) => idb('readonly', (st) => st.get(id));
  const imgPut = (rec) => idb('readwrite', (st) => st.put(rec));
  const imgDelLocal = (id) => idb('readwrite', (st) => st.delete(id));
  const imgAll = () => idb('readonly', (st) => st.getAll());
  const imgClear = () => idb('readwrite', (st) => st.clear());
  const imgFile = (id) => 'img-' + id + '.txt';

  // 긴 변을 1600px 이하로 줄이고 JPEG로 압축(손글씨가 읽힐 정도, 보통 150~350KB).
  function compressImage(file) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file);
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
        const g = c.getContext('2d');
        g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
        g.drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        res(c.toDataURL('image/jpeg', 0.75));
      };
      im.onerror = () => { URL.revokeObjectURL(url); rej(new Error('이미지를 읽지 못했어')); };
      im.src = url;
    });
  }
  function newImgId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function allImageIds() {
    const ids = new Set();
    Object.values(S.problems).forEach((p) => (p.images || []).forEach((id) => ids.add(id)));
    return ids;
  }
  async function findImgGist() {
    for (let page = 1; page <= 10; page++) {
      const list = await gh('/gists?per_page=100&page=' + page);
      const g = list.find((x) => x.files && x.files[IMG_README]);
      if (g) return g.id;
      if (list.length < 100) break;
    }
    return null;
  }
  async function syncImages() {
    const del = S.imgDel || {};
    const local = await imgAll().catch(() => null);
    if (!local) return;
    const have = new Map(local.map((r) => [r.id, r]));
    // 다른 기기에서 지운 사진은 여기서도 지운다
    for (const r of local) if (del[r.id] && !r.delQueued) { await imgDelLocal(r.id); have.delete(r.id); imgChanged = true; }
    const refs = allImageIds();
    const toUp = [...have.values()].filter((r) => !r.up && !r.delQueued && refs.has(r.id));
    const toDel = [...have.values()].filter((r) => r.delQueued);
    const missing = [...refs].filter((id) => !have.has(id) && !del[id]);
    if (!toUp.length && !toDel.length && !missing.length) return;
    if (!S.imgGist) {
      const found = await findImgGist();
      if (found) S.imgGist = found;
      else if (toUp.length) {
        const g = await gh('/gists', { method: 'POST', body: JSON.stringify({ description: 'Math Again 풀이 사진 (자동 동기화)', public: false, files: { [IMG_README]: { content: 'Math Again 앱이 풀이 사진을 동기화하는 Gist야. 파일 하나가 사진 한 장(data URL)이야.' } } }) });
        S.imgGist = g.id;
      }
      if (S.imgGist) { persist(); again = true; } // 기록 Gist에도 사진 Gist id를 남긴다
    }
    if (!S.imgGist) return;
    // 올리기: 한 번에 약 3MB씩
    for (let k = 0; k < toUp.length;) {
      const files = {}; let size = 0;
      while (k < toUp.length && (size === 0 || size + toUp[k].data.length < 3e6)) { files[imgFile(toUp[k].id)] = { content: toUp[k].data }; size += toUp[k].data.length; k++; }
      await gh('/gists/' + S.imgGist, { method: 'PATCH', body: JSON.stringify({ files }) });
      for (const id of Object.keys(files)) { const r = have.get(id.slice(4, -4)); r.up = true; await imgPut(r); }
    }
    // 지우기(이미 올라간 사진만 대기열에 들어온다). 이미 없는 파일이면 실패해도 넘어간다.
    for (const r of toDel) {
      if (r.up) { try { await gh('/gists/' + S.imgGist, { method: 'PATCH', body: JSON.stringify({ files: { [imgFile(r.id)]: null } }) }); } catch (e) { if (!/422|404/.test(e.message)) throw e; } }
      await imgDelLocal(r.id);
    }
    // 내려받기: 이 기기에 없는 사진
    if (missing.length) {
      const g = await gh('/gists/' + S.imgGist);
      for (const id of missing) {
        const f = g.files && g.files[imgFile(id)];
        if (!f) continue;
        const data = f.truncated || !f.content ? await (await fetch(f.raw_url)).text() : f.content;
        if (/^data:image\//.test(data)) { await imgPut({ id, data, up: true, t: Date.now() }); imgChanged = true; }
      }
    }
  }
  async function addImages(tid, i, files) {
    for (const f of files) {
      const data = await compressImage(f);
      const id = newImgId();
      await imgPut({ id, data, up: false, t: Date.now() });
      const ps = pstate(pid(tid, i));
      (ps.images = ps.images || []).push(id);
      addLog('photo', { tid, i });
    }
    save();
  }
  async function removeImage(tid, i, id) {
    const ps = pstate(pid(tid, i));
    ps.images = (ps.images || []).filter((x) => x !== id);
    if (!ps.images.length) delete ps.images;
    (S.imgDel = S.imgDel || {})[id] = Date.now();
    const r = await imgGet(id).catch(() => null);
    if (r && r.up) { r.delQueued = true; await imgPut(r); } else await imgDelLocal(id).catch(() => {});
    save();
  }
  function hydrateImages(root) {
    root.querySelectorAll('img[data-img]').forEach((el) => {
      imgGet(el.dataset.img).then((r) => {
        if (r && r.data) { el.src = r.data; el.parentNode.classList.remove('wait'); }
        else el.parentNode.classList.add('wait');
      }).catch(() => el.parentNode.classList.add('wait'));
    });
  }
  function openLightbox(src) {
    const d = document.createElement('div');
    d.className = 'lightbox';
    d.innerHTML = '<img alt="풀이 사진"><button class="btn" aria-label="닫기">닫기 ✕</button>';
    d.querySelector('img').src = src;
    d.onclick = () => d.remove();
    document.body.appendChild(d);
  }

  const DEFAULT_SHOWN = 2;
  function tstate(id) {
    if (!S.topics[id]) S.topics[id] = { status: 'todo', rating: 0, notes: '', exShown: DEFAULT_SHOWN, prShown: DEFAULT_SHOWN, visits: 0 };
    return S.topics[id];
  }
  function pstate(pid) {
    if (!S.problems[pid]) S.problems[pid] = { attempts: [], work: '' };
    return S.problems[pid];
  }
  function today(d) {
    d = d || new Date();
    const p = (n) => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function addLog(type, data) {
    S.log.push(Object.assign({ t: Date.now(), d: today(), type }, data));
    if (S.log.length > 5000) S.log = S.log.slice(-5000);
  }

  // ---------- 콘텐츠 색인 ----------
  const M = window.MATH;
  const order = [];
  M.courses.forEach((c) => c.topics.forEach((id) => order.push(id)));
  const course = (id) => M.courses.find((c) => c.id === id);
  const topic = (id) => M.topics[id];
  const pid = (tid, i) => tid + '#' + i;

  // ---------- 마크다운(간단) + 수식 ----------
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function md(src) {
    if (!src) return '';
    const math = [];
    // 수식을 먼저 보호한다($$..$$, \[..\], $..$)
    let s = String(src).replace(/\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\$[^$\n]+?\$/g, (m) => {
      math.push(m);
      return '\u0000' + (math.length - 1) + '\u0000';
    });
    // 본문은 항상 HTML 이스케이프한다(수식 안의 < 가 태그로 해석되지 않도록)
    const inline = (t) => esc(t)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
    const blocks = s.replace(/\r/g, '').trim().split(/\n\s*\n/);
    const out = blocks.map((b) => {
      const lines = b.split('\n');
      if (lines.every((l) => /^\s*[-*] /.test(l) || /^\s{2,}\S/.test(l))) {
        return '<ul>' + joinItems(lines, /^\s*[-*] /).map((l) => '<li>' + inline(l) + '</li>').join('') + '</ul>';
      }
      if (lines.every((l) => /^\s*\d+[.)] /.test(l) || /^\s{2,}\S/.test(l))) {
        return '<ol>' + joinItems(lines, /^\s*\d+[.)] /).map((l) => '<li>' + inline(l) + '</li>').join('') + '</ol>';
      }
      if (lines.length >= 2 && lines.every((l) => /^\|.*\|\s*$/.test(l)) && /^\|[\s:|-]+\|\s*$/.test(lines[1])) {
        const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim()));
        const head = '<tr>' + cells(lines[0]).map((c) => '<th>' + c + '</th>').join('') + '</tr>';
        const body = lines.slice(2).map((l) => '<tr>' + cells(l).map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('');
        return '<table class="md-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table>';
      }
      if (/^#{2,4} /.test(lines[0]) && lines.length === 1) {
        return '<h4>' + inline(lines[0].replace(/^#+ /, '')) + '</h4>';
      }
      if (lines.every((l) => /^> ?/.test(l))) {
        return '<div class="callout">' + inline(lines.map((l) => l.replace(/^> ?/, '')).join('<br>')) + '</div>';
      }
      if (/^\u0000\d+\u0000$/.test(b.trim())) return '<div class="display">' + b.trim() + '</div>';
      return '<p>' + inline(lines.join('\n')).replace(/\n/g, '<br>') + '</p>';
    }).join('\n');
    return out.replace(/\u0000(\d+)\u0000/g, (_, i) => esc(math[+i]));
  }
  function joinItems(lines, re) {
    const items = [];
    lines.forEach((l) => {
      if (re.test(l)) items.push(l.replace(re, ''));
      else if (items.length) items[items.length - 1] += ' ' + l.trim();
    });
    return items;
  }
  function typeset(el) {
    if (!window.renderMathInElement) return;
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '\\[', right: '\\]', display: true },
        { left: '$', right: '$', display: false },
      ],
      throwOnError: false,
      ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option'],
    });
  }

  // ---------- 공통 계산 ----------
  const STATUS = { todo: '미시작', doing: '공부 중', done: '완료' };
  const RESULT = { ok: '맞힘', partial: '부분', wrong: '틀림' };
  const DIFF = ['', '기본', '보통', '도전'];

  function lastResult(p) { const a = S.problems[p] && S.problems[p].attempts; return a && a.length ? a[a.length - 1].result : null; }
  function courseProgress(c) {
    let done = 0, doing = 0;
    c.topics.forEach((id) => {
      const st = S.topics[id] && S.topics[id].status;
      if (st === 'done') done++; else if (st === 'doing') doing++;
    });
    return { done, doing, total: c.topics.length };
  }
  function reviewQueue() {
    const q = [];
    order.forEach((tid) => {
      topic(tid).problems.forEach((_, i) => {
        const r = lastResult(pid(tid, i));
        if (r && r !== 'ok') q.push({ tid, i, r });
      });
    });
    return q;
  }
  function activeDays() {
    const set = new Set(S.log.map((e) => e.d));
    Object.keys(S.journal).forEach((d) => set.add(d));
    return set;
  }
  function streak() {
    const days = activeDays();
    let n = 0;
    const d = new Date();
    if (!days.has(today(d))) d.setDate(d.getDate() - 1); // 오늘 아직 안 했으면 어제부터 센다
    while (days.has(today(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  function stats() {
    let attempts = 0, solved = 0, ok = 0;
    Object.values(S.problems).forEach((p) => {
      if (p.attempts.length) { solved++; attempts += p.attempts.length; if (p.attempts[p.attempts.length - 1].result === 'ok') ok++; }
    });
    const done = order.filter((id) => S.topics[id] && S.topics[id].status === 'done').length;
    return { attempts, solved, ok, done };
  }
  function nextTopic() { return order.find((id) => !S.topics[id] || S.topics[id].status !== 'done'); }
  function fmtTime(t) {
    const d = new Date(t);
    return today(d) + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  function logText(e) {
    const t = topic(e.tid);
    const name = t ? t.title : e.tid;
    switch (e.type) {
      case 'visit': return '「' + name + '」 공부 시작';
      case 'status': return '「' + name + '」 상태 → ' + STATUS[e.value];
      case 'rating': return '「' + name + '」 이해도 ' + '★'.repeat(e.value);
      case 'attempt': return '「' + name + '」 문제 ' + (e.i + 1) + ' — ' + RESULT[e.value];
      case 'more': return '「' + name + '」 ' + (e.kind === 'ex' ? '풀이 예시' : '연습문제') + ' 더 보기';
      case 'journal': return '자습 일지 작성';
      default: return e.type;
    }
  }

  // ---------- 렌더링 ----------
  const app = document.getElementById('app');
  function setNav(name) {
    document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === name));
  }
  function mount(html, nav) {
    app.innerHTML = html;
    setNav(nav);
    typeset(app);
    window.scrollTo(0, 0);
  }
  function bar(done, total, doing) {
    const p = total ? (done / total) * 100 : 0;
    const q = total ? ((doing || 0) / total) * 100 : 0;
    return '<div class="bar"><span class="done" style="width:' + p + '%"></span><span class="doing" style="width:' + q + '%"></span></div>';
  }
  function topicLink(id) {
    const t = topic(id), st = (S.topics[id] && S.topics[id].status) || 'todo';
    return '<a class="topic-row st-' + st + '" href="#/topic/' + id + '"><span class="dot"></span><span class="tt">' + esc(t.title) + '</span><span class="meta">' + STATUS[st] + '</span></a>';
  }

  function viewHome() {
    const st = stats(), rq = reviewQueue().length, nx = nextTopic(), last = S.lastTopic && topic(S.lastTopic) ? S.lastTopic : null;
    let h = '<section class="hero"><h1>다시 하는 수학</h1><p>고교 수학부터 대학 수학까지. 단원마다 <b>개념 → 증명 → 풀이 예시 2개 → 연습문제</b> 순서로 공부하고, 막히면 예시·문제를 더 꺼내 봐.</p></section>';
    h += '<section class="cards">';
    h += card('완료 단원', st.done + ' / ' + order.length);
    h += card('풀어 본 문제', st.solved + '개 (시도 ' + st.attempts + '회)');
    h += card('최근 결과 맞힘', st.solved ? Math.round((st.ok / st.solved) * 100) + '%' : '—');
    h += card('연속 학습', streak() + '일');
    h += card('복습 대기', '<a href="#/review">' + rq + '문제</a>');
    h += '</section>';
    h += '<section class="panel"><h2>이어서 하기</h2><div class="continue">';
    if (last) h += '<a class="btn" href="#/topic/' + last + '">마지막으로 본 단원: ' + esc(topic(last).title) + '</a>';
    if (nx) h += '<a class="btn primary" href="#/topic/' + nx + '">다음 추천: ' + esc(topic(nx).title) + '</a>';
    else h += '<span>모든 단원을 완료했어! 복습 탭에서 틀린 문제를 다시 풀어 봐.</span>';
    h += '</div></section>';
    h += '<section class="panel"><h2>과목별 진도</h2><div class="course-grid">';
    M.courses.forEach((c) => {
      const p = courseProgress(c);
      h += '<a class="course-card" href="#/course/' + c.id + '"><span class="lv lv-' + c.level + '">' + c.level + '</span><b>' + esc(c.title) + '</b>' + bar(p.done, p.total, p.doing) + '<small>' + p.done + ' / ' + p.total + ' 완료</small></a>';
    });
    h += '</div></section>';
    h += '<section class="panel"><h2>최근 활동</h2>' + recentList(12) + '</section>';
    mount(h, 'home');
  }
  function card(label, val) { return '<div class="card"><small>' + label + '</small><b>' + val + '</b></div>'; }
  function recentList(n) {
    const items = S.log.slice(-n).reverse();
    if (!items.length) return '<p class="muted">아직 기록이 없어. 첫 단원을 열어 보자.</p>';
    return '<ul class="activity">' + items.map((e) => '<li><time>' + fmtTime(e.t) + '</time> ' + (e.tid ? '<a href="#/topic/' + e.tid + '">' + esc(logText(e)) + '</a>' : esc(logText(e))) + '</li>').join('') + '</ul>';
  }

  function viewCurriculum() {
    let h = '<h1>커리큘럼</h1><p class="muted">위에서 아래로 따라가면 고교 → 대학 순서야. 아는 단원은 건너뛰고, 기억이 흐린 단원부터 골라도 돼.</p>';
    ['고교', '대학'].forEach((lv) => {
      h += '<h2 class="lv-head">' + (lv === '고교' ? '고등학교 수학' : '대학 수학') + '</h2>';
      M.courses.filter((c) => c.level === lv).forEach((c) => {
        const p = courseProgress(c);
        h += '<section class="panel"><h3><a href="#/course/' + c.id + '">' + esc(c.title) + '</a> <small>' + p.done + '/' + p.total + '</small></h3><p class="muted">' + esc(c.desc) + '</p><div class="topic-list">' + c.topics.map(topicLink).join('') + '</div></section>';
      });
    });
    mount(h, 'curriculum');
  }

  function viewCourse(id) {
    const c = course(id);
    if (!c) return notFound();
    const p = courseProgress(c);
    let h = '<nav class="crumb"><a href="#/curriculum">커리큘럼</a> › ' + esc(c.title) + '</nav>';
    h += '<h1>' + esc(c.title) + '</h1><p>' + esc(c.desc) + '</p>' + bar(p.done, p.total, p.doing);
    h += '<div class="topic-list big">';
    c.topics.forEach((tid) => {
      const t = topic(tid);
      const tried = t.problems.filter((_, i) => lastResult(pid(tid, i))).length;
      h += topicLink(tid).replace('</a>', '') + '</a><p class="topic-sum">' + md(t.summary) + ' <span class="muted">· 증명 ' + t.proofs.length + ' · 예시 ' + t.examples.length + ' · 문제 ' + t.problems.length + ' (푼 문제 ' + tried + ')</span></p>';
    });
    h += '</div>';
    mount(h, 'curriculum');
  }

  function viewTopic(id) {
    const t = topic(id);
    if (!t) return notFound();
    const c = course(t.courseId);
    const ts = tstate(id);
    // 같은 단원은 하루에 한 번만 "공부 시작"으로 기록한다
    if (!S.log.some((e) => e.type === 'visit' && e.tid === id && e.d === today())) addLog('visit', { tid: id });
    S.lastTopic = id;
    ts.visits++;
    if (ts.status === 'todo') { ts.status = 'doing'; addLog('status', { tid: id, value: 'doing' }); }
    save();

    const idx = order.indexOf(id);
    const prev = order[idx - 1], next = order[idx + 1];
    let h = '<nav class="crumb"><a href="#/curriculum">커리큘럼</a> › <a href="#/course/' + c.id + '">' + esc(c.title) + '</a> › ' + esc(t.title) + '</nav>';
    h += '<header class="topic-head"><h1>' + esc(t.title) + '</h1><div class="summary">' + md(t.summary) + '</div>';
    h += '<div class="controls"><label>상태 <select id="status">' + Object.keys(STATUS).map((k) => '<option value="' + k + '"' + (ts.status === k ? ' selected' : '') + '>' + STATUS[k] + '</option>').join('') + '</select></label>';
    h += '<span class="rating" title="이해도 자가 평가">이해도 ' + [1, 2, 3, 4, 5].map((n) => '<button data-rate="' + n + '" class="' + (ts.rating >= n ? 'on' : '') + '">★</button>').join('') + '</span></div>';
    h += '<ol class="steps"><li><a href="#s-concept">개념</a></li><li><a href="#s-proof">증명</a></li><li><a href="#s-example">풀이 예시</a></li><li><a href="#s-problem">연습문제</a></li><li><a href="#s-note">정리 노트</a></li></ol></header>';

    h += '<section id="s-concept" class="panel"><h2><span class="num">1</span> 개념</h2>' + md(t.concept) + '</section>';

    h += '<section id="s-proof" class="panel"><h2><span class="num">2</span> 증명</h2><p class="muted">명제를 읽고 먼저 스스로 증명을 시도한 다음 펼쳐 봐.</p>';
    t.proofs.forEach((p, i) => {
      h += '<div class="box proof"><h3>정리 ' + (i + 1) + '. ' + esc(p.title) + '</h3>' + md(p.statement) + '<details><summary>증명 보기</summary><div class="sol">' + md(p.proof) + '<p class="qed">∎</p></div></details></div>';
    });
    h += '</section>';

    h += '<section id="s-example" class="panel"><h2><span class="num">3</span> 풀이 예시</h2>';
    t.examples.slice(0, ts.exShown).forEach((e, i) => {
      h += '<div class="box example"><h3>예시 ' + (i + 1) + (e.title ? '. ' + esc(e.title) : '') + '</h3>' + md(e.problem) + '<details open><summary>풀이</summary><div class="sol">' + md(e.solution) + '</div></details></div>';
    });
    const exLeft = t.examples.length - ts.exShown;
    h += exLeft > 0 ? '<button class="btn more" data-more="ex">풀이 예시 더 보기 (남은 ' + exLeft + '개)</button>' : '<p class="muted small">이 단원의 풀이 예시를 모두 봤어.</p>';
    h += '</section>';

    h += '<section id="s-problem" class="panel"><h2><span class="num">4</span> 연습문제</h2><p class="muted">풀어 본 뒤 힌트·풀이를 확인하고 스스로 채점해. 맞히지 못한 문제는 복습 탭에 모여.</p>';
    t.problems.slice(0, ts.prShown).forEach((p, i) => { h += problemBox(id, i); });
    const prLeft = t.problems.length - ts.prShown;
    h += prLeft > 0 ? '<button class="btn more" data-more="pr">문제 더 풀기 (남은 ' + prLeft + '개)</button>' : '<p class="muted small">이 단원의 문제를 모두 꺼냈어.</p>';
    h += '</section>';

    h += '<section id="s-note" class="panel"><h2><span class="num">5</span> 정리 노트</h2><p class="muted">내 말로 핵심을 정리해 둬. <code>$x^2$</code>처럼 수식도 쓸 수 있어. 자동 저장돼.</p>';
    h += '<textarea id="notes" rows="7" placeholder="예) 평균값 정리의 핵심: 롤의 정리에 보조함수를 빼서 적용한다...">' + esc(ts.notes) + '</textarea><div id="notes-preview" class="preview"></div>';
    h += '<div class="row"><button class="btn primary" id="finish">이 단원 완료로 표시</button><span id="saved" class="muted small"></span></div></section>';

    h += '<nav class="pager">' + (prev ? '<a class="btn" href="#/topic/' + prev + '">← ' + esc(topic(prev).title) + '</a>' : '<span></span>') + (next ? '<a class="btn" href="#/topic/' + next + '">' + esc(topic(next).title) + ' →</a>' : '') + '</nav>';
    mount(h, 'curriculum');
    renderNotePreview();
    bindTopic(id);
  }

  function problemBox(tid, i) {
    const p = topic(tid).problems[i];
    const ps = S.problems[pid(tid, i)] || { attempts: [], work: '' };
    const lr = ps.attempts.length ? ps.attempts[ps.attempts.length - 1].result : null;
    let h = '<div class="box problem' + (lr ? ' r-' + lr : '') + '" data-p="' + i + '">';
    h += '<h3>문제 ' + (i + 1) + (p.title ? '. ' + esc(p.title) : '') + ' <span class="diff d' + (p.difficulty || 1) + '">' + DIFF[p.difficulty || 1] + '</span>' + (p.kind ? ' <span class="kind k-' + esc(p.kind) + '">' + esc(p.kind) + '</span>' : '') + (p.source ? ' <span class="src">' + esc(p.source) + '</span>' : '') + '</h3>';
    h += md(p.problem);
    const imgs = ps.images || [];
    const tags = [ps.work ? '작성됨' : '', imgs.length ? '사진 ' + imgs.length + '장' : ''].filter(Boolean).join(' · ');
    h += '<details class="work"><summary>내 풀이 메모' + (tags ? ' (' + tags + ')' : '') + '</summary>'
      + '<textarea data-work="' + i + '" rows="5" placeholder="풀이 과정을 적어 둬. $x^2$, $$\\int_0^1 f\\,dx$$ 처럼 수식도 돼.">' + esc(ps.work) + '</textarea>'
      + '<div class="preview work-preview">' + (ps.work.trim() ? md(ps.work) : '') + '</div>'
      + '<div class="photos">' + imgs.map((id) => '<span class="ph wait"><img data-img="' + esc(id) + '" alt="풀이 사진"><button class="ph-del" data-del="' + esc(id) + '" title="사진 삭제">✕</button></span>').join('')
      + '<label class="btn ph-add">📷 사진 추가<input type="file" accept="image/*" multiple hidden data-photo="' + i + '"></label></div>'
      + '<p class="muted small ph-msg"></p></details>';
    if (p.hint) h += '<details><summary>힌트</summary><div class="sol">' + md(p.hint) + '</div></details>';
    h += '<details><summary>정답·풀이</summary><div class="sol">' + (p.answer ? '<p class="answer"><b>답:</b> ' + md(p.answer).replace(/^<p>|<\/p>$/g, '') + '</p>' : '') + md(p.solution) + '</div></details>';
    h += '<div class="grade">채점: ' + Object.keys(RESULT).map((k) => '<button data-grade="' + k + '" class="g-' + k + (lr === k ? ' on' : '') + '">' + RESULT[k] + '</button>').join('');
    if (ps.attempts.length) h += '<span class="hist">기록: ' + ps.attempts.slice(-5).map((a) => '<span class="g-' + a.result + '" title="' + fmtTime(a.t) + '">' + RESULT[a.result] + '</span>').join(' ') + '</span>';
    h += '</div></div>';
    return h;
  }

  let noteTimer = null;
  function renderNotePreview() {
    const ta = document.getElementById('notes'), pv = document.getElementById('notes-preview');
    if (!ta || !pv) return;
    pv.innerHTML = ta.value.trim() ? md(ta.value) : '';
    typeset(pv);
  }
  function bindTopic(id) {
    const t = topic(id), ts = tstate(id);
    document.getElementById('status').onchange = (e) => {
      ts.status = e.target.value; addLog('status', { tid: id, value: ts.status }); save();
    };
    document.querySelectorAll('[data-rate]').forEach((b) => {
      b.onclick = () => {
        ts.rating = +b.dataset.rate; addLog('rating', { tid: id, value: ts.rating }); save();
        document.querySelectorAll('[data-rate]').forEach((x) => x.classList.toggle('on', +x.dataset.rate <= ts.rating));
      };
    });
    document.querySelectorAll('[data-more]').forEach((b) => {
      b.onclick = () => {
        const kind = b.dataset.more;
        const y = window.scrollY;
        if (kind === 'ex') ts.exShown = Math.min(t.examples.length, ts.exShown + 1);
        else ts.prShown = Math.min(t.problems.length, ts.prShown + 1);
        addLog('more', { tid: id, kind });
        save();
        viewTopic(id);
        window.scrollTo(0, y);
      };
    });
    const notes = document.getElementById('notes');
    notes.oninput = () => {
      ts.notes = notes.value;
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => { save(); renderNotePreview(); document.getElementById('saved').textContent = '저장됨 ' + fmtTime(Date.now()).slice(11); }, 500);
    };
    document.getElementById('finish').onclick = () => {
      ts.status = 'done'; addLog('status', { tid: id, value: 'done' }); save();
      document.getElementById('status').value = 'done';
      document.getElementById('saved').textContent = '완료로 표시했어.';
    };
    bindProblems(document);
  }
  function bindProblems(root) {
    root.querySelectorAll('.problem').forEach((box) => {
      const tid = box.dataset.tid || (location.hash.match(/#\/topic\/([^/?]+)/) || [])[1];
      const i = +box.dataset.p;
      const ps = () => pstate(pid(tid, i));
      box.querySelectorAll('[data-grade]').forEach((b) => {
        b.onclick = () => {
          ps().attempts.push({ t: Date.now(), result: b.dataset.grade });
          addLog('attempt', { tid, i, value: b.dataset.grade });
          save();
          const open = [...box.querySelectorAll('details')].map((d) => d.open);
          const tmp = document.createElement('div');
          tmp.innerHTML = problemBox(tid, i);
          const nb = tmp.firstChild;
          if (box.dataset.tid) nb.dataset.tid = box.dataset.tid;
          box.replaceWith(nb);
          nb.querySelectorAll('details').forEach((d, k) => { d.open = !!open[k]; });
          typeset(nb);
          bindProblems({ querySelectorAll: () => [nb] });
        };
      });
      const ta = box.querySelector('[data-work]');
      const pv = box.querySelector('.work-preview');
      let wt = null;
      if (ta) ta.oninput = () => {
        ps().work = ta.value;
        clearTimeout(wt);
        wt = setTimeout(() => { save(); pv.innerHTML = ta.value.trim() ? md(ta.value) : ''; typeset(pv); }, 500);
      };
      const rerender = () => {
        const tmp = document.createElement('div');
        tmp.innerHTML = problemBox(tid, i);
        const nb = tmp.firstChild;
        if (box.dataset.tid) nb.dataset.tid = box.dataset.tid;
        const open = [...box.querySelectorAll('details')].map((d) => d.open);
        box.replaceWith(nb);
        nb.querySelectorAll('details').forEach((d, k) => { d.open = !!open[k]; });
        typeset(nb);
        bindProblems({ querySelectorAll: () => [nb] });
      };
      const inp = box.querySelector('[data-photo]');
      if (inp) inp.onchange = () => {
        const files = [...inp.files];
        if (!files.length) return;
        box.querySelector('.ph-msg').textContent = '사진 저장 중…';
        addImages(tid, i, files).then(rerender).catch((e) => { box.querySelector('.ph-msg').textContent = '사진 저장 실패: ' + e.message; });
      };
      box.querySelectorAll('[data-del]').forEach((b) => {
        b.onclick = (e) => {
          e.preventDefault();
          if (!confirm('이 사진을 지울까? (동기화된 다른 기기에서도 지워져)')) return;
          removeImage(tid, i, b.dataset.del).then(rerender);
        };
      });
      box.querySelectorAll('img[data-img]').forEach((im) => { im.onclick = () => { if (im.src) openLightbox(im.src); }; });
      hydrateImages(box);
    });
  }

  function viewReview() {
    const q = reviewQueue();
    let h = '<h1>복습</h1><p class="muted">마지막 채점이 "부분" 또는 "틀림"인 문제들이야. 다시 풀고 "맞힘"으로 채점하면 목록에서 빠져.</p>';
    if (!q.length) h += '<div class="panel"><p>복습할 문제가 없어. 👍</p></div>';
    q.forEach(({ tid }, k) => {
      if (k === 0 || q[k - 1].tid !== tid) h += '<h2 class="rv-head"><a href="#/topic/' + tid + '">' + esc(topic(tid).title) + '</a></h2>';
      h += problemBox(tid, q[k].i).replace('class="box problem', 'data-tid="' + tid + '" class="box problem');
    });
    const weak = order.filter((id) => S.topics[id] && S.topics[id].rating && S.topics[id].rating <= 2);
    if (weak.length) h += '<section class="panel"><h2>이해도 낮게 평가한 단원</h2><div class="topic-list">' + weak.map(topicLink).join('') + '</div></section>';
    mount(h, 'review');
    bindProblems(app);
  }

  function viewLog() {
    const d0 = today();
    const j = S.journal[d0] || { minutes: '', text: '' };
    let h = '<h1>자습 기록</h1>';
    h += '<section class="panel"><h2>오늘의 일지 <small>' + d0 + '</small></h2>';
    h += '<div class="row"><label>공부 시간(분) <input id="j-min" type="number" min="0" step="5" value="' + esc(j.minutes) + '"></label></div>';
    h += '<textarea id="j-text" rows="5" placeholder="오늘 무엇을 했고, 어디서 막혔고, 다음엔 무엇을 할지.">' + esc(j.text) + '</textarea>';
    h += '<div class="row"><button class="btn primary" id="j-save">일지 저장</button><span id="j-msg" class="muted small"></span></div></section>';
    h += '<section class="panel"><h2>최근 16주</h2>' + heatmap() + '</section>';

    const days = {};
    S.log.forEach((e) => { (days[e.d] = days[e.d] || []).push(e); });
    Object.keys(S.journal).forEach((d) => { days[d] = days[d] || []; });
    const keys = Object.keys(days).sort().reverse();
    h += '<section class="panel"><h2>날짜별 기록</h2>';
    if (!keys.length) h += '<p class="muted">아직 기록이 없어.</p>';
    keys.slice(0, 60).forEach((d) => {
      const jj = S.journal[d];
      const ev = days[d].filter((e) => e.type !== 'journal');
      const attempts = ev.filter((e) => e.type === 'attempt');
      const okN = attempts.filter((e) => e.value === 'ok').length;
      const topicsTouched = [...new Set(ev.map((e) => e.tid).filter(Boolean))];
      h += '<div class="day"><h3>' + d + (jj && jj.minutes ? ' <small>· ' + esc(jj.minutes) + '분</small>' : '') + ' <small>· 단원 ' + topicsTouched.length + ' · 문제 ' + attempts.length + '회 (맞힘 ' + okN + ')</small></h3>';
      if (jj && jj.text) h += '<div class="journal">' + md(jj.text) + '</div>';
      if (topicsTouched.length) h += '<p class="small">' + topicsTouched.map((id) => '<a href="#/topic/' + id + '">' + esc(topic(id) ? topic(id).title : id) + '</a>').join(' · ') + '</p>';
      h += '</div>';
    });
    h += '</section>';
    mount(h, 'log');
    document.getElementById('j-save').onclick = () => {
      const had = !!S.journal[d0];
      S.journal[d0] = { minutes: document.getElementById('j-min').value, text: document.getElementById('j-text').value };
      if (!had) addLog('journal', {});
      save();
      viewLog();
      document.getElementById('j-msg').textContent = '저장했어.';
    };
  }
  function heatmap() {
    const count = {};
    S.log.forEach((e) => { count[e.d] = (count[e.d] || 0) + 1; });
    Object.keys(S.journal).forEach((d) => { count[d] = (count[d] || 0) + 1; });
    const end = new Date();
    const start = new Date(end);
    start.setDate(start.getDate() - (7 * 16 - 1) - start.getDay());
    let h = '<div class="heat">';
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const k = today(d), n = count[k] || 0;
      const lv = n === 0 ? 0 : n < 3 ? 1 : n < 8 ? 2 : n < 15 ? 3 : 4;
      h += '<span class="h' + lv + '" title="' + k + ': 활동 ' + n + '"></span>';
    }
    return h + '</div><p class="muted small">진할수록 그날 활동(단원 열람·채점·일지)이 많았던 날. 연속 학습 ' + streak() + '일.</p>';
  }

  function viewSettings() {
    let h = '<h1>동기화와 백업</h1>';
    h += '<section class="panel"><h2>기기 간 동기화 (GitHub Gist)</h2>'
      + '<p>기록을 네 GitHub 계정의 <b>비공개 Gist</b>에 저장해서 폰·PC 어디서든 이어서 공부할 수 있어. 기록이 바뀌면 몇 초 뒤 자동으로 올라가고, 앱을 열 때 최신 기록을 받아 와서 합쳐.</p>'
      + '<ol class="small"><li>GitHub → Settings → Developer settings → Personal access tokens → <b>Fine-grained tokens</b> → Generate new token</li>'
      + '<li>Repository access는 <b>Public repositories</b>(저장소 권한 없음)로 두고, <b>Account permissions → Gists: Read and write</b>만 켠다. (Classic 토큰이면 <code>gist</code> 범위 하나만)</li>'
      + '<li>만든 토큰을 아래에 붙여 넣고 연결. 다른 기기에서도 같은 토큰(또는 새 토큰)으로 연결하면 같은 Gist를 찾아 쓴다.</li></ol>'
      + (SY.token
        ? '<p>연결됨: 토큰 <code>…' + esc(SY.token.slice(-4)) + '</code>' + (SY.gistId ? ' · Gist <a href="https://gist.github.com/' + esc(SY.gistId) + '" target="_blank" rel="noopener">' + esc(SY.gistId.slice(0, 8)) + '…</a>' : '') + '</p>'
          + '<p><button class="btn primary" id="sy-now">지금 동기화</button> <button class="btn" id="sy-off">연결 해제</button></p>'
        : '<p><input type="password" id="sy-token" placeholder="github_pat_… 또는 ghp_…" autocomplete="off" style="width:100%;max-width:28em"> <button class="btn primary" id="sy-save">연결</button></p>')
      + '<p id="sy-msg" class="muted small"></p>'
      + '<p class="muted small">토큰은 이 브라우저에만 저장되고 백업 파일에는 들어가지 않아. 같은 github.io 주소의 다른 페이지도 이 저장소를 읽을 수 있으니, 꼭 Gist 권한만 있는 토큰을 써.</p></section>';
    h += '<section class="panel"><h2>내보내기</h2><p>모든 기록(진도, 채점, 풀이 메모·사진, 노트, 일지)을 JSON 파일로 내려받아.</p><button class="btn primary" id="export">백업 파일 받기</button></section>';
    h += '<section class="panel"><h2>가져오기</h2><p>백업 파일을 불러오면 지금 기록을 <b>덮어써</b>.</p><input type="file" id="import" accept="application/json,.json"><p id="imp-msg" class="muted small"></p></section>';
    h += '<section class="panel danger"><h2>초기화</h2><p>이 브라우저의 기록을 모두 지워. 되돌릴 수 없어.</p><button class="btn" id="reset">모든 기록 지우기</button></section>';
    mount(h, 'settings');
    setSync(syncMsg || (SY.last ? '마지막 동기화 ' + fmtTime(SY.last) : ''), syncErr);
    const bySave = document.getElementById('sy-save');
    if (bySave) bySave.onclick = () => {
      const tok = document.getElementById('sy-token').value.trim();
      if (!tok) return;
      SY = { token: tok }; saveSync();
      viewSettings();
      syncNow({ rerender: false }).then(() => { if (location.hash === '#/settings') viewSettings(); });
    };
    const byNow = document.getElementById('sy-now');
    if (byNow) byNow.onclick = () => syncNow({ rerender: false });
    const byOff = document.getElementById('sy-off');
    if (byOff) byOff.onclick = () => {
      if (!confirm('이 기기의 동기화 연결을 해제할까? (기록과 Gist는 그대로 남아)')) return;
      SY = {}; saveSync(); setSync(''); viewSettings();
    };
    document.getElementById('export').onclick = async () => {
      const images = {};
      const ids = allImageIds();
      (await imgAll().catch(() => [])).forEach((r) => { if (ids.has(r.id)) images[r.id] = r.data; });
      const blob = new Blob([JSON.stringify(Object.assign({}, S, { images }), null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'math-again-backup-' + today() + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    document.getElementById('import').onchange = (e) => {
      const f = e.target.files[0];
      if (!f) return;
      f.text().then(async (txt) => {
        try {
          const data = JSON.parse(txt);
          if (!data || typeof data !== 'object' || !data.topics) throw new Error('형식이 맞지 않아');
          const images = data.images || {};
          delete data.images;
          S = Object.assign(blank(), data);
          for (const id of Object.keys(images)) {
            const old = await imgGet(id).catch(() => null);
            await imgPut({ id, data: images[id], up: !!(old && old.up), t: Date.now() });
          }
          save();
          syncNow({ force: true });
          document.getElementById('imp-msg').textContent = '불러왔어.';
        } catch (err) {
          document.getElementById('imp-msg').textContent = '불러오기 실패: ' + err.message;
        }
      });
    };
    document.getElementById('reset').onclick = () => {
      if (confirm('정말 모든 기록을 지울까?')) { imgClear().catch(() => {}); S = blank(); save(); syncNow({ force: true }); viewHome(); location.hash = '#/'; }
    };
  }

  function notFound() { mount('<h1>찾을 수 없어</h1><p><a href="#/">대시보드로</a></p>', ''); }

  function route() {
    const h = location.hash.replace(/^#/, '');
    if (/^s-/.test(h)) return; // 단원 내 앵커 이동
    const parts = h.split('/').filter(Boolean);
    if (!parts.length) return viewHome();
    switch (parts[0]) {
      case 'curriculum': return viewCurriculum();
      case 'course': return viewCourse(decodeURIComponent(parts[1] || ''));
      case 'topic': return viewTopic(decodeURIComponent(parts[1] || ''));
      case 'review': return viewReview();
      case 'log': return viewLog();
      case 'settings': return viewSettings();
      default: return notFound();
    }
  }
  // 단원 안의 단계 링크(#s-...)는 라우팅 대신 스크롤
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#s-"]');
    if (!a) return;
    e.preventDefault();
    const el = document.getElementById(a.getAttribute('href').slice(1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  window.addEventListener('hashchange', route);
  // 상단 막대의 동기화 상태 점
  const topbarEl = document.querySelector('.topbar');
  if (topbarEl) {
    const dot = document.createElement('a');
    dot.id = 'sync-dot'; dot.href = '#/settings'; dot.className = 'sync-dot'; dot.hidden = !SY.token;
    topbarEl.appendChild(dot);
  }
  route();
  if (SY.token) syncNow({ rerender: true });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && pushTimer) syncNow();
    else if (document.visibilityState === 'visible' && SY.token && Date.now() - (SY.last || 0) > 60000) syncNow({ rerender: true });
  });
})();
