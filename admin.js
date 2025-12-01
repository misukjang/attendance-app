function loadLogs(){
  try { return JSON.parse(localStorage.getItem('logs') || '[]'); }
  catch(e){ return []; }
}

function renderTable(){
  const tbody  = document.querySelector('#adminTable tbody');
  const filter = document.getElementById('nameFilter').value.trim();
  let logs = loadLogs();
  if(filter){
    logs = logs.filter(l => l.name.includes(filter));
  }
  tbody.innerHTML = logs.map((l, i) => `
    <tr>
      <td>${i+1}</td>
      <td>${l.name}</td>
      <td>${l.type}</td>
      <td>${l.time}</td>
      <td>${l.method}</td>
    </tr>
  `).join('');
}

document.getElementById('refreshBtn').addEventListener('click', renderTable);
document.getElementById('exportAllBtn').addEventListener('click', () => {
  const logs = loadLogs();
  const header = '이름,구분,시간,방식\n';
  const body   = logs.map(l => `${l.name},${l.type},${l.time},${l.method}`).join('\n');
  const blob   = new Blob([header + body], {type:'text/csv;charset=utf-8;'});
  const url    = URL.createObjectURL(blob);
  const a      = document.createElement('a');
  a.href = url;
  a.download = 'all_attendance.csv';
  a.click();
  URL.revokeObjectURL(url);
});

renderTable();
