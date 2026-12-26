// The script is shared across public pages, with one GA4 stream per production site.
(() => {
  const domain = 'minahollower.com';
  const id = 'G-84VL90Q353';
  if (location.protocol !== 'https:' ||
      ![domain, 'www.' + domain].includes(location.hostname) ||
      document.getElementById('site-analytics-preferences')) return;

  const key = domain + '.analytics.v1';
  const indonesian = /^\/id(\/|$)/.test(location.pathname);
  const labels = indonesian
    ? ['Izinkan cookie Google Analytics untuk mengukur kunjungan dan penggunaan situs?', 'Privasi', 'Tolak', 'Izinkan', 'Pengaturan analitik']
    : ['Allow Google Analytics cookies to measure visits and how people use this site?', 'Privacy', 'Decline', 'Allow', 'Analytics settings'];
  let choice;
  try { choice = localStorage.getItem(key); } catch { return; }
  const panel = document.createElement('aside');
  panel.id = 'site-analytics-preferences';
  panel.setAttribute('aria-label', labels[4]);
  panel.lang = indonesian ? 'id' : 'en';
  document.body.append(panel);

  function button(label, onClick) {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = label;
    el.style.cssText = 'font:inherit;cursor:pointer;color:inherit;background:none;border:1px solid currentColor;border-radius:9px;padding:7px 14px;margin:4px;min-height:40px;';
    el.addEventListener('click', onClick);
    return el;
  }
  function set(value) {
    try { localStorage.setItem(key, value); } catch {
      if (choice === 'yes' && value === 'no') {
        window['ga-disable-' + id] = true;
      }
      panel.textContent = indonesian ? 'Pilihan tidak dapat disimpan.' : 'Your choice could not be saved.';
      return;
    }
    if (choice === 'yes' && value === 'no') {
      window['ga-disable-' + id] = true;
      location.reload();
      return;
    }
    const start = value === 'yes' && choice !== 'yes';
    choice = value;
    compact();
    if (start) load();
  }
  function compact() {
    panel.style.cssText = 'text-align:center;padding:8px;font:13px/1.4 system-ui;color:inherit;';
    const settings = button(labels[4], () => { ask(); panel.querySelector('button').focus(); });
    settings.style.border = 'none';
    settings.style.textDecoration = 'underline';
    panel.replaceChildren(settings);
  }
  function ask() {
    panel.style.cssText = 'box-sizing:border-box;position:fixed;bottom:12px;left:12px;right:12px;max-width:510px;max-height:80vh;overflow:auto;margin:auto;z-index:9999;padding:15px;border-radius:14px;background:#302640;color:#fff;font:15px/1.45 system-ui;box-shadow:0 4px 26px #0003;text-align:left;';
    const link = document.createElement('a');
    link.href = '/privacy-policy.html';
    link.style.cssText = 'color:inherit;text-decoration:underline;';
    link.textContent = labels[1];
    const controls = document.createElement('div');
    controls.style.cssText = 'display:flex;justify-content:flex-end;margin-top:6px;flex-wrap:wrap';
    controls.append(button(labels[2], () => set('no')), button(labels[3], () => set('yes')));
    panel.replaceChildren(labels[0] + ' ', link, controls);
  }
  function load() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, {
      page_location: location.origin + location.pathname,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(tag);
  }
  if (choice === 'yes' || choice === 'no') compact();
  else ask();
  if (choice === 'yes') load();
})();
