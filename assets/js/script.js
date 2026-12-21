'use strict';

/*
 * Pestañas y barra lateral: idea de la plantilla "vCard Personal Portfolio" de codewithsadee
 * (MIT, ver LICENSE), reescritas. El selector ES/EN y las vistas de detalle son propios.
 * No hay rastreadores ni llamadas externas.
 */

/* ---------- Traducciones ----------
 * El español vive en el HTML (idioma por defecto; funciona sin JS).
 * Acá está el inglés, indexado por la clave de data-i18n.
 */
const EN = {
  skip: 'Skip to content',
  lang_group: 'Language',
  photo_alt: 'Portrait of Luciano Grosso',
  role: 'Computer Engineer',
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
  close: 'Close',

  about_eyebrow: 'Profile',
  about_title: 'About me',
  about_p1: 'I\'m a Computer Engineer (UNSTA) with experience building custom software and AI-powered solutions at a real company. I focus on understanding the business problem, spotting what is manual or inefficient, and solving it with software systems, AI agents and automation.',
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

  exp_eyebrow: 'Background',
  exp_title: 'Experience',
  exp_work: 'Work experience',
  job_t: 'Systems and Automation Analyst — Control Andina S.A.S.',
  job_d: 'Dec 2025 – Present',
  job_p: 'I mapped the plant and field processes, then designed and built, on my own, the <b>custom web ERP</b> for this mining and industrial company.',
  job_b1: 'I deployed <b>AI agents (Claude and Gemini) in daily use</b> for purchasing and field operations: they read quotes and invoices as PDFs or photos, cross-check them against the purchase order, learn from corrections and track their cost per model.',
  job_b2: 'I replaced isolated systems, Excel spreadsheets, WhatsApp orders and USB-stick attendance with <b>a single platform</b>: purchasing, inventory, accounting with ARCA invoicing and automatic time clocking, with role-based traceability.',
  job_b3: 'I automated daily alerts for due dates, the tax calendar and the BNA exchange rate; I migrated data from the legacy systems and the email of 20 users to Google Workspace, with QA/QC and role-specific manuals.',
  edu_title: 'Education',
  edu1_t: 'Computer Engineer — Universidad del Norte Santo Tomás de Aquino (UNSTA)',
  edu2_t: 'AI Coding Crash Course — Matt Pocock (AI Hero)',
  lang_title: 'Languages',
  lang1_t: 'Spanish',
  lang1_d: 'Native',
  lang2_t: 'English',
  lang2_d: 'Advanced (Cambridge FCE, B2)',
  lang2_p: 'With experience living in New Zealand (4 months) and the U.S. (3 months).',

  proj_eyebrow: 'Work',
  proj_title: 'Projects',
  proj_hint: 'Pick a project to see the problem it solved, what it does, my role and the technologies.',
  see_detail: 'See details',
  p1_badge: 'In use',
  p1_c: 'Control Andina · 2025 – Present',
  p1_t: 'Custom web ERP',
  p1_d: 'A single platform for a mining and industrial company: purchasing with AI agents, inventory, accounting with ARCA invoicing, projects and attendance, with role-based traceability.',
  p2_badge: 'Freelance',
  p2_c: 'For a client · 2026',
  p2_t: 'Suki Sushi — restaurant management system',
  p2_d: 'Orders from the counter, mobile and its own web store; a real-time kitchen, ARCA invoicing and cash-register closing, plus inventory, recipes with real cost and metrics.',
  p3_badge: 'In production',
  p3_c: 'Dermatology practice',
  p3_t: 'DermaMED — practice management',
  p3_d: 'It replaces paper appointment books: patients, appointments, medical records, health insurance and billing in one place.',
  p4_badge: 'Thesis',
  p4_c: 'Final Integrative Project, UNSTA · 2026',
  p4_t: 'On-device, incremental vishing detection in Spanish',
  p4_d: 'A phone-scam detector that runs on the phone itself, without sending any audio or text to a server, and warns the user before they read out a password or make a transfer.',
  p4_tag: 'On-device models',

  h_problem: 'The problem',
  h_what: 'What it does',
  h_role: 'My role',
  h_tech: 'Technologies',

  e_lead: 'A single platform for a mining and industrial company to manage purchasing, inventory, accounting and staff, with AI agents that take care of reading documents.',
  e_prob: 'The company worked with isolated systems, Excel spreadsheets, WhatsApp orders and USB-stick attendance: each process lived in a different tool, with no shared view and no traceability between them.',
  e_w1: '<b>Purchasing:</b> material requests from the plant and the field, approvals, AI-assisted quote comparison, awarding and purchase orders.',
  e_w2: '<b>Inventory and tool room:</b> stock by location (warehouses, sites and vehicles), deliveries and returns, lent tools, replenishment and counts.',
  e_w3: '<b>Accounting:</b> chart of accounts, double-entry journal entries, ARCA invoicing, treasury and month-end close.',
  e_w4: '<b>Projects, contacts and staff:</b> active sites, suppliers and customers, and attendance with automatic time clocking.',
  e_w5: '<b>AI agents (Claude and Gemini):</b> they read quotes and invoices as PDFs or photos, cross-check them against the purchase order, learn from corrections and track their cost per model.',
  e_w6: '<b>Permissions and traceability:</b> each person sees and does what their function allows, and actions are logged by role.',
  e_w7: '<b>Automation:</b> daily alerts for due dates, the tax calendar and the BNA exchange rate.',
  e_role: 'I mapped the plant and field processes and designed and built the system on my own, working alongside AI coding agents. I also migrated the data from the legacy systems and the email of 20 users to Google Workspace, and handled QA/QC and the role-specific manuals.',

  s_lead: 'The complete platform for a sushi restaurant: from the moment an order comes in to cash-register closing and cost control. Freelance work, built to order for the client.',
  s_prob: 'The restaurant needed its own system to take orders very quickly across several channels, get each order to the kitchen instantly, and charge, invoice and close the register without separate spreadsheets, while also knowing the real cost and margin of each product. The system is built for the restaurant\'s opening and is tested with demo data.',
  s_w1: '<b>Orders:</b> from the counter, mobile or tablet, from its own web store (online menu, cart, coupons and order tracking) and from PedidosYa, with payments through MercadoPago.',
  s_w2: '<b>Real-time kitchen:</b> tickets that appear instantly, with promised time and color-coded delay alerts.',
  s_w3: '<b>Register and deliveries:</b> payment, shift closing, ARCA invoicing, and a courier view with deliveries and cash collection.',
  s_w4: '<b>Inventory and costs:</b> supplies, recipes with real cost, physical counts, stock projection, and margin per product and per channel.',
  s_w5: '<b>Purchasing:</b> suppliers, price comparison, purchase orders and AI-powered invoice reading (photo or PDF).',
  s_w6: '<b>Customers and metrics:</b> customers, segments and coupons, plus sales, margin and results metrics for the owner.',
  s_role: 'I built it on my own, to order for the client: from requirements and design through development, testing and documentation.',

  d_lead: 'A management system for a dermatology practice. It is now in production and replaced the paper appointment books.',
  d_prob: 'The practice ran its day-to-day on paper appointment books: patients, appointments, medical records, health insurance and payments were not in a single place.',
  d_w1: '<b>Patients:</b> records with their details and health insurance, and each patient\'s history.',
  d_w2: '<b>Appointments:</b> schedule by doctor and service, tracking each appointment (scheduled, waiting, in progress, completed) and reminders.',
  d_w3: '<b>Medical records:</b> clinical entries with file attachments, visible only to people with a doctor role.',
  d_w4: '<b>Billing and daily cash register:</b> vouchers, payments with different payment methods, and opening and closing the register.',
  d_w5: '<b>Services and products:</b> a catalog of services and stock control for supplies and products.',
  d_w6: '<b>Practice dashboard:</b> appointments, revenue and stock alerts at a glance.',
  d_w7: '<b>Users and roles:</b> management, doctors and front desk, with email invitations. Patients, appointments, records and invoices are never physically deleted.',
  d_role: 'I designed and built it on my own, end to end: backend, frontend, database, automated tests and going live in production.',

  v_lead: 'A phone-scam detector that analyzes the call as it happens and runs on the phone itself, without sending the audio or the transcript to any server.',
  v_prob: 'In vishing (voice phishing), the caller pretends to be a bank, an agency or a relative so that the person reads out a code, hands over a password or transfers money while the call is still going. To help, the warning has to arrive in time, and it has to do so without the conversation ever leaving the phone.',
  v_w1: '<b>Transcribes</b> each channel of the call on the device with a speech recognizer (Parakeet TDT 0.6B v3).',
  v_w2: '<b>Assesses the risk</b> every time the caller finishes speaking: a small language model (Gemma 4 E4B) reads the conversation up to that point.',
  v_w3: '<b>Warns with the reason</b> when the risk reaches the threshold, before the person reads out a password or makes a transfer.',
  v_w4: '<b>It was evaluated</b> on whether the warning arrives before the first risky request, using reserved synthetic conversations and translated transcripts of real calls. The full path, from audio to warning, was demonstrated on an internet call, and the components were measured on iPhone and Samsung phones.',
  v_role: 'Final Integrative Project of the degree, carried out by a team of four with a faculty advisor.',

  skills_eyebrow: 'Stack',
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

  contact_eyebrow: 'Let\'s talk',
  contact_title: 'Contact',
  contact_lead: 'If you\'d like to talk about a project, a job opportunity or an idea, drop me a line. It\'s the most direct way to reach me.',
  send_email: 'Send me an email',
  send_email_btn: 'Send an email',

  footer_a: 'Layout based on the',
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
    title: 'Luciano Grosso | Computer Engineer · Full Stack & AI',
    description: 'Portfolio of Luciano Grosso, Computer Engineer. Full stack development, AI agents, automation and custom management systems. Yerba Buena, Tucumán, Argentina.',
    ogTitle: 'Luciano Grosso | Computer Engineer · Full Stack & AI',
    ogDescription: 'Full stack development, AI agents, automation and custom management systems.',
    ogImageAlt: 'Photo of Luciano Grosso next to his name and title: Computer Engineer',
    ogLocale: 'en_US'
  }
};

const STORAGE_KEY = 'lang';
const ES = {};   // se llena con el texto original del HTML

const i18nNodes = document.querySelectorAll('[data-i18n]');
const attrNodes = document.querySelectorAll('[data-i18n-attrs]');

i18nNodes.forEach(function (el) { if (!(el.dataset.i18n in ES)) ES[el.dataset.i18n] = el.innerHTML; });
attrNodes.forEach(function (el) {
  el.dataset.i18nAttrs.split(';').forEach(function (pair) {
    const parts = pair.split('=');
    if (!(parts[1] in ES)) ES[parts[1]] = el.getAttribute(parts[0]);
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

sidebarBtn.addEventListener('click', function () {
  const open = sidebar.classList.toggle('open');
  sidebarBtn.setAttribute('aria-expanded', String(open));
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


/* ---------- Detalle de proyectos ----------
 * Cada detalle es un <dialog>: showModal() da foco atrapado, aria-modal y cierre con Esc.
 * Al abrir se agrega una entrada al historial, así el botón "atrás" del celular lo cierra.
 */
let openDialog = null;

function openDetail(id) {
  const dialog = document.getElementById('detail-' + id);
  if (!dialog || dialog.open) return;
  dialog.showModal();
  openDialog = dialog;
  dialog.querySelector('.detail-inner').scrollTop = 0;
  history.pushState({ detail: id }, '', location.href);
}

document.querySelectorAll('[data-open-detail]').forEach(function (btn) {
  btn.addEventListener('click', function () { openDetail(btn.dataset.openDetail); });
});

document.querySelectorAll('dialog.detail').forEach(function (dialog) {
  dialog.querySelectorAll('[data-close-detail]').forEach(function (btn) {
    btn.addEventListener('click', function () { dialog.close(); });
  });
  // clic fuera del panel (sobre el fondo)
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  // se cierra con Esc, con la X o con el fondo: si quedó la entrada del historial, se retira
  dialog.addEventListener('close', function () {
    openDialog = null;
    if (history.state && history.state.detail) history.back();
  });
});

// botón "atrás" (celular): cierra el detalle abierto
window.addEventListener('popstate', function () {
  if (openDialog) {
    const dialog = openDialog;
    openDialog = null;
    dialog.close();
  }
});


/* ---------- Inicio ---------- */
applyLang(initialLang());
if (location.hash) showPage(location.hash.slice(1), false);
