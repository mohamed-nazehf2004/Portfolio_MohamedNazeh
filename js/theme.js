/**
 * Theme Management (Dark / Light Mode)
 * Persists preference in localStorage and synchronizes UI & canvas colors.
 */
(function () {
  var STORAGE_KEY = 'mn_theme';

  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function updateThemeButton(theme) {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    var isLight = theme === 'light';
    var lang = document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';

    btn.setAttribute('aria-pressed', String(isLight));
    if (lang === 'ar') {
      btn.setAttribute('aria-label', isLight ? 'التبديل إلى الوضع الداكن' : 'التبديل إلى الوضع الفاتح');
    } else {
      btn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    }

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isLight ? '#F3E3D0' : '#010736');
    }
  }

  function applyTheme(theme, persist) {
    var normalized = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', normalized);
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, normalized);
      } catch (e) {}
    }
    updateThemeButton(normalized);
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: normalized } }));
  }

  function initTheme() {
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {}

    var initial = saved === 'light' || saved === 'dark' ? saved : getCurrentTheme();
    applyTheme(initial, false);

    var toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(next, true);
      });
    }

    window.addEventListener('languagechange', function () {
      updateThemeButton(getCurrentTheme());
    });
  }

  window.PortfolioTheme = {
    get: getCurrentTheme,
    set: function (theme) {
      applyTheme(theme, true);
    }
  };

  document.addEventListener('DOMContentLoaded', initTheme);
})();
