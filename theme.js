(() => {
  const root = document.documentElement;
  let saved;
  try { saved = localStorage.getItem('carteira-pix-theme'); } catch (_) {}
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  const button = document.querySelector('[data-theme-toggle]');
  const update = () => {
    const dark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    button.textContent = dark ? '☀️ Claro' : '🌙 Escuro';
    button.setAttribute('aria-label', dark ? 'Ativar tema claro' : 'Ativar tema escuro');
  };
  button.addEventListener('click', () => {
    const dark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('carteira-pix-theme', root.dataset.theme); } catch (_) {}
    update();
  });
  update();
})();
