// ===== 공통 유틸 =====
function loadLogs(){
  try { return JSON.parse(localStorage.getItem('logs') || '[]'); }
  catch(e){ return []; }
}
function saveLogs(v){ localStorage.setItem('logs', JSON.stringify(v)); }
function nowString(){ return new Date().toLocaleString(); }

// ===== DOM 참조 =====
const loginSection = document.getElementById('loginSection');
const workSection  = document.getElementById('workSection');
const helloEl      = document.getElementById('hello');
const nameInput    = document.getElementById('nameInput');

// ===== 화면 렌더링 =====
function render(){
  const name = localStorage.getItem('userName') || '';
  if(name){
    loginSection.classList.add('hidden');
    workSection.classList.remove('hidden');
    helloEl.textContent = name + '님, 반갑습니다!';
    renderList();
  }else{
    loginSection.classList.remove('hidden');
    workSection.classList.add('hidden');
  }
}

function renderList(){
  const logs = loadLogs();
  const myName = localStorage.getItem('userName');
  const myLogs = logs.filter(l => l.name === myName);
  const ul = document.getElementById('logList');
  ul.innerHTML = myLogs.map((l, i) =>
    `<li>${i+1}. [${l.type}] ${l.time} (${l.method})</li>`
  ).join('');
}

// ===== 기본 출퇴근 버튼 =====
document.getElementById('saveNameBtn').addEventListener('click', () => {
  const val = nameInput.value.trim();
  if(!val){ alert('이름을 입력하세요'); return; }
  localStorage.setItem('userName', val);
  render();
});

document.getElementById('checkInBtn').addEventListener('click', () => {
  const logs = loadLogs();
  logs.push({
    name: localStorage.getItem('userName'),
    type: '출근',
    time: nowString(),
    method: '버튼'
  });
  saveLogs(logs);
  renderList();
});

document.getElementById('checkOutBtn').addEventListener('click', () => {
  const logs = loadLogs();
  logs.push({
    name: localStorage.getItem('userName'),
    type: '퇴근',
    time: nowString(),
    method: '버튼'
  });
  saveLogs(logs);
  renderList();
});

// ===== CSV 내보내기 =====
document.getElementById('exportBtn').addEventListener('click', () => {
  const name = localStorage.getItem('userName');
  const logs = loadLogs().filter(l => l.name === name);
  const header = '이름,구분,시간,방식\n';
  const body   = logs.map(l => `${l.name},${l.type},${l.time},${l.method}`).join('\n');
  const blob = new Blob([header + body], {type:'text/csv;charset=utf-8;'});
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url;
  a.download = 'my_attendance.csv';
  a.click();
  URL.revokeObjectURL(url);
});

// ===== QR 스캔 기능 =====
const qrBtn     = document.getElementById('qrBtn');
const qrArea    = document.getElementById('qrArea');
const closeQrBtn= document.getElementById('closeQrBtn');
let html5Qr = null;

qrBtn.addEventListener('click', () => {
  qrArea.classList.remove('hidden');
  html5Qr = new Html5Qrcode("qr-reader");
  html5Qr.start(
    { facingMode: "environment" },
    { fps: 10, qrbox: 200 },
    (qrText) => {
      // qrText 값은 필요시 검증용으로 활용 가능 (예: "HYU-ATTEND")
      const logs = loadLogs();
      logs.push({
        name: localStorage.getItem('userName'),
        type: '출근(QR)',
        time: nowString(),
        method: 'QR'
      });
      saveLogs(logs);
      renderList();
      alert("QR 출근이 완료되었습니다!");
      stopQR();
    }
  );
});

function stopQR(){
  if(html5Qr){
    html5Qr.stop().then(() => { html5Qr.clear(); });
  }
  qrArea.classList.add('hidden');
}

closeQrBtn.addEventListener('click', stopQR);

// 시작
render();
