/**
 * Certifications section
 * ----------------------------------------------------------------------
 * HOW TO ADD A CERTIFICATE:
 *   1. Put the certificate image (JPG/PNG) inside:  assets/certificates/
 *      and, optionally, the original PDF inside:    assets/certificates/pdf/
 *   2. Add one new object at the END of the CERTIFICATES list below.
 *   3. Save. The newest certificate (the LAST one in the list) is shown FIRST.
 *
 * Fields:
 *   title   -> certificate name (required)
 *   issuer  -> organization that issued it (optional)
 *   date    -> e.g. 'Jan 2026' (optional)
 *   image   -> path to the certificate image (required)
 *   pdf     -> path to the original PDF (optional, shows a "View PDF" link)
 *   url     -> online verification link (optional, shows a "Verify" link)
 *
 * Image tip: use the same size for all images (1600 x 1131 px, landscape)
 * so every card looks identical.
 */
(function () {
  'use strict';

  // Oldest first -> newest LAST. The page shows the list in reverse (newest on top).
  var CERTIFICATES = [
    {
      title: 'Success Mindset',
      issuer: 'HP LIFE',
      date: 'Jun 2024',
      image: 'assets/certificates/success-mindset-hp-life.jpg',
      pdf: 'assets/certificates/pdf/success-mindset-hp-life.pdf',
      url: ''
    },
    {
      title: 'Public Relations & Communication Skills',
      issuer: 'Rwaq',
      date: 'Jun 2024',
      image: 'assets/certificates/communication-skills-rwaq.jpg',
      pdf: 'assets/certificates/pdf/communication-skills-rwaq.pdf',
      url: ''
    },
    {
      title: 'Learn HTML & CSS',
      issuer: 'Mahara-Tech (ITI)',
      date: '2025',
      image: 'assets/certificates/html-css-mahara-tech.jpg',
      pdf: 'assets/certificates/pdf/html-css-mahara-tech.pdf',
      url: ''
    },
    {
      title: 'Algorithm Analysis & Design: A to Z',
      issuer: 'Udemy',
      date: 'May 2025',
      image: 'assets/certificates/algorithm-analysis-udemy.jpg',
      pdf: 'assets/certificates/pdf/algorithm-analysis-udemy.pdf',
      url: 'https://ude.my/UC-984700ca-3a66-4e3c-aec8-c9338da0a7a3'
    },
    {
      title: 'Data Analytics Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'Jan 2026',
      image: 'assets/certificates/data-analytics-essentials-cisco.jpg',
      pdf: 'assets/certificates/pdf/data-analytics-essentials-cisco.pdf',
      url: ''
    },
    {
      title: 'Business Fundamentals',
      issuer: 'Mazen Analytics',
      date: 'Aug 2026',
      image: 'assets/certificates/business-fundamentals-mazen.jpg',
      pdf: 'assets/certificates/pdf/business-fundamentals-mazen.pdf',
      url: ''
    },
    {
      title: 'Data Analysis Diploma',
      issuer: 'Mazen Analytics',
      date: 'Dec 2026',
      image: 'assets/certificates/data-analysis-diploma-mazen.jpg',
      pdf: 'assets/certificates/pdf/Data Analysis Deploma.pdf',
      url: 'https://mazenanalytics.com/verify_certificate.php?code=MAZ-DIP-CA21B0-F3B72E-BAF9C5'
    }
    
    // ADD NEW CERTIFICATES HERE (add a comma after the previous one).
    // The last item in this list appears first on the website.
  ];

  var shown = [];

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

    // Newest (last in the list) first
    shown = CERTIFICATES.slice().reverse();

    if (!CERTIFICATES.length) {
      grid.innerHTML = '';
      grid.hidden = true;
      if (empty) empty.hidden = false;
      return;
    }

    grid.hidden = false;
    if (empty) empty.hidden = true;

    grid.innerHTML = shown.map(function (cert, index) {
      var meta = [cert.issuer, cert.date].filter(Boolean).map(escapeHtml).join(' · ');
      var links = '';
      if (cert.pdf) {
        links += '<a class="cert-pdf" href="' + escapeHtml(cert.pdf) + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(tr('certifications.viewPdf')) + '</a>';
      }
      if (cert.url) {
        links += '<a class="cert-verify" href="' + escapeHtml(cert.url) + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(tr('certifications.verify')) + '</a>';
      }
      var actions = links ? '<div class="cert-actions">' + links + '</div>' : '';
      return (
        '<article class="cert-card glass-card reveal-up is-visible">' +
        '<button type="button" class="cert-thumb" data-cert-index="' + index + '" aria-label="' +
        escapeHtml(tr('certifications.view') + ': ' + cert.title) + '">' +
        '<img src="' + escapeHtml(cert.image) + '" alt="' + escapeHtml(cert.title) + '" loading="lazy">' +
        '</button>' +
        '<div class="cert-info">' +
        '<h3 class="cert-title">' + escapeHtml(cert.title) + '</h3>' +
        (meta ? '<p class="cert-meta">' + meta + '</p>' : '') +
        actions +
        '</div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('.cert-thumb').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openLightbox(shown[Number(btn.getAttribute('data-cert-index'))]);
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
