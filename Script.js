(function () {
  const chunks = Array.from(document.querySelectorAll('[data-chunk]')).map(el => {
    const sec = el.closest('section');
    const label = sec.querySelector('h2').textContent;
    return { el, label, text: el.innerText.replace(/\s+/g, ' ').trim() };
  });

  const stop = new Set(['a','an','the','and','or','of','in','on','at','to','for','with','my','me','is','are','do','you','have','what','does']);
  const esc = s => s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const form = document.getElementById('askForm');
  const input = document.getElementById('q');
  const list = document.getElementById('results');

  function search(query) {
    const terms = query.toLowerCase().split(/[^a-z0-9+#]+/).filter(t => t && !stop.has(t));
    list.innerHTML = '';
    if (!terms.length) return;
    const scored = chunks.map(c => {
      const hay = (c.label + ' ' + c.text).toLowerCase();
      const score = terms.reduce((n, t) => n + (hay.split(t).length - 1), 0);
      return { c, score };
    }).filter(r => r.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);

    if (!scored.length) {
      list.innerHTML = '<li class="none">No match for "' + esc(query) + '". Try a skill, a role or a school.</li>';
      return;
    }
    const re = new RegExp('(' + terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    scored.forEach(({ c }) => {
      const li = document.createElement('li');
      const snippet = esc(c.text.length > 220 ? c.text.slice(0, 220) + '…' : c.text).replace(re, '<mark>$1</mark>');
      li.innerHTML = '<span class="src">From ' + esc(c.label) + '</span>' + snippet;
      list.appendChild(li);
    });
  }

  form.addEventListener('submit', e => { e.preventDefault(); search(input.value); });
  form.querySelectorAll('.chips button').forEach(b =>
    b.addEventListener('click', () => { input.value = b.dataset.q; search(b.dataset.q); }));
  document.getElementById('printBtn').addEventListener('click', () => window.print());
  document.getElementById('yr').textContent = new Date().getFullYear();
})();
