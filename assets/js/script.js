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
  role: 'Computer Engineer · Full Stack & Applied AI',
  show_contacts: 'Show contact',
  location: 'Location',
  location_value: 'Yerba Buena, Tucumán, Argentina',
  download_cv: 'Download CV',
  cv_href: './assets/CV_Luciano_Grosso_EN.pdf',
  nav_label: 'Sections',
  nav_about: 'About',
  nav_experience: 'Experience',
  nav_projects: 'Projects',
  nav_skills: 'Skills',
  nav_contact: 'Contact',
  close: 'Close',
  about_eyebrow: 'Profile',
  about_title: 'About me',
  about_p1: 'I\'m a Computer Engineer (UNSTA) specialized in Full Stack development (TypeScript, Next.js, Node.js, Python and PostgreSQL) and in integrating artificial intelligence into systems people use every day.',
  about_p2: 'I design and build software end to end: data modeling, role-based security, integrations (ARCA electronic invoicing, payments, real time) and pipelines with language models and local inference, with cost control and human review. I work side by side with the people who use the systems, in the plant, in the field and in administration.',
  what_i_do: 'What I do',
  svc1_t: 'Full Stack architecture',
  svc1_d: 'End-to-end typed web applications with React, Next.js (App Router) and TypeScript; Node.js, Laravel and PostgreSQL (Drizzle, Supabase with RLS) on the backend and data layer, with automated tests.',
  svc2_t: 'Applied AI in production',
  svc2_d: 'Reading of quotes and invoices (PDF or photo) with Claude and Gemini, validated against a schema, with cost per model logged and a person reviewing before anything is saved. Plus on-device local models.',
  svc3_t: 'Integrations and real time',
  svc3_d: 'ARCA electronic invoicing, MercadoPago payments (webhooks with verified signatures) and PedidosYa integration; real time with Server-Sent Events and accounting with double-entry journal entries.',
  svc4_t: 'Infrastructure and deployment',
  svc4_d: 'Docker containers; deployment on Vercel and on a Linux VPS with Caddy; GitHub Actions, Sentry monitoring and encrypted PostgreSQL backups with restore testing.',
  exp_eyebrow: 'Background',
  exp_title: 'Experience',
  exp_work: 'Work experience',
  job_t: 'Full Stack & AI Software Engineer — Control Andina S.A.S.',
  job_d: 'Dec 2025 – Present',
  job_p: 'The only systems engineer at this mining and industrial company. I was the end-to-end owner of the <b>custom web ERP</b>: I mapped the processes with plant, field and administration users, defined the architecture, built it and rolled it out.',
  job_b1: '<b>AI-assisted purchasing in production:</b> about 7 people use it daily (November 2026 figure). Agents built on Claude and Gemini read quotes and invoices as PDFs or photos, cross-check them against the purchase order, and record the buyer\'s corrections and the cost per model.',
  job_b2: '<b>A single platform</b> instead of isolated systems, Excel spreadsheets, WhatsApp orders and USB-stick attendance: purchasing, inventory, accounting with ARCA invoicing and automatic time clocking from the attendance clock.',
  job_b3: '<b>Security and quality:</b> permissions by function are applied the same way on screen, in the API and in the database (RLS on PostgreSQL with Supabase). Automated alerts for due dates, the tax calendar and the BNA exchange rate; migration of data from the legacy systems; QA/QC and role-specific manuals.',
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
  proj_hint: 'Pick a project to see the problem, the technical decisions, an architecture diagram, my role and the technologies.',
  see_detail: 'See details',
  p1_badge: 'Company',
  p1_c: 'Control Andina · 2025 – Present',
  p1_t: 'Custom web ERP',
  p1_d: 'A single platform for a mining and industrial company. One permissions rule decides the same way on screen, in the API and in the database; AI-assisted purchasing that reads quotes and invoices; accounting with double-entry journal entries and ARCA invoicing.',
  p2_badge: 'Freelance',
  p2_c: 'For a client · 2026',
  p2_t: 'Suki Sushi — restaurant management system',
  p2_d: 'Register, kitchen and web store on one order engine. Real time with SSE over PostgreSQL, MercadoPago payments, PedidosYa integration, ARCA invoicing and supplier-invoice reading with schema-validated AI.',
  p3_badge: 'In production',
  p3_c: 'Dermatology practice',
  p3_t: 'DermaMED — practice management',
  p3_d: 'It replaces paper appointment books. A Laravel API with JWT in an HttpOnly cookie and CSRF protection, multiple roles, sales with stock deduction in one transaction, and no physical deletion of clinical data or invoices.',
  p4_badge: 'Thesis',
  p4_c: 'Final Integrative Project, UNSTA · 2026',
  p4_t: 'On-device, incremental vishing detection in Spanish',
  p4_d: 'A phone-scam detector designed to run on the phone, without sending audio or text to a server. It transcribes each channel of the call and assesses risk turn by turn with a small language model, to warn in time. Team of 4.',
  p4_tag: 'On-device models',
  h_problem: 'The problem',
  h_what: 'Technical decisions',
  h_role: 'My role',
  h_tech: 'Technologies',
  e_lead: 'A single platform for a mining and industrial company to manage purchasing, inventory, accounting and staff, with AI that handles document reading and a single permissions rule across the whole application.',
  e_prob: 'The company worked with isolated systems, Excel spreadsheets, WhatsApp orders and USB-stick attendance: each process lived in a different tool, with no shared view and no traceability between them.',
  e_w1: '<b>One source of truth for permissions:</b> functions (company-wide or per area) are decided by one authorization function, and PostgreSQL RLS policies mirror it in the database. A parity test fails if the code matrix and the database matrix drift apart.',
  e_w2: '<b>Accounting enforced by the database:</b> journal entries use double entry and the database rejects unbalanced ones; entries are immutable and are voided with a reversing entry.',
  e_w3: '<b>ARCA invoicing:</b> certificate-based authentication (WSAA), issuing with CAE (WSFE), taxpayer registry lookup and verification of received invoices, with a simulated mode to test without a certificate.',
  e_w4: '<b>AI with controlled cost:</b> PDFs are converted to text before being sent (the file itself goes out only when it has no extractable text); the provider, Claude or Gemini, is swappable behind the same interface; prompt caching and per-model cost logging keep spending visible.',
  e_w5: '<b>Human review of what the AI reads:</b> invoice reading is validated against a schema (Zod) and cross-checked with the purchase order within a tolerance; a comparison result is never saved automatically: the purchasing team reviews and edits it, and those corrections are recorded to refine the business rules.',
  e_w6: '<b>Real time and daily jobs:</b> the comparison reports its progress over Server-Sent Events and handles a dropped stream; scheduled jobs send alerts for due dates, the tax calendar and ARCA certificate expiry, and sync the BNA exchange rate.',
  e_w7: '<b>Tests against the real database:</b> tests run on a local Supabase in Docker, including each table\'s RLS policies. The application can be deployed on Vercel or on a self-managed VPS with Docker, with encrypted backups and restore testing.',
  e_role: 'End-to-end owner: I mapped the processes with plant, field and administration users, defined the architecture, built the system working with AI coding agents (with cross-review) and rolled it out, including data migration from the legacy systems, QA/QC and role-specific manuals.',
  s_lead: 'The platform for a sushi restaurant: orders from several channels, a real-time kitchen, payments, invoicing and cost control. Freelance work for a client, built to order.',
  s_prob: 'The restaurant needed its own system to take orders very quickly across several channels, get each order to the kitchen instantly, and charge, invoice and close the register without separate spreadsheets, while also knowing the real cost and margin of each product. The system is built for the restaurant\'s opening and is tested with demo data.',
  s_w1: '<b>Real time without extra infrastructure:</b> events are stored in PostgreSQL and announced with LISTEN/NOTIFY; the server fans them out over Server-Sent Events, with a heartbeat and replay of missed events on reconnect. The event and the business change share a transaction: if it rolls back, nothing is notified.',
  s_w2: '<b>The server is in charge:</b> prices, totals, discounts and coupons are always computed on the server, and the browser sends only IDs and quantities. Amounts are integers in cents and every sensitive action is written to an audit log.',
  s_w3: '<b>MercadoPago payments:</b> webhooks are accepted only with a verified HMAC signature and a time window against replays, and each payment is idempotent: the same payment never creates two charges.',
  s_w4: '<b>ARCA invoicing:</b> WSAA and WSFE, credit notes and the invoice QR code; the certificate and private key are stored encrypted.',
  s_w5: '<b>PedidosYa and reliable outbound sync:</b> the menu and availability are synced through an outbox queue that consolidates each venue\'s pending changes.',
  s_w6: '<b>Supplier invoices with AI:</b> Claude reads the invoice (photo or PDF) and returns structured data through a forced tool call; the response is validated with Zod and normalized to cents. Only the file is sent to the model, never customer data, and without an API key the flow falls back to manual entry.',
  s_role: 'End-to-end owner of the project, built to order for the client: requirements, design, development, testing and documentation.',
  d_lead: 'A management system for a dermatology practice. It is now in production and replaced the paper appointment books.',
  d_prob: 'The practice ran its day-to-day on paper appointment books: patients, appointments, medical records, health insurance and payments were not in a single place.',
  d_w1: '<b>Session and sensitive data:</b> the JWT travels in an HttpOnly cookie with double-submit CSRF protection; medical records are loaded into the response only for users with a doctor role, and a policy limits each record to its doctor or to management.',
  d_w2: '<b>Multiple roles:</b> a person can hold several roles; access is decided with role middleware and per-resource policies, and API routes sit behind authentication.',
  d_w3: '<b>Atomic sales:</b> invoice, items, stock deduction and payment are saved in the same transaction, and the cash register uses row locking to prevent two open shifts at once; there are concurrency and stock-reversal tests.',
  d_w4: '<b>No physical deletes:</b> patients, appointments, medical records and invoices use soft deletes, and invoice changes are kept in a history.',
  d_w5: '<b>Conflict-free scheduling:</b> free slots are computed from each doctor\'s availability, and a validation rule prevents overlapping appointments.',
  d_w6: '<b>Follow-up:</b> when an appointment is completed, a follow-up reminder is created according to the service, and new users are invited by email.',
  d_role: 'I designed and built it on my own, end to end: backend, frontend, database, automated tests and going live in production.',
  v_lead: 'A phone-scam detector designed to run on the phone itself: it analyzes the call as it happens, without sending the audio or the transcript to any server.',
  v_prob: 'In vishing (voice phishing), the caller pretends to be a bank, an agency or a relative so that the person reads out a code, hands over a password or transfers money while the call is still going. To help, the warning has to arrive in time, and it has to do so without the conversation ever leaving the phone.',
  v_w1: '<b>One recognizer per channel:</b> each person on the call is transcribed separately with Parakeet TDT 0.6B v3 (quantized, via sherpa-onnx). Phrases are cut by energy, and Silero VAD is used only as a filter for non-speech, because cutting with Silero split phrases.',
  v_w2: '<b>Incremental, per-turn queries:</b> the detector is queried each time the other person finishes speaking; if text arrives while it is evaluating, the next evaluation takes the latest available text and no queue builds up.',
  v_w3: '<b>Small model on the device:</b> Gemma 4 E4B runs on llama.cpp. On the iPhone the engine crashed from memory pressure with default options; it was fixed by disabling the prompt cache and using fewer context checkpoints, and the decision was recorded in an ADR.',
  v_w4: '<b>Evaluation with rules written before running:</b> it measured whether the warning arrives before the first risky request, using reserved synthetic conversations (used a single time) and translated transcripts of real calls. The full path, from audio to warning, was demonstrated on an internet call, and the components were measured on iPhone and Samsung phones.',
  v_role: 'Final Integrative Project of the degree, carried out by a team of 4 with a faculty advisor. We worked with GitHub Issues and pull requests, and architecture decisions were recorded as ADRs.',
  skills_eyebrow: 'Stack',
  skills_title: 'Skills',
  sk1_t: 'Backend, data and integrations',
  sk1_a: 'Supabase (RLS, migrations)',
  sk1_b: 'REST APIs',
  sk1_c: 'Real time (SSE)',
  sk4_t: 'Infrastructure, testing and AI-agent workflow',
  sk4_a: 'Linux VPS',
  sk4_b: 'Domains and DNS (Cloudflare)',
  sk4_c: 'PostgreSQL backups and restores',
  contact_eyebrow: 'Let\'s talk',
  contact_title: 'Contact',
  contact_lead: 'If you\'d like to talk about a project, a job opportunity or an idea, drop me a line. It\'s the most direct way to reach me.',
  send_email: 'Send me an email',
  send_email_btn: 'Send an email',
  footer_a: 'Layout based on the',
  footer_b: 'template by codewithsadee (MIT license).',
  avail: 'Available for Full Stack / Applied AI roles · on-site, hybrid or remote · advanced English',
  about_p3: 'I\'m looking to join an engineering or product team where I can contribute technical judgment, ownership of what I build and delivery speed.',
  feat_title: 'Featured projects',
  feat1_t: 'Custom web ERP · Control Andina',
  feat1_d: 'AI-assisted purchasing, inventory, accounting and ARCA invoicing.',
  feat2_t: 'Suki Sushi',
  feat2_d: 'Register, real-time kitchen, payments and invoicing for a restaurant.',
  feat3_t: 'DermaMED',
  feat3_d: 'Practice management with roles, medical records and cash register.',
  feat4_t: 'Thesis · vishing detection',
  feat4_d: 'On-device phone-scam detector in Spanish using local models.',
  feat_link: 'See all projects →',
  job_it: 'Also IT support: migration of the email of 20 users to Google Workspace and general IT maintenance.',
  sk3_t: 'Applied AI and local models',
  sk3_a: 'Claude API',
  sk3_b: 'Gemini API',
  sk3_c: 'Document extraction',
  sk3_d: 'On-device local inference',
  sk4_d: 'Parallel coding agents',
  sk4_e: 'Planning',
  sk4_f: 'Cross-model review',
  dg_erp_1: 'Plant, field and administration staff',
  dg_erp_2: 'screens + API',
  dg_erp_3: 'session · CSRF · rate limit',
  dg_erp_4: 'permissions',
  dg_erp_5: 'in the database',
  dg_erp_6: 'Zod schema ·',
  dg_erp_7: 'cost per model',
  dg_erp_8: 'Daily jobs',
  dg_erp_9: 'alerts · BNA rate',
  dg_erp_10: 'Clock receiver',
  dg_erp_label: 'ERP architecture diagram: users, Next.js app with API, PostgreSQL database with RLS, AI layer, ARCA, daily jobs and the attendance clock receiver.',
  dg_suki_1: 'Register',
  dg_suki_2: 'internal',
  dg_suki_3: 'Web store',
  dg_suki_4: 'public',
  dg_suki_5: 'external channel',
  dg_suki_6: 'Next.js · server',
  dg_suki_7: 'prices and totals are computed here',
  dg_suki_8: 'multi-venue: local_id on every table',
  dg_suki_9: 'Data and real time',
  dg_suki_10: 'Integrations',
  dg_suki_11: 'orders · events',
  dg_suki_12: 'replay: Last-Event-ID',
  dg_suki_13: 'Live',
  dg_suki_14: 'Live kitchen',
  dg_suki_15: 'Order tracking',
  dg_suki_16: 'Print agent',
  dg_suki_17: 'HMAC-signed webhook',
  dg_suki_18: 'outbox queue',
  dg_suki_19: 'invoices · Zod schema',
  dg_suki_label: 'Suki architecture diagram: order channels, Next.js server, PostgreSQL with events, real time over SSE, and the MercadoPago, ARCA, PedidosYa and Claude integrations.',
  dg_derma_1: 'Browser',
  dg_derma_2: 'front desk · doctors · management',
  dg_derma_3: 'JWT in an HttpOnly cookie',
  dg_derma_4: 'double-submit CSRF · roles and policies',
  dg_derma_5: 'Business services',
  dg_derma_6: 'sale + stock deduction in one transaction',
  dg_derma_7: 'cash register · available slots',
  dg_derma_8: 'follow-up reminders',
  dg_derma_9: 'soft deletes on clinical data and invoices',
  dg_derma_10: 'Next.js, API and database run in Docker containers',
  dg_derma_label: 'DermaMED architecture diagram: browser, Next.js frontend, Laravel API with JWT and roles, business services and PostgreSQL, all in Docker containers.',
  dg_tesis_1: 'Protected person',
  dg_tesis_2: 'audio channel',
  dg_tesis_3: 'The other person',
  dg_tesis_4: 'audio channel',
  dg_tesis_5: 'Energy cut + Silero VAD filter',
  dg_tesis_6: 'drops what is not speech',
  dg_tesis_7: 'sherpa-onnx · transcribes each channel',
  dg_tesis_8: 'Turn closing',
  dg_tesis_9: 'when the other person finishes speaking',
  dg_tesis_10: 'llama.cpp · reads the conversation so far',
  dg_tesis_11: 'Warning with the reason',
  dg_tesis_99: 'if the risk reaches the threshold',
  dg_tesis_12: 'Local: audio and text never leave the device',
  dg_tesis_label: 'Vishing detector diagram: two audio channels, energy cut with Silero filter, Parakeet, turn closing, Gemma 4 E4B and a warning with the reason, all local on the device.',
  h_arch: 'Architecture',
  h_links: 'Links',
  s_w7: '<b>Costs and margins:</b> recipes with real cost and margin per product and per sales channel. Business logic lives in pure functions with their own tests (Vitest).',
  v_repo: 'Public repository on GitHub'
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
    title: 'Luciano Grosso | Computer Engineer · Full Stack & Applied AI',
    description: 'Portfolio of Luciano Grosso, Computer Engineer. Full Stack and applied AI: ERP, ARCA and payment integrations, real time and local models. Yerba Buena, Tucumán, Argentina.',
    ogTitle: 'Luciano Grosso | Computer Engineer · Full Stack & Applied AI',
    ogDescription: 'Full Stack and applied AI: ERP, ARCA and payment integrations, real time and local models.',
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
