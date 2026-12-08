const form = document.getElementById('form'), errBox = document.getElementById('errors');
const id = new URLSearchParams(location.search).get('id');

if (id) {
  request('/students/' + id).then(({ data }) => {
    for (const k of ['roll_no', 'name', 'email', 'phone', 'department', 'year', 'city']) form.elements[k].value = data[k] ?? '';
  }).catch((e) => toast(e.message, true));
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  errBox.style.display = 'none';
  const payload = Object.fromEntries(new FormData(form));
  try {
    await request(id ? '/students/' + id : '/students', { method: id ? 'PUT' : 'POST', body: JSON.stringify(payload) });
    toast(id ? 'Student updated' : 'Student registered');
    setTimeout(() => (location.href = 'students.html'), 800);
  } catch (err) {
    errBox.innerHTML = '<b>' + esc(err.message) + '</b>' + (err.details.length ? '<ul style="margin:8px 0 0 18px">' + err.details.map((d) => '<li>' + esc(d) + '</li>').join('') + '</ul>' : '');
    errBox.style.display = 'block';
  }
});
