document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const errorEl = document.getElementById('error-message');
  errorEl.classList.add('hidden');

  const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (res.ok) {
    window.location.href = '/patients.html';
  } else {
    const data = await res.json().catch(() => ({ error: 'Something went wrong' }));
    errorEl.textContent = data.error;
    errorEl.classList.remove('hidden');
  }
});
