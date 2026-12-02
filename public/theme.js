{
  const root = document.documentElement;
  root.classList.add('js');

  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const colorScheme = document.querySelector('meta[name="color-scheme"]');
  const storageKey = 'portfolio-theme';

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const dark = theme === 'dark' || (theme === 'auto' && systemTheme.matches);
    if (themeColor) themeColor.content = dark ? '#0b0d1b' : '#f7f7fc';
    if (colorScheme) colorScheme.content = theme === 'auto' ? 'light dark' : theme;
  }

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'auto' || saved === 'dark') applyTheme(saved);
  } catch {
    // Light theme remains the default without storage.
  }

  document.addEventListener('DOMContentLoaded', () => {
    for (const picker of document.querySelectorAll('[data-theme-picker]')) {
      picker.value = root.dataset.theme ?? 'light';
      picker.addEventListener('change', () => {
        applyTheme(picker.value);
        try {
          localStorage.setItem(storageKey, picker.value);
        } catch {
          // The current page still reflects the selection.
        }
      });
    }

    const clockNodes = [...document.querySelectorAll('[data-local-clock]')];
    if (clockNodes.length > 0 && typeof Intl !== 'undefined') {
      const formatter = new Intl.DateTimeFormat('fr-FR', {
        timeZone: 'Europe/Paris',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      const updateClocks = () => {
        const now = formatter.format(new Date());
        for (const node of clockNodes) {
          node.textContent = now;
        }
      };
      updateClocks();
      setInterval(updateClocks, 30_000);
    }

    for (const button of document.querySelectorAll('[data-copy-email]')) {
      const email = button.dataset.copyEmail;
      const defaultLabel = button.dataset.labelDefault;
      const copiedLabel = button.dataset.labelCopied;
      const textNode = button.querySelector('[data-copy-label]');
      const liveRegion = button.parentElement?.querySelector('[data-copy-status]');
      if (!email || !textNode) continue;

      let timer;
      button.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(email);
          clearTimeout(timer);
          textNode.textContent = copiedLabel ?? 'Copied';
          button.dataset.copied = 'true';
          if (liveRegion) liveRegion.textContent = `${email} — ${copiedLabel ?? 'Copied'}`;
          timer = setTimeout(() => {
            textNode.textContent = defaultLabel ?? email;
            delete button.dataset.copied;
            if (liveRegion) liveRegion.textContent = '';
          }, 2200);
        } catch {
          location.href = `mailto:${email}`;
        }
      });
    }
  });

  systemTheme.addEventListener('change', () => {
    if (root.dataset.theme === 'auto') applyTheme('auto');
  });
}
