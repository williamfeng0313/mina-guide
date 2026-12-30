(() => {
  const key = 'mh:shovel:hope:' + document.currentScript.dataset.key + ':v1';
  const boxes = Array.from(document.querySelectorAll('input[data-step]'));
  const panel = document.querySelector('.tracker');
  const progress = panel.querySelector('progress');
  progress.max = boxes.length;
  const filter = panel.querySelector('#missing');
  if (filter) {
    filter.parentElement.hidden = false;
    filter.addEventListener('change', update);
  }
  function update() {
    const checked = boxes.filter(box => box.checked).map(box => box.dataset.step);
    progress.value = checked.length;
    panel.querySelector('output').textContent = checked.length + ' / ' + boxes.length + ' complete';
    if (filter) {
      boxes.forEach(box => box.closest('.find').hidden = filter.checked && box.checked);
      document.querySelectorAll('.route').forEach(section => {
        const done = !section.querySelector('.find:not([hidden])');
        section.hidden = done;
        document.querySelector('.quick a[href="#' + section.id + '"]').hidden = done;
      });
    }
    return checked;
  }
  function fallback() {
    panel.querySelector('small').textContent = 'Storage unavailable. Progress lasts for this visit only.';
  }
  function restore() {
    try {
      const rows = JSON.parse(localStorage.getItem(key) || '[]');
      boxes.forEach(box => box.checked = rows.includes(box.dataset.step));
    } catch { fallback(); }
    update();
  }
  restore();
  window.addEventListener('pageshow', event => { if (event.persisted) restore(); });
  window.addEventListener('storage', event => { if (event.key === key) restore(); });
  boxes.forEach(box => box.addEventListener('change', () => {
    update();
    try {
      const rows = new Set(JSON.parse(localStorage.getItem(key) || '[]'));
      if (box.checked) rows.add(box.dataset.step);
      else rows.delete(box.dataset.step);
      localStorage.setItem(key, JSON.stringify([...rows]));
    } catch { fallback(); }
  }));
})();
