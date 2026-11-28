import { Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavSectionId } from './navigation.model';

export type AppLang = 'en' | 'ar';

export interface Translations {
  readonly skipToContent: string;
  readonly nav: {
    readonly primaryLabel: string;
    readonly mobileLabel: string;
    readonly logoAria: string;
    readonly openMenu: string;
    readonly closeMenu: string;
    readonly startProject: string;
    readonly switchLangLabel: string;
    readonly switchLangText: string;
    readonly items: Record<Exclude<NavSectionId, 'contact'>, string>;
    readonly chapters: Record<NavSectionId | 'default', string>;
  };
  readonly hero: {
    readonly kicker: string;
    readonly headlineLine1: string;
    readonly headlineLine2: string;
    readonly mission: string;
    readonly primaryCta: string;
    readonly secondaryCta: string;
    readonly disciplines: string;
    readonly scroll: string;
  };
  readonly whoWeAre: {
    readonly kicker: string;
    readonly manifestoLines: readonly string[];
    readonly dnaKicker: string;
    readonly dnaTabsAria: string;
    readonly phases: readonly {
      readonly id: string;
      readonly image: string;
      readonly imageAlt: string;
      readonly title: string;
      readonly headline: string;
      readonly description: string;
      readonly deliverables: readonly string[];
    }[];
  };
  readonly expertise: {
    readonly kicker: string;
    readonly headline: string;
    readonly intro: string;
    readonly listAria: string;
    readonly deliverablesLabel: string;
    readonly stackLabel: string;
    readonly items: readonly {
      readonly id: string;
      readonly title: string;
      readonly scope: string;
      readonly summary: string;
      readonly outcome: string;
      readonly deliverables: readonly string[];
      readonly stack: string;
    }[];
  };
  readonly footer: {
    readonly contactAria: string;
    readonly backToTop: string;
  };
}

const EN_TRANSLATIONS: Translations = {
  skipToContent: 'Skip to main content',
  nav: {
    primaryLabel: 'Primary',
    mobileLabel: 'Mobile primary',
    logoAria: 'ATLO — Return to top',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    startProject: 'Start a project',
    switchLangLabel: 'Switch language to Arabic',
    switchLangText: 'عربي',
    items: {
      about: 'About',
      expertise: 'Expertise',
      work: 'Work',
      approach: 'Approach',
    },
    chapters: {
      default: 'Next chapter — Selected Work',
      about: 'Who We Are — Editorial Manifesto',
      expertise: 'Expertise — Systems & Product Engineering',
      work: 'Work — Selected Digital Platforms',
      approach: 'Approach — Assembly, Test, Launch, Operations',
      contact: 'Project inquiries — hello@atlo.dev',
    },
  },
  hero: {
    kicker: 'Software & Digital Engineering',
    headlineLine1: 'We engineer',
    headlineLine2: 'what’s next.',
    mission:
      'Creating intelligent, enduring, and exceptional digital experiences that redefine what technology can be.',
    primaryCta: 'Explore our work',
    secondaryCta: 'Start a conversation',
    disciplines: 'Strategy. Design. Engineering.',
    scroll: 'Scroll',
  },
  whoWeAre: {
    kicker: 'Who we are',
    manifestoLines: [
      'ATLO is a software engineering company.',
      'We architect custom platforms, enterprise systems, and intelligent digital products',
      'for organizations that cannot afford fragile technology.',
      'From system design to production operations,',
      'we stay accountable for what we build.',
    ],
    dnaKicker: 'The ATLO lifecycle',
    dnaTabsAria: 'ATLO engineering lifecycle phases',
    phases: [
      {
        id: 'assembly',
        image: 'brand/editorial/phase-assembly.jpg',
        imageAlt: 'Interlocking matte dark architectural blocks representing modular engineering assembly',
        title: 'Assembly',
        headline: 'Modular foundations built for change.',
        description:
          'We translate complex business requirements into clean modular architectures, strongly typed codebases, and cohesive interfaces — engineered to evolve without costly rewrites.',
        deliverables: ['System Architecture', 'Full-Stack Engineering', 'Interface Craft'],
      },
      {
        id: 'test',
        image: 'brand/editorial/phase-test.jpg',
        imageAlt: 'Minimalist optical glass prism refracting cool light across dark slate representing verification and precision',
        title: 'Test',
        headline: 'Verified before it ever meets a user.',
        description:
          'Every release is validated through automated test suites, security reviews, performance profiling, and real-device checks so edge cases are caught in engineering — not production.',
        deliverables: ['Automated Testing', 'Security Audits', 'Performance Profiling'],
      },
      {
        id: 'launch',
        image: 'brand/editorial/phase-launch.jpg',
        imageAlt: 'Minimalist dark architectural bridge extending toward a calm horizon representing disciplined production launch',
        title: 'Launch',
        headline: 'Disciplined, zero-drama production rollouts.',
        description:
          'Predictable deployments backed by automated CI/CD pipelines, telemetry, staged rollouts, and complete technical documentation ready for your engineering team on day one.',
        deliverables: ['CI/CD Pipelines', 'Observability', 'Technical Handover'],
      },
      {
        id: 'operations',
        image: 'brand/editorial/phase-operations.jpg',
        imageAlt: 'Rhythmic dark anodized architectural fins in twilight shadow representing continuous operations and stability',
        title: 'Operations',
        headline: 'Shipping is the start, not the finish line.',
        description:
          'We stay beside our partners post-launch — monitoring live systems, optimizing throughput, and scaling infrastructure as your product and user base grow.',
        deliverables: ['Live Monitoring', 'Continuous Scaling', 'Long-Term Support'],
      },
    ],
  },
  expertise: {
    kicker: 'Expertise',
    headline: 'What we engineer.',
    intro:
      'Four core practices designed to take critical digital products from architecture to long-term scale.',
    listAria: 'ATLO core capabilities',
    deliverablesLabel: 'Deliverables',
    stackLabel: 'Technologies',
    items: [
      {
        id: 'product-engineering',
        title: 'Digital Product Engineering',
        scope: 'Web · Mobile · SaaS',
        summary:
          'Custom web applications, mobile platforms, and multi-tenant SaaS products built with clean architecture and responsive ergonomics.',
        outcome:
          'Built for teams shipping flagship customer products that demand speed, accessibility, and maintainability.',
        deliverables: [
          'Web & SaaS Platforms',
          'Cross-Platform Mobile Apps',
          'Real-Time Interfaces',
          'Performance Optimization',
        ],
        stack: 'TypeScript · Angular · React · Next.js · Flutter',
      },
      {
        id: 'systems-cloud',
        title: 'Enterprise & Cloud Systems',
        scope: 'Architecture · APIs · DevOps',
        summary:
          'Resilient backend services, secure API ecosystems, and automated cloud infrastructure engineered for high availability.',
        outcome:
          'Built for organizations modernizing legacy operations or scaling mission-critical workloads.',
        deliverables: [
          'Distributed Backend APIs',
          'Cloud & Container Infra',
          'CI/CD & Release Automation',
          'Security & Access Control',
        ],
        stack: 'Node.js · .NET · Python · PostgreSQL · Docker · AWS / Azure',
      },
      {
        id: 'applied-intelligence',
        title: 'Applied AI & Automation',
        scope: 'Workflows · Data · Intelligence',
        summary:
          'Practical AI integrations, intelligent search, and automated data pipelines embedded directly into production software.',
        outcome:
          'Built for businesses turning operational data and repetitive workflows into measurable leverage.',
        deliverables: [
          'LLM & Agent Workflows',
          'Data Pipelines & Analytics',
          'Process Automation',
          'Decision Support Tools',
        ],
        stack: 'Python · OpenAI / Gemini APIs · Vector Search · Streaming Data',
      },
      {
        id: 'experience-design',
        title: 'Product Design & Systems',
        scope: 'UX · UI · Design Systems',
        summary:
          'Research-driven product UX, coherent visual systems, and accessible component libraries shared across engineering teams.',
        outcome:
          'Built for products that need visual authority, effortless workflows, and consistent multi-device craft.',
        deliverables: [
          'Product UX Architecture',
          'Tokenized Design Systems',
          'Interactive Prototypes',
          'WCAG & RTL Localization',
        ],
        stack: 'Figma · Design Tokens · CSS Architecture · Accessibility',
      },
    ],
  },
  footer: {
    contactAria: 'Contact',
    backToTop: 'Back to top',
  },
};

const AR_TRANSLATIONS: Translations = {
  skipToContent: 'انتقل إلى المحتوى الرئيسي',
  nav: {
    primaryLabel: 'التنقل الرئيسي',
    mobileLabel: 'قائمة الجوال',
    logoAria: 'أتلو — العودة للأعلى',
    openMenu: 'فتح قائمة التنقل',
    closeMenu: 'إغلاق قائمة التنقل',
    startProject: 'ابدأ مشروعك',
    switchLangLabel: 'Switch language to English',
    switchLangText: 'EN',
    items: {
      about: 'عن أتلو',
      expertise: 'خبراتنا',
      work: 'أعمالنا',
      approach: 'منهجيتنا',
    },
    chapters: {
      default: 'الفصل القادم — أعمالنا المختارة',
      about: 'من نحن — الفلسفة والهوية',
      expertise: 'خبراتنا — هندسة الأنظمة والمنتجات الرقمية',
      work: 'أعمالنا — منصات وحلول مختارة',
      approach: 'منهجيتنا — التجميع، الاختبار، الإطلاق، التشغيل',
      contact: 'لاستفسارات المشاريع — hello@atlo.dev',
    },
  },
  hero: {
    kicker: 'هندسة البرمجيات والحلول الرقمية',
    headlineLine1: 'نُهندس',
    headlineLine2: 'المستقبل الرقمي.',
    mission:
      'نصنع تجارب رقمية ذكية، مستدامة، واستثنائية تعيد تعريف ما يمكن للتكنولوجيا أن تقدمه.',
    primaryCta: 'استكشف أعمالنا',
    secondaryCta: 'تواصل معنا',
    disciplines: 'استراتيجية. تصميم. هندسة.',
    scroll: 'تصفّح',
  },
  whoWeAre: {
    kicker: 'من نحن',
    manifestoLines: [
      'أتلو شركة هندسة برمجيات وحلول رقمية متكاملة.',
      'نُصمّم ونبني المنصات المخصصة، والأنظمة المؤسسية، والمنتجات الرقمية الذكية',
      'للشركات التي لا تقبل بحلول هشة أو مؤقتة.',
      'من تصميم المعمارية وحتى التشغيل الفعلي في بيئة الإنتاج،',
      'نلتزم بمسؤولية كل نظام نبنيه.',
    ],
    dnaKicker: 'دورة العمل في أتلو',
    dnaTabsAria: 'مراحل العمل الهندسي في أتلو',
    phases: [
      {
        id: 'assembly',
        image: 'brand/editorial/phase-assembly.jpg',
        imageAlt: 'كتل معمارية داكنة متداخلة بدقة هندسية تعبر عن التجميع والبناء',
        title: 'التجميع والبناء',
        headline: 'بنية معمارية مرنة قابلة للتطور.',
        description:
          'نحوّل متطلبات الأعمال المعقدة إلى معمارية برمجية منظمة، وكود دقيق، وواجهات متماسكة — مصممة للتوسع والتطوير دون الحاجة لإعادة البناء.',
        deliverables: ['هندسة المعمارية', 'تطوير الأنظمة الكاملة', 'صناعة الواجهات'],
      },
      {
        id: 'test',
        image: 'brand/editorial/phase-test.jpg',
        imageAlt: 'منشور زجاجي دقيق يعكس ضوءاً هادئاً على سطح داكن يعبر عن الاختبار والتحقق',
        title: 'الاختبار والتحقق',
        headline: 'جودة موثّقة قبل وصولها لأي مستخدم.',
        description:
          'يتم فحص كل إصدار عبر اختبارات آلية، ومراجعات أمنية، وقياس دقيق للأداء على الأجهزة الحقيقية لاكتشاف المشكلات مبكراً قبل الإطلاق.',
        deliverables: ['الاختبارات الآلية', 'المراجعة الأمنية', 'قياس الأداء'],
      },
      {
        id: 'launch',
        image: 'brand/editorial/phase-launch.jpg',
        imageAlt: 'جسر معماري داكن يمتد نحو أفق هادئ يعبر عن الإطلاق المنضبط',
        title: 'الإطلاق',
        headline: 'نشر منضبط ومستقر في بيئة الإنتاج.',
        description:
          'عمليات إطلاق سلسة مدعومة بخطوط CI/CD آلية، وأنظمة تتبع فورية، وتوثيق تقني واضح يمكّن فريقك من استلام وإدارة المنصة بثقة منذ اليوم الأول.',
        deliverables: ['خطوط النشر الآلي', 'المراقبة والتتبع', 'التوثيق التقني'],
      },
      {
        id: 'operations',
        image: 'brand/editorial/phase-operations.jpg',
        imageAlt: 'واجهة معمارية داكنة منتظمة الإيقاع تعبر عن التشغيل والاستمرارية',
        title: 'التشغيل والاستمرارية',
        headline: 'الإطلاق هو البداية وليس النهاية.',
        description:
          'نستمر مع شركائنا بعد الإطلاق في مراقبة الأنظمة الحية، وتحسين الاستجابة، وتوسيع البنية التحتية مع نمو المنتج وزيادة عدد المستخدمين.',
        deliverables: ['المراقبة المستمرة', 'التوسع والأداء', 'شراكة تقنية مستدامة'],
      },
    ],
  },
  expertise: {
    kicker: 'خبراتنا',
    headline: 'ما نُهندسه.',
    intro:
      'أربعة مجالات أساسية نأخذ فيها المنتجات الرقمية الحساسة من المعمارية الأولى حتى التوسع طويل المدى.',
    listAria: 'قدرات وتخصصات أتلو',
    deliverablesLabel: 'المخرجات الأساسية',
    stackLabel: 'التقنيات',
    items: [
      {
        id: 'product-engineering',
        title: 'هندسة المنتجات الرقمية',
        scope: 'ويب · موبايل · SaaS',
        summary:
          'تطوير تطبيقات الويب والموبايل ومنصات الـ SaaS المخصصة بمعمارية نظيفة وتجربة استخدام سريعة وسلسة.',
        outcome:
          'مخصصة للفرق التي تطلق منتجات رئيسية تتطلب أداءً عالياً وسهولة في الصيانة والتطوير المستمر.',
        deliverables: [
          'منصات الويب و SaaS',
          'تطبيقات الموبايل',
          'واجهات تفاعلية لحظية',
          'تحسين الأداء والسرعة',
        ],
        stack: 'TypeScript · Angular · React · Next.js · Flutter',
      },
      {
        id: 'systems-cloud',
        title: 'الأنظمة المؤسسية والسحابة',
        scope: 'معمارية · APIs · DevOps',
        summary:
          'بناء خوادم مرنة، وواجهات برمجية آمنة، وبنية سحابية مؤتمتة تضمن استقرار الأنظمة تحت أعلى الأحمال.',
        outcome:
          'مخصصة للمؤسسات التي تحدّث أنظمتها الأساسية أو تستعد للتوسع التشغيلي دون انقطاع.',
        deliverables: [
          'أنظمة خلفية و APIs موزعة',
          'البنية السحابية والحاويات',
          'أتمتة النشر CI/CD',
          'الأمان وإدارة الصلاحيات',
        ],
        stack: 'Node.js · .NET · Python · PostgreSQL · Docker · AWS / Azure',
      },
      {
        id: 'applied-intelligence',
        title: 'الذكاء التطبيقي والأتمتة',
        scope: 'أتمتة · بيانات · ذكاء اصطناعي',
        summary:
          'دمج عملي للذكاء الاصطناعي والبحث الذكي وخطوط معالجة البيانات مباشرة داخل المنتجات والأنظمة الفعلية.',
        outcome:
          'مخصصة للشركات التي تحوّل بياناتها والعمليات المتكررة إلى كفاءة حقيقية وقرارات أسرع.',
        deliverables: [
          'تدفقات الذكاء الاصطناعي',
          'هندسة وتحليل البيانات',
          'أتمتة العمليات التشغيلية',
          'أدوات دعم القرار',
        ],
        stack: 'Python · OpenAI / Gemini APIs · Vector Search · Streaming Data',
      },
      {
        id: 'experience-design',
        title: 'تصميم المنتجات ونُظم التصميم',
        scope: 'UX · UI · نُظم تصميم',
        summary:
          'تصميم تجربة مستخدم مبنية على الفهم الفعلي، ولغة بصرية متماسكة، ومكتبات مكونات قابلة للوصول عبر كل الأجهزة.',
        outcome:
          'مخصصة للمنتجات التي تحتاج هوية بصرية ناضجة، وتدفقات استخدام واضحة، ودعم كامل للعربية والإنجليزية.',
        deliverables: [
          'هندسة تجربة المستخدم',
          'نُظم التصميم والـ Tokens',
          'النماذج التفاعلية',
          'إتاحة الوصول ودعم RTL',
        ],
        stack: 'Figma · Design Tokens · CSS Architecture · Accessibility',
      },
    ],
  },
  footer: {
    contactAria: 'التواصل',
    backToTop: 'العودة للأعلى',
  },
};

const STORAGE_KEY = 'atlo-lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly platformId = inject(PLATFORM_ID);

  readonly lang = signal<AppLang>(this.readInitialLang());
  readonly isRtl = computed(() => this.lang() === 'ar');
  readonly t = computed<Translations>(() =>
    this.lang() === 'ar' ? AR_TRANSLATIONS : EN_TRANSLATIONS,
  );

  constructor() {
    effect(() => {
      const current = this.lang();
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      document.documentElement.lang = current;
      document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr';

      try {
        window.localStorage.setItem(STORAGE_KEY, current);
      } catch {
        // Ignore storage errors in restricted environments
      }
    });
  }

  toggleLanguage(): void {
    this.lang.update((current) => (current === 'en' ? 'ar' : 'en'));
  }

  setLanguage(next: AppLang): void {
    this.lang.set(next);
  }

  private readInitialLang(): AppLang {
    if (!isPlatformBrowser(this.platformId)) {
      return 'en';
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'ar' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'en';
  }
}
