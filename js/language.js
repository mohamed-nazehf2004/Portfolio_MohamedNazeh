/**
 * English-only text system.
 * Applies the strings below to every [data-i18n] / [data-i18n-html] element.
 */
(function () {
  var TRANSLATIONS = {
    en: {
      a11y: {
        skipLink: 'Skip to main content'
      },
      brand: {
        name: 'Mohamed Nazeh',
        role: 'Data & ML'
      },
      nav: {
        home: 'Home',
        about: 'About',
        education: 'Education',
        experience: 'Experience',
        skills: 'Skills',
        projects: 'Projects',
        certifications: 'Certifications',
        testimonials: 'What People Say',
        services: 'Services',
        contact: 'Contact'
      },
      hero: {
        greeting: 'Hello, I’m',
        name: 'Mohamed Nazeh',
        role: 'Data Analyst & Machine Learning Specialist',
        description:
          'I analyze data, uncover valuable insights, and build machine learning models to solve real-world business problems and drive smarter, data-driven decisions.',
        ctaProjects: 'Explore My Projects',
        ctaContact: 'Hire Me',
        stat1Label: 'ML Models Benchmarked',
        stat2Label: 'End-to-End Case Studies',
        stat3Label: 'ML Training 2026',
        consoleTitle: 'predictive_pipeline.py',
        consoleBadge: 'Active Model',
        metric1Key: 'Workflow',
        metric1Val: 'Clean → EDA → Model',
        metric2Key: 'Core Stack',
        pillTitle: 'Predictive Insights',
        pillSub: '5-Fold Cross-Validation',
        scrollDown: 'Scroll to explore'
      },
      about: {
        tag: 'Profile',
        title: 'About Me',
        p1: 'I’m <span class="text-highlight">Mohamed Nazeh</span>, a <span class="text-highlight">Data Analyst</span> and <span class="text-highlight">Machine Learning Engineer</span>. I turn raw data into actionable insights and build predictive models that support better business decisions.',
        p2: 'I have developed <strong class="project-count" data-project-count>3</strong> <span data-project-noun>projects</span> spanning machine learning, business intelligence, and data analytics. Each one is built end to end, from data cleaning and exploratory analysis to modeling and clear, decision-ready visualizations, using <span class="kw-badge">Python</span>, <span class="kw-badge">SQL</span>, <span class="kw-badge">Data Visualization</span>, and <span class="kw-badge">Machine Learning</span>.',
        vizLabel: 'Analytical Pipeline'
      },
      education: {
        tag: 'Academic Background',
        title: 'Education',
        university: 'Zagazig University',
        gradeLabel: 'Grade:',
        gradeValue: 'Very Good',
        degree: 'Bachelor’s Degree in Computers and Information',
        description:
          'Comprehensive education in computer science and information systems, combining strong technical foundations in programming and data management with practical skills in data analysis and Machine Learning.'
      },
      experience: {
        tag: 'Professional Training',
        title: 'Experience',
        year: '2026',
        position: 'Machine Learning for Data Analysis Trainee',
        organization: 'National Telecommunication Institute (NTI)',
        ministry: 'Ministry of Communications and Information Technology, Egypt',
        bullet1: 'Completed a training program focused on applying Machine Learning to data analysis.',
        bullet2: 'Practiced data cleaning, exploratory analysis, and data visualization.',
        bullet3: 'Built and evaluated predictive models to extract insights from data.'
      },
      skills: {
        tag: 'Capabilities',
        title: 'Technical Skills',
        catA: 'Data Analysis & Visualization',
        catB: 'Programming Languages & Databases',
        catC: 'Computer Science Fundamentals',
        catD: 'Machine Learning',
        items: {
          dataAnalysis: 'Data Analysis',
          dataCleaning: 'Data Cleaning',
          dataPreprocessing: 'Data Preprocessing',
          dataVisualization: 'Data Visualization',
          powerBi: 'Power BI',
          excel: 'Microsoft Excel',
          tableau: 'Tableau',
          python: 'Python',
          sql: 'SQL',
          cpp: 'C++',
          oop: 'Object-Oriented Programming (OOP)',
          dataStructures: 'Data Structures',
          algorithms: 'Algorithms',
          problemSolving: 'Problem Solving',
          cleanCode: 'Clean Code',
          mlFundamentals: 'Machine Learning Fundamentals',
          predictiveModeling: 'Predictive Modeling',
          modelEvaluation: 'Model Evaluation',
          mlPreprocessing: 'Data Preprocessing'
        }
      },
      projects: {
        tag: 'Portfolio Showcase',
        title: 'Featured Projects',
        viewBtn: 'View Project',
        githubBtn: 'GitHub',
        repoPendingLabel: 'GitHub (Pending Link)',
        modalOverview: 'Project Overview',
        modalTech: 'Technologies & Tools',
        modalHighlights: 'Key Analytical Highlights',
        modalRepoNotice: 'Repository URL is ready to be configured in js/projects.js.',
        openRepo: 'Open GitHub Repository',
        discussSimilar: 'Discuss Similar Project'
      },
      certifications: {
        tag: 'Credentials',
        title: 'Certifications',
        empty: 'Certificates will be added here soon.',
        view: 'View certificate',
        verify: 'Verify',
        viewPdf: 'View PDF'
      },
      testimonials: {
        tag: 'Feedback & Reviews',
        title: 'What People Say',
        subtitle: 'Approved client and collaborator feedback, alongside a moderated submission portal.',
        publicTitle: 'Verified Testimonials',
        formTitle: 'Share Your Feedback',
        formNote: 'All submissions are reviewed before being published.',
        labelName: 'Full Name',
        placeholderName: 'Enter your full name',
        labelEmail: 'Email Address',
        placeholderEmail: 'you@example.com',
        labelMessage: 'Feedback / Testimonial Message',
        placeholderMessage: 'Share your experience working with Mohamed...',
        submitBtn: 'Submit Testimonial',
        submittingBtn: 'Submitting...',
        adminLink: 'Admin Moderation Dashboard',
        backendMissingNotice:
          'Backend not connected yet: Supabase credentials are not configured in js/supabase-config.js. Form validation is active, and submissions will save & trigger email notifications once Supabase + Resend are configured (see README.md).',
        emptyPublicConfigured: 'No approved testimonials yet. Be the first to leave verified feedback!',
        emptyPublicUnconfigured:
          'Approved testimonials will automatically appear here once the Supabase backend is connected.',
        loadingPublic: 'Loading approved testimonials...',
        errorLoadPublic: 'Unable to load testimonials right now. Please try again later.',
        valNameRequired: 'Please enter your full name.',
        valNameShort: 'Name must be at least 2 characters.',
        valEmailRequired: 'Please enter your email address.',
        valEmailInvalid: 'Please enter a valid email address.',
        valMessageRequired: 'Please enter your feedback message.',
        valMessageShort: 'Feedback must be at least 10 characters.',
        submitBlockedUnconfigured:
          'Submission cannot be saved yet because the Supabase backend is not configured. Configure js/supabase-config.js first (see README.md).',
        submitSuccess:
          'Thank you! Your testimonial was saved with Pending status and an email notification has been triggered for review.',
        submitSavedNotifyWarn:
          'Your testimonial was saved with Pending status for review, though the instant email notification service returned a warning.',
        submitError: 'Could not submit your testimonial. Please check your connection and try again.'
      },
      services: {
        tag: 'What I Offer',
        title: 'My Services',
        cta: 'Discuss a Project',
        s1: {
          title: 'Data Analysis',
          desc: 'Extracting meaningful insights from structured datasets.'
        },
        s2: {
          title: 'Data Cleaning & Preprocessing',
          desc: 'Preparing reliable and high-quality datasets for analysis.'
        },
        s3: {
          title: 'Data Visualization',
          desc: 'Transforming complex data into clear visual insights.'
        },
        s4: {
          title: 'Dashboard Design (Power BI & Excel)',
          desc: 'Building interactive dashboards for business monitoring.'
        },
        s5: {
          title: 'KPI Reporting',
          desc: 'Tracking and analyzing key performance indicators.'
        },
        s6: {
          title: 'Sales & Business Performance Analysis',
          desc: 'Identifying trends and opportunities for business improvement.'
        },
        s7: {
          title: 'Machine Learning Models',
          desc: 'Developing predictive models to support data-driven decisions.'
        }
      },
      contact: {
        tag: 'Get In Touch',
        title: 'Let’s Work Together',
        description:
          'Have a project in mind or need help turning your data into meaningful insights? Feel free to reach out. I’d be happy to connect and discuss how we can work together.',
        emailLabel: 'Email',
        emailCta: 'Send an Email',
        copyEmail: 'Copy',
        copiedToast: 'Email address copied to clipboard!',
        whatsappLabel: 'WhatsApp',
        whatsappHint: 'Local (Egypt): 01007618705',
        whatsappCta: 'Chat on WhatsApp',
        whatsappGreeting:
          'Hello Mohamed, I visited your portfolio and would like to discuss a data analysis or machine learning project.'
      },
      footer: {
        tagline: 'Data Analyst & Machine Learning Specialist',
        admin: 'Admin',
        copyright: '© 2026 Mohamed Nazeh. Crafted with precision and clean code.'
      },
      admin: {
        portalTag: 'Moderation Portal',
        backToPortfolio: 'Back to Portfolio',
        setupTitle: 'Backend Configuration Required',
        setupDesc:
          'Supabase credentials are not configured yet in js/supabase-config.js. Follow the setup instructions in README.md to connect your Supabase project, apply supabase/schema.sql, and create your admin user in Supabase Authentication.',
        returnTestimonials: 'Return to Portfolio',
        loginTitle: 'Admin Sign In',
        loginDesc: 'Sign in with your Supabase administrator account to moderate submitted testimonials.',
        emailLabel: 'Admin Email',
        passwordLabel: 'Password',
        signInBtn: 'Sign In',
        dashTitle: 'Testimonials Moderation',
        refresh: 'Refresh',
        signOut: 'Sign Out',
        statAll: 'Total',
        statPending: 'Pending',
        statApproved: 'Approved',
        statRejected: 'Rejected',
        filterAll: 'All',
        filterPending: 'Pending',
        filterApproved: 'Approved',
        filterRejected: 'Rejected',
        approve: 'Approve',
        reject: 'Reject',
        delete: 'Delete',
        confirmDelete: 'Permanently delete this testimonial? This action cannot be undone.',
        noItems: 'No testimonials match the selected filter.',
        signedInAs: 'Signed in as:',
        loginError: 'Invalid credentials or unauthorized user.'
      }
    }
  };

  function resolveKey(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : null;
    }, obj);
  }

  function getCurrentLang() {
    return 'en';
  }

  function t(key) {
    var lang = getCurrentLang();
    var value = resolveKey(TRANSLATIONS[lang], key);
    if (value === null) {
      value = resolveKey(TRANSLATIONS.en, key);
    }
    return value !== null ? value : key;
  }

  function updateContactLinks(lang) {
    var greeting = TRANSLATIONS[lang].contact.whatsappGreeting;
    var waUrl = 'https://wa.me/201007618705?text=' + encodeURIComponent(greeting);
    var waLink = document.getElementById('whatsapp-link');
    var waCta = document.getElementById('whatsapp-cta-btn');
    if (waLink) waLink.href = waUrl;
    if (waCta) waCta.href = waUrl;
  }

  function applyLanguage() {
    var normalized = 'en';

    document.documentElement.setAttribute('lang', 'en');
    document.documentElement.setAttribute('dir', 'ltr');

    // Update page title
    if (document.body.classList.contains('admin-body')) {
      document.title = 'Admin Moderation | Mohamed Nazeh Portfolio';
    } else {
      document.title = 'Mohamed Nazeh | Data Analyst & Machine Learning Specialist';
    }

    // Text nodes
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = resolveKey(TRANSLATIONS[normalized], el.getAttribute('data-i18n'));
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    // HTML nodes (for highlighted technical keywords)
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var val = resolveKey(TRANSLATIONS[normalized], el.getAttribute('data-i18n-html'));
      if (typeof val === 'string') {
        el.innerHTML = val;
      }
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = resolveKey(TRANSLATIONS[normalized], el.getAttribute('data-i18n-placeholder'));
      if (typeof val === 'string') {
        el.setAttribute('placeholder', val);
      }
    });

    updateContactLinks(normalized);
    window.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: normalized, dir: 'ltr' } }));
  }

  function initLanguage() {
    applyLanguage();
  }

  window.PortfolioI18n = {
    t: t,
    getLang: getCurrentLang,
    setLang: function () {
      applyLanguage();
    }
  };

  document.addEventListener('DOMContentLoaded', initLanguage);
})();
