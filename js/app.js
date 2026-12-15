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
    if (dot) { dot.className = 'sync-dot ' + (err ? 'err' : syncing ? 'busy' : 'ok'); dot.title = msg; dot.hidden = !syncOn(); }
    const m = document.getElementById('sy-msg');
    if (m) { m.textContent = msg; m.classList.toggle('bad', !!err); }
  }
  function schedulePush() {
    if (!syncOn()) return;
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
    });
    const seenLog = new Set();
    out.log = (older.log || []).concat(newer.log || []).filter((e) => {
      const key = e.t + '|' + e.type + '|' + (e.tid || '') + '|' + (e.i == null ? '' : e.i);
      if (seenLog.has(key)) return false; seenLog.add(key); return true;
    }).sort((p, q) => p.t - q.t).slice(-5000);
    out.journal = Object.assign({}, older.journal, newer.journal);
    out.updatedAt = Math.max(a.updatedAt || 0, b.updatedAt || 0);
    return out;
  }
  // ---------- 동기화 대상(백엔드) ----------
  // 각 백엔드는 read() → {data, raw} 또는 null, write(content)를 가진다. 켜진 백엔드마다 읽고 합친 뒤 달라졌으면 쓴다.
  const gistBackend = {
    name: 'Gist',
    on: () => !!SY.token,
    async read() {
      if (!SY.gistId) { SY.gistId = await findGist(); saveSync(); }
      if (!SY.gistId) return null;
      const data = await readGist(SY.gistId);
      return data ? { data, raw: JSON.stringify(data) } : null;
    },
    async write(content) {
      const body = { files: { [GIST_FILE]: { content } } };
      if (!SY.gistId) {
        const g = await gh('/gists', { method: 'POST', body: JSON.stringify(Object.assign({ description: 'Math Again 자습 기록 (자동 동기화)', public: false }, body)) });
        SY.gistId = g.id; saveSync();
      } else await gh('/gists/' + SY.gistId, { method: 'PATCH', body: JSON.stringify(body) });
    },
  };

  // ---------- 계정 로그인 (Firebase 구글 로그인 + Firestore) ----------
  // js/firebase-config.js에 설정이 있을 때만 켜진다. 기록은 Firestore의 users/{uid} 문서(data 필드, JSON 문자열)에 저장한다.
  // Firestore SDK 대신 REST API를 쓴다(인증 토큰만 있으면 되고 SDK가 600KB라서).
  // 설정 화면에서 붙여 넣은 설정(이 브라우저 전용)도 받는다. 파일 설정이 있으면 그쪽이 우선.
  const FB_LOCAL_KEY = 'mathAgain.fbcfg';
  const FB_LOCAL = (() => { try { return JSON.parse(localStorage.getItem(FB_LOCAL_KEY)); } catch (e) { return null; } })();
  const FB_CFG = window.FIREBASE_CONFIG || FB_LOCAL || null;
  // firebaseConfig 붙여넣기 해석: JSON이든 JS 객체 리터럴이든 key: "value" 쌍만 뽑는다.
  function parseFbConfig(txt) {
    const o = {};
    txt.replace(/["']?(\w+)["']?\s*:\s*["']([^"']*)["']/g, (_, k, v) => { o[k] = v; });
    if (!o.apiKey || !o.projectId || !o.authDomain) throw new Error('apiKey, authDomain, projectId가 보이지 않아. firebaseConfig 블록 전체를 붙여 줘');
    return o;
  }
  // 보안 규칙: 허용한 구글 계정만, 자기 문서만 읽고 쓴다. 허용 목록은 저장소가 아니라 Firebase 콘솔의 규칙에만 들어간다.
  const FB_ALLOW_KEY = 'mathAgain.fballow';
  const parseEmails = (t) => (String(t || '').match(/[^\s,;'"\[\]]+@[^\s,;'"\[\]]+/g) || []).map((e) => e.toLowerCase());
  const fbRules = (emails) => `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth != null
        && request.auth.uid == uid
        && request.auth.token.email_verified == true
        && request.auth.token.email in [${(emails.length ? emails : ['내-메일@gmail.com']).map((e) => "'" + e + "'").join(', ')}];
    }
  }
}`;
  // 연동 안내: 콘솔 메뉴 이름은 자주 바뀌므로 프로젝트 ID로 만든 바로가기 주소를 쓴다.
  const FB_PID_KEY = 'mathAgain.fbpid';
  const FB_CON = 'https://console.firebase.google.com';
  const fbPid = () => (FB_CFG && FB_CFG.projectId) || localStorage.getItem(FB_PID_KEY) || '';
  const fbLink = (pid, path) => pid ? FB_CON + '/project/' + encodeURIComponent(pid) + '/' + path : FB_CON;
  function fbGuide() {
    const host = /^https?:$/.test(location.protocol) && location.hostname ? location.hostname : '<사용자명>.github.io';
    const copy = (txt) => '<button class="btn copy" data-copy="' + esc(txt) + '">복사</button>';
    const pid = fbPid();
    const allow = parseEmails(localStorage.getItem(FB_ALLOW_KEY));
    const go = (path, label) => '<a class="btn go" data-fbpath="' + path + '" href="' + esc(fbLink(pid, path)) + '" target="_blank" rel="noopener">' + label + ' ↗</a>';
    return '<div class="guide-tip small"><b>폰에서 할 때:</b> 콘솔 메뉴는 왼쪽 위 ☰ 안에 숨어 있고, 메뉴 이름도 자주 바뀌어. 그래서 아래 단계마다 <b>바로가기 버튼</b>을 달아 뒀어. 그래도 화면이 불편하면 크롬 메뉴(⋮) → <b>데스크톱 사이트</b>를 켜.</div>'
      + '<ol class="guide">'
      + '<li><b>프로젝트 만들기</b> — <a href="' + FB_CON + '" target="_blank" rel="noopener">Firebase 콘솔</a>에서 <b>프로젝트 추가</b>(새 프로젝트 만들기). 이름은 아무거나, Google Analytics는 꺼도 돼. 무료(Spark) 요금제로 충분하고 결제 수단 등록도 필요 없어.</li>'
      + '<li><b>프로젝트 ID 적기</b> — 프로젝트를 열면 주소창이 <code>console.firebase.google.com/project/<b>여기가-ID</b>/overview</code> 모양이야. 그 부분을 아래에 넣으면 다음 단계 버튼들이 네 프로젝트로 바로 연결돼.'
      + '<p><input id="fb-pid" value="' + esc(pid) + '" placeholder="예: math-again-1a2b3" autocomplete="off" spellcheck="false"' + (FB_CFG ? ' disabled' : '') + '> <span id="fb-pid-msg" class="muted small">' + (pid ? '' : '입력하기 전에는 버튼이 콘솔 첫 화면으로 가.') + '</span></p></li>'
      + '<li><b>구글 로그인 켜기</b> ' + go('authentication/providers', '로그인 방법 열기') + '<br>처음이면 <b>시작하기</b>를 먼저 눌러. <b>로그인 방법(Sign-in method)</b> 탭 → 제공업체 목록에서 <b>Google</b> → <b>사용 설정</b> 스위치 켜기 → <b>프로젝트 지원 이메일</b>에서 네 메일 선택 → <b>저장</b>. 목록에 Google이 "사용 설정됨"으로 보이면 끝.</li>'
      + '<li><b>이 사이트 주소 허용하기</b> ' + go('authentication/settings', '인증 설정 열기') + '<br><b>설정(Settings)</b> 탭 → <b>승인된 도메인(Authorized domains)</b> → <b>도메인 추가</b> → <code>' + esc(host) + '</code> ' + copy(host) + ' 입력 → 추가. <span class="muted">(<code>https://</code>나 <code>/math_again</code>은 빼고 도메인만.)</span></li>'
      + '<li><b>데이터베이스 만들기</b> ' + go('firestore', 'Firestore 열기') + '<br><b>데이터베이스 만들기</b> → 에디션을 물으면 <b>Standard</b> → 데이터베이스 ID는 <code>(default)</code> 그대로 → 위치 <code>asia-northeast3 (Seoul)</code> (나중에 못 바꿔) → <b>프로덕션 모드</b>로 시작 → 만들기. 1분쯤 걸려.</li>'
      + '<li><b>보안 규칙 넣기 (허용한 계정만)</b> — 사이트 주소는 공개라서 누구나 구글 로그인 버튼을 누를 수는 있어. 그래도 이 규칙이 있으면 <b>아래 목록의 계정만</b> 기록을 저장할 수 있고, 각자 <b>자기 기록만</b> 읽고 써. 다른 사람은 로그인해도 아무것도 저장·조회하지 못해.'
        + '<p>기록을 저장할 구글 계정 (여러 개면 쉼표로):<br><input id="fb-allow" value="' + esc(allow.join(', ')) + '" placeholder="내-메일@gmail.com, 가족@gmail.com" autocomplete="off" spellcheck="false"></p>'
        + '<p class="muted small">이 칸의 메일은 이 브라우저에만 남고 저장소에는 올라가지 않아. 규칙을 만드는 데만 써.</p>'
        + 'Firestore 화면의 <b>규칙(Rules)</b> 탭 → 내용을 전부 지우고 아래를 붙여 넣은 뒤 <b>게시(Publish)</b>. ' + copy(fbRules(allow)) + '<pre class="code" id="fb-rules">' + esc(fbRules(allow)) + '</pre>'
        + '<p class="muted small">나중에 사람을 추가하거나 빼려면 목록만 고쳐서 다시 게시하면 돼.</p></li>'
      + '<li><b>웹 앱 등록하고 설정값 받기</b> ' + go('settings/general', '프로젝트 설정 열기') + '<br>아래쪽 <b>내 앱</b> → 웹 아이콘 <code>&lt;/&gt;</code> → 앱 닉네임 아무거나 → <b>Firebase 호스팅은 체크하지 마</b> → <b>앱 등록</b>. 화면에 나오는 <code>const firebaseConfig = { … };</code> 블록을 복사해서 아래 칸에 붙여 넣어. 이미 등록했다면 같은 화면 "내 앱"에서 <b>SDK 설정 및 구성 → 구성(Config)</b>을 고르면 다시 볼 수 있어.</li>'
      + '</ol>'
      + '<details class="small trouble"><summary>안 될 때 확인할 것</summary><ul>'
      + '<li><b>"승인 도메인에 없어"</b> — 4단계 도메인이 지금 주소창의 도메인과 정확히 같은지 확인.</li>'
      + '<li><b>"이 로그인 방식이 꺼져 있어"</b> — 3단계에서 Google을 사용 설정하고 <b>저장</b>까지 눌렀는지.</li>'
      + '<li><b>로그인 창이 안 뜸</b> — 팝업이 막히면 페이지 전체가 구글 로그인으로 넘어갔다가 돌아와. 돌아온 뒤 몇 초 기다려 봐. 앱 속 브라우저(카톡 링크 등)에서는 구글이 로그인을 막으니 크롬·사파리로 열어.</li>'
      + '<li><b>"데이터베이스를 아직 안 만들었어"</b> — 5단계. 만든 직후라면 1~2분 뒤 다시.</li>'
      + '<li><b>"이 계정은 기록 저장이 허용되지 않았어"</b> — 6단계 목록에 그 계정 메일이 있는지, 규칙을 <b>게시</b>했는지. 반영엔 1분쯤 걸려.</li>'
      + '<li><b>파일로 연 페이지</b>(<code>file://</code>)에서는 로그인이 안 돼. GitHub Pages 주소로 열어.</li>'
      + '<li>설정을 잘못 붙여 넣었으면 "연동 방법 다시 보기"의 <b>이 브라우저 설정 지우기</b>로 지우고 다시.</li>'
      + '</ul></details>';
  }
  let fbUser = null, fbReady = false, fbErr = '';
  const fbDoc = () => 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(FB_CFG.projectId) + '/databases/(default)/documents/users/' + encodeURIComponent(fbUser.uid);
  async function fs(url, opts) {
    const tok = await fbUser.getIdToken();
    const r = await fetch(url, Object.assign({}, opts, { headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' } }));
    if (r.status === 404) {
      // 문서가 없는 것(정상)과 데이터베이스 자체가 없는 것을 구분한다
      const t = await r.text();
      if (/database[\s\S]*does not exist/i.test(t)) throw new Error('Firestore 데이터베이스를 아직 안 만들었어 (연동 방법 5단계)');
      return null;
    }
    if (!r.ok) {
      if (r.status === 403) throw new Error('이 계정은 기록 저장이 허용되지 않았어 (Firestore 보안 규칙의 허용 목록 확인) · 403');
      throw new Error('Firestore 응답 ' + r.status);
    }
    return r.json();
  }
  const fbBackend = {
    name: '계정',
    on: () => !!fbUser,
    async read() {
      const d = await fs(fbDoc());
      const raw = d && d.fields && d.fields.data && d.fields.data.stringValue;
      return raw ? { data: JSON.parse(raw), raw } : null;
    },
    async write(content) {
      await fs(fbDoc() + '?updateMask.fieldPaths=data&updateMask.fieldPaths=updatedAt', {
        method: 'PATCH',
        body: JSON.stringify({ fields: { data: { stringValue: content }, updatedAt: { integerValue: String(S.updatedAt || 0) } } }),
      });
    },
  };
  const BACKENDS = [fbBackend, gistBackend];
  const syncOn = () => BACKENDS.some((b) => b.on());

  function loadScript(src) {
    return new Promise((res, rej) => {
      const el = document.createElement('script');
      el.src = src; el.onload = res; el.onerror = () => rej(new Error(src + ' 로드 실패'));
      document.head.appendChild(el);
    });
  }
  function fbMessage(e) {
    const c = (e && e.code) || '';
    if (c === 'auth/unauthorized-domain') return '이 주소가 Firebase 승인 도메인에 없어 (Authentication → Settings → Authorized domains)';
    if (c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request') return '로그인을 취소했어';
    if (c === 'auth/operation-not-supported-in-this-environment') return '파일로 연 페이지에서는 로그인할 수 없어. 웹 주소(https)로 열어 줘';
    if (c === 'auth/operation-not-allowed') return '이 로그인 방식이 꺼져 있어. Authentication → 로그인 방법에서 Google을 사용 설정하고 저장해 줘';
    if (c === 'auth/network-request-failed') return '네트워크 오류로 로그인하지 못했어. 연결을 확인하고 다시 시도해 줘';
    if (c === 'auth/configuration-not-found' || c === 'auth/invalid-api-key') return 'Firebase 설정값이 맞지 않거나 Authentication을 아직 시작하지 않았어. 연동 방법 3·7단계를 확인해 줘';
    return (e && e.message) || String(e);
  }
  function hasRecord() { return Object.keys(S.problems).length > 0 || Object.keys(S.topics).length > 0 || Object.keys(S.journal).length > 0; }
  async function fbInit() {
    if (!FB_CFG) return;
    try {
      if (!window.firebase) {
        await loadScript('vendor/firebase/firebase-app-compat.js');
        await loadScript('vendor/firebase/firebase-auth-compat.js');
      }
      if (!firebase.apps.length) firebase.initializeApp(FB_CFG);
      firebase.auth().getRedirectResult().catch((e) => { fbErr = fbMessage(e); refreshAccount(); });
      firebase.auth().onAuthStateChanged((u) => {
        fbReady = true;
        if (u && (!fbUser || fbUser.uid !== u.uid)) {
          // 이 브라우저를 다른 계정이 쓰던 흔적이면 그 기록은 버린다. 로그인 전 기록이면 합칠지 묻는다.
          if (SY.fbUid && SY.fbUid !== u.uid) { S = blank(); persist(); }
          else if (!SY.fbUid && hasRecord() && !confirm('이 브라우저에 있던 기록을 이 계정(' + (u.email || '구글 계정') + ')에 합칠까?\n취소하면 이 브라우저 기록은 지우고 계정 기록만 불러와.')) { S = blank(); persist(); }
          SY.fbUid = u.uid; saveSync();
          fbUser = u; fbErr = '';
          refreshAccount();
          syncNow({ rerender: true });
        } else if (!u) { fbUser = null; refreshAccount(); }
      });
    } catch (e) { fbErr = fbMessage(e); fbReady = true; refreshAccount(); }
  }
  async function fbLogin() {
    const auth = firebase.auth(), prov = new firebase.auth.GoogleAuthProvider();
    try { await auth.signInWithPopup(prov); }
    catch (e) {
      if (e && e.code === 'auth/popup-blocked') return auth.signInWithRedirect(prov);
      fbErr = fbMessage(e); refreshAccount();
    }
  }
  async function fbLogout() {
    if (!confirm('로그아웃하면 이 브라우저의 기록도 지워 (계정에는 그대로 남아 있어). 계속할까?')) return;
    if (pushTimer || syncing) await syncNow();
    await firebase.auth().signOut();
    fbUser = null; delete SY.fbUid; saveSync();
    S = blank(); persist();
    setSync('');
    refreshAccount(); route();
  }
  // 상단 계정 버튼과 설정 화면 갱신
  function refreshAccount() {
    const el = document.getElementById('acct');
    if (el) {
      el.hidden = !FB_CFG || !fbReady;
      el.textContent = fbUser ? (fbUser.displayName || fbUser.email || '내 계정').split(' ')[0] : '로그인';
      el.title = fbUser ? (fbUser.email || '') + ' · 동기화·계정 설정' : '구글 계정으로 로그인하면 진행 기록이 계정에 저장돼';
    }
    setSync(syncMsg, syncErr);
    if (location.hash === '#/settings') viewSettings();
  }

  // opts.force: 원격을 읽지 않고 이 기기 기록으로 덮어쓴다(가져오기·초기화 뒤). opts.rerender: 바뀌면 화면 갱신.
  async function syncNow(opts) {
    opts = opts || {};
    const list = BACKENDS.filter((b) => b.on());
    if (!list.length) return;
    if (syncing) { again = true; return; }
    clearTimeout(pushTimer); pushTimer = null;
    syncing = true; setSync('동기화 중…');
    let changed = false;
    const errs = [];
    try {
      for (const be of list) {
        try {
          let raw = null;
          if (!opts.force) {
            const r = await be.read();
            if (r && r.data && r.data.topics) {
              raw = r.raw;
              const before = JSON.stringify(S);
              S = merge(S, r.data);
              persist();
              if (JSON.stringify(S) !== before) changed = true;
            }
          }
          const content = JSON.stringify(S);
          if (content !== raw) await be.write(content);
        } catch (e) { errs.push(be.name + ': ' + e.message); }
      }
      // 두 번째 백엔드에서 새로 받아 합친 내용은 첫 번째에도 올려야 한다
      if (changed && list.length > 1) again = true;
      syncing = false;
      if (errs.length) setSync('동기화 실패 · ' + errs.join(' / '), true);
      else { SY.last = Date.now(); saveSync(); setSync('동기화됨 ' + fmtTime(SY.last)); }
      const typing = document.activeElement && /TEXTAREA|INPUT/.test(document.activeElement.tagName);
      if (changed && opts.rerender && !typing) route();
    } finally {
      syncing = false;
      if (again) { again = false; schedulePush(); }
    }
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

    h += '<section id="s-concept" class="panel"><h2><span class="num">1</span> 개념</h2>'
      + (t.easy ? '<div class="box easy"><h3>쉽게 말하면</h3>' + md(t.easy) + '</div>' : '')
      + md(t.concept) + '</section>';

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
    h += prLeft > 0 ? '<button class="btn more" data-more="pr">문제 ' + Math.min(2, prLeft) + '개 더 풀기 (남은 ' + prLeft + '개)</button>' : '<p class="muted small">이 단원의 문제를 모두 꺼냈어.</p>';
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
    h += '<details class="work"><summary>내 풀이 메모' + (ps.work ? ' (작성됨)' : '') + '</summary>'
      + '<textarea data-work="' + i + '" rows="5" placeholder="풀이 과정을 적어 둬. $x^2$, $$\\int_0^1 f\\,dx$$ 처럼 수식도 돼.">' + esc(ps.work) + '</textarea>'
      + '<div class="preview work-preview">' + (ps.work.trim() ? md(ps.work) : '') + '</div>'
      + '</details>';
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
        else ts.prShown = Math.min(t.problems.length, ts.prShown + 2);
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
    let h = '<h1>계정·동기화·백업</h1><p id="sy-msg" class="muted small"></p>';
    if (!FB_CFG) {
      h += '<section class="panel"><h2>구글 로그인 연동하기</h2>'
        + '<p>한 번만 설정하면 상단에 <b>로그인</b> 버튼이 생기고, 각자 구글 계정으로 로그인해서 자기 진행 기록을 따로 저장할 수 있어. 10분 정도 걸려.</p>'
        + fbGuide()
        + '<textarea id="fb-cfg" rows="8" placeholder="const firebaseConfig = {\n  apiKey: &quot;…&quot;,\n  authDomain: &quot;….firebaseapp.com&quot;,\n  projectId: &quot;…&quot;,\n  …\n};"></textarea>'
        + '<p><button class="btn primary" id="fb-cfg-save">이 설정으로 연결</button></p><p id="fb-cfg-msg" class="small"></p>'
        + '<p class="muted small">여기 붙여 넣은 설정은 <b>이 브라우저에만</b> 적용돼. 모든 기기와 다른 사람에게 적용하려면 같은 블록을 저장소의 <code>js/firebase-config.js</code>에 넣어 커밋해야 해 (설정값은 공개돼도 괜찮은 식별자야. 접근 제한은 6단계 규칙이 맡아).</p>'
        + '</section>';
    }
    if (FB_CFG) {
      h += '<section class="panel"><h2>계정 (구글 로그인)</h2>';
      if (fbUser) h += '<p>로그인됨: <b>' + esc(fbUser.displayName || '') + '</b> <span class="muted">' + esc(fbUser.email || '') + '</span></p>'
        + '<p>진도·채점·풀이 메모·노트·일지가 이 계정에 저장돼. 다른 기기에서 같은 계정으로 로그인하면 그대로 이어져.</p>'
        + '<p><button class="btn primary" id="fb-now">지금 동기화</button> <button class="btn" id="fb-out">로그아웃</button></p>';
      else h += '<p>구글 계정으로 로그인하면 진행 기록이 계정에 저장돼서 폰·PC 어디서든 이어서 공부할 수 있어. 사람마다 자기 계정에 따로 저장돼.</p>'
        + '<p><button class="btn primary" id="fb-in"' + (fbReady ? '' : ' disabled') + '>Google로 로그인</button></p>';
      if (fbErr) h += '<p class="small bad-text">' + esc(fbErr) + '</p>';
      h += '<details class="small"><summary>연동 방법 다시 보기</summary>' + fbGuide()
        + (FB_LOCAL && !window.FIREBASE_CONFIG ? '<p>지금은 이 브라우저에 붙여 넣은 설정(프로젝트 <code>' + esc(FB_CFG.projectId) + '</code>)을 쓰고 있어. 모두에게 적용하려면 <code>js/firebase-config.js</code>에 넣어 커밋해. <button class="btn" id="fb-cfg-clear">이 브라우저 설정 지우기</button></p>' : '')
        + '</details>';
      h += '</section>';
    }
    h += '<details class="panel adv"' + (SY.token ? ' open' : '') + '><summary><h2>' + (FB_CFG ? '고급: ' : '') + '기기 간 동기화 (GitHub Gist)</h2></summary>'
      + '<p>기록을 네 GitHub 계정의 <b>비공개 Gist</b>에 저장해서 폰·PC 어디서든 이어서 공부할 수 있어. 기록이 바뀌면 몇 초 뒤 자동으로 올라가고, 앱을 열 때 최신 기록을 받아 와서 합쳐.</p>'
      + '<ol class="small"><li>GitHub → Settings → Developer settings → Personal access tokens → <b>Fine-grained tokens</b> → Generate new token</li>'
      + '<li>Repository access는 <b>Public repositories</b>(저장소 권한 없음)로 두고, <b>Account permissions → Gists: Read and write</b>만 켠다. (Classic 토큰이면 <code>gist</code> 범위 하나만)</li>'
      + '<li>만든 토큰을 아래에 붙여 넣고 연결. 다른 기기에서도 같은 토큰(또는 새 토큰)으로 연결하면 같은 Gist를 찾아 쓴다.</li></ol>'
      + (SY.token
        ? '<p>연결됨: 토큰 <code>…' + esc(SY.token.slice(-4)) + '</code>' + (SY.gistId ? ' · Gist <a href="https://gist.github.com/' + esc(SY.gistId) + '" target="_blank" rel="noopener">' + esc(SY.gistId.slice(0, 8)) + '…</a>' : '') + '</p>'
          + '<p><button class="btn primary" id="sy-now">지금 동기화</button> <button class="btn" id="sy-off">연결 해제</button></p>'
        : '<p><input type="password" id="sy-token" placeholder="github_pat_… 또는 ghp_…" autocomplete="off" style="width:100%;max-width:28em"> <button class="btn primary" id="sy-save">연결</button></p>')
      + '<p class="muted small">토큰은 이 브라우저에만 저장되고 백업 파일에는 들어가지 않아. 같은 github.io 주소의 다른 페이지도 이 저장소를 읽을 수 있으니, 꼭 Gist 권한만 있는 토큰을 써.</p></details>';
    h += '<section class="panel"><h2>내보내기</h2><p>모든 기록(진도, 채점, 풀이 메모, 노트, 일지)을 JSON 파일로 내려받아.</p><button class="btn primary" id="export">백업 파일 받기</button></section>';
    h += '<section class="panel"><h2>가져오기</h2><p>백업 파일을 불러오면 지금 기록을 <b>덮어써</b>.</p><input type="file" id="import" accept="application/json,.json"><p id="imp-msg" class="muted small"></p></section>';
    h += '<section class="panel danger"><h2>초기화</h2><p>이 브라우저의 기록을 모두 지워. 되돌릴 수 없어.</p><button class="btn" id="reset">모든 기록 지우기</button></section>';
    mount(h, 'settings');
    setSync(syncMsg || (SY.last ? '마지막 동기화 ' + fmtTime(SY.last) : ''), syncErr);
    app.querySelectorAll('[data-copy]').forEach((b) => {
      b.onclick = () => {
        const done = () => { b.textContent = '복사됨'; setTimeout(() => { b.textContent = '복사'; }, 1500); };
        if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, () => { b.textContent = '직접 선택해 복사해 줘'; });
        else b.textContent = '직접 선택해 복사해 줘';
      };
    });
    const allowIn = document.getElementById('fb-allow');
    if (allowIn) allowIn.oninput = () => {
      const em = parseEmails(allowIn.value);
      if (em.length) localStorage.setItem(FB_ALLOW_KEY, em.join(',')); else localStorage.removeItem(FB_ALLOW_KEY);
      const r = fbRules(em);
      document.getElementById('fb-rules').textContent = r;
      const btn = document.getElementById('fb-rules').previousElementSibling;
      if (btn && btn.dataset.copy !== undefined) btn.dataset.copy = r;
    };
    const pidIn = document.getElementById('fb-pid');
    if (pidIn) pidIn.oninput = () => {
      // 주소 전체를 붙여 넣어도 ID만 뽑는다
      const m = pidIn.value.match(/project\/([a-z0-9-]+)/i);
      const pid = (m ? m[1] : pidIn.value).trim();
      if (pid) localStorage.setItem(FB_PID_KEY, pid); else localStorage.removeItem(FB_PID_KEY);
      app.querySelectorAll('[data-fbpath]').forEach((a) => { a.href = fbLink(pid, a.dataset.fbpath); });
      document.getElementById('fb-pid-msg').textContent = pid ? '버튼이 프로젝트 ' + pid + '(으)로 연결돼.' : '입력하기 전에는 버튼이 콘솔 첫 화면으로 가.';
    };
    const cfgSave = document.getElementById('fb-cfg-save');
    if (cfgSave) cfgSave.onclick = () => {
      const msg = document.getElementById('fb-cfg-msg');
      try {
        const cfg = parseFbConfig(document.getElementById('fb-cfg').value);
        localStorage.setItem(FB_LOCAL_KEY, JSON.stringify(cfg));
        msg.textContent = '저장했어. 다시 불러오는 중…';
        setTimeout(() => location.reload(), 400);
      } catch (e) { msg.textContent = e.message; msg.className = 'small bad-text'; }
    };
    const cfgClear = document.getElementById('fb-cfg-clear');
    if (cfgClear) cfgClear.onclick = () => {
      if (!confirm('이 브라우저에 저장한 Firebase 설정을 지울까? (로그인도 풀려)')) return;
      localStorage.removeItem(FB_LOCAL_KEY);
      location.reload();
    };
    const fbIn = document.getElementById('fb-in');
    if (fbIn) fbIn.onclick = fbLogin;
    const fbOut = document.getElementById('fb-out');
    if (fbOut) fbOut.onclick = fbLogout;
    const fbNow = document.getElementById('fb-now');
    if (fbNow) fbNow.onclick = () => syncNow({ rerender: false });
    const bySave = document.getElementById('sy-save');
    if (bySave) bySave.onclick = () => {
      const tok = document.getElementById('sy-token').value.trim();
      if (!tok) return;
      SY.token = tok; delete SY.gistId; saveSync();
      viewSettings();
      syncNow({ rerender: false }).then(() => { if (location.hash === '#/settings') viewSettings(); });
    };
    const byNow = document.getElementById('sy-now');
    if (byNow) byNow.onclick = () => syncNow({ rerender: false });
    const byOff = document.getElementById('sy-off');
    if (byOff) byOff.onclick = () => {
      if (!confirm('이 기기의 동기화 연결을 해제할까? (기록과 Gist는 그대로 남아)')) return;
      delete SY.token; delete SY.gistId; saveSync(); setSync(''); viewSettings();
    };
    document.getElementById('export').onclick = () => {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'math-again-backup-' + today() + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    document.getElementById('import').onchange = (e) => {
      const f = e.target.files[0];
      if (!f) return;
      f.text().then((txt) => {
        try {
          const data = JSON.parse(txt);
          if (!data || typeof data !== 'object' || !data.topics) throw new Error('형식이 맞지 않아');
          S = Object.assign(blank(), data);
          save();
          syncNow({ force: true });
          document.getElementById('imp-msg').textContent = '불러왔어.';
        } catch (err) {
          document.getElementById('imp-msg').textContent = '불러오기 실패: ' + err.message;
        }
      });
    };
    document.getElementById('reset').onclick = () => {
      if (confirm('정말 모든 기록을 지울까?')) { S = blank(); save(); syncNow({ force: true }); viewHome(); location.hash = '#/'; }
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
    dot.id = 'sync-dot'; dot.href = '#/settings'; dot.className = 'sync-dot'; dot.hidden = !syncOn();
    topbarEl.appendChild(dot);
    const acct = document.createElement('button');
    acct.id = 'acct'; acct.className = 'acct'; acct.hidden = true;
    acct.onclick = () => { if (fbUser) location.hash = '#/settings'; else fbLogin(); };
    topbarEl.appendChild(acct);
  }
  route();
  if (syncOn()) syncNow({ rerender: true });
  fbInit();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && pushTimer) syncNow();
    else if (document.visibilityState === 'visible' && syncOn() && Date.now() - (SY.last || 0) > 60000) syncNow({ rerender: true });
  });
})();
