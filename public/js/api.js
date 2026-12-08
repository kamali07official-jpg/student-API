const API = '/api';
const COLORS = ['#c9f26b', '#ffb627', '#f4a6cf', '#ff7a30', '#d6246e', '#e6d4f2'];

async function request(path, options = {}) {
  const res = await fetch(API + path, { headers: { 'Content-Type': 'application/json' }, ...options });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || 'Request failed');
    err.details = data.errors || [];
    throw err;
  }
  return data;
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const initials = (n) => n.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
const colorFor = (str) => COLORS[[...str].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];

function toast(msg, isErr) {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.className = 'toast show' + (isErr ? ' err' : '');
  clearTimeout(t._h);
  t._h = setTimeout(() => (t.className = 'toast'), 3000);
}

async function checkHealth() {
  const dot = document.getElementById('dbDot'), txt = document.getElementById('dbText');
  if (!dot) return;
  try { await request('/health'); dot.className = 'dot on'; txt.textContent = 'Database connected'; }
  catch { dot.className = 'dot off'; txt.textContent = 'Database offline'; }
}
document.addEventListener('DOMContentLoaded', checkHealth);
