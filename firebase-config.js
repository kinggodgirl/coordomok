// ===== Firebase 설정 (포크한 뒤 꼭 내 주소로 바꾸세요) =====
// 고칠 곳은 databaseURL 한 줄뿐이에요. 나머지 칸(apiKey 등)은 비워 둬도 돼요.
//   1) Firebase 콘솔 → Realtime Database → [데이터] 탭 맨 위의 주소를 복사해요.
//      예: https://myschool-math-default-rtdb.asia-southeast1.firebasedatabase.app
//   2) 아래 databaseURL의 따옴표 안에 붙여 넣고 [Commit changes]를 눌러요.
// 따옴표와 쉼표는 지우지 마세요. 이 주소는 원래 웹페이지에 공개되는 정보라 GitHub에 올라가도 괜찮아요.
// 보안은 Realtime Database 규칙(database.rules.json)이 맡아요.
window.FB_CONFIG = {
  databaseURL: "",
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
