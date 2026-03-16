// Portfolio Starter JS (dark mode + simple language toggle + mailto form + mobile menu)

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const THEME_KEY = "portfolio_theme";
const LANG_KEY = "portfolio_lang";

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  const icon = theme === "light" ? "🌙" : "☀️";
  const t1 = $("#themeToggle");
  const t2 = $("#themeToggleMobile");
  if (t1) t1.textContent = icon;
  if (t2) t2.textContent = icon + (theme === "light" ? "" : "");
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  setTheme(current === "dark" ? "light" : "dark");
}

const I18N = {
  en: {
    portfolio: "Porfolio",
    Download_cv: "C.V.",
    hero_pill: "Senior Water Treatment & Desalination Expert",
    hero_hi: "Hi, I'm",
    hero_name: "Gamal Abdel Naeem",

    hero_subtitle:
      "Expert in Reverse Osmosis (RO) & Ultrafiltration (UF) systems with over 19 years of experience. Specialist in producing Demin Water for critical industrial processes in the Fertilizer and Ceramics sectors.",
    hero_btn_projects: "View Professional Journey",
    hero_btn_contact: "Contact Me",
    hero_location: "Suez, Egypt",
    hero_degree: "Suez Company for Fertilizers (SCFP)",
    profile_role: "Senior Plant Technician",
    stat_projects: "Years of Experience",
    stat_certificates: "Companies",
    

    about_title: "About Me",
    about_text:
      "A Senior Water Treatment Specialist with a deep-rooted mechanical background since 1992. With over 30 years of industrial experience, I specialize in managing complex GroundwaterDesalination (RO) and Ultrafiltration (UF) systems. My expertise lies in producing high-purity Demin Water for critical industries like Fertilizers and Ceramics. I am dedicated to maintaining  the highest standards of production continuity, chemical precision (CIP), and operational safety in large-scale industria environments.",
    about_highlights: "Highlights",
    hl1: "Expert in RO & UF groundwater desalination systems.",
    hl2: "Specialized in high-purity Demin Water production for critical industrial boilers.",
    hl3: "Highly skilled in Chemical Cleaning (CIP) and Ion Exchange Resin Regeneration.",
    hl4: "Extensive experience in managing industrial wastewater treatment (Ceramics sector).",
    h15: "Committed to strict safety protocols and production continuity in high-pressure plants.",
    about_education: "Education",
    edu1: "Diploma in Mechanical Installations",
    edu1b: "Technical Industrial Education - Class of 1992",
    skills_title: "Skills",
    skills_tech: "Technical",
    tech1: "RO & UF Plant Operation",
    tech2: "Demin Water Production",
    tech3: "CIP & Resin Regeneration",
    skills_tools: "Tools",
    tools1: "Water Analysis Kits",
    tools2: "Dosing Pumps & Sensors",
    tools3: "Industrial Control Systems",
    skills_soft: "Soft Skills",
    soft1: "Troubleshooting",
    soft2: "Operational Leadership",
    soft3: "Crisis Management",

    projects_title: "Professional Journey & Current Role",
    p1_intro: "Over 30 years of technical expertise in industrial water treatment and mechanical systems.",
    p1_li1: "Leading operations of Reverse Osmosis (RO) and Ultrafiltration (UF) desalination plants at Suez Company for Fertilizers.",
    p1_li2: "Specialized in producing Demin Water for critical industrial boiler feed and acid plant processes.",
    p1_li3: "Proven track record in managing industrial wastewater treatment in the ceramics sector.",
    p1_li4: "Expertise in chemical cleaning (CIP), resin activation, and field water quality analysis.",
    p1_li5: "Committed to high standards of production efficiency and operational continuity in large-scale industrial environments.",
    
    

    contact_title: "Contact",
    contact_quick: "Quick Links",
    form_name: "Your name",
    form_email: "Your email",
    form_message: "Message",
    form_send: "Send",

    back_to_top: "Back to top ↑",
  },

  ar: {
    portfolio: "ملف الأعمال الشخصي",
    Download_cv: "السيرة الذاتية",

    hero_pill: "خبير متخصص في معالجه وتحليه المياه",
    hero_hi: "مرحبًا، أنا",
    hero_name: "جمال عبد النعيم",
    hero_subtitle: "أمتلك خبرة تمتد لأكثر من 19 عاماً في إدارة محطات تحلية المياه بنظام (RO) والترشيح الفائق (UF). متخصص في إنتاج المياه المنزوعة الأملاح (Demin Water) للعمليات الصناعية الكبرى في قطاعات الأسمدة والسيراميك، مع مهارة عالية في الصيانة الكيميائية وضمان جودة الإنتاج",
    hero_btn_projects: "عرض المسيرة المهنية",
    hero_btn_contact: "تواصل معي",
    hero_location: "السويس ، مصر",
    hero_degree: "شركة السويس للأسمدة (SCFP)",
    profile_role: "تقني صناعي ",
    stat_projects: "أكثر من 30 عاماً من الخبرة",
    stat_certificates: "العمل مع أكثر من 6 شركات كبرى",
    
    about_title: "نبذة عني",
    about_text:
      "متخصص أول في معالجة المياه، مع خلفية ميكانيكية قوية ممتدة منذ عام 1992. بخبرة صناعية تتجاوز 30 عاماً، أتخصص في إدارة أنظمة تحلية المياه الجوفية (RO) والترشيح الفائق (UF) المعقدة. تكمن خبرتي في إنتاج المياه المنزوعة الأملاح (Demin Water) للصناعات الحيوية مثل الأسمدة والسيراميك. ألتزم بالحفاظ على أعلى معايير استمرارية الإنتاج، والدقة الكيميائية (CIP)، والسلامة التشغيلية في البيئات الصناعية الكبرى",
    about_highlights: "أبرز النقاط",
    hl1: "خبير في أنظمة تحلية المياه الجوفية RO و UF",
    hl2: "متخصص في إنتاج مياه Demin للغلايات الصناعية الحرجة",
    hl3: "ماهر في الغسيل الكيميائي وتنشيط الراتنج التبادلي",
    hl4: "خبرة واسعة في إدارة معالجة الصرف الصناعي - قطاع السيراميك",
    h15: "ملتزم بمعايير السلامة واستمرارية الإنتاج في المحطات الكبرى عالية الضغط",
    about_education: "التعليم",
    edu1: "دبلوم في التركيبات الميكانيكية",
    edu1b: "التعليم الفني الصناعي - دفعة 1992",


    skills_title: "المهارات",
    
    skills_tech: "المهارات التقنية",
    tech1: "تشغيل محطات RO و UF",
    tech2: "إنتاج مياه Demin",
    tech3: "الغسيل الكيميائي وتنشيط الراتنج",

    skills_tools: "الأدوات",
    tools1: "أدوات تحليل المياه",
    tools2: "طلمبات الحقن والحساسات",
    tools3: "أنظمة التحكم الصناعية",

    skills_soft: "المهارات الشخصية",
    soft1: "حل المشكلات التقنية",
    soft2: "القيادة التشغيلية",
    soft3: "إدارة الأزمات في المحطات",

    projects_title: "المسيرة المهنية والدور الحالي",
    p1_intro: "أكثر من 30 عاماً من الخبرة التقنية في معالجة المياه الصناعية والأنظمة الميكانيكية.",
    p1_li1: "قيادة عمليات تشغيل محطات تحلية المياه (RO) والترشيح الفائق (UF) بشركة السويس للأسمدة.",
    p1_li2: "تخصص دقيق في إنتاج المياه المنزوعة الأملاح (Demin Water) لتغذية الغلايات ومصانع الأحماض.",
    p1_li3: "سجل حافل في إدارة معالجة الصرف الصناعي بمجموعة سيراميكا كليوباترا (سابقاً).",
    p1_li4: "خبير في عمليات الغسيل الكيميائي (CIP)، وتنشيط الراتنج، والتحليل الميداني لجودة المياه.",
    p1_li5: "الالتزام بأعلى معايير كفاءة الإنتاج واستمرارية التشغيل في البيئات الصناعية الكبرى.",

    contact_title: "التواصل",
    contact_quick: "روابط سريعة",
    form_name: "الاسم",
    form_email: "البريد الإلكتروني",
    form_message: "الرسالة",
    form_send: "إرسال",

    back_to_top: "العودة إلى الأعلى ↑",



  },
};

function setLanguage(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang === "ar" ? "ar" : "en";
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  $$("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  const btn = $("#langToggle");
  const btnM = $("#langToggleMobile");
  const label = lang === "ar" ? "EN" : "AR";
  if (btn) btn.textContent = label;
  if (btnM) btnM.textContent = label;

  localStorage.setItem(LANG_KEY, lang);
}

function toggleLanguage() {
  const current = localStorage.getItem(LANG_KEY) || "en";
  setLanguage(current === "en" ? "ar" : "en");
}

function setupMobileMenu() {
  const burger = $("#burger");
  const menu = $("#mobileMenu");
  if (!burger || !menu) return;

  function closeMenu() {
    menu.hidden = true;
    burger.setAttribute("aria-expanded", "false");
  }

  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    menu.hidden = open;
  });

  $$(".mobileLink").forEach((a) => a.addEventListener("click", closeMenu));
}

function setupContactForm() {
  const form = $("#contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    // Replace with your real email:
    const to = "you@example.com";
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}

function init() {
  // Footer year
  const y = $("#year");
  if (y) y.textContent = String(new Date().getFullYear());

  // Theme
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  setTheme(savedTheme);
  $("#themeToggle")?.addEventListener("click", toggleTheme);
  $("#themeToggleMobile")?.addEventListener("click", toggleTheme);

  // Language
  const savedLang = localStorage.getItem(LANG_KEY) || "en";
  setLanguage(savedLang);
  $("#langToggle")?.addEventListener("click", toggleLanguage);
  $("#langToggleMobile")?.addEventListener("click", toggleLanguage);

  setupMobileMenu();
  setupContactForm();
}

document.addEventListener("DOMContentLoaded", init);
