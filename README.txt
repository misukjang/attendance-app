HYU 모바일 근태관리 — QR 프로토타입

[실행 방법]
1) 압축을 풀고, index.html 파일을 크롬 브라우저로 엽니다.
2) 이름을 저장한 뒤, 출근하기 / 퇴근하기 또는 QR로 출근하기 버튼을 사용합니다.
3) admin.html 파일을 열면 전체 기록을 표로 확인하고, CSV로 내보낼 수 있습니다.
4) 모든 데이터는 브라우저 LocalStorage에 저장되며, 서버 없이 동작합니다.

[파일 구성]
- index.html : 사용자 화면 (로그인, 출근/퇴근, QR 출근, CSV)
- app.js     : 출퇴근/QR 기록 로직
- admin.html : 관리자 화면 (전체 기록 조회)
- admin.js   : 관리자 로직 (필터, CSV)
- style.css  : 화면 스타일
- README.txt : 설명서
