/**
 * Dynamic Client Testimonials System
 * - Publicly fetches ONLY approved testimonials (from `public_testimonials` view).
 * - Validates & submits new feedback with status = 'pending'.
 * - Triggers Supabase Edge Function (`notify-testimonial`) for Resend email delivery.
 * - Never simulates fake approvals or email delivery when backend is unconfigured.
 */
(function () {
  var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var approvedTestimonials = [];
  var currentPage = 0;
  var PAGE_SIZE = 2;

  function t(key) {
    return window.PortfolioI18n ? window.PortfolioI18n.t(key) : key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getInitials(name) {
    var parts = String(name || '').trim().split(/\s+/);
    if (!parts.length || !parts[0]) return 'U';
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  function formatDate(iso) {
    if (!iso) return '';
    try {
      var lang = window.PortfolioI18n ? window.PortfolioI18n.getLang() : 'en';
      return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }).format(new Date(iso));
    } catch (e) {
      return '';
    }
  }

  function updateCarouselButtons() {
    var prevBtn = document.getElementById('prev-testimonial');
    var nextBtn = document.getElementById('next-testimonial');
    var controls = document.getElementById('testimonial-controls');
    if (!prevBtn || !nextBtn || !controls) return;

    var totalPages = Math.ceil(approvedTestimonials.length / PAGE_SIZE);
    if (totalPages <= 1) {
      controls.style.visibility = 'hidden';
      return;
    }

    controls.style.visibility = 'visible';
    prevBtn.disabled = currentPage <= 0;
    nextBtn.disabled = currentPage >= totalPages - 1;
  }

  function renderPublicTestimonials() {
    var feed = document.getElementById('testimonials-feed');
    if (!feed) return;

    var configured = window.isSupabaseConfigured && window.isSupabaseConfigured();

    if (!configured) {
      approvedTestimonials = [];
      updateCarouselButtons();
      feed.innerHTML =
        '<div class="glass-card testimonial-empty">' +
        '<p>' +
        escapeHtml(t('testimonials.emptyPublicUnconfigured')) +
        '</p>' +
        '</div>';
      return;
    }

    if (!approvedTestimonials.length) {
      updateCarouselButtons();
      feed.innerHTML =
        '<div class="glass-card testimonial-empty">' +
        '<p>' +
        escapeHtml(t('testimonials.emptyPublicConfigured')) +
        '</p>' +
        '</div>';
      return;
    }

    var start = currentPage * PAGE_SIZE;
    var slice = approvedTestimonials.slice(start, start + PAGE_SIZE);

    feed.innerHTML = slice
      .map(function (item) {
        return (
          '<article class="glass-card testimonial-card">' +
          '<p class="testimonial-quote">“' +
          escapeHtml(item.message) +
          '”</p>' +
          '<div class="testimonial-author">' +
          '<div class="author-avatar" aria-hidden="true">' +
          escapeHtml(getInitials(item.full_name)) +
          '</div>' +
          '<div>' +
          '<span class="author-name">' +
          escapeHtml(item.full_name) +
          '</span>' +
          '<span class="author-date">' +
          escapeHtml(formatDate(item.created_at)) +
          '</span>' +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    updateCarouselButtons();
  }

  async function loadApprovedTestimonials() {
    var feed = document.getElementById('testimonials-feed');
    var banner = document.getElementById('backend-status-banner');
    var configured = window.isSupabaseConfigured && window.isSupabaseConfigured();

    if (!configured) {
      if (banner) {
        banner.hidden = false;
        banner.textContent = t('testimonials.backendMissingNotice');
      }
      renderPublicTestimonials();
      return;
    }

    if (banner) banner.hidden = true;
    if (feed) {
      feed.innerHTML =
        '<div class="glass-card testimonial-empty"><p>' +
        escapeHtml(t('testimonials.loadingPublic')) +
        '</p></div>';
    }

    try {
      var cfg = window.PORTFOLIO_CONFIG;
      var baseUrl = cfg.SUPABASE_URL.replace(/\/+$/, '');
      var endpoint =
        baseUrl +
        '/rest/v1/public_testimonials?select=id,full_name,message,created_at&order=created_at.desc';

      var res = await fetch(endpoint, {
        method: 'GET',
        headers: {
          apikey: cfg.SUPABASE_ANON_KEY,
          Authorization: 'Bearer ' + cfg.SUPABASE_ANON_KEY
        }
      });

      if (!res.ok) throw new Error('HTTP ' + res.status);
      var rows = await res.json();
      approvedTestimonials = Array.isArray(rows) ? rows : [];
      currentPage = 0;
      renderPublicTestimonials();
    } catch (err) {
      if (feed) {
        feed.innerHTML =
          '<div class="glass-card testimonial-empty"><p>' +
          escapeHtml(t('testimonials.errorLoadPublic')) +
          '</p></div>';
      }
    }
  }

  function setFieldError(inputEl, errorEl, message) {
    if (errorEl) errorEl.textContent = message || '';
    if (inputEl) {
      if (message) {
        inputEl.classList.add('invalid');
        inputEl.setAttribute('aria-invalid', 'true');
      } else {
        inputEl.classList.remove('invalid');
        inputEl.removeAttribute('aria-invalid');
      }
    }
  }

  function validateForm(nameInput, emailInput, msgInput) {
    var errName = document.getElementById('error-name');
    var errEmail = document.getElementById('error-email');
    var errMsg = document.getElementById('error-message');

    var nameVal = (nameInput.value || '').trim();
    var emailVal = (emailInput.value || '').trim();
    var msgVal = (msgInput.value || '').trim();

    var valid = true;

    if (!nameVal) {
      setFieldError(nameInput, errName, t('testimonials.valNameRequired'));
      valid = false;
    } else if (nameVal.length < 2) {
      setFieldError(nameInput, errName, t('testimonials.valNameShort'));
      valid = false;
    } else {
      setFieldError(nameInput, errName, '');
    }

    if (!emailVal) {
      setFieldError(emailInput, errEmail, t('testimonials.valEmailRequired'));
      valid = false;
    } else if (!EMAIL_REGEX.test(emailVal)) {
      setFieldError(emailInput, errEmail, t('testimonials.valEmailInvalid'));
      valid = false;
    } else {
      setFieldError(emailInput, errEmail, '');
    }

    if (!msgVal) {
      setFieldError(msgInput, errMsg, t('testimonials.valMessageRequired'));
      valid = false;
    } else if (msgVal.length < 10) {
      setFieldError(msgInput, errMsg, t('testimonials.valMessageShort'));
      valid = false;
    } else {
      setFieldError(msgInput, errMsg, '');
    }

    return valid;
  }

  function showFormFeedback(type, message) {
    var box = document.getElementById('form-feedback');
    if (!box) return;
    box.className = 'form-feedback ' + type;
    box.textContent = message;
    box.hidden = false;
  }

  function hideFormFeedback() {
    var box = document.getElementById('form-feedback');
    if (!box) return;
    box.hidden = true;
    box.textContent = '';
  }

  function setSubmittingState(isLoading) {
    var btn = document.getElementById('testimonial-submit');
    if (!btn) return;
    var label = btn.querySelector('.btn-label');
    btn.disabled = isLoading;
    btn.classList.toggle('loading', isLoading);
    if (label) {
      label.textContent = isLoading ? t('testimonials.submittingBtn') : t('testimonials.submitBtn');
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    hideFormFeedback();

    var nameInput = document.getElementById('testimonial-name');
    var emailInput = document.getElementById('testimonial-email');
    var msgInput = document.getElementById('testimonial-message');

    if (!validateForm(nameInput, emailInput, msgInput)) return;

    if (!window.isSupabaseConfigured || !window.isSupabaseConfigured()) {
      showFormFeedback('warning', t('testimonials.submitBlockedUnconfigured'));
      return;
    }

    var payload = {
      full_name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      message: msgInput.value.trim(),
      status: 'pending'
    };

    setSubmittingState(true);

    try {
      var cfg = window.PORTFOLIO_CONFIG;
      var baseUrl = cfg.SUPABASE_URL.replace(/\/+$/, '');

      // 1. Insert pending testimonial (RLS enforces status === 'pending')
      var insertRes = await fetch(baseUrl + '/rest/v1/testimonials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: cfg.SUPABASE_ANON_KEY,
          Authorization: 'Bearer ' + cfg.SUPABASE_ANON_KEY,
          Prefer: 'return=minimal'
        },
        body: JSON.stringify(payload)
      });

      if (!insertRes.ok) {
        throw new Error('Insert failed with status ' + insertRes.status);
      }

      // 2. Trigger secure Edge Function for email notification via Resend
      var notifyOk = true;
      try {
        var notifyRes = await fetch(
          baseUrl + '/functions/v1/' + (cfg.NOTIFY_FUNCTION_NAME || 'notify-testimonial'),
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              apikey: cfg.SUPABASE_ANON_KEY,
              Authorization: 'Bearer ' + cfg.SUPABASE_ANON_KEY
            },
            body: JSON.stringify({
              full_name: payload.full_name,
              email: payload.email,
              message: payload.message,
              admin_url: window.location.origin + '/admin.html'
            })
          }
        );
        if (!notifyRes.ok) notifyOk = false;
      } catch (notifyErr) {
        notifyOk = false;
      }

      e.target.reset();
      showFormFeedback(
        notifyOk ? 'success' : 'warning',
        notifyOk ? t('testimonials.submitSuccess') : t('testimonials.submitSavedNotifyWarn')
      );
    } catch (err) {
      showFormFeedback('error', t('testimonials.submitError'));
    } finally {
      setSubmittingState(false);
    }
  }

  function initTestimonials() {
    var form = document.getElementById('testimonial-form');
    if (form) {
      form.addEventListener('submit', handleSubmit);
    }

    var prevBtn = document.getElementById('prev-testimonial');
    var nextBtn = document.getElementById('next-testimonial');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (currentPage > 0) {
          currentPage--;
          renderPublicTestimonials();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        var totalPages = Math.ceil(approvedTestimonials.length / PAGE_SIZE);
        if (currentPage < totalPages - 1) {
          currentPage++;
          renderPublicTestimonials();
        }
      });
    }

    loadApprovedTestimonials();

    window.addEventListener('languagechange', function () {
      var banner = document.getElementById('backend-status-banner');
      if (banner && !banner.hidden) {
        banner.textContent = t('testimonials.backendMissingNotice');
      }
      renderPublicTestimonials();
    });
  }

  document.addEventListener('DOMContentLoaded', initTestimonials);
})();
