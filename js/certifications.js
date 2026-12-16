/**
 * Certifications section
 * ----------------------------------------------------------------------
 * HOW TO ADD A CERTIFICATE:
 *   1. Put the certificate image inside:  assets/certificates/
 *      (e.g. assets/certificates/google-data-analytics.jpg)
 *   2. Add one new object to the CERTIFICATES list below.
 *   3. Save. The card appears automatically in the Certifications section.
 *
 * Fields:
 *   title   -> certificate name (required)
 *   issuer  -> organization that issued it (optional)
 *   date    -> e.g. 'Jan 2026' (optional)
 *   image   -> path to the certificate image (required)
 *   url     -> verification link (optional, shows a "Verify" button)
 *
 * Leave the list empty to show a "coming soon" message instead.
 */
(function () {
  'use strict';

  var CERTIFICATES = [
    /* Example (remove the comment marks and edit):
    {
      title: 'Data Analysis with Python',
      issuer: 'Example Academy',
      date: 'Jan 2026',
      image: 'assets/certificates/example.jpg',
      url: ''
    },
    */
  ];

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function tr(key) {
    return window.PortfolioI18n ? window.PortfolioI18n.t(key) : key;
  }

  function renderCertificates() {
    var grid = document.getElementById('certs-grid');
    var empty = document.getElementById('certs-empty');
    if (!grid) return;

    if (!CERTIFICATES.length) {
      grid.innerHTML = '';
      grid.hidden = true;
      if (empty) empty.hidden = false;
      return;
    }

    grid.hidden = false;
    if (empty) empty.hidden = true;

    grid.innerHTML = CERTIFICATES.map(function (cert, index) {
      var meta = [cert.issuer, cert.date].filter(Boolean).map(escapeHtml).join(' · ');
      var verify = cert.url
        ? '<a class="cert-verify" href="' + escapeHtml(cert.url) + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(tr('certifications.verify')) + '</a>'
        : '';
      return (
        '<article class="cert-card glass-card reveal-up is-visible">' +
        '<button type="button" class="cert-thumb" data-cert-index="' + index + '" aria-label="' +
        escapeHtml(tr('certifications.view') + ': ' + cert.title) + '">' +
        '<img src="' + escapeHtml(cert.image) + '" alt="' + escapeHtml(cert.title) + '" loading="lazy">' +
        '</button>' +
        '<div class="cert-info">' +
        '<h3 class="cert-title">' + escapeHtml(cert.title) + '</h3>' +
        (meta ? '<p class="cert-meta">' + meta + '</p>' : '') +
        verify +
        '</div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('.cert-thumb').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openLightbox(CERTIFICATES[Number(btn.getAttribute('data-cert-index'))]);
      });
    });
  }

  function openLightbox(cert) {
    var box = document.getElementById('cert-lightbox');
    var img = document.getElementById('cert-lightbox-img');
    if (!box || !img || !cert) return;
    img.src = cert.image;
    img.alt = cert.title;
    box.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    var box = document.getElementById('cert-lightbox');
    if (!box || box.hidden) return;
    box.hidden = true;
    document.body.style.overflow = '';
  }

  function initCertificates() {
    renderCertificates();

    var box = document.getElementById('cert-lightbox');
    var closeBtn = document.getElementById('cert-lightbox-close');
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (box) {
      box.addEventListener('click', function (e) {
        if (e.target === box) closeLightbox();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLightbox();
    });

    window.addEventListener('languagechange', renderCertificates);
  }

  document.addEventListener('DOMContentLoaded', initCertificates);
})();
