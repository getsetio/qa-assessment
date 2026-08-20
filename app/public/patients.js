let allPatients = [];

async function loadPatients() {
  const loadingEl = document.getElementById('loading');
  const tableEl = document.getElementById('patients-table');
  loadingEl.classList.remove('hidden');
  tableEl.classList.add('hidden');

  const res = await fetch('/api/patients');
  if (res.status === 401) {
    window.location.href = '/login.html';
    return;
  }
  allPatients = await res.json();
  loadingEl.classList.add('hidden');
  tableEl.classList.remove('hidden');
  renderPatients(allPatients);
}

function renderPatients(list) {
  const body = document.getElementById('patients-body');
  const noResults = document.getElementById('no-results');
  body.innerHTML = '';

  noResults.classList.toggle('hidden', list.length !== 0);

  for (const patient of list) {
    const row = document.createElement('tr');
    row.dataset.id = patient.id;
    row.innerHTML = `
      <td>${patient.name}</td>
      <td>${patient.dob}</td>
      <td>${patient.status}</td>
      <td>${patient.coordinator}</td>
      <td>
        <a href="/patient-detail.html?id=${patient.id}">View</a>
        <button class="delete-btn" data-id="${patient.id}" data-name="${patient.name}">Delete</button>
      </td>
    `;
    body.appendChild(row);
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2000);
}

document.getElementById('search-input').addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  const filtered = allPatients.filter((p) => p.name.toLowerCase().includes(query));
  renderPatients(filtered);
});

document.getElementById('add-toggle-btn').addEventListener('click', () => {
  document.getElementById('add-patient-form').classList.toggle('hidden');
});

document.getElementById('cancel-add-btn').addEventListener('click', () => {
  document.getElementById('add-patient-form').classList.add('hidden');
  document.getElementById('add-patient-form').reset();
});

document.getElementById('add-patient-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('new-name').value;
  const dob = document.getElementById('new-dob').value;
  const status = document.getElementById('new-status').value;
  const errorEl = document.getElementById('add-error');
  errorEl.classList.add('hidden');

  const res = await fetch('/api/patients', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, dob, status }),
  });

  if (res.ok) {
    const patient = await res.json();
    allPatients.push(patient);
    renderPatients(allPatients);
    document.getElementById('add-patient-form').reset();
    document.getElementById('add-patient-form').classList.add('hidden');
    showToast('Patient added successfully');
  } else {
    const data = await res.json();
    errorEl.textContent = data.error;
    errorEl.classList.remove('hidden');
  }
});

document.getElementById('patients-body').addEventListener('click', async (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const id = e.target.dataset.id;
    const name = e.target.dataset.name;
    const confirmed = window.confirm(`Are you sure you want to delete ${name}?`);
    if (!confirmed) return;

    const res = await fetch(`/api/patients/${id}`, { method: 'DELETE' });
    if (res.ok) {
      allPatients = allPatients.filter((p) => p.id !== Number(id));
      renderPatients(allPatients);
      showToast('Patient deleted');
    }
  }
});

document.getElementById('logout-btn').addEventListener('click', async () => {
  await fetch('/api/logout', { method: 'POST' });
  window.location.href = '/login.html';
});

loadPatients();
