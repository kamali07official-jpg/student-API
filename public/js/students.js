const body = document.getElementById('rows'), search = document.getElementById('search'), dlg = document.getElementById('dlg');
let deleteId = null, timer;

async function load() {
  try {
    const { data } = await request('/students?q=' + encodeURIComponent(search.value));
    if (!data.length) {
      body.innerHTML = `<tr><td colspan="6"><div class="empty"><h3>No students found</h3><p>${search.value ? 'Try a different search.' : 'Register your first student to get started.'}</p></div></td></tr>`;
      return;
    }
    body.innerHTML = data.map((s) => `
      <tr>
        <td><div class="who"><span class="avatar" style="background:${colorFor(s.name)}">${esc(initials(s.name))}</span><div>${esc(s.name)}<small>${esc(s.email)}</small></div></div></td>
        <td>${esc(s.roll_no)}</td>
        <td><span class="tag">${esc(s.department)}</span></td>
        <td>Year ${s.year}</td>
        <td>${esc(s.phone)}<small style="display:block;color:var(--muted)">${esc(s.city || '')}</small></td>
        <td><div class="actions">
          <a class="btn ghost small" href="edit-student.html?id=${s.id}">Edit</a>
          <button class="btn danger small" data-del="${s.id}" data-name="${esc(s.name)}">Delete</button>
        </div></td>
      </tr>`).join('');
  } catch (e) { toast(e.message, true); }
}

search.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(load, 250); });
body.addEventListener('click', (e) => {
  const b = e.target.closest('[data-del]');
  if (!b) return;
  deleteId = b.dataset.del;
  document.getElementById('dlgName').textContent = b.dataset.name;
  dlg.showModal();
});
document.getElementById('cancel').onclick = () => dlg.close();
document.getElementById('confirm').onclick = async () => {
  try { await request('/students/' + deleteId, { method: 'DELETE' }); toast('Student deleted'); }
  catch (e) { toast(e.message, true); }
  dlg.close(); load();
};
load();
