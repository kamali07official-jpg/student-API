(async function () {
  try {
    const { data } = await request('/stats');
    document.getElementById('total').textContent = data.total;

    const mix = document.getElementById('mix'), legend = document.getElementById('legend');
    if (!data.total) {
      mix.innerHTML = '<span style="flex:1;background:#eee"></span>';
      legend.innerHTML = '<p class="sub">No students yet. Add your first student to see the department mix.</p>';
    } else {
      mix.innerHTML = data.byDepartment.map((d, i) => `<span title="${esc(d.department)}" style="flex:${d.count};background:${COLORS[i % COLORS.length]}"></span>`).join('');
      legend.innerHTML = data.byDepartment.map((d, i) => `<div><i class="sw" style="background:${COLORS[i % COLORS.length]}"></i>${esc(d.department)}<b>${d.count}</b></div>`).join('');
    }

    const max = Math.max(1, ...data.byYear.map((y) => y.count));
    document.getElementById('years').innerHTML = [1, 2, 3, 4].map((y) => {
      const c = (data.byYear.find((r) => r.year === y) || { count: 0 }).count;
      return `<div class="col"><em>${c}</em><div class="bar" style="height:${(c / max) * 100}%"></div><em>Year ${y}</em></div>`;
    }).join('');

    document.getElementById('recent').innerHTML = data.recent.length
      ? data.recent.map((s) => `<li><span class="avatar" style="background:${colorFor(s.name)}">${esc(initials(s.name))}</span><div><b>${esc(s.name)}</b><div class="meta">${esc(s.roll_no)} &middot; ${esc(s.department)}, Year ${s.year}</div></div></li>`).join('')
      : '<li class="meta">Nobody has joined yet.</li>';
  } catch (e) { toast('Could not load dashboard data: ' + e.message, true); }
})();
