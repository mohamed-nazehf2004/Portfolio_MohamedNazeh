/**
 * Main Application Entry Point
 * Handles navigation bar state, active section tracking, mobile drawer,
 * scroll progress bar, and contact helper interactions.
 */
(function () {
  function showToast(message) {
    var container = document.getElementById('toast-container');
    if (!container) return;
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () {
      toast.remove();
    }, 3000);
  }

  function initHeaderAndScrollProgress() {
    var header = document.getElementById('site-header');
    var progressBar = document.getElementById('scroll-progress');

    function onScroll() {
      var scrollY = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle('scrolled', scrollY > 24);
      }

      if (progressBar) {
        var docHeight = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docHeight > 0 ? Math.min((scrollY / docHeight) * 100, 100) : 0;
        progressBar.style.width = pct.toFixed(2) + '%';
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initActiveSectionObserver() {
    var sections = document.querySelectorAll('main section[id]');
    var navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

    function setActive(id) {
      navLinks.forEach(function (link) {
        var isMatch = link.getAttribute('data-section') === id;
        link.classList.toggle('active', isMatch);
      });
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  function initMobileMenu() {
    var btn = document.getElementById('hamburger-btn');
    var drawer = document.getElementById('mobile-drawer');
    if (!btn || !drawer) return;

    function setOpen(open) {
      btn.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      drawer.classList.toggle('open', open);

      var lang = window.PortfolioI18n ? window.PortfolioI18n.getLang() : 'en';
      if (lang === 'ar') {
        btn.setAttribute('aria-label', open ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
      } else {
        btn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      }
    }

    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      setOpen(!expanded);
    });

    drawer.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        setOpen(false);
        btn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1120 && drawer.classList.contains('open')) {
        setOpen(false);
      }
    });
  }

  function initContactHelpers() {
    var copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var email = copyBtn.getAttribute('data-email') || 'mohamednazehelkholy@gmail.com';
        var msg = window.PortfolioI18n ? window.PortfolioI18n.t('contact.copiedToast') : 'Copied!';

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(
            function () {
              showToast(msg);
            },
            function () {
              showToast(email);
            }
          );
        } else {
          showToast(email);
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderAndScrollProgress();
    initActiveSectionObserver();
    initMobileMenu();
    initContactHelpers();
  });
})();

/**
 * Hero role: typewriter effect.
 * Types the text once, then leaves a blinking cursor. Respects "reduced motion".
 */
(function () {
  'use strict';

  var TYPE_SPEED = 70;   // ms per character
  var START_DELAY = 700; // ms before typing starts

  function initTyping() {
    var el = document.getElementById('typing-text');
    if (!el) return;

    var text = el.getAttribute('data-typing') || el.textContent;
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      el.textContent = text;
      return;
    }

    el.textContent = '';
    var i = 0;
    function typeNext() {
      i += 1;
      el.textContent = text.slice(0, i);
      if (i < text.length) {
        setTimeout(typeNext, TYPE_SPEED + Math.random() * 40);
      }
    }
    setTimeout(typeNext, START_DELAY);
  }

  document.addEventListener('DOMContentLoaded', initTyping);
})();
