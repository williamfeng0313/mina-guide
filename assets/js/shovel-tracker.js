(() => {
  const key = 'mh:shovel:hope:' + document.currentScript.dataset.key + ':v1';
  const boxes = Array.from(document.querySelectorAll('input[data-step]'));
  const panel = document.querySelector('.tracker');
  const progress = panel.querySelector('progress');
  progress.max = boxes.length;
  function update() {
    const checked = boxes.filter(box => box.checked).map(box => box.dataset.step);
    progress.value = checked.length;
    panel.querySelector('output').textContent = checked.length + ' / ' + boxes.length + ' complete';
    return checked;
  }
  function fallback() {
    panel.querySelector('small').textContent = 'Storage unavailable. Progress lasts for this visit only.';
  }
  try {
    const rows = JSON.parse(localStorage.getItem(key) || '[]');
    boxes.forEach(box => box.checked = rows.includes(box.dataset.step));
  } catch { fallback(); }
  update();
  boxes.forEach(box => box.addEventListener('change', () => {
    const rows = update();
    try { localStorage.setItem(key, JSON.stringify(rows)); } catch { fallback(); }
  }));
})();
