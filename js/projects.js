/**
 * Featured Projects Data, Bilingual Content, Custom SVG Visuals & Details Modal
 * --------------------------------------------------------------------------
 * TO ADD YOUR GITHUB REPOSITORY LINKS:
 * Set `githubUrl` on any project below (for example: 'https://github.com/mohamednazeh/car-price-prediction').
 * When `githubUrl` is provided, the GitHub button automatically appears on both the card and modal.
 */
(function () {
  var PROJECTS = [
    {
      id: 'car-price-prediction',
      num: '01',
      githubUrl: '', // TODO: Add actual GitHub repository URL when ready
      visualType: 'automotive-ml',
      image: 'assets/Projects/1.png',
      en: {
        title: 'Car Price Prediction',
        description:
          'A Machine Learning model that predicts car prices based on specifications such as brand, engine size, horsepower, and weight. SVM achieved the best performance among six evaluated models.',
        technologies: [
          'Linear Regression',
          'Support Vector Machine (SVM)',
          'Decision Tree',
          'Random Forest',
          'Gradient Boosting',
          'K-Nearest Neighbors (KNN)',
          'Preprocessing Pipeline',
          '5-Fold Cross-Validation'
        ],
        highlights: [
          'Built a unified preprocessing pipeline handling encoding, scaling, and feature transformations.',
          'Trained and benchmarked six regression algorithms: Linear Regression, SVM, Decision Tree, Random Forest, Gradient Boosting, and KNN.',
          'Validated generalization reliably using 5-Fold Cross-Validation, with SVM achieving the top performance.'
        ]
      },
      ar: {
        title: 'نموذج التنبؤ بأسعار السيارات',
        description:
          'نموذج تعلم آلة يتنبأ بأسعار السيارات استناداً إلى المواصفات مثل العلامة التجارية، سعة المحرك، القدرة الحصانية، والوزن. حقق نموذج SVM أفضل أداء من بين ستة نماذج تم تقييمها.',
        technologies: [
          'Linear Regression',
          'Support Vector Machine (SVM)',
          'Decision Tree',
          'Random Forest',
          'Gradient Boosting',
          'K-Nearest Neighbors (KNN)',
          'Preprocessing Pipeline',
          '5-Fold Cross-Validation'
        ],
        highlights: [
          'بناء خط معالجة مسبقة متكامل (Pipeline) لمعالجة الترميز وتوحيد المقاييس وتجهيز الميزات.',
          'تدريب ومقارنة ست خوارزميات انحدار: Linear Regression وSVM وDecision Tree وRandom Forest وGradient Boosting وKNN.',
          'التحقق من دقة التعميم عبر التحقق المتقاطع (5-Fold Cross-Validation) حيث تفوق نموذج SVM.'
        ]
      }
    },
    {
      id: 'call-center-powerbi',
      num: '02',
      image: 'assets/Projects/2.png',
      githubUrl: '', // TODO: Add actual GitHub repository URL when ready
      visualType: 'powerbi-dashboard',
      en: {
        title: 'Call Center Performance Analysis (Power BI)',
        description:
          'An interactive dashboard analyzing Salla’s call center performance, combining three months of data (February to April) into one data model to identify strengths, weaknesses, and opportunities to improve operational efficiency and customer experience.',
        technologies: [
          'Power BI',
          'DAX Measures',
          'Data Modeling',
          'Drill-Through',
          'What-If Analysis',
          'Interactive Slicers & Filters',
          'Dynamic KPIs & Cards'
        ],
        highlights: [
          'Unified three months of call center records (February to April) into a structured analytical data model.',
          'Engineered custom DAX measures, dynamic KPI cards, and interactive slicers for multi-dimensional exploration.',
          'Implemented Drill-Through pages and What-If scenarios to uncover operational bottlenecks and enhance customer experience.'
        ]
      },
      ar: {
        title: 'تحليل أداء مركز الاتصال (Power BI)',
        description:
          'لوحة تحكم تفاعلية لتحليل أداء مركز الاتصال لشركة سلة، تجمع بيانات ثلاثة أشهر (من فبراير إلى أبريل) في نموذج بيانات واحد لتحديد نقاط القوة والضعف وفرص تحسين الكفاءة التشغيلية وتجربة العملاء.',
        technologies: [
          'Power BI',
          'DAX Measures',
          'Data Modeling',
          'Drill-Through',
          'What-If Analysis',
          'Interactive Slicers & Filters',
          'Dynamic KPIs & Cards'
        ],
        highlights: [
          'دمج بيانات ثلاثة أشهر (فبراير إلى أبريل) في نموذج بيانات مترابط ومنظم للتحليل.',
          'تصميم مقاييس DAX مخصصة وبطاقات مؤشرات أداء ديناميكية وفلاتر تفاعلية متعددة الأبعاد.',
          'تفعيل صفحات التعمق (Drill-Through) وتحليل السيناريوهات (What-If) لاكتشاف فرص رفع الكفاءة.'
        ]
      }
    },
    {
      id: 'misuo-furniture-excel',
      num: '03',
      image: 'assets/Projects/3.png',
      githubUrl: '', // TODO: Add actual GitHub repository URL when ready
      visualType: 'excel-sales',
      en: {
        title: 'MISUO Furniture Sales Dashboard (Excel)',
        description:
          'A dynamic dashboard tracking sales and operations, including total sales and orders, top-performing products and colors, sales by region and platform, delivery performance, top distributors, and customer profitability.',
        technologies: [
          'Microsoft Excel',
          'Data Cleaning',
          'Handling Missing Values',
          'Dynamic Dashboard',
          'Data Visualization'
        ],
        highlights: [
          'Cleaned raw sales datasets and systematically handled missing values to ensure reporting accuracy.',
          'Tracked total sales, order volumes, top-performing products and colors, and regional/platform breakdowns.',
          'Analyzed delivery performance, top distributors, and customer profitability through dynamic Excel visuals.'
        ]
      },
      ar: {
        title: 'لوحة تحكم مبيعات أثاث MISUO (Excel)',
        description:
          'لوحة تحكم ديناميكية لمتابعة المبيعات والعمليات، تشمل إجمالي المبيعات والطلبات، والمنتجات والألوان الأعلى أداءً، والمبيعات حسب المنطقة والمنصة، وأداء التوصيل، وأفضل الموزعين، وربحية العملاء.',
        technologies: [
          'Microsoft Excel',
          'تنظيف البيانات',
          'معالجة القيم المفقودة',
          'لوحة تحكم ديناميكية',
          'تصور البيانات'
        ],
        highlights: [
          'تنظيف بيانات المبيعات الخام ومعالجة القيم المفقودة لضمان دقة التقارير والمؤشرات.',
          'تتبع إجمالي المبيعات والطلبات وأكثر المنتجات والألوان مبيعاً وتوزيع المبيعات حسب المناطق والمنصات.',
          'تحليل كفاءة التوصيل وأداء الموزعين وربحية العملاء عبر رسوم بيانية تفاعلية في Excel.'
        ]
      }
    }
  ];

  var lastFocusedElement = null;

  function getVisualImg(src, alt) {
    if (!src) return '';
    return (
      '<img src="' + escapeHtml(src) + '" ' +
      'alt="' + escapeHtml(alt || '') + '" ' +
      'loading="lazy" decoding="async" class="project-img">'
    );
  }

  function hasValidRepo(url) {
    return typeof url === 'string' && /^https?:\/\/.+/i.test(url.trim());
  }

  // Keeps the "I have developed N projects" sentence in About in sync with the PROJECTS list
  function updateProjectCount() {
    var total = PROJECTS.length;
    document.querySelectorAll('[data-project-count]').forEach(function (el) {
      el.textContent = total;
    });
    document.querySelectorAll('[data-project-noun]').forEach(function (el) {
      el.textContent = total === 1 ? 'project' : 'projects';
    });
  }

  function renderProjects() {
    var grid = document.getElementById('projects-grid');
    if (!grid || !window.PortfolioI18n) return;

    updateProjectCount();

    var lang = window.PortfolioI18n.getLang();
    var t = window.PortfolioI18n.t;

    grid.innerHTML = PROJECTS.map(function (proj, index) {
      var copy = proj[lang] || proj.en;
      var tagsHtml = copy.technologies
        .map(function (tech) {
          return '<span class="tech-tag">' + escapeHtml(tech) + '</span>';
        })
        .join('');

      var githubBtnHtml = hasValidRepo(proj.githubUrl)
        ? '<a href="' +
          escapeHtml(proj.githubUrl) +
          '" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">' +
          '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>' +
          '<span>' +
          escapeHtml(t('projects.githubBtn')) +
          '</span></a>'
        : '';

      return (
        '<article class="project-card glass-card reveal-up is-visible" style="--delay:' +
        index * 0.08 +
        's" data-tilt>' +
        '<div class="project-visual">' +
        '<span class="project-num">' +
        escapeHtml(proj.num) +
        '</span>' +
        getVisualImg(proj.image, copy.title) +
        '</div>' +
        '<div class="project-body">' +
        '<h3 class="project-title">' +
        escapeHtml(copy.title) +
        '</h3>' +
        '<p class="project-desc">' +
        escapeHtml(copy.description) +
        '</p>' +
        '<div class="project-tags">' +
        tagsHtml +
        '</div>' +
        '<div class="project-actions">' +
        '<button type="button" class="btn btn-primary btn-sm view-project-btn" data-project-id="' +
        escapeHtml(proj.id) +
        '">' +
        '<span>' +
        escapeHtml(t('projects.viewBtn')) +
        '</span>' +
        '<svg class="icon-sm btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>' +
        '</button>' +
        githubBtnHtml +
        '</div>' +
        '</div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('.view-project-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openProjectModal(btn.getAttribute('data-project-id'), btn);
      });
    });

    if (window.PortfolioAnimations && window.PortfolioAnimations.refreshTilt) {
      window.PortfolioAnimations.refreshTilt();
    }
  }

  function openProjectModal(projectId, triggerEl) {
    var modal = document.getElementById('project-modal');
    var modalBody = document.getElementById('modal-body');
    if (!modal || !modalBody || !window.PortfolioI18n) return;

    var proj = PROJECTS.find(function (p) {
      return p.id === projectId;
    });
    if (!proj) return;

    lastFocusedElement = triggerEl || document.activeElement;
    var lang = window.PortfolioI18n.getLang();
    var t = window.PortfolioI18n.t;
    var copy = proj[lang] || proj.en;

    var techHtml = copy.technologies
      .map(function (tech) {
        return '<span class="tech-tag">' + escapeHtml(tech) + '</span>';
      })
      .join('');

    var highlightsHtml = copy.highlights
      .map(function (item) {
        return (
          '<li>' +
          '<svg class="list-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' +
          '<span>' +
          escapeHtml(item) +
          '</span></li>'
        );
      })
      .join('');

    var repoAction = hasValidRepo(proj.githubUrl)
      ? '<a href="' +
        escapeHtml(proj.githubUrl) +
        '" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">' +
        escapeHtml(t('projects.openRepo')) +
        '</a>'
      : '<span class="placeholder-note">' + escapeHtml(t('projects.modalRepoNotice')) + '</span>';

    modalBody.innerHTML =
      '<div class="modal-visual">' +
      getVisualImg(proj.image, copy.title) +
      '</div>' +
      '<h3 id="modal-project-title">' +
      escapeHtml(copy.title) +
      '</h3>' +
      '<p class="modal-section-label">' +
      escapeHtml(t('projects.modalOverview')) +
      '</p>' +
      '<p class="project-desc">' +
      escapeHtml(copy.description) +
      '</p>' +
      '<p class="modal-section-label">' +
      escapeHtml(t('projects.modalHighlights')) +
      '</p>' +
      '<ul class="modal-highlights">' +
      highlightsHtml +
      '</ul>' +
      '<p class="modal-section-label">' +
      escapeHtml(t('projects.modalTech')) +
      '</p>' +
      '<div class="project-tags">' +
      techHtml +
      '</div>' +
      '<div class="modal-footer">' +
      repoAction +
      '<a href="#contact" class="btn btn-primary btn-sm" id="modal-discuss-btn">' +
      escapeHtml(t('projects.discussSimilar')) +
      '</a>' +
      '</div>';

    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    var discussBtn = document.getElementById('modal-discuss-btn');
    if (discussBtn) {
      discussBtn.addEventListener('click', closeProjectModal);
    }

    var closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    var modal = document.getElementById('project-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function initProjects() {
    renderProjects();

    var modal = document.getElementById('project-modal');
    var closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeProjectModal);
    }
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeProjectModal();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeProjectModal();
    });

    window.addEventListener('languagechange', renderProjects);
  }

  document.addEventListener('DOMContentLoaded', initProjects);
})();