/** Сохраняет выбор, а без него следует настройке системы. */
const portfolioTheme = (() => {
  const storageKey = 'portfolio-theme';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let choice;

  try {
    choice = localStorage.getItem(storageKey);
  } catch {
    // Браузер может блокировать хранилище для локальных файлов или приватного окна.
  }

  if (choice !== 'light' && choice !== 'dark') choice = null;

  function applyTheme() {
    const theme = choice || (system.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    return theme;
  }

  applyTheme();
  return {
    applyTheme,
    toggle() {
      choice = applyTheme() === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(storageKey, choice);
      } catch {
        // Выбор действует до закрытия страницы.
      }
      return applyTheme();
    },
    onSystemChange(handler) {
      system.addEventListener('change', handler);
    }
  };
})();

