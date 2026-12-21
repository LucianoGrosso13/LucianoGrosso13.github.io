'use strict';

/*
 * Navegación por pestañas y menú móvil basados en la plantilla
 * "vCard Personal Portfolio" de codewithsadee (MIT, ver LICENSE).
 * El selector de idioma ES/EN es propio. No hay rastreadores ni llamadas externas.
 */

/* ---------- Traducciones ----------
 * El español vive en el HTML (es el idioma por defecto y funciona sin JS).
 * Acá está el inglés, indexado por la clave de data-i18n.
 */
const EN = {
  skip: 'Skip to content',
  lang_group: 'Language',
  photo_alt: 'Portrait of Luciano Grosso',
  role: 'Computer Science Engineer',
  show_contacts: 'Show contact',
  location: 'Location',
  location_value: 'Yerba Buena, Tucumán, Argentina',
  download_cv: 'Download CV',
  nav_label: 'Sections',
  nav_about: 'About',
  nav_experience: 'Experience',
  nav_projects: 'Projects',
  nav_skills: 'Skills',
  nav_contact: 'Contact',

  about_title: 'About me',
  about_p1: 'I\'m a Computer Science Engineer (UNSTA) with experience building custom software and AI-powered solutions at a real company. I focus on understanding the business problem, spotting what is manual or inefficient, and solving it with software systems, AI agents and automation.',
  about_p2: 'I designed and built the ERP for a mining and industrial company. I\'m proactive and self-directed, with plenty of hands-on practice working alongside AI agents.',
  what_i_do: 'What I do',
  svc1_t: 'Full stack development',
  svc1_d: 'I build web applications end to end: React, Next.js and TypeScript on the frontend; Node.js, Python and PostgreSQL on the backend and data layer.',
  svc2_t: 'AI agents and automation',
  svc2_d: 'I develop agents with Claude and Gemini that read documents, cross-check them against business data and learn from corrections. I automate alerts and repetitive tasks.',
  svc3_t: 'Custom management systems',
  svc3_d: 'I map out the processes and replace spreadsheets and isolated systems with a single platform: purchasing, inventory, accounting with ARCA invoicing, and role-based traceability.',
  svc4_t: 'Infrastructure',
  svc4_d: 'I deploy on Linux VPS with Docker and Coolify, and on Vercel as well. I handle domains and DNS on Cloudflare, plus PostgreSQL backups and restores.',

  exp_title: 'Experience',
  exp_work: 'Work experience',
  job_t: 'Systems and Automation Analyst — Control Andina S.A.S.',
  job_d: 'Dec 2025 – Present',
  job_p: 'I mapped the plant and field processes, then designed and built, on my own, the <b>custom web ERP</b> for this mining and industrial company.',
  job_b1: 'I deployed <b>AI agents (Claude and Gemini) in daily use</b> for purchasing and field operations: they read quotes and invoices as PDFs or photos, cross-check them against the purchase order, learn from corrections and track their cost per model.',
  job_b2: 'I replaced isolated systems, Excel spreadsheets, WhatsApp orders and USB-stick attendance with <b>a single platform</b>: purchasing, inventory, accounting with ARCA invoicing and automatic time clocking, with role-based traceability.',
  job_b3: 'I automated daily alerts for due dates, the tax calendar and the BNA exchange rate; I migrated data from the legacy systems and the email of 20 users to Google Workspace, with QA/QC and role-specific manuals.',
  edu_title: 'Education',
  edu1_t: 'Computer Science Engineer — Universidad del Norte Santo Tomás de Aquino (UNSTA)',
  edu2_t: 'AI Coding Crash Course — Matt Pocock (AI Hero)',
  lang_title: 'Languages',
  lang1_t: 'Spanish',
  lang1_d: 'Native',
  lang2_t: 'English',
  lang2_d: 'Advanced (Cambridge FCE, B2)',
  lang2_p: 'With experience living in New Zealand (4 months) and the U.S. (3 months).',

  proj_title: 'Projects',
  p1_c: 'Control Andina · 2025 – Present',
  p1_t: 'Custom web ERP',
  p1_d: 'A single platform that replaced isolated systems, spreadsheets, WhatsApp orders and USB-stick attendance: purchasing, inventory, accounting with ARCA invoicing and automatic time clocking, with role-based traceability. It includes AI agents that read quotes and invoices and cross-check them against the purchase order.',
  p2_c: 'Freelance, for a client · 2026',
  p2_t: 'Suki Sushi — restaurant management system',
  p2_d: 'I built the restaurant\'s platform to order: orders from the counter, mobile and its own web store with MercadoPago and PedidosYa; a real-time kitchen with delay alerts, tickets, ARCA invoicing and cash-register closing. It also covers inventory, recipes with real cost, AI-powered invoice reading and margin per channel.',
  p2_tag: 'Real time',
  p3_c: 'Final Integrative Project, UNSTA · 2026',
  p3_t: 'On-device, incremental vishing detection in Spanish',
  p3_d: 'A phone-scam detector that runs on the phone itself, without sending any audio or text to a server. A speech recognizer transcribes the call as it happens, and each time the caller speaks, a small language model assesses the risk and warns the user, with the reason, before they read out a password or make a transfer. Team of 4.',
  p3_tag: 'On-device models',

  skills_title: 'Skills',
  sk1_t: 'AI-agent engineering',
  sk1_a: 'Parallel coding agents',
  sk1_b: 'Planning',
  sk1_c: 'Cross-model review',
  sk2_t: 'Applied AI',
  sk2_a: 'Claude API',
  sk2_b: 'Gemini API',
  sk2_c: 'Document-extraction agents',
  sk2_d: 'Local models',
  sk4_t: 'Backend and data',
  sk4_a: 'REST APIs',
  sk4_b: 'Real time (SSE)',
  sk4_c: 'Supabase (RLS, migrations)',
  sk5_t: 'Infrastructure and DevOps',
  sk5_a: 'Linux VPS',
  sk5_b: 'Domains and DNS (Cloudflare)',
  sk5_c: 'PostgreSQL backups and restores',

  contact_title: 'Contact',
  contact_lead: 'If you\'d like to talk about a project, a job opportunity or an idea, drop me a line. It\'s the most direct way to reach me.',
  send_email: 'Send me an email',
  send_email_btn: 'Send an email',

  footer_a: 'Design based on the',
  footer_b: 'template by codewithsadee (MIT license).'
};

const META = {
  es: {
    title: document.title,
    description: document.querySelector('meta[name="description"]').content,
    ogTitle: document.querySelector('meta[property="og:title"]').content,
    ogDescription: document.querySelector('meta[property="og:description"]').content,
    ogImageAlt: document.querySelector('meta[property="og:image:alt"]').content,
    ogLocale: 'es_AR'
  },
  en: {
    title: 'Luciano Grosso | Computer Science Engineer · Full Stack & AI',
    description: 'Portfolio of Luciano Grosso, Computer Science Engineer. Full stack development, AI agents, automation and custom management systems. Yerba Buena, Tucumán, Argentina.',
    ogTitle: 'Luciano Grosso | Computer Science Engineer · Full Stack & AI',
    ogDescription: 'Full stack development, AI agents, automation and custom management systems.',
    ogImageAlt: 'Photo of Luciano Grosso next to his name and title: Computer Science Engineer',
    ogLocale: 'en_US'
  }
};

const STORAGE_KEY = 'lang';
const ES = {};   // se llena con el texto original del HTML

const i18nNodes = document.querySelectorAll('[data-i18n]');
const attrNodes = document.querySelectorAll('[data-i18n-attrs]');

i18nNodes.forEach(function (el) { ES[el.dataset.i18n] = el.innerHTML; });
attrNodes.forEach(function (el) {
  el.dataset.i18nAttrs.split(';').forEach(function (pair) {
    const parts = pair.split('=');
    ES[parts[1]] = el.getAttribute(parts[0]);
  });
});

function setMeta(selector, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', value);
}

function applyLang(lang) {
  const dict = lang === 'en' ? EN : ES;
  const meta = META[lang];

  i18nNodes.forEach(function (el) {
    const value = dict[el.dataset.i18n];
    if (value !== undefined) el.innerHTML = value;
  });
  attrNodes.forEach(function (el) {
    el.dataset.i18nAttrs.split(';').forEach(function (pair) {
      const parts = pair.split('=');
      const value = dict[parts[1]];
      if (value !== undefined) el.setAttribute(parts[0], value);
    });
  });

  document.documentElement.lang = lang;
  document.title = meta.title;
  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.ogTitle);
  setMeta('meta[property="og:description"]', meta.ogDescription);
  setMeta('meta[property="og:image:alt"]', meta.ogImageAlt);
  setMeta('meta[property="og:locale"]', meta.ogLocale);

  document.querySelectorAll('[data-lang]').forEach(function (btn) {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });
  updateSidebarLabel();
}

function saveLang(lang) {
  try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* modo privado: se ignora */ }
}

function initialLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl === 'es' || fromUrl === 'en') { saveLang(fromUrl); return fromUrl; }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
  } catch (e) { /* sin almacenamiento */ }
  return 'es';
}

document.querySelectorAll('[data-lang]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    applyLang(btn.dataset.lang);
    saveLang(btn.dataset.lang);
  });
});


/* ---------- Barra lateral en móvil ---------- */
const sidebar = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');

const HIDE = { es: 'Ocultar contacto', en: 'Hide contact' };
const SHOW = { es: 'Ver contacto', en: 'Show contact' };

function updateSidebarLabel() {
  const open = sidebar.classList.contains('active');
  const lang = document.documentElement.lang === 'en' ? 'en' : 'es';
  sidebarBtn.querySelector('span').textContent = open ? HIDE[lang] : SHOW[lang];
  sidebarBtn.setAttribute('aria-expanded', String(open));
}

sidebarBtn.addEventListener('click', function () {
  sidebar.classList.toggle('active');
  updateSidebarLabel();
});


/* ---------- Pestañas ---------- */
const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

function showPage(name, updateHash) {
  let found = false;
  pages.forEach(function (page) { if (page.dataset.page === name) found = true; });
  if (!found) name = 'about';

  pages.forEach(function (page) {
    page.classList.toggle('active', page.dataset.page === name);
  });
  navigationLinks.forEach(function (link) {
    const active = link.dataset.navLink === name;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
  });
  if (updateHash) history.replaceState(null, '', '#' + name);
  window.scrollTo(0, 0);
}

navigationLinks.forEach(function (link) {
  link.addEventListener('click', function () { showPage(link.dataset.navLink, true); });
});

window.addEventListener('hashchange', function () { showPage(location.hash.slice(1), false); });


/* ---------- Inicio ---------- */
applyLang(initialLang());
if (location.hash) showPage(location.hash.slice(1), false);
