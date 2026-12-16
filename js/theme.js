(() => {
  const key = 'tech-shop-theme';
  const root = document.documentElement;
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  function apply(theme) {
    root.dataset.theme = theme === 'dark' ? 'dark' : 'light';
    const dark = root.dataset.theme === 'dark';
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.append(meta);
    }
    meta.content = dark ? '#101a14' : '#ffffff';
    const button = document.getElementById('toggle-theme');
    if (button) {
      const label = dark ? 'Включить светлую тему' : 'Включить тёмную тему';
      button.setAttribute('aria-label', label);
      button.setAttribute('aria-pressed', String(dark));
      button.title = label;
    }
  }
  apply(saved);
  document.addEventListener('DOMContentLoaded', () => {
    apply(root.dataset.theme);
    document.getElementById('toggle-theme')?.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(next);
      try { localStorage.setItem(key, next); } catch {}
    });
  }, { once: true });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
})();
