/**
 * PearlBridge — Website Interactions & i18n
 * Based on DESIGN.md v1.0
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     I18N TRANSLATION DICTIONARY
     ============================================================ */

  const i18n = {
    en: {
      // Nav
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.industries': 'Industries',
      'nav.whyUs': 'Why Us',
      'nav.contact': 'Contact',
      'nav.cta': 'Get a Quote',

      // Hero
      'hero.badge': 'Based in Dongguan, China',
      'hero.title1': 'Your Bridge to',
      'hero.title2': 'Global Trade',
      'hero.subtitle': "PearlBridge connects international buyers with China's finest manufacturing capabilities. From sourcing to delivery, we make global trade seamless, reliable, and profitable.",
      'hero.cta1': 'Start Sourcing',
      'hero.cta2': 'Our Services',
      'hero.stat1': 'Global Clients',
      'hero.stat2': 'Countries Served',
      'hero.stat3': 'Years Experience',

      // About
      'about.tag': 'About Us',
      'about.title1': 'Rooted in Dongguan,',
      'about.title2': 'Reaching Across the Globe',
      'about.desc': 'As the "World\'s Factory," Dongguan sits at the heart of the Pearl River Delta — the world\'s most dynamic manufacturing hub. PearlBridge leverages this unparalleled ecosystem to deliver quality products at competitive prices.',
      'about.card1Title': 'Prime Location',
      'about.card1Text': 'Strategically located in Dongguan, Guangdong — the manufacturing heart of China\'s Pearl River Delta, with direct access to Shenzhen, Guangzhou, and Hong Kong ports.',
      'about.card2Title': 'Trusted Partnership',
      'about.card2Text': 'We build long-term relationships with verified manufacturers and suppliers, ensuring quality, compliance, and competitive pricing for every order.',
      'about.card3Title': 'Global Mindset',
      'about.card3Text': 'Our international team understands cross-cultural business, speaks your language, and bridges the gap between Eastern manufacturing and Western markets.',

      // Services
      'services.tag': 'What We Do',
      'services.title': 'End-to-End Trade Solutions',
      'services.desc': 'From initial sourcing to final delivery, we handle every step of your supply chain.',
      'services.card1Title': 'Product Sourcing',
      'services.card1Text': 'Find the right manufacturers and products across Dongguan and the Pearl River Delta. We vet suppliers, negotiate pricing, and ensure quality standards are met.',
      'services.card1Item1': 'Supplier verification & audits',
      'services.card1Item2': 'Price negotiation & optimization',
      'services.card1Item3': 'Sample procurement & testing',
      'services.card1Item4': 'Multi-supplier coordination',
      'services.card2Title': 'Quality Control',
      'services.card2Text': 'Comprehensive quality assurance throughout production, from raw materials to finished goods. We ensure your products meet international standards.',
      'services.card2Item1': 'In-line production inspection',
      'services.card2Item2': 'Pre-shipment final inspection',
      'services.card2Item3': 'Lab testing & certification',
      'services.card2Item4': 'Detailed QC reports',
      'services.card3Title': 'Logistics & Shipping',
      'services.card3Text': 'End-to-end logistics management from factory to your warehouse. Sea freight, air freight, and multimodal solutions optimized for cost and speed.',
      'services.card3Item1': 'FCL & LCL sea freight',
      'services.card3Item2': 'Express air freight',
      'services.card3Item3': 'Customs clearance',
      'services.card3Item4': 'Warehousing & consolidation',
      'services.card4Title': 'OEM & Custom Manufacturing',
      'services.card4Text': 'Bring your designs to life with our OEM/ODM network. From prototyping to mass production, we manage the entire manufacturing process.',
      'services.card4Item1': 'Design-to-production support',
      'services.card4Item2': 'Mold & tooling management',
      'services.card4Item3': 'Production scheduling',
      'services.card4Item4': 'IP protection & NDAs',

      // Industries
      'industries.tag': 'Industries We Serve',
      'industries.title': 'Diverse Manufacturing Expertise',
      'industries.desc': "Dongguan's industrial ecosystem spans hundreds of specialized sectors. We focus on the categories where we have the deepest expertise and strongest supplier networks.",
      'industries.item1': 'Electronics & Components',
      'industries.item2': 'Apparel & Textiles',
      'industries.item3': 'Home & Furniture',
      'industries.item4': 'Hardware & Machinery',
      'industries.item5': 'Packaging & Printing',
      'industries.item6': 'Toys & Gifts',
      'industries.item7': 'Lighting & LED',
      'industries.item8': 'Medical Supplies',

      // Why Us
      'why.tag': 'Why Choose Us',
      'why.title': 'The PearlBridge Advantage',
      'why.card1Title': 'On-the-Ground Presence',
      'why.card1Text': 'Our team is physically based in Dongguan. We visit factories, inspect production lines, and maintain face-to-face relationships that virtual agents cannot replicate.',
      'why.card2Title': 'Verified Supply Chain',
      'why.card2Text': 'Every supplier in our network undergoes rigorous verification — from business licenses to factory audits, ensuring you work only with legitimate, capable partners.',
      'why.card3Title': 'Transparent Pricing',
      'why.card3Text': 'No hidden markups or opaque cost structures. We provide detailed cost breakdowns so you know exactly where your money goes at every stage.',
      'why.card4Title': 'Bilingual Communication',
      'why.card4Text': 'Fluent in English, Mandarin, and Cantonese. We eliminate language barriers and cultural misunderstandings that often derail international trade.',
      'why.card5Title': 'Risk Mitigation',
      'why.card5Text': 'From quality inspections to payment protection, we implement safeguards at every step to minimize your exposure to trade risks.',
      'why.card6Title': 'Speed to Market',
      'why.card6Text': 'Our deep local network means faster supplier matching, shorter sample turnaround, and more agile production scheduling to get your products to market faster.',

      // Process
      'process.tag': 'How It Works',
      'process.title': 'Your Journey With Us',
      'process.desc': 'A streamlined 5-step process designed for clarity and efficiency.',
      'process.step1Title': 'Consultation',
      'process.step1Text': 'Share your product requirements, target price, and quality standards with our team.',
      'process.step2Title': 'Supplier Match',
      'process.step2Text': 'We identify and vet the best manufacturers from our verified network for your project.',
      'process.step3Title': 'Sample & Negotiate',
      'process.step3Text': 'Receive samples, refine specifications, and lock in pricing with our negotiation support.',
      'process.step4Title': 'Production & QC',
      'process.step4Text': 'We oversee production with in-line inspections and conduct final QC before shipment.',
      'process.step5Title': 'Ship & Deliver',
      'process.step5Text': 'We manage logistics, customs, and final delivery to your designated destination.',

      // Testimonials
      'testimonials.tag': 'Testimonials',
      'testimonials.title': 'Trusted by Clients Worldwide',
      'testimonials.text1': '"PearlBridge transformed our sourcing operation. Their local presence in Dongguan means faster response times and better quality control than any agent we\'ve worked with before."',
      'testimonials.author1': 'CEO, TechSource Inc. — USA',
      'testimonials.text2': '"We saved 22% on our electronics sourcing costs in the first year alone. The team\'s negotiation skills and supplier knowledge are exceptional."',
      'testimonials.author2': 'Procurement Director, EuroTrade GmbH — Germany',
      'testimonials.text3': '"Their OEM service is outstanding. They managed our entire production run from prototype to delivery, and the quality exceeded our expectations."',
      'testimonials.author3': 'Founder, AfriGoods Ltd. — Nigeria',

      // Contact
      'contact.tag': 'Get in Touch',
      'contact.title': 'Ready to Start Sourcing?',
      'contact.desc': 'Tell us what you need, and our team will get back to you within 24 hours with a customized sourcing proposal.',
      'contact.emailLabel': 'Email',
      'contact.phoneLabel': 'Phone',
      'contact.addressLabel': 'Address',
      'contact.address': 'Dongguan Avenue, Nancheng District<br>Dongguan, Guangdong 523000<br>China',
      'contact.hoursLabel': 'Business Hours',
      'contact.hours': 'Mon–Fri: 9:00 AM – 6:00 PM (CST)<br>Sat: 9:00 AM – 12:00 PM',

      // Form
      'form.nameLabel': 'Full Name *',
      'form.namePlaceholder': 'Your name',
      'form.emailLabel': 'Email Address *',
      'form.emailPlaceholder': 'you@company.com',
      'form.companyLabel': 'Company',
      'form.companyPlaceholder': 'Your company name',
      'form.productLabel': 'Product Category',
      'form.productDefault': 'Select a category',
      'form.product1': 'Electronics & Components',
      'form.product2': 'Apparel & Textiles',
      'form.product3': 'Home & Furniture',
      'form.product4': 'Hardware & Machinery',
      'form.product5': 'Packaging & Printing',
      'form.product6': 'Toys & Gifts',
      'form.product7': 'Lighting & LED',
      'form.product8': 'Medical Supplies',
      'form.product9': 'Other',
      'form.messageLabel': 'Tell Us About Your Requirements',
      'form.messagePlaceholder': 'Describe the products you\'re looking for, target quantities, quality requirements, and any other relevant details...',
      'form.submit': 'Send Inquiry',
      'form.successTitle': 'Thank You!',
      'form.successText': 'Your inquiry has been received. Our team will get back to you within 24 hours.',

      // Footer
      'footer.desc': 'Connecting World, Delivering Value.<br>Your trusted bridge to global trade from Dongguan, China.',
      'footer.services': 'Services',
      'footer.link1': 'Product Sourcing',
      'footer.link2': 'Quality Control',
      'footer.link3': 'Logistics & Shipping',
      'footer.link4': 'OEM Manufacturing',
      'footer.company': 'Company',
      'footer.link5': 'About Us',
      'footer.link6': 'Why Choose Us',
      'footer.link7': 'Industries',
      'footer.link8': 'Contact',
      'footer.connect': 'Connect',
      'footer.copyright': '© 2026 PearlBridge Trading Co., Ltd. All rights reserved.',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms of Service',

      // Meta
      'meta.title': 'PearlBridge — Connecting World, Delivering Value',
      'meta.desc': 'PearlBridge — Your Bridge to Global Trade. Based in Dongguan, connecting the world with quality sourcing and supply chain solutions.',
    },

    zh: {
      // Nav
      'nav.home': '首页',
      'nav.about': '关于我们',
      'nav.services': '服务项目',
      'nav.industries': '行业领域',
      'nav.whyUs': '为什么选择我们',
      'nav.contact': '联系我们',
      'nav.cta': '获取报价',

      // Hero
      'hero.badge': '位于中国东莞',
      'hero.title1': '连接世界贸易的',
      'hero.title2': '桥梁',
      'hero.subtitle': 'PearlBridge 将国际买家与中国顶尖制造能力紧密相连。从采购到交付，我们让全球贸易变得无缝、可靠且有利可图。',
      'hero.cta1': '开始采购',
      'hero.cta2': '我们的服务',
      'hero.stat1': '全球客户',
      'hero.stat2': '覆盖国家',
      'hero.stat3': '年行业经验',

      // About
      'about.tag': '关于我们',
      'about.title1': '扎根东莞，',
      'about.title2': '连接全球',
      'about.desc': '东莞被誉为"世界工厂"，坐落于珠三角——全球最具活力的制造业中心。PearlBridge 依托这一得天独厚的产业生态，为客户提供品质卓越、价格竞争力的产品。',
      'about.card1Title': '地理优势',
      'about.card1Text': '位于广东东莞——中国珠三角制造业核心地带，直接连通深圳、广州和香港港口，物流便捷高效。',
      'about.card2Title': '值得信赖的伙伴',
      'about.card2Text': '我们与经过严格验证的制造商和供应商建立长期合作关系，确保每笔订单的品质、合规性和价格竞争力。',
      'about.card3Title': '全球化思维',
      'about.card3Text': '我们的国际化团队深谙跨文化商务沟通，能说您的语言，为东方制造与西方市场搭建无缝桥梁。',

      // Services
      'services.tag': '我们的服务',
      'services.title': '端到端贸易解决方案',
      'services.desc': '从初步寻源到最终交付，我们全程管理您的供应链每个环节。',
      'services.card1Title': '产品寻源',
      'services.card1Text': '在东莞及珠三角地区为您寻找合适的制造商和产品。我们审核供应商、谈判价格、确保品质标准。',
      'services.card1Item1': '供应商验证与审核',
      'services.card1Item2': '价格谈判与优化',
      'services.card1Item3': '样品采购与测试',
      'services.card1Item4': '多供应商协调管理',
      'services.card2Title': '质量控制',
      'services.card2Text': '从原材料到成品，贯穿生产全过程的质量保障体系，确保您的产品符合国际标准。',
      'services.card2Item1': '产线巡检',
      'services.card2Item2': '出货前终检',
      'services.card2Item3': '实验室检测与认证',
      'services.card2Item4': '详细质检报告',
      'services.card3Title': '物流与运输',
      'services.card3Text': '从工厂到仓库的端到端物流管理，海运、空运和多式联运方案，兼顾成本与速度。',
      'services.card3Item1': '整柜/拼箱海运',
      'services.card3Item2': '国际快递空运',
      'services.card3Item3': '报关清关',
      'services.card3Item4': '仓储与集货',
      'services.card4Title': 'OEM 定制制造',
      'services.card4Text': '通过我们的 OEM/ODM 网络将您的设计变为现实。从打样到量产，我们管理整个制造流程。',
      'services.card4Item1': '设计到量产支持',
      'services.card4Item2': '模具与工装管理',
      'services.card4Item3': '生产排期',
      'services.card4Item4': '知识产权保护与保密协议',

      // Industries
      'industries.tag': '服务行业',
      'industries.title': '多元化制造专长',
      'industries.desc': '东莞的产业生态涵盖数百个专业领域。我们聚焦于拥有最深厚专业积累和最强大供应商网络的品类。',
      'industries.item1': '电子与元器件',
      'industries.item2': '服装与纺织',
      'industries.item3': '家居与家具',
      'industries.item4': '五金与机械',
      'industries.item5': '包装与印刷',
      'industries.item6': '玩具与礼品',
      'industries.item7': '照明与 LED',
      'industries.item8': '医疗用品',

      // Why Us
      'why.tag': '为什么选择我们',
      'why.title': 'PearlBridge 的优势',
      'why.card1Title': '本地驻场团队',
      'why.card1Text': '我们的团队驻扎在东莞，实地走访工厂、检查生产线，建立面对面的合作关系——这是远程代理无法替代的。',
      'why.card2Title': '验证供应链',
      'why.card2Text': '我们网络中的每家供应商都经过严格验证——从营业执照到工厂审核，确保您只与合法、有实力的伙伴合作。',
      'why.card3Title': '透明定价',
      'why.card3Text': '无隐藏加价、无不透明成本结构。我们提供详细的成本明细，让您清楚每一分钱的去向。',
      'why.card4Title': '双语沟通',
      'why.card4Text': '精通英语、普通话和粤语。我们消除语言障碍和文化误解，让国际贸易沟通顺畅无阻。',
      'why.card5Title': '风险管控',
      'why.card5Text': '从质量检验到支付保障，我们在每个环节都设有防护措施，最大程度降低您的贸易风险。',
      'why.card6Title': '快速响应市场',
      'why.card6Text': '深厚的本地网络意味着更快的供应商匹配、更短的样品周转时间和更灵活的生产排期，助您抢占市场先机。',

      // Process
      'process.tag': '合作流程',
      'process.title': '与我们的合作之旅',
      'process.desc': '简洁高效的5步流程，清晰透明。',
      'process.step1Title': '需求沟通',
      'process.step1Text': '向我们介绍您的产品需求、目标价格和品质标准。',
      'process.step2Title': '供应商匹配',
      'process.step2Text': '我们从已验证供应商网络中为您筛选和审核最合适的制造商。',
      'process.step3Title': '样品与议价',
      'process.step3Text': '获取样品、优化规格，在我们的谈判支持下锁定最优价格。',
      'process.step4Title': '生产与质检',
      'process.step4Text': '我们监督生产过程并进行产线巡检，出货前完成最终质检。',
      'process.step5Title': '运输交付',
      'process.step5Text': '我们管理物流、报关和最终配送到您指定的目的地。',

      // Testimonials
      'testimonials.tag': '客户评价',
      'testimonials.title': '全球客户信赖之选',
      'testimonials.text1': '"PearlBridge 彻底改变了我们的采购模式。他们在东莞的本地团队意味着比我们合作过的任何代理都更快的响应速度和更好的质量控制。"',
      'testimonials.author1': 'CEO，TechSource Inc. — 美国',
      'testimonials.text2': '"仅第一年，我们的电子产品采购成本就节省了22%。团队的谈判技巧和供应商知识令人印象深刻。"',
      'testimonials.author2': '采购总监，EuroTrade GmbH — 德国',
      'testimonials.text3': '"他们的OEM服务非常出色。从原型到交付，全程管理我们的生产批次，品质超出了我们的预期。"',
      'testimonials.author3': '创始人，AfriGoods Ltd. — 尼日利亚',

      // Contact
      'contact.tag': '联系我们',
      'contact.title': '准备好开始采购了吗？',
      'contact.desc': '告诉我们您的需求，我们的团队将在24小时内为您提供定制化的采购方案。',
      'contact.emailLabel': '邮箱',
      'contact.phoneLabel': '电话',
      'contact.addressLabel': '地址',
      'contact.address': '广东省东莞市南城区东莞大道<br>邮编：523000<br>中国',
      'contact.hoursLabel': '工作时间',
      'contact.hours': '周一至周五：上午 9:00 – 下午 6:00<br>周六：上午 9:00 – 中午 12:00',

      // Form
      'form.nameLabel': '姓名 *',
      'form.namePlaceholder': '请输入您的姓名',
      'form.emailLabel': '邮箱地址 *',
      'form.emailPlaceholder': 'you@company.com',
      'form.companyLabel': '公司名称',
      'form.companyPlaceholder': '请输入公司名称',
      'form.productLabel': '产品类别',
      'form.productDefault': '请选择类别',
      'form.product1': '电子与元器件',
      'form.product2': '服装与纺织',
      'form.product3': '家居与家具',
      'form.product4': '五金与机械',
      'form.product5': '包装与印刷',
      'form.product6': '玩具与礼品',
      'form.product7': '照明与 LED',
      'form.product8': '医疗用品',
      'form.product9': '其他',
      'form.messageLabel': '请描述您的需求',
      'form.messagePlaceholder': '请描述您需要采购的产品、目标数量、品质要求及其他相关细节……',
      'form.submit': '发送询盘',
      'form.successTitle': '感谢您的询盘！',
      'form.successText': '我们已收到您的询盘，团队将在24小时内与您联系。',

      // Footer
      'footer.desc': '连接世界，传递价值。<br>从中国东莞出发，您值得信赖的全球贸易桥梁。',
      'footer.services': '服务项目',
      'footer.link1': '产品寻源',
      'footer.link2': '质量控制',
      'footer.link3': '物流运输',
      'footer.link4': 'OEM 制造',
      'footer.company': '公司信息',
      'footer.link5': '关于我们',
      'footer.link6': '为什么选择我们',
      'footer.link7': '行业领域',
      'footer.link8': '联系我们',
      'footer.connect': '社交联系',
      'footer.copyright': '© 2026 东莞珠桥贸易有限公司 版权所有。',
      'footer.privacy': '隐私政策',
      'footer.terms': '服务条款',

      // Meta
      'meta.title': 'PearlBridge 珠桥 — 连接世界，传递价值',
      'meta.desc': 'PearlBridge 珠桥 — 您的全球贸易桥梁。位于中国东莞，以优质采购和供应链解决方案连接世界。',
    }
  };

  /* ============================================================
     LANGUAGE SWITCHER LOGIC
     ============================================================ */

  const LANG_KEY = 'pearlbridge_lang';
  const langSwitcher = document.getElementById('langSwitcher');
  const htmlRoot = document.getElementById('htmlRoot');

  // Get saved or browser language
  function getInitialLang() {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'zh' || saved === 'en') return saved;
    // Detect browser language
    const browserLang = navigator.language || navigator.userLanguage;
    return browserLang.startsWith('zh') ? 'zh' : 'en';
  }

  let currentLang = getInitialLang();

  function switchLanguage(lang) {
    if (currentLang === lang) return;
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);

    // Update html lang attribute
    htmlRoot.setAttribute('lang', lang);

    // Update meta
    document.getElementById('pageTitle').textContent = i18n[lang]['meta.title'];
    document.getElementById('metaDesc').setAttribute('content', i18n[lang]['meta.desc']);

    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (i18n[lang][key]) {
        el.innerHTML = i18n[lang][key];
      }
    });

    // Update placeholders (data-i18n-placeholder)
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (i18n[lang][key]) {
        el.setAttribute('placeholder', i18n[lang][key]);
      }
    });

    // Update lang switcher buttons
    langSwitcher.querySelectorAll('.lang-switcher__btn').forEach(btn => {
      btn.classList.toggle('lang-switcher__btn--active', btn.getAttribute('data-lang') === lang);
    });

    // Update form success message dynamically (stored reference)
    window._i18nFormSuccess = i18n[lang];
  }

  // Initialize: apply saved language if needed
  if (currentLang !== 'en') {
    switchLanguage(currentLang);
  }

  // Lang switcher click handlers
  langSwitcher.querySelectorAll('.lang-switcher__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      switchLanguage(lang);
    });
  });

  // Expose for form success message use
  window._i18nFormSuccess = i18n[currentLang];

  /* ============================================================
     NAVIGATION
     ============================================================ */

  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navLinkItems = navLinks.querySelectorAll('.nav__link');

  // Scroll shadow
  function handleNavShadow() {
    if (window.scrollY > 10) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }
  window.addEventListener('scroll', handleNavShadow, { passive: true });
  handleNavShadow();

  // Mobile menu toggle
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('nav__links--open');
    navToggle.classList.toggle('nav__toggle--active');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu on link click
  navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('nav__links--open');
      navToggle.classList.remove('nav__toggle--active');
      document.body.style.overflow = '';
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNavLink() {
    const scrollY = window.scrollY + nav.offsetHeight + 50;

    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinkItems.forEach(link => {
      link.classList.remove('nav__link--active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('nav__link--active');
      }
    });
  }
  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  /* ============================================================
     SCROLL REVEAL ANIMATION
     ============================================================ */

  const revealElements = document.querySelectorAll(
    '.about__card, .services__card, .why__card, .testimonials__card, .industries__item, .process__step'
  );

  // Add reveal class
  revealElements.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.05}s`;
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(el => revealObserver.observe(el));

  /* ============================================================
     CONTACT FORM
     ============================================================ */

  const contactForm = document.getElementById('contactForm');
  const formInputs = contactForm.querySelectorAll('.form__input');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Basic validation
      let isValid = true;
      const requiredFields = contactForm.querySelectorAll('[required]');

      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.classList.add('form__input--error');

          // Remove error state on input
          field.addEventListener('input', function handler() {
            field.classList.remove('form__input--error');
            field.removeEventListener('input', handler);
          }, { once: true });
        }
      });

      if (!isValid) return;

      // Simulate submission (replace with actual API call)
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalHTML = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="ph ph-spinner"></i> ' + (currentLang === 'zh' ? '发送中...' : 'Sending...');
      submitBtn.disabled = true;

      setTimeout(() => {
        // Use current i18n for success message
        const lang = window._i18nFormSuccess || i18n[currentLang];
        const formContent = contactForm.innerHTML;
        contactForm.innerHTML = `
          <div class="form__success form__success--visible">
            <i class="ph ph-check-circle form__success-icon"></i>
            <h3 class="form__success-title">${lang['form.successTitle']}</h3>
            <p class="form__success-text">${lang['form.successText']}</p>
          </div>
        `;

        // Reset after 5 seconds
        setTimeout(() => {
          contactForm.innerHTML = formContent;
          // Re-bind would be complex; for simplicity, reload or keep as-is
        }, 5000);
      }, 1200);
    });

    // Real-time validation: remove error on input
    formInputs.forEach(input => {
      input.addEventListener('input', () => {
        input.classList.remove('form__input--error');
      });
    });
  }

  /* ============================================================
     SMOOTH SCROLL FOR ALL ANCHOR LINKS
     ============================================================ */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = nav.offsetHeight + 16;
        const top = target.offsetTop - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ============================================================
     COUNTER ANIMATION (Hero Stats)
     ============================================================ */

  const statNums = document.querySelectorAll('.hero__stat-num[data-count]');
  let countersAnimated = false;

  const counterObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !countersAnimated) {
        countersAnimated = true;
        statNums.forEach(stat => {
          animateCounter(stat);
        });
      }
    },
    { threshold: 0.5 }
  );

  if (statNums.length > 0) {
    counterObserver.observe(statNums[0].parentElement.parentElement);
  }

  function animateCounter(element) {
    const targetText = element.getAttribute('data-count');
    const suffix = element.textContent.replace(/[0-9]/g, '');
    const target = parseInt(targetText, 10);
    const duration = 1500;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      element.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  /* ============================================================
     KEYBOARD ACCESSIBILITY
     ============================================================ */

  // Close mobile menu with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('nav__links--open')) {
      navLinks.classList.remove('nav__links--open');
      navToggle.classList.remove('nav__toggle--active');
      document.body.style.overflow = '';
      navToggle.focus();
    }
  });

});
