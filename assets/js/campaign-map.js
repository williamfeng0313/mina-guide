(() => {
  const toggle = document.getElementById('pending');
  const totals = document.getElementById('totals');
  const categories = {coin:'Cipher Coins',sheet:'Scrap Sheets',trade:'Trades',skull:'Red Skulls',wisp:'Wisps',medal:'Merit Medals'};
  const entries = Array.from(document.querySelectorAll('.entry'), section => ({
    section,
    meter: document.querySelector('[data-meter="' + section.id + '"]'),
    boxes: Array.from(section.querySelectorAll('[data-step]'))
  }));
  function refresh() {
    const counts = {};
    for (const {section, meter, boxes} of entries) {
      if (!boxes.length) continue;
      const done = boxes.filter(box => box.checked).length;
      meter.textContent = done + '/' + boxes.length;
      const hide = toggle.checked && done === boxes.length;
      section.hidden = hide;
      meter.parentElement.hidden = hide;
      for (const box of boxes) {
        const category = categories[box.dataset.step.split('-')[0]];
        if (!category) continue;
        const pair = counts[category] ||= [0, 0];
        pair[0] += Number(box.checked);
        pair[1]++;
      }
    }
    totals.textContent = Object.entries(counts).map(([name, pair]) => name + ' ' + pair.join('/')).join(' · ');
    document.querySelectorAll('.quick').forEach(grid => {
      grid.hidden = !grid.querySelector('a:not([hidden])');
      grid.previousElementSibling.hidden = grid.hidden;
    });
  }
  document.getElementById('controls').hidden = false;
  document.addEventListener('change', refresh);
  window.addEventListener('storage', refresh);
  window.addEventListener('pageshow', refresh);
  window.addEventListener('hashchange', () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.hidden) {
      toggle.checked = false;
      refresh();
      target.scrollIntoView();
    }
  });
  refresh();
})();
