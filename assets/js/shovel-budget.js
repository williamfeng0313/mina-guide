(() => {
  const panel = document.querySelector('#budget');
  const choices = [...document.querySelectorAll('[data-shop]')];
  function total() {
    const gold = choices.reduce((sum, el) => sum + (el.type === 'checkbox' && !el.checked ? 0 : Number(el.value)), 0);
    panel.querySelector('output').textContent = gold.toLocaleString('en-US') + ' gold needed';
  }
  choices.forEach(el => {
    el.closest('label').hidden = false;
    el.addEventListener('change', total);
  });
  panel.querySelector('button').addEventListener('click', () => {
    choices.forEach(el => {
      if (el.type === 'checkbox') el.checked = false;
      else el.selectedIndex = 0;
    });
    total();
  });
  panel.hidden = false;
  window.addEventListener('pageshow', total);
  total();
})();
