# Math Again — 다시 하는 수학 자습 노트

고교 수학부터 대학 수학까지 다시 따라가기 위한 자습용 웹앱. 빌드 없이 브라우저에서 바로 연다.

## 쓰는 법

- `index.html`을 브라우저로 열거나, GitHub Pages 같은 정적 호스팅에 올리면 된다 (아래 "온라인으로 쓰기").
- 단원마다 **쉽게 말하면(풀어쓴 직관 설명) → 개념 → 증명 → 풀이 예시(기본 2개) → 연습문제(기본 2개) → 정리 노트** 순서.
  - 증명은 명제를 먼저 보고 스스로 시도한 뒤 펼친다.
  - "풀이 예시 더 보기"는 한 개씩, "문제 더 풀기"는 두 개씩 더 꺼낼 수 있다.
  - 문제 수: 고교 단원마다 17~19개, 대학 단원마다 12~14개 (모두 63단원, 920문제).
  - 문제마다 힌트 → 정답·풀이를 확인하고 **맞힘 / 부분 / 틀림**으로 스스로 채점한다.
  - **내 풀이 메모**: `$x^2$`, `$$…$$` 수식을 쓰면 아래에 바로 렌더링된다.
- **복습** 탭: 마지막 채점이 "부분"이나 "틀림"인 문제와 이해도를 낮게 매긴 단원이 모인다.
- **자습 기록** 탭: 날짜별 공부 시간·일지, 16주 활동 히트맵, 날짜별로 공부한 단원과 채점 기록.
- 문제에는 난이도(기본·보통·도전)와 유형 배지(**응용**: 실제 상황·다른 분야에의 적용, **증명**: 증명형, **수능형**: 고교 단원의 수능 스타일 문제로, 같은 유형이 ①② 쌍둥이로 두 문제씩 나온다)가 붙는다.
- 기록은 브라우저 `localStorage`에 저장된다. **계정·백업** 탭에서 구글 로그인(Firebase)이나 GitHub Gist로 기기 간 동기화를 켜고, JSON으로 내보낼 수 있다.

## 온라인으로 쓰기 (GitHub Pages + 구글 로그인 또는 Gist)

1. 저장소를 공개로 전환: Settings → General → Danger Zone → Change visibility → Public.
   (비공개 저장소의 Pages는 유료 플랜이 필요하다. 저장소에는 콘텐츠만 있고 개인 기록은 들어가지 않는다.)
2. Settings → Pages → Build and deployment → Source: **Deploy from a branch**, Branch: 이 앱이 있는 브랜치, 폴더 `/ (root)` → Save.
   몇 분 뒤 `https://<사용자명>.github.io/math_again/`에서 열린다.
3. 기록 동기화는 둘 중 하나를 쓴다.
   - **구글 로그인 (추천, 여러 사람이 쓸 때)**: 아래 "Firebase 설정"을 한 번 해 두면 상단 **로그인** 버튼으로 끝난다. 허용 목록에 넣은 계정마다 따로 저장된다.
   - **Gist (고급)**: 아래처럼 각자 자기 GitHub 토큰을 넣는다.

### Firebase 설정 (구글 로그인, 한 번만)

앱의 **계정·백업** 탭에도 같은 안내가 단계별 바로가기 버튼과 함께 있다. 콘솔 메뉴 이름은 자주 바뀌므로 아래 주소로 바로 들어가는 편이 확실하다. `<ID>`는 프로젝트를 열었을 때 주소창의 `console.firebase.google.com/project/<ID>/...` 부분이다.

1. <https://console.firebase.google.com> → 프로젝트 추가 (Google Analytics는 꺼도 된다). 무료(Spark) 요금제로 충분하고 결제 수단도 필요 없다.
2. `console.firebase.google.com/project/<ID>/authentication/providers` → 시작하기 → 로그인 방법 → **Google** 사용 설정 → 지원 이메일 선택 → 저장.
3. `console.firebase.google.com/project/<ID>/authentication/settings` → 승인된 도메인 → `<사용자명>.github.io` 추가.
4. `console.firebase.google.com/project/<ID>/firestore` → 데이터베이스 만들기 → Standard, ID `(default)`, 위치 `asia-northeast3 (서울)`, 프로덕션 모드.
5. Firestore → **규칙** 탭에 아래를 붙여 넣고 게시한다. **허용 목록에 넣은 구글 계정만** 기록을 저장할 수 있고, 각자 자기 문서만 읽고 쓴다. 사이트 주소가 공개라 누구나 로그인 버튼을 누를 수는 있지만, 목록에 없는 계정은 아무것도 저장·조회하지 못한다. 앱의 연동 안내에 메일을 입력하면 이 규칙을 만들어 준다(메일은 그 브라우저에만 남고 저장소에는 올라가지 않는다).
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /users/{uid} {
         allow read, write: if request.auth != null
           && request.auth.uid == uid
           && request.auth.token.email_verified == true
           && request.auth.token.email in ['내-메일@gmail.com'];
       }
     }
   }
   ```
6. `console.firebase.google.com/project/<ID>/settings/general` → 내 앱 → 웹 앱(`</>`) 추가(호스팅은 체크하지 않는다) → 표시되는 `firebaseConfig` 객체를 `js/firebase-config.js`의 `null` 자리에 붙여 넣는다. 이 값은 공개돼도 되는 식별자이고, 접근 제한은 5번 규칙이 맡는다. 무료(Spark) 요금제는 결제 수단이 없어서 한도를 넘어도 요금이 나가지 않는다.

동작 방식:
- 기록은 Firestore `users/{uid}` 문서의 `data` 필드(JSON 문자열)에 저장된다. 브라우저에도 그대로 저장되고, 변경 몇 초 뒤 계정으로 올라간다.
- 로그인 전 이 브라우저에 쌓인 기록이 있으면 계정에 합칠지 묻는다.
- 로그아웃하면 이 브라우저의 기록을 지운다(계정에는 남는다). 공용 PC에서 다음 사람과 섞이지 않게 하려는 것이다.
- 파일(`file://`)로 연 페이지에서는 로그인할 수 없다. Pages 주소로 연다.
- Firebase SDK는 로그인(auth)만 `vendor/firebase/`에 포함했고, Firestore는 REST API로 쓴다.

### Gist 동기화 (고급)

앱의 **계정·백업** 탭 → "고급: 기기 간 동기화 (GitHub Gist)"에서 Gist 권한만 있는 토큰을 넣고 연결한다. 기기마다 한 번씩.
   - Fine-grained token: Repository access는 Public repositories, Account permissions → **Gists: Read and write**만.
   - 기록은 네 계정의 비공개 Gist `math-again.json`에 저장되고, 변경 몇 초 뒤 자동으로 올라간다. 앱을 열 때 최신 기록을 받아 합친다(채점·활동 기록은 합집합, 나머지는 최근 값).
   - 토큰은 그 브라우저에만 저장되고 백업 파일·Gist에는 들어가지 않는다.

## 커리큘럼 (63단원)

| 구분 | 과목 | 단원 |
|---|---|---|
| 고교 | 고1 수학 | 나머지정리, 복소수·이차방정식, 이차함수·부등식, 명제·절대부등식, 순열·조합 |
| 고교 | 대수 | 지수·로그, 삼각함수, 등차·등비·Σ, 점화식·귀납법 |
| 고교 | 미적분 | 수열의 극한·급수, 함수의 극한·연속, 미분계수, 평균값 정리, 여러 가지 미분법, 정적분·기본정리, 치환·부분적분 |
| 고교 | 확률과 통계 | 이항정리, 조건부확률·독립, 확률분포·추정 |
| 고교 | 기하와 벡터 | 이차곡선, 평면벡터·내적, 공간좌표·직선·평면 |
| 대학 | 대학 미적분학 | 삼각치환·부분분수, 이상적분·감마함수, 급수 판정법, 매개곡선·극좌표, 편미분·그래디언트, 극값·라그랑주 승수, 이중적분, 삼중적분·야코비안, 선적분·그린, 면적분·발산·스토크스 |
| 대학 | 수학의 기초 | 논리와 증명 기법, 집합·함수·동치관계, 가산·비가산 |
| 대학 | 해석학 | 실수의 완비성, ε-N, BW·코시, ε-δ 연속, 균등연속·균등수렴, 테일러 |
| 대학 | 선형대수 | 가우스 소거, 벡터공간, 기저·차원, 선형사상·차원정리, 행렬식, 고유값·대각화, 내적·스펙트럼 정리 |
| 대학 | 미분방정식 | 변수분리·모델링, 1계 선형·적분인자, 완전방정식, 2계 상수계수, 미정계수·매개변수변환, 연립 방정식·행렬지수, 라플라스 변환, 존재·유일성 |
| 대학 | 대수학 | 정수론 기초, 군·부분군, 라그랑주, 준동형·동형정리, 환·체 |
| 대학 | 위상 입문 | 거리공간, 콤팩트성 |

## 구조

```
index.html            앱 셸
css/style.css         스타일 (라이트/다크)
js/registry.js        콘텐츠 등록소 (MATH.addCourse)
js/app.js             라우팅, 렌더링, 기록 저장, 동기화(구글 로그인·Gist)
js/firebase-config.js Firebase 웹 앱 설정(null이면 구글 로그인 꺼짐)
content/h*_, u*_.js   과목별 콘텐츠 (MATH.addCourse)
content/x_*.js        보강: 기존 단원 뒤에 증명·응용/증명 문제를 덧붙임 (MATH.extend)
content/y_high*.js    보강: 고교 단원마다 수능형 쌍둥이 문제 10개
content/y_univ*.js    보강: 대학 단원마다 증명 위주·성질 복습 문제 6개
content/z_easy*.js    단원마다 '쉽게 말하면' 설명 (MATH.extend의 easy)
vendor/katex/         수식 렌더러 KaTeX (오프라인 동작용으로 포함, MIT)
vendor/firebase/      Firebase JS SDK 13.5.1 app·auth compat (Apache-2.0, 설정이 있을 때만 로드)
```

## 콘텐츠 추가하기

`content/` 아래 과목 파일에 단원 객체를 추가하거나, 새 파일을 만들고 `index.html`에 `<script>`로 등록한다.
이미 있는 단원에 문제를 더할 때는 `MATH.extend('단원id', { proofs, examples, problems })`를 쓰는 보강 파일을 과목 파일들 **뒤**에 등록한다.

```js
{
  id: 'u-new',                       // 전체에서 유일해야 함 (기록의 키)
  title: '단원 이름',
  summary: '한 줄 요약',
  concept: M`개념 본문 (마크다운 일부 + $수식$)`,
  proofs:   [{ title, statement, proof }],
  examples: [{ title, problem, solution }],             // 앞의 2개가 기본으로 보임
  problems: [{ difficulty: 1|2|3, kind?: '응용'|'증명', title?, problem, hint, answer, solution }],
}
```

- 본문은 `M` (= `String.raw`) 템플릿으로 써서 LaTeX 백슬래시를 그대로 쓴다. `${`는 쓰지 말 것(`${}_nC_r` 대신 `$_nC_r`). 제목에 백슬래시가 있으면 제목도 `M` 템플릿으로.
- 지원하는 서식: 빈 줄로 문단 구분, `- ` 목록, `1. ` 번호 목록, `> ` 강조 상자, `**굵게**`, `$...$`, `$$...$$`, `| a | b |` 표(둘째 줄은 `|---|---|`).
- 이미 공부한 기록이 있는 단원·문제의 `id`나 문제 순서를 바꾸면 기존 채점 기록이 다른 문제에 붙는다. 문제는 끝에 추가하는 편이 안전하다.
