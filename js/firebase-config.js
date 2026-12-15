// Firebase 웹 앱 설정. Firebase 콘솔 → 프로젝트 설정 → 일반 → 내 앱(웹)의 firebaseConfig를 그대로 붙여 넣는다.
// 이 값들은 공개돼도 되는 식별자다. 접근 제한은 Firestore 보안 규칙이 맡는다(README 참고).
// null이면 구글 로그인 기능이 꺼지고 Gist 동기화만 보인다.
window.FIREBASE_CONFIG = null;
