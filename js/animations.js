/**
 * Animations, Scroll Reveals & Hero Data Network Canvas
 * Optimized with IntersectionObserver and prefers-reduced-motion support.
 */
(function () {
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function initScrollReveals() {
    var items = document.querySelectorAll('.reveal-up');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initCounters() {
    var counters = document.querySelectorAll('[data-counter]');
    if (!counters.length || prefersReducedMotion || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var target = parseInt(el.getAttribute('data-counter'), 10);
          if (isNaN(target)) return;

          var start = 0;
          var duration = 800;
          var startTime = performance.now();

          function tick(now) {
            var elapsed = now - startTime;
            var progress = Math.min(elapsed / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = String(Math.round(start + (target - start) * eased));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          }

          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (c) {
      observer.observe(c);
    });
  }

  function bindCardEffects(card) {
    if (card.dataset.tiltBound === 'true') return;
    card.dataset.tiltBound = 'true';

    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', x + 'px');
      card.style.setProperty('--mouse-y', y + 'px');

      if (!prefersReducedMotion && supportsHover && card.hasAttribute('data-tilt')) {
        var rotateX = ((y / rect.height) - 0.5) * -4.5;
        var rotateY = ((x / rect.width) - 0.5) * 4.5;
        card.style.transform =
          'perspective(900px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateY(-3px)';
      }
    });

    card.addEventListener('mouseleave', function () {
      if (card.hasAttribute('data-tilt')) {
        card.style.transform = '';
      }
    });
  }

  function initCardInteractions() {
    if (!supportsHover) return;
    document.querySelectorAll('.glass-card').forEach(bindCardEffects);
  }

  function initHeroCanvas() {
    var canvas = document.getElementById('hero-canvas');
    if (!canvas || prefersReducedMotion) return;

    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var heroSection = document.getElementById('home');
    var particles = [];
    var animationId = null;
    var isHeroVisible = true;
    var pointer = { x: null, y: null };

    function getThemeColors() {
      var isLight = document.documentElement.getAttribute('data-theme') === 'light';
      return isLight
        ? { dot: 'rgba(44, 94, 138, 0.48)', line: 'rgba(129, 166, 198, 0.28)' }
        : { dot: 'rgba(170, 205, 220, 0.55)', line: 'rgba(129, 166, 198, 0.2)' };
    }

    var colors = getThemeColors();
    window.addEventListener('themechange', function () {
      colors = getThemeColors();
    });

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = canvas.clientWidth;
      var h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var count = w < 720 ? 22 : 44;
      particles = [];
      for (var i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: Math.random() * 1.8 + 1.2
        });
      }
    }

    function draw() {
      if (!isHeroVisible) {
        animationId = null;
        return;
      }

      var w = canvas.clientWidth;
      var h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      var maxDist = w < 720 ? 105 : 135;

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = colors.dot;
        ctx.fill();

        for (var j = i + 1; j < particles.length; j++) {
          var q = particles[j];
          var dx = p.x - q.x;
          var dy = p.y - q.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = colors.line;
            ctx.lineWidth = (1 - dist / maxDist) * 1.15;
            ctx.stroke();
          }
        }

        if (pointer.x !== null && supportsHover) {
          var pdx = p.x - pointer.x;
          var pdy = p.y - pointer.y;
          var pdist = Math.sqrt(pdx * pdx + pdy * pdy);
          if (pdist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = colors.line;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    }

    if (heroSection && supportsHover) {
      heroSection.addEventListener('mousemove', function (e) {
        var rect = canvas.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
      });
      heroSection.addEventListener('mouseleave', function () {
        pointer.x = null;
        pointer.y = null;
      });
    }

    if ('IntersectionObserver' in window && heroSection) {
      var heroObs = new IntersectionObserver(function (entries) {
        isHeroVisible = entries[0].isIntersecting;
        if (isHeroVisible && !animationId) {
          animationId = requestAnimationFrame(draw);
        }
      });
      heroObs.observe(heroSection);
    }

    window.addEventListener('resize', resize);
    resize();
    animationId = requestAnimationFrame(draw);
  }

  window.PortfolioAnimations = {
    refreshTilt: initCardInteractions
  };

  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveals();
    initCounters();
    initCardInteractions();
    initHeroCanvas();
  });
})();
