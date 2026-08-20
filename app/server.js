const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 4310;

app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

const VALID_USERNAME = 'sdet@careaccess.com';
const VALID_PASSWORD = 'CareAccess123!';

const sessions = new Map();

let patients = [
  { id: 1, name: 'Alice Nguyen', dob: '1988-03-14', status: 'Active', coordinator: 'Maria Chen' },
  { id: 2, name: 'Brian Walsh', dob: '1975-11-02', status: 'Active', coordinator: 'James Osei' },
  { id: 3, name: 'Carla Reyes', dob: '1990-07-22', status: 'Inactive', coordinator: 'Maria Chen' },
  { id: 4, name: 'Devon Blake', dob: '1962-01-09', status: 'Active', coordinator: 'James Osei' },
  { id: 5, name: 'Elena Petrov', dob: '2001-05-30', status: 'Inactive', coordinator: 'Maria Chen' },
];
let nextId = 6;

function requireAuth(req, res, next) {
  const token = req.cookies.session;
  if (!token || !sessions.has(token)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

app.get('/', (req, res) => res.redirect('/login.html'));

app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    const token = crypto.randomBytes(16).toString('hex');
    sessions.set(token, username);
    res.cookie('session', token, { httpOnly: true, sameSite: 'lax' });
    return res.json({ success: true });
  }
  return res.status(401).json({ error: 'Invalid username or password' });
});

app.post('/api/logout', (req, res) => {
  const token = req.cookies.session;
  sessions.delete(token);
  res.clearCookie('session');
  res.json({ success: true });
});

// Simulated network latency so tests must handle async loading, not just static markup.
app.get('/api/patients', requireAuth, (req, res) => {
  setTimeout(() => res.json(patients), 700);
});

app.get('/api/patients/:id', requireAuth, (req, res) => {
  const patient = patients.find((p) => p.id === Number(req.params.id));
  if (!patient) return res.status(404).json({ error: 'Patient not found' });
  res.json(patient);
});

app.post('/api/patients', requireAuth, (req, res) => {
  const { name, dob, status, coordinator } = req.body || {};
  if (!name || !dob) {
    return res.status(400).json({ error: 'Name and date of birth are required' });
  }
  const patient = {
    id: nextId++,
    name,
    dob,
    status: status || 'Active',
    coordinator: coordinator || 'Unassigned',
  };
  patients.push(patient);
  res.status(201).json(patient);
});

app.patch('/api/patients/:id', requireAuth, (req, res) => {
  const patient = patients.find((p) => p.id === Number(req.params.id));
  if (!patient) return res.status(404).json({ error: 'Patient not found' });
  Object.assign(patient, req.body);
  res.json(patient);
});

app.delete('/api/patients/:id', requireAuth, (req, res) => {
  const before = patients.length;
  patients = patients.filter((p) => p.id !== Number(req.params.id));
  if (patients.length === before) return res.status(404).json({ error: 'Patient not found' });
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`CareAccess test app running at http://localhost:${PORT}`);
});
