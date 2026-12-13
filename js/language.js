/**
 * Bilingual English / Arabic Localization System (LTR / RTL)
 * Persists selected language in localStorage and updates all DOM strings & attributes.
 */
(function () {
  var STORAGE_KEY = 'mn_lang';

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
        testimonials: 'Testimonials',
        services: 'Services',
        contact: 'Contact'
      },
      hero: {
        badge: 'Junior Data Analyst & ML Practitioner',
        greeting: 'Hello, I’m',
        name: 'Mohamed Nazeh',
        role: 'Data Analyst & Machine Learning Specialist',
        description:
          'Turning raw data into actionable insights. Focused on predictive modeling to solve real business challenges. Committed to continuous growth and measurable impact.',
        ctaProjects: 'Explore My Projects',
        ctaContact: 'Get In Touch',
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
        p1: 'I’m a <span class="text-highlight">Junior Data Analyst</span> passionate about turning data into insights that support better decisions.',
        p2: 'I’m developing my skills in <span class="kw-badge">Python</span>, <span class="kw-badge">SQL</span>, <span class="kw-badge">Data Visualization</span>, and <span class="kw-badge">Machine Learning</span> through hands-on projects that solve real-world problems.',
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
      testimonials: {
        tag: 'Feedback & Reviews',
        title: 'Client Testimonials',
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
    },
    ar: {
      a11y: {
        skipLink: 'الانتقال إلى المحتوى الرئيسي'
      },
      brand: {
        name: 'محمد نزيه',
        role: 'تحليل البيانات وتعلم الآلة'
      },
      nav: {
        home: 'الرئيسية',
        about: 'نبذة عني',
        education: 'التعليم',
        experience: 'الخبرة',
        skills: 'المهارات',
        projects: 'المشاريع',
        testimonials: 'آراء العملاء',
        services: 'الخدمات',
        contact: 'تواصل معي'
      },
      hero: {
        badge: 'محلل بيانات وممارس تعلم الآلة',
        greeting: 'مرحباً، أنا',
        name: 'محمد نزيه',
        role: 'محلل بيانات ومتخصص في تعلم الآلة',
        description:
          'تحويل البيانات الخام إلى رؤى عملية قابلة للتنفيذ. أركز على النمذجة التنبؤية لحل تحديات الأعمال الحقيقية، مع التزام مستمر بالتطور وتحقيق أثر ملموس.',
        ctaProjects: 'استكشف مشاريعي',
        ctaContact: 'تواصل معي',
        stat1Label: 'نماذج تعلم آلة تم تقييمها',
        stat2Label: 'دراسات حالة متكاملة',
        stat3Label: 'تدريب تعلم الآلة 2026',
        consoleTitle: 'predictive_pipeline.py',
        consoleBadge: 'نموذج نشط',
        metric1Key: 'سير العمل',
        metric1Val: 'تنظيف ← استكشاف ← نمذجة',
        metric2Key: 'الأدوات الأساسية',
        pillTitle: 'رؤى تنبؤية',
        pillSub: 'التحقق المتقاطع 5-Fold CV',
        scrollDown: 'مرر للأسفل للاستكشاف'
      },
      about: {
        tag: 'نبذة شخصية',
        title: 'نبذة عني',
        p1: 'أنا <span class="text-highlight">محلل بيانات مبتدئ</span> شغوف بتحويل البيانات إلى رؤى واضحة تدعم اتخاذ قرارات أفضل.',
        p2: 'أطوّر مهاراتي في <span class="kw-badge">Python</span> و<span class="kw-badge">SQL</span> و<span class="kw-badge">تصور البيانات</span> و<span class="kw-badge">تعلم الآلة</span> من خلال مشاريع عملية تعالج مشكلات واقعية.',
        vizLabel: 'مسار تحليل البيانات'
      },
      education: {
        tag: 'المؤهل الأكاديمي',
        title: 'التعليم',
        university: 'جامعة الزقازيق',
        gradeLabel: 'التقدير:',
        gradeValue: 'جيد جداً',
        degree: 'بكالوريوس الحاسبات والمعلومات',
        description:
          'تعليم شامل في علوم الحاسب ونظم المعلومات، يجمع بين الأسس التقنية القوية في البرمجة وإدارة البيانات والمهارات العملية في تحليل البيانات وتعلم الآلة.'
      },
      experience: {
        tag: 'التدريب المهني',
        title: 'الخبرة والتدريب',
        year: '2026',
        position: 'متدرب تعلم الآلة لتحليل البيانات',
        organization: 'المعهد القومي للاتصالات (NTI)',
        ministry: 'وزارة الاتصالات وتكنولوجيا المعلومات، مصر',
        bullet1: 'إتمام برنامج تدريبي متخصص في تطبيق تقنيات تعلم الآلة على تحليل البيانات.',
        bullet2: 'التطبيق العملي على تنظيف البيانات والتحليل الاستكشافي وتصور البيانات.',
        bullet3: 'بناء وتقييم نماذج تنبؤية لاستخراج رؤى دقيقة من البيانات.'
      },
      skills: {
        tag: 'القدرات التقنية',
        title: 'المهارات التقنية',
        catA: 'تحليل البيانات وتصورها',
        catB: 'لغات البرمجة وقواعد البيانات',
        catC: 'أساسيات علوم الحاسب',
        catD: 'تعلم الآلة',
        items: {
          dataAnalysis: 'تحليل البيانات',
          dataCleaning: 'تنظيف البيانات',
          dataPreprocessing: 'معالجة البيانات المسبقة',
          dataVisualization: 'تصور البيانات',
          powerBi: 'Power BI',
          excel: 'Microsoft Excel',
          tableau: 'Tableau',
          python: 'Python',
          sql: 'SQL',
          cpp: 'C++',
          oop: 'البرمجة كائنية التوجه (OOP)',
          dataStructures: 'هياكل البيانات',
          algorithms: 'الخوارزميات',
          problemSolving: 'حل المشكلات',
          cleanCode: 'كتابة كود نظيف (Clean Code)',
          mlFundamentals: 'أساسيات تعلم الآلة',
          predictiveModeling: 'النمذجة التنبؤية',
          modelEvaluation: 'تقييم النماذج',
          mlPreprocessing: 'تجهيز البيانات للنماذج'
        }
      },
      projects: {
        tag: 'معرض الأعمال',
        title: 'أبرز المشاريع',
        viewBtn: 'عرض التفاصيل',
        githubBtn: 'GitHub',
        repoPendingLabel: 'GitHub (رابط قيد الإضافة)',
        modalOverview: 'نظرة عامة على المشروع',
        modalTech: 'التقنيات والأدوات المستخدمة',
        modalHighlights: 'أبرز المخرجات التحليلية',
        modalRepoNotice: 'رابط المستودع جاهز للإضافة في ملف js/projects.js.',
        openRepo: 'فتح مستودع GitHub',
        discussSimilar: 'ناقش مشروعاً مشابهاً'
      },
      testimonials: {
        tag: 'التقييمات والآراء',
        title: 'آراء العملاء',
        subtitle: 'تقييمات العملاء والمتعاونين المعتمدة، مع بوابة لإرسال التقييمات ومراجعتها.',
        publicTitle: 'التقييمات المعتمدة',
        formTitle: 'شاركني رأيك',
        formNote: 'تتم مراجعة جميع التقييمات قبل نشرها على الموقع.',
        labelName: 'الاسم الكامل',
        placeholderName: 'أدخل اسمك الكامل',
        labelEmail: 'البريد الإلكتروني',
        placeholderEmail: 'you@example.com',
        labelMessage: 'رسالة التقييم / الرأي',
        placeholderMessage: 'شاركنا تجربتك في العمل مع محمد...',
        submitBtn: 'إرسال التقييم',
        submittingBtn: 'جاري الإرسال...',
        adminLink: 'لوحة تحكم مراجعة التقييمات',
        backendMissingNotice:
          'النظام الخلفي غير متصل بعد: لم يتم ضبط بيانات Supabase في ملف js/supabase-config.js. التحقق من الحقول يعمل حالياً، وسيتم حفظ التقييمات وإرسال إشعارات البريد الإلكتروني فور ربط Supabase و Resend (راجع README.md).',
        emptyPublicConfigured: 'لا توجد تقييمات معتمدة حتى الآن. كن أول من يشارك تقييمه!',
        emptyPublicUnconfigured:
          'ستظهر التقييمات المعتمدة هنا تلقائياً فور ربط قاعدة بيانات Supabase.',
        loadingPublic: 'جاري تحميل التقييمات المعتمدة...',
        errorLoadPublic: 'تعذر تحميل التقييمات حالياً. يرجى المحاولة لاحقاً.',
        valNameRequired: 'يرجى إدخال الاسم الكامل.',
        valNameShort: 'يجب أن لا يقل الاسم عن حرفين.',
        valEmailRequired: 'يرجى إدخال البريد الإلكتروني.',
        valEmailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
        valMessageRequired: 'يرجى كتابة رسالة التقييم.',
        valMessageShort: 'يجب أن لا تقل الرسالة عن 10 أحرف.',
        submitBlockedUnconfigured:
          'لا يمكن حفظ التقييم حالياً لأن بيانات Supabase غير مهيأة بعد. يرجى إعداد js/supabase-config.js أولاً (راجع README.md).',
        submitSuccess:
          'شكراً لك! تم حفظ تقييمك بحالة «قيد المراجعة» وتم إرسال إشعار بالبريد الإلكتروني للمراجعة.',
        submitSavedNotifyWarn:
          'تم حفظ تقييمك بحالة «قيد المراجعة»، ولكن تعذر إرسال الإشعار الفوري بالبريد الإلكتروني.',
        submitError: 'تعذر إرسال التقييم. يرجى التحقق من الاتصال والمحاولة مرة أخرى.'
      },
      services: {
        tag: 'ما أقدمه',
        title: 'خدماتي',
        cta: 'ناقش مشروعاً',
        s1: {
          title: 'تحليل البيانات',
          desc: 'استخراج رؤى ذات قيمة عالية من مجموعات البيانات المنظمة.'
        },
        s2: {
          title: 'تنظيف ومعالجة البيانات',
          desc: 'تجهيز بيانات موثوقة وعالية الجودة وجاهزة للتحليل الدقيق.'
        },
        s3: {
          title: 'تصور البيانات',
          desc: 'تحويل البيانات المعقدة إلى رسوم وتصورات بصرية واضحة.'
        },
        s4: {
          title: 'تصميم لوحات المعلومات (Power BI و Excel)',
          desc: 'بناء لوحات تحكم تفاعلية لمتابعة الأداء ودعم القرارات.'
        },
        s5: {
          title: 'تقارير مؤشرات الأداء (KPI)',
          desc: 'تتبع وتحليل مؤشرات الأداء الرئيسية لقياس التقدم بدقة.'
        },
        s6: {
          title: 'تحليل المبيعات وأداء الأعمال',
          desc: 'اكتشاف الاتجاهات والفرص لتحسين الكفاءة والنمو التجاري.'
        },
        s7: {
          title: 'نماذج تعلم الآلة',
          desc: 'تطوير نماذج تنبؤية لدعم القرارات المبنية على البيانات.'
        }
      },
      contact: {
        tag: 'تواصل مباشر',
        title: 'لنعمل معاً',
        description:
          'هل لديك مشروع في ذهنك أو تحتاج إلى مساعدة في تحويل بياناتك إلى رؤى مؤثرة؟ لا تتردد في التواصل، يسعدني دائماً مناقشة فرص التعاون.',
        emailLabel: 'البريد الإلكتروني',
        emailCta: 'إرسال بريد إلكتروني',
        copyEmail: 'نسخ',
        copiedToast: 'تم نسخ البريد الإلكتروني!',
        whatsappLabel: 'واتساب',
        whatsappHint: 'الرقم المحلي (مصر): 01007618705',
        whatsappCta: 'تواصل عبر واتساب',
        whatsappGreeting:
          'مرحباً محمد، لقد تصفحت معرض أعمالك وأود مناقشة مشروع في تحليل البيانات أو تعلم الآلة.'
      },
      footer: {
        tagline: 'محلل بيانات ومتخصص في تعلم الآلة',
        admin: 'لوحة الإدارة',
        copyright: '© 2026 محمد نزيه. صُمم بدقة وجودة برمجية عالية.'
      },
      admin: {
        portalTag: 'بوابة المراجعة',
        backToPortfolio: 'العودة إلى الموقع',
        setupTitle: 'مطلوب تهيئة النظام الخلفي',
        setupDesc:
          'لم يتم ضبط بيانات Supabase في ملف js/supabase-config.js بعد. اتبع خطوات الإعداد في ملف README.md لربط مشروع Supabase وتطبيق schema.sql وإنشاء حساب المدير.',
        returnTestimonials: 'العودة إلى الموقع',
        loginTitle: 'تسجيل دخول المشرف',
        loginDesc: 'سجّل الدخول بحساب المدير في Supabase لمراجعة التقييمات المرسلة.',
        emailLabel: 'البريد الإلكتروني للمشرف',
        passwordLabel: 'كلمة المرور',
        signInBtn: 'تسجيل الدخول',
        dashTitle: 'إدارة ومراجعة التقييمات',
        refresh: 'تحديث',
        signOut: 'تسجيل الخروج',
        statAll: 'الإجمالي',
        statPending: 'قيد المراجعة',
        statApproved: 'معتمد',
        statRejected: 'مرفوض',
        filterAll: 'الكل',
        filterPending: 'قيد المراجعة',
        filterApproved: 'المعتمدة',
        filterRejected: 'المرفوضة',
        approve: 'اعتماد',
        reject: 'رفض',
        delete: 'حذف',
        confirmDelete: 'هل تريد حذف هذا التقييم نهائياً؟ لا يمكن التراجع عن هذا الإجراء.',
        noItems: 'لا توجد تقييمات مطابقة للتصنيف المحدد.',
        signedInAs: 'تم تسجيل الدخول باسم:',
        loginError: 'بيانات الدخول غير صحيحة أو الحساب غير مخوّل.'
      }
    }
  };

  function resolveKey(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : null;
    }, obj);
  }

  function getCurrentLang() {
    return document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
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

  function applyLanguage(lang, persist) {
    var normalized = lang === 'ar' ? 'ar' : 'en';
    var dir = normalized === 'ar' ? 'rtl' : 'ltr';

    document.documentElement.setAttribute('lang', normalized);
    document.documentElement.setAttribute('dir', dir);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, normalized);
      } catch (e) {}
    }

    // Update page title cleanly
    if (document.body.classList.contains('admin-body')) {
      document.title =
        normalized === 'ar'
          ? 'لوحة إدارة التقييمات | محمد نزيه'
          : 'Admin Moderation | Mohamed Nazeh Portfolio';
    } else {
      document.title =
        normalized === 'ar'
          ? 'محمد نزيه | محلل بيانات ومتخصص في تعلم الآلة'
          : 'Mohamed Nazeh | Data Analyst & Machine Learning Specialist';
    }

    // Text nodes
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = resolveKey(TRANSLATIONS[normalized], key);
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    // HTML nodes (for highlighted technical keywords)
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      var val = resolveKey(TRANSLATIONS[normalized], key);
      if (typeof val === 'string') {
        el.innerHTML = val;
      }
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      var val = resolveKey(TRANSLATIONS[normalized], key);
      if (typeof val === 'string') {
        el.setAttribute('placeholder', val);
      }
    });

    // Language toggle button label & ARIA
    var langLabel = document.getElementById('lang-label');
    var langToggle = document.getElementById('lang-toggle');
    if (langLabel) {
      langLabel.textContent = normalized === 'ar' ? 'EN' : 'AR';
    }
    if (langToggle) {
      langToggle.setAttribute(
        'aria-label',
        normalized === 'ar' ? 'Switch language to English' : 'التبديل إلى اللغة العربية'
      );
    }

    updateContactLinks(normalized);
    window.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: normalized, dir: dir } }));
  }

  function initLanguage() {
    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {}

    var initial = saved === 'ar' || saved === 'en' ? saved : getCurrentLang();
    applyLanguage(initial, false);

    var toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var next = getCurrentLang() === 'en' ? 'ar' : 'en';
        applyLanguage(next, true);
      });
    }
  }

  window.PortfolioI18n = {
    t: t,
    getLang: getCurrentLang,
    setLang: function (lang) {
      applyLanguage(lang, true);
    }
  };

  document.addEventListener('DOMContentLoaded', initLanguage);
})();
