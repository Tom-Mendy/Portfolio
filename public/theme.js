{
  const root = document.documentElement;
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const storageKey = 'portfolio-theme';

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const dark = theme === 'dark' || (theme === 'auto' && systemTheme.matches);
    themeColor.content = dark ? '#15152e' : '#f7f5ff';
  }

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'auto' || saved === 'dark') applyTheme(saved);
  } catch {
    // The light theme is available without storage.
  }

  document.addEventListener('DOMContentLoaded', () => {
    for (const picker of document.querySelectorAll('[data-theme-picker]')) {
      picker.value = root.dataset.theme ?? 'light';
      picker.hidden = false;
      picker.addEventListener('change', () => {
        applyTheme(picker.value);
        try {
          localStorage.setItem(storageKey, picker.value);
        } catch {
          // The current page still reflects the selection.
        }
      });
    }
  });

  systemTheme.addEventListener('change', () => {
    if (root.dataset.theme === 'auto') applyTheme('auto');
  });
}
