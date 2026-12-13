/**
 * Admin Testimonial Moderation Portal
 * Authenticates via Supabase Auth (`/auth/v1/token`) and manages testimonial statuses.
 */
(function () {
  var SESSION_KEY = 'mn_admin_session';
  var allItems = [];
  var activeFilter = 'all';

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

  function getSession() {
    try {
      var raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function saveSession(session) {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch (e) {}
  }

  function clearSession() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  function showPanel(panelId) {
    ['admin-config-notice', 'admin-login-panel', 'admin-dashboard-panel'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.hidden = id !== panelId;
    });
  }

  function formatDate(iso) {
    if (!iso) return '';
    try {
      var lang = window.PortfolioI18n ? window.PortfolioI18n.getLang() : 'en';
      return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date(iso));
    } catch (e) {
      return iso;
    }
  }

  function updateCounters() {
    var counts = { all: allItems.length, pending: 0, approved: 0, rejected: 0 };
    allItems.forEach(function (item) {
      if (counts[item.status] !== undefined) counts[item.status]++;
    });
    document.getElementById('count-all').textContent = String(counts.all);
    document.getElementById('count-pending').textContent = String(counts.pending);
    document.getElementById('count-approved').textContent = String(counts.approved);
    document.getElementById('count-rejected').textContent = String(counts.rejected);
  }

  function renderList() {
    var list = document.getElementById('admin-list');
    if (!list) return;

    var filtered =
      activeFilter === 'all'
        ? allItems
        : allItems.filter(function (i) {
            return i.status === activeFilter;
          });

    if (!filtered.length) {
      list.innerHTML =
        '<div class="glass-card testimonial-empty"><p>' + escapeHtml(t('admin.noItems')) + '</p></div>';
      return;
    }

    list.innerHTML = filtered
      .map(function (item) {
        return (
          '<article class="glass-card admin-item" data-id="' +
          escapeHtml(item.id) +
          '">' +
          '<div class="admin-item-header">' +
          '<div>' +
          '<strong>' +
          escapeHtml(item.full_name) +
          '</strong>' +
          '<div class="author-date">' +
          escapeHtml(item.email) +
          ' · ' +
          escapeHtml(formatDate(item.created_at)) +
          '</div>' +
          '</div>' +
          '<span class="status-pill status-pill--' +
          escapeHtml(item.status) +
          '">' +
          escapeHtml(item.status) +
          '</span>' +
          '</div>' +
          '<p class="project-desc">' +
          escapeHtml(item.message) +
          '</p>' +
          '<div class="admin-item-actions">' +
          (item.status !== 'approved'
            ? '<button type="button" class="btn btn-primary btn-sm" data-action="approved" data-id="' +
              escapeHtml(item.id) +
              '">' +
              escapeHtml(t('admin.approve')) +
              '</button>'
            : '') +
          (item.status !== 'rejected'
            ? '<button type="button" class="btn btn-secondary btn-sm" data-action="rejected" data-id="' +
              escapeHtml(item.id) +
              '">' +
              escapeHtml(t('admin.reject')) +
              '</button>'
            : '') +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="delete" data-id="' +
          escapeHtml(item.id) +
          '">' +
          escapeHtml(t('admin.delete')) +
          '</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    list.querySelectorAll('button[data-action]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var action = btn.getAttribute('data-action');
        var id = btn.getAttribute('data-id');
        if (action === 'delete') {
          deleteTestimonial(id);
        } else {
          updateStatus(id, action);
        }
      });
    });
  }

  async function fetchTestimonials() {
    var session = getSession();
    if (!session || !session.access_token) {
      showPanel('admin-login-panel');
      return;
    }

    var cfg = window.PORTFOLIO_CONFIG;
    var baseUrl = cfg.SUPABASE_URL.replace(/\/+$/, '');

    try {
      var res = await fetch(baseUrl + '/rest/v1/testimonials?select=*&order=created_at.desc', {
        headers: {
          apikey: cfg.SUPABASE_ANON_KEY,
          Authorization: 'Bearer ' + session.access_token
        }
      });

      if (res.status === 401 || res.status === 403) {
        clearSession();
        showPanel('admin-login-panel');
        return;
      }

      if (!res.ok) throw new Error('HTTP ' + res.status);
      allItems = await res.json();
      updateCounters();
      renderList();
    } catch (err) {
      showToast(err.message || 'Error loading submissions');
    }
  }

  async function updateStatus(id, nextStatus) {
    var session = getSession();
    if (!session) return;

    var cfg = window.PORTFOLIO_CONFIG;
    var baseUrl = cfg.SUPABASE_URL.replace(/\/+$/, '');

    try {
      var res = await fetch(baseUrl + '/rest/v1/testimonials?id=eq.' + encodeURIComponent(id), {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          apikey: cfg.SUPABASE_ANON_KEY,
          Authorization: 'Bearer ' + session.access_token
        },
        body: JSON.stringify({
          status: nextStatus,
          reviewed_at: new Date().toISOString()
        })
      });

      if (!res.ok) throw new Error('Update failed');
      await fetchTestimonials();
    } catch (err) {
      showToast(err.message);
    }
  }

  async function deleteTestimonial(id) {
    if (!window.confirm(t('admin.confirmDelete'))) return;

    var session = getSession();
    if (!session) return;

    var cfg = window.PORTFOLIO_CONFIG;
    var baseUrl = cfg.SUPABASE_URL.replace(/\/+$/, '');

    try {
      var res = await fetch(baseUrl + '/rest/v1/testimonials?id=eq.' + encodeURIComponent(id), {
        method: 'DELETE',
        headers: {
          apikey: cfg.SUPABASE_ANON_KEY,
          Authorization: 'Bearer ' + session.access_token
        }
      });

      if (!res.ok) throw new Error('Delete failed');
      await fetchTestimonials();
    } catch (err) {
      showToast(err.message);
    }
  }

  function showToast(msg) {
    var container = document.getElementById('toast-container');
    if (!container) return;
    var toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(function () {
      toast.remove();
    }, 3200);
  }

  async function handleLogin(e) {
    e.preventDefault();
    var email = document.getElementById('admin-email').value.trim();
    var password = document.getElementById('admin-password').value;
    var feedback = document.getElementById('admin-login-feedback');
    var btn = document.getElementById('admin-login-btn');

    feedback.hidden = true;
    btn.disabled = true;
    btn.classList.add('loading');

    try {
      var cfg = window.PORTFOLIO_CONFIG;
      var baseUrl = cfg.SUPABASE_URL.replace(/\/+$/, '');

      var res = await fetch(baseUrl + '/auth/v1/token?grant_type=password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: cfg.SUPABASE_ANON_KEY
        },
        body: JSON.stringify({ email: email, password: password })
      });

      var data = await res.json();
      if (!res.ok || !data.access_token) {
        throw new Error(t('admin.loginError'));
      }

      saveSession({
        access_token: data.access_token,
        email: (data.user && data.user.email) || email
      });

      document.getElementById('admin-user-email').textContent =
        t('admin.signedInAs') + ' ' + ((data.user && data.user.email) || email);

      showPanel('admin-dashboard-panel');
      await fetchTestimonials();
    } catch (err) {
      feedback.className = 'form-feedback error';
      feedback.textContent = err.message || t('admin.loginError');
      feedback.hidden = false;
    } finally {
      btn.disabled = false;
      btn.classList.remove('loading');
    }
  }

  function initAdmin() {
    if (!window.isSupabaseConfigured || !window.isSupabaseConfigured()) {
      showPanel('admin-config-notice');
      return;
    }

    var loginForm = document.getElementById('admin-login-form');
    if (loginForm) loginForm.addEventListener('submit', handleLogin);

    var refreshBtn = document.getElementById('admin-refresh-btn');
    if (refreshBtn) refreshBtn.addEventListener('click', fetchTestimonials);

    var signoutBtn = document.getElementById('admin-signout-btn');
    if (signoutBtn) {
      signoutBtn.addEventListener('click', function () {
        clearSession();
        showPanel('admin-login-panel');
      });
    }

    document.querySelectorAll('.filter-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        document.querySelectorAll('.filter-tab').forEach(function (tEl) {
          tEl.classList.remove('active');
          tEl.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        activeFilter = tab.getAttribute('data-filter') || 'all';
        renderList();
      });
    });

    var session = getSession();
    if (session && session.access_token) {
      document.getElementById('admin-user-email').textContent =
        t('admin.signedInAs') + ' ' + (session.email || '');
      showPanel('admin-dashboard-panel');
      fetchTestimonials();
    } else {
      showPanel('admin-login-panel');
    }

    window.addEventListener('languagechange', function () {
      var activeSession = getSession();
      if (activeSession && activeSession.email) {
        document.getElementById('admin-user-email').textContent =
          t('admin.signedInAs') + ' ' + activeSession.email;
      }
      renderList();
    });
  }

  document.addEventListener('DOMContentLoaded', initAdmin);
})();
