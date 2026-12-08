const db = require('../config/db');

const FIELDS = ['roll_no', 'name', 'email', 'phone', 'department', 'year', 'city'];

function validate(b) {
  const errors = [];
  if (!b.roll_no || !String(b.roll_no).trim()) errors.push('roll_no is required');
  if (!b.name || String(b.name).trim().length < 2) errors.push('name must be at least 2 characters');
  if (!b.email || !/^\S+@\S+\.\S+$/.test(b.email)) errors.push('a valid email is required');
  if (!b.phone || !/^\d{10}$/.test(String(b.phone))) errors.push('phone must be 10 digits');
  if (!b.department || !String(b.department).trim()) errors.push('department is required');
  if (![1, 2, 3, 4].includes(Number(b.year))) errors.push('year must be 1, 2, 3 or 4');
  return errors;
}

const pick = (b) => [b.roll_no.trim(), b.name.trim(), b.email.trim(), String(b.phone), b.department.trim(), Number(b.year), (b.city || '').trim() || null];

// Wraps handlers so DB errors (like duplicates) return clean JSON
const wrap = (fn) => async (req, res) => {
  try { await fn(req, res); }
  catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return res.status(409).json({ success: false, message: 'Roll number or email already exists' });
    console.error(e);
    res.status(500).json({ success: false, message: 'Server error', error: e.message });
  }
};

exports.register = wrap(async (req, res) => {
  const errors = validate(req.body);
  if (errors.length) return res.status(400).json({ success: false, message: 'Validation failed', errors });
  const [r] = await db.query(`INSERT INTO students (${FIELDS.join(',')}) VALUES (?,?,?,?,?,?,?)`, pick(req.body));
  const [rows] = await db.query('SELECT * FROM students WHERE id = ?', [r.insertId]);
  res.status(201).json({ success: true, message: 'Student registered', data: rows[0] });
});

exports.getAll = wrap(async (req, res) => {
  const q = (req.query.q || '').trim();
  let sql = 'SELECT * FROM students';
  const params = [];
  if (q) {
    sql += ' WHERE name LIKE ? OR roll_no LIKE ? OR email LIKE ? OR department LIKE ?';
    params.push(...Array(4).fill(`%${q}%`));
  }
  sql += ' ORDER BY id DESC';
  const [rows] = await db.query(sql, params);
  res.json({ success: true, count: rows.length, data: rows });
});

exports.getOne = wrap(async (req, res) => {
  const [rows] = await db.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
  if (!rows.length) return res.status(404).json({ success: false, message: 'Student not found' });
  res.json({ success: true, data: rows[0] });
});

exports.update = wrap(async (req, res) => {
  const errors = validate(req.body);
  if (errors.length) return res.status(400).json({ success: false, message: 'Validation failed', errors });
  const [r] = await db.query(
    'UPDATE students SET roll_no=?, name=?, email=?, phone=?, department=?, year=?, city=? WHERE id=?',
    [...pick(req.body), req.params.id]
  );
  if (!r.affectedRows) return res.status(404).json({ success: false, message: 'Student not found' });
  const [rows] = await db.query('SELECT * FROM students WHERE id = ?', [req.params.id]);
  res.json({ success: true, message: 'Student updated', data: rows[0] });
});

exports.remove = wrap(async (req, res) => {
  const [r] = await db.query('DELETE FROM students WHERE id = ?', [req.params.id]);
  if (!r.affectedRows) return res.status(404).json({ success: false, message: 'Student not found' });
  res.json({ success: true, message: 'Student deleted' });
});

exports.stats = wrap(async (req, res) => {
  const [[{ total }]] = await db.query('SELECT COUNT(*) AS total FROM students');
  const [byDepartment] = await db.query('SELECT department, COUNT(*) AS count FROM students GROUP BY department ORDER BY count DESC');
  const [byYear] = await db.query('SELECT year, COUNT(*) AS count FROM students GROUP BY year ORDER BY year');
  const [recent] = await db.query('SELECT id, name, roll_no, department, year FROM students ORDER BY id DESC LIMIT 5');
  res.json({ success: true, data: { total, byDepartment, byYear, recent } });
});

exports.health = wrap(async (req, res) => {
  await db.query('SELECT 1');
  res.json({ success: true, status: 'ok', database: 'connected', time: new Date().toISOString() });
});
