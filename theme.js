(() => {
  const preferenceKey = 'muflih-portfolio-theme';
  const root = document.documentElement;
  let saved = null;

  try {
    saved = window.localStorage.getItem(preferenceKey);
  } catch {
    // A blocked storage policy still allows switching themes for this page.
  }

  root.dataset.theme = saved === 'dark' ? 'dark' : 'light';

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('[data-theme-toggle]');
    const label = button.querySelector('[data-theme-label]');

    function updateLabel() {
      const choice = root.dataset.theme === 'dark' ? 'Light' : 'Dark';
      label.textContent = choice + ' mode';
      button.setAttribute('aria-label', 'Switch to ' + choice.toLowerCase() + ' mode');
    }

    button.addEventListener('click', () => {
      const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = theme;
      try {
        window.localStorage.setItem(preferenceKey, theme);
      } catch {
        // The current page theme applies immediately even without storage.
      }
      updateLabel();
    });

    updateLabel();
    button.hidden = false;
  });
})();
