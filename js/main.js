/* ═══════════════════════════════════════════════
   main.js — Shared across all pages
   • Particles
   • Header scroll
   • Hamburger menu
   • Reveal on scroll
   • Language / i18n system
   • Loader hide
   ═══════════════════════════════════════════════ */

/* ─────────────────── TRANSLATIONS ─────────────────── */
const translations = {
  ar: {
    dir: 'rtl',
    lang: 'ar',

    /* NAV */
    'nav.home':        'الرئيسية',
    'nav.market':      'سوق الحسابات',
    'nav.pubg-topup':  'شحن ببجي',
    'nav.ff-topup':    'شحن فري فاير',
    'nav.buy':         'شراء حسابات',
    'nav.sell':        'بيع حسابات',
    'nav.contact':     'تواصل معنا',
    'nav.dashboard':   'لوحة التحكم',
    'lang.toggle':     'English',

    /* HERO (index) */
    'hero.badge':       'المتجر الرسمي',
    'hero.title1':      'أفضل متجر لـ',
    'hero.cta':         '🛒 تصفح المتجر الإلكتروني',
    'hero.stat1.num':   '+5K',
    'hero.stat1.lbl':   'عميل راضٍ',
    'hero.stat2.num':   '+10K',
    'hero.stat2.lbl':   'عملية شحن',
    'hero.stat3.num':   '100%',
    'hero.stat3.lbl':   'مضمون',
    'hero.sub':         'اشتري وبيع حسابات ببجي موبايل وفري فاير بأمان وسرعة. شحن فوري للشدات والألماس مع ضمان كامل على جميع المعاملات.',

    /* FEATURES */
    'feat.1.title': 'شحن فوري',   'feat.1.sub': 'خلال دقائق معدودة',
    'feat.2.title': '100% آمن',   'feat.2.sub': 'جميع المعاملات مضمونة',
    'feat.3.title': 'دعم 24/7',   'feat.3.sub': 'عبر واتساب',
    'feat.4.title': 'أفضل الأسعار','feat.4.sub': 'تنافسية ومضمونة',

    /* MARKET PROMO */
    'market.tag':   '● سوق الحسابات',
    'market.title': 'سوق الحسابات',
    'market.desc':  'بيع وشراء حسابات ببجي وفري فاير بسهولة وأمان. أكبر سوق للحسابات مع استعراض فيديو لكل حساب، فلترة ذكية، وتواصل مباشر مع البائع.',
    'market.cta':   '🏪 دخول سوق الحسابات',
    'market.stat1': 'حساب متاح',
    'market.stat2': 'معاملات مضمونة',
    'market.stat3': 'تسليم فوري',
    'market.stat4': 'دفع آمن',

    /* UC PUBG */
    'pubg-uc.tag':   '● شحن فوري',
    'pubg-uc.title': 'شحن شدات ببجي موبايل',
    'pubg-uc.sub':   'اختر الكمية المناسبة واستلم شدات ببجي فوراً بعد الدفع',
    'uc.btn':        '🛒 اشترِ الآن',

    /* FF DIAMONDS */
    'ff-dia.tag':   '● شحن فوري',
    'ff-dia.title': 'شحن ألماس فري فاير',
    'ff-dia.sub':   'اشحن ألماس فري فاير بسرعة وأمان مع أفضل الأسعار في السوق',

    /* BUY/SELL */
    'buysell.tag':   '● خدمات الحسابات',
    'buysell.title': 'شراء وبيع الحسابات',
    'buysell.sub':   'تريد تبيع أو تشتري حساب؟ تواصل معنا الآن',
    'buysell.buy':   '🛒 أريد شراء حساب',
    'buysell.sell':  '💰 أريد بيع حساب',

    /* CONTACT */
    'contact.tag':   '● تواصل معنا',
    'contact.title': 'نحن هنا لمساعدتك',
    'contact.sub':   'للتواصل والاستفسار عن أي خدمة',
    'contact.btn':   '📱 تواصل عبر واتساب',

    /* FOOTER */
    'footer.desc':    'أفضل متجر لشراء شدات ببجي وفري فاير وبيع وشراء الحسابات بأمان وسرعة.',
    'footer.quick':   'روابط سريعة',
    'footer.services':'الخدمات',
    'footer.payment': 'الدفع',
    'footer.copy':    '© 2026 يوسف عمارة. جميع الحقوق محفوظة.',

    /* UC MODAL (index) */
    'modal.pubg.title':     'شراء شدات ببجي',
    'modal.ff.title':       'شراء ألماس فري فاير',
    'modal.transfer':       '💳 قم بالتحويل على فودافون كاش:',
    'modal.field.id':       'معرّف اللاعب (ID)',
    'modal.field.id.ph':    'أدخل ID الخاص بك',
    'modal.field.name':     'اسم اللاعب',
    'modal.field.name.ph':  'أدخل اسمك في اللعبة',
    'modal.field.phone':    'رقم الدفع (الذي حوّلت منه)',
    'modal.field.phone.ph': '01xxxxxxxxx',
    'modal.submit':         '📤 إرسال الطلب عبر واتساب',

    /* ACCOUNTS PAGE */
    'acc.hero.badge': 'سوق الحسابات الرسمي',
    'acc.hero.title1':'بيع وشراء حسابات',
    'acc.hero.sub':   'أكبر سوق للحسابات في مصر. تصفح حسابات معروضة بفيديو تفصيلي، قارن المواصفات، وأرسل طلب الشراء مباشرةً.',
    'acc.hero.video': 'فيديو تعريفي بسوق الحسابات',
    'acc.trust.1': 'حسابات موثوقة',
    'acc.trust.2': 'تسليم فوري',
    'acc.trust.3': 'دفع آمن',
    'acc.trust.4': 'دعم 24/7',

    'filter.tag':    '● ابحث بمزاجك',
    'filter.title':  'على مزاجك',
    'filter.sub':    'فلتر الحسابات حسب ميزانيتك، اللعبة، ومستوى السكينات',
    'filter.budget': 'الميزانية القصوى (جنيه)',
    'filter.game':   'اللعبة',
    'filter.all':    'الكل',
    'filter.pubg':   'ببجي موبايل',
    'filter.ff':     'فري فاير',
    'filter.level':  'مستوى الحساب (أقل من)',
    'filter.skins':  'مستوى السكنات (أعلى من)',
    'filter.budget.ph': 'مثال: 2000',
    'filter.level.ph':  'مثال: 100',
    'filter.skins.ph':  'من 1 إلى 101',
    'filter.search': '🔍 ابحث الآن',
    'filter.reset':  '↺ إعادة تعيين',

    'pubg.tag':   '● PUBG MOBILE',
    'pubg.title': 'حسابات ببجي موبايل',
    'ff.tag':     '● FREE FIRE',
    'ff.title':   'حسابات فري فاير',

    'card.level':  'مستوى الحساب',
    'card.skins':  'مستوى السكنات',
    'card.btn':    '🛒 طلب شراء الحساب',
    'card.empty.pubg': 'لا توجد حسابات ببجي تطابق الفلتر',
    'card.empty.ff':   'لا توجد حسابات فري فاير تطابق الفلتر',

    /* REQUEST MODAL */
    'req.title':       'طلب شراء الحساب',
    'req.sub':         'يرجى تعبئة بياناتك لإرسال الطلب',
    'req.wa.label':    'رقمك للتواصل عبر واتساب',
    'req.wa.ph':       'مثال: 01xxxxxxxxx',
    'req.wa.note':     '💡 أو يمكنك إدخال اسم المستخدم الخاص بك على تيليجرام بدلاً من الرقم',
    'req.tg.label':    'اسم المستخدم على تيليجرام (اختياري)',
    'req.tg.ph':       '@username',
    'req.tg.note':     'ℹ️ ادخل username بدون @ إذا أردت',
    'req.name.label':  'اسمك',
    'req.name.ph':     'أدخل اسمك الكامل',
    'req.error':       '⚠️ يرجى إدخال رقم واتساب أو اسم مستخدم تيليجرام على الأقل',
    'req.submit':      '📤 إرسال الطلب',
    'req.success.title': 'تم إرسال طلبك!',
    'req.success.sub':   'تم توجيه طلبك للإدارة. سيتواصل معك فريقنا قريباً.',
    'req.close':         'إغلاق',

    'copy.title': 'انسخ الرسالة التالية وأرسلها في تيليجرام:',
    'copy.btn':   'نسخ الرسالة',
    'copy.done':  '✓ تم النسخ',
    'open.tg':    '✈️ فتح تيليجرام',
    'open.wa':    '📱 فتح واتساب',

    /* ADMIN */
    'admin.overview':   'نظرة عامة',
    'admin.requests':   'الطلبات الواردة',
    'admin.manage':     'إدارة الحسابات',
    'admin.add':        'إضافة حساب',
    'admin.notif':      'الإشعارات',
    'admin.back':       '← العودة للمتجر',
    'admin.online':     '🟢 متصل',
    'admin.role':       'المدير',
  },

  en: {
    dir: 'ltr',
    lang: 'en',

    /* NAV */
    'nav.home':        'Home',
    'nav.market':      'Accounts Market',
    'nav.pubg-topup':  'PUBG Top-Up',
    'nav.ff-topup':    'FF Top-Up',
    'nav.buy':         'Buy Accounts',
    'nav.sell':        'Sell Accounts',
    'nav.contact':     'Contact Us',
    'nav.dashboard':   'Dashboard',
    'lang.toggle':     'العربية',

    /* HERO (index) */
    'hero.badge':       'Official Store',
    'hero.title1':      'Best store for',
    'hero.cta':         '🛒 Browse the Store',
    'hero.stat1.num':   '+5K',
    'hero.stat1.lbl':   'Happy Clients',
    'hero.stat2.num':   '+10K',
    'hero.stat2.lbl':   'Top-Ups Done',
    'hero.stat3.num':   '100%',
    'hero.stat3.lbl':   'Guaranteed',
    'hero.sub':         'Buy and sell PUBG Mobile and Free Fire accounts safely and fast. Instant UC & Diamond top-up with full guarantee on all transactions.',

    /* FEATURES */
    'feat.1.title': 'Instant Delivery',  'feat.1.sub': 'Within minutes',
    'feat.2.title': '100% Secure',       'feat.2.sub': 'All deals guaranteed',
    'feat.3.title': '24/7 Support',      'feat.3.sub': 'Via WhatsApp',
    'feat.4.title': 'Best Prices',       'feat.4.sub': 'Competitive & guaranteed',

    /* MARKET PROMO */
    'market.tag':   '● Accounts Market',
    'market.title': 'Accounts Market',
    'market.desc':  'Buy & sell PUBG and Free Fire accounts safely. Browse accounts with video showcases, smart filtering, and direct admin contact.',
    'market.cta':   '🏪 Enter Accounts Market',
    'market.stat1': 'Accounts Available',
    'market.stat2': 'Deals Guaranteed',
    'market.stat3': 'Instant Delivery',
    'market.stat4': 'Secure Payment',

    /* UC PUBG */
    'pubg-uc.tag':   '● Instant Top-Up',
    'pubg-uc.title': 'PUBG Mobile UC Top-Up',
    'pubg-uc.sub':   'Choose your UC amount and receive it instantly after payment',
    'uc.btn':        '🛒 Buy Now',

    /* FF DIAMONDS */
    'ff-dia.tag':   '● Instant Top-Up',
    'ff-dia.title': 'Free Fire Diamonds',
    'ff-dia.sub':   'Top-up Free Fire diamonds fast and securely at the best prices',

    /* BUY/SELL */
    'buysell.tag':   '● Account Services',
    'buysell.title': 'Buy & Sell Accounts',
    'buysell.sub':   'Want to buy or sell an account? Contact us now',
    'buysell.buy':   '🛒 I Want to Buy',
    'buysell.sell':  '💰 I Want to Sell',

    /* CONTACT */
    'contact.tag':   '● Contact Us',
    'contact.title': 'We\'re Here for You',
    'contact.sub':   'For inquiries about any service',
    'contact.btn':   '📱 Chat on WhatsApp',

    /* FOOTER */
    'footer.desc':    'Best store for PUBG & Free Fire UC/Diamonds top-up and account trading.',
    'footer.quick':   'Quick Links',
    'footer.services':'Services',
    'footer.payment': 'Payment',
    'footer.copy':    '© 2026 Youssef Emara. All rights reserved.',

    /* UC MODAL (index) */
    'modal.pubg.title':     'Buy PUBG UC',
    'modal.ff.title':       'Buy FF Diamonds',
    'modal.transfer':       '💳 Transfer via Vodafone Cash:',
    'modal.field.id':       'Player ID',
    'modal.field.id.ph':    'Enter your Player ID',
    'modal.field.name':     'Player Name',
    'modal.field.name.ph':  'Enter your in-game name',
    'modal.field.phone':    'Payment Phone Number',
    'modal.field.phone.ph': '01xxxxxxxxx',
    'modal.submit':         '📤 Send Order via WhatsApp',

    /* ACCOUNTS PAGE */
    'acc.hero.badge': 'Official Accounts Market',
    'acc.hero.title1':'Buy & Sell Accounts',
    'acc.hero.sub':   'Egypt\'s largest accounts market. Browse accounts with detailed video showcases, compare specs, and send purchase requests directly.',
    'acc.hero.video': 'Store intro video',
    'acc.trust.1': 'Verified Accounts',
    'acc.trust.2': 'Instant Delivery',
    'acc.trust.3': 'Secure Payment',
    'acc.trust.4': '24/7 Support',

    'filter.tag':    '● Smart Filter',
    'filter.title':  'Find Your Match',
    'filter.sub':    'Filter accounts by budget, game, and skin level',
    'filter.budget': 'Max Budget (EGP)',
    'filter.game':   'Game',
    'filter.all':    'All',
    'filter.pubg':   'PUBG Mobile',
    'filter.ff':     'Free Fire',
    'filter.level':  'Account Level (less than)',
    'filter.skins':  'Skins Level (more than)',
    'filter.budget.ph': 'e.g. 2000',
    'filter.level.ph':  'e.g. 100',
    'filter.skins.ph':  '1 to 101',
    'filter.search': '🔍 Search Now',
    'filter.reset':  '↺ Reset',

    'pubg.tag':   '● PUBG MOBILE',
    'pubg.title': 'PUBG Mobile Accounts',
    'ff.tag':     '● FREE FIRE',
    'ff.title':   'Free Fire Accounts',

    'card.level':  'Account Level',
    'card.skins':  'Skins Level',
    'card.btn':    '🛒 Request Purchase',
    'card.empty.pubg': 'No PUBG accounts match your filter',
    'card.empty.ff':   'No Free Fire accounts match your filter',

    /* REQUEST MODAL */
    'req.title':       'Request Account Purchase',
    'req.sub':         'Fill in your details to send the request',
    'req.wa.label':    'Your WhatsApp Number',
    'req.wa.ph':       'e.g. 01xxxxxxxxx',
    'req.wa.note':     '💡 Or enter your Telegram username instead',
    'req.tg.label':    'Telegram Username (optional)',
    'req.tg.ph':       '@username',
    'req.tg.note':     'ℹ️ Enter username without @',
    'req.name.label':  'Your Name',
    'req.name.ph':     'Enter your full name',
    'req.error':       '⚠️ Please enter a WhatsApp number or Telegram username',
    'req.submit':      '📤 Send Request',
    'req.success.title': 'Request Sent!',
    'req.success.sub':   'Your request has been forwarded to admin. Our team will contact you shortly.',
    'req.close':         'Close',

    'copy.title': 'Copy the message below and send it on Telegram:',
    'copy.btn':   'Copy Message',
    'copy.done':  '✓ Copied',
    'open.tg':    '✈️ Open Telegram',
    'open.wa':    '📱 Open WhatsApp',

    /* ADMIN */
    'admin.overview':  'Overview',
    'admin.requests':  'Incoming Requests',
    'admin.manage':    'Manage Accounts',
    'admin.add':       'Add Account',
    'admin.notif':     'Notifications',
    'admin.back':      '← Back to Store',
    'admin.online':    '🟢 Online',
    'admin.role':      'Admin',
  }
};

/* ─────────────────── LANGUAGE ENGINE ─────────────────── */
let currentLang = localStorage.getItem('lang') || 'ar';

function t(key) {
  return translations[currentLang][key] || translations['ar'][key] || key;
}

function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  const T = translations[lang];

  document.documentElement.lang = T.lang;
  document.documentElement.dir  = T.dir;

  // Update all data-i18n text content
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (T[key] !== undefined) el.textContent = T[key];
  });

  // Update all data-i18n-ph placeholder
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (T[key] !== undefined) el.placeholder = T[key];
  });

  // Update lang toggle button text
  document.querySelectorAll('.lang-btn-text').forEach(el => {
    el.textContent = T['lang.toggle'];
  });

  // Trigger page-specific re-render if defined
  if (typeof onLangChange === 'function') onLangChange(lang);
}

function toggleLang() {
  applyLang(currentLang === 'ar' ? 'en' : 'ar');
}

/* ─────────────────── PARTICLES ─────────────────── */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;
  const COLORS = ['rgba(0,207,255,', 'rgba(0,255,136,'];
  const particles = Array.from({ length: 70 }, () => ({
    x: Math.random() * 1920,
    y: Math.random() * 1080,
    r: Math.random() * 1.8 + 0.3,
    vx: (Math.random() - .5) * .35,
    vy: (Math.random() - .5) * .35,
    c: COLORS[Math.random() < .6 ? 0 : 1],
    a: Math.random() * .5 + .1,
  }));

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c + p.a + ')'; ctx.fill();
    });
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,207,255,${0.06 * (1 - d / 120)})`;
          ctx.lineWidth = 0.5; ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ─────────────────── HEADER SCROLL ─────────────────── */
const mainHeader = document.getElementById('main-header');
if (mainHeader) {
  window.addEventListener('scroll', () => {
    mainHeader.classList.toggle('scrolled', window.scrollY > 40);
  });
}

/* ─────────────────── HAMBURGER ─────────────────── */
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileNav    = document.getElementById('mobile-nav');
if (hamburgerBtn && mobileNav) {
  hamburgerBtn.addEventListener('click', () => mobileNav.classList.toggle('open'));
}
function closeMobileNav() { if (mobileNav) mobileNav.classList.remove('open'); }

/* ─────────────────── REVEAL ON SCROLL ─────────────────── */
const revealObs = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.08 }
);
function observeReveal() {
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
}

/* ─────────────────── LOADER ─────────────────── */
function hideLoader(ms = 1800) {
  const loader = document.getElementById('loader');
  if (loader) setTimeout(() => loader.classList.add('hide'), ms);
}

/* ─────────────────── INIT ON LOAD ─────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  applyLang(currentLang);
  observeReveal();
  hideLoader();
});
