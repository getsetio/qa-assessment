const params = new URLSearchParams(window.location.search);
const id = params.get('id');

async function loadDetail() {
  const res = await fetch(`/api/patients/${id}`);
  if (res.status === 401) {
    window.location.href = '/login.html';
    return;
  }
  const patient = await res.json();
  document.getElementById('detail-name').textContent = patient.name;
  document.getElementById('detail-dob').textContent = patient.dob;
  document.getElementById('detail-coordinator').textContent = patient.coordinator;
  document.getElementById('detail-status').value = patient.status;
}

document.getElementById('update-status-btn').addEventListener('click', async () => {
  const status = document.getElementById('detail-status').value;
  const res = await fetch(`/api/patients/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  if (res.ok) {
    const confirmEl = document.getElementById('update-confirmation');
    confirmEl.classList.remove('hidden');
    setTimeout(() => confirmEl.classList.add('hidden'), 2000);
  }
});

loadDetail();
