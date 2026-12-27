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
  about_p1: 'I\'m a computer engineer from Tucumán, Argentina. Before proposing a system, I want to understand how people work day to day: who enters the data, who approves it and who makes decisions with it. I believe in going step by step: first organizing and bringing the data together, then putting systems in place to structure the workflow, and only on top of that foundation adding tailored, well-thought-out solutions with artificial intelligence. In my experience, most problems are solved there, before the first line of code is written.',
  about_p2: 'I consider myself curious, proactive, dedicated and passionate about what I do. I enjoy working as part of a team, sharing ideas, listening to the people who know each domain best and learning continuously. When I see something that can be improved, I would rather propose it and carry it through than wait to be asked.',
  what_i_do: 'Areas of work',
  svc1_t: 'Custom management systems',
  svc1_d: 'Platforms that bring together purchasing, inventory, accounting, sales and staff, designed around how each organization works.',
  svc2_t: 'Artificial intelligence with oversight',
  svc2_d: 'Automated AI workflows, proactive agents and WhatsApp assistants to extract documents, organize data and support daily operations, with cost control and human review.',
  svc3_t: 'Integrations and automation',
  svc3_d: 'Electronic invoicing, online payments, ordering platforms and automatic alerts connected in a single workflow.',
  svc4_t: 'Rollout and continuity',
  svc4_d: 'Data migration, testing, role-specific manuals, backups and monitoring, so the system holds up over time.',
  exp_eyebrow: 'Background',
  exp_title: 'Experience',
  exp_work: 'Work experience',
  job_t: 'Full Stack & AI Software Engineer — Control Andina S.A.S.',
  job_d: 'Dec 2025 – Present',
  job_p: 'Responsible for systems at a mining and industrial company, leading end to end the process mapping with plant, field and administration teams, architecture, development and production rollout of its <b>custom web ERP</b>.',
  job_b1: '<b>AI workflows, proactive and WhatsApp agents in production:</b> agents built on Claude and Gemini extract and validate quotes and invoices (PDF, photo or messages), build item-by-item supplier comparisons, cross-check purchase orders and assist operational alerts, with human review, correction logging and per-model cost control.',
  job_b2: '<b>Company-wide unification on a single platform with 12 users:</b> replaced isolated systems, scattered spreadsheets and manual records with eight integrated modules: purchasing, inventory and assigned tools, project budget tracking, double-entry accounting with cash-flow projection and ARCA e-invoicing, fleet management, automatic attendance-clock tracking and mobile expense reporting.',
  job_b4: '<b>Standardized, traceable procurement:</b> digitized request and approval workflows on a normalized 2,000-product catalog, eliminating informal messaging orders and specification mix-ups, with over 200 requests completed since May 2026.',
  job_b3: '<b>Security, automation and quality:</b> single permissions matrix enforced across the UI, API and PostgreSQL RLS policies (verified by parity tests); scheduled jobs for expiration alerts, the tax calendar and the BNA exchange rate; legacy data migration, QA/QC checks, encrypted backups and role-specific manuals.',
  edu_title: 'Education',
  edu1_t: 'Computer Engineer — Universidad del Norte Santo Tomás de Aquino (UNSTA)',
  edu2_t: 'AI Coding Crash Course — Matt Pocock (AI Hero)',
  lang_title: 'Languages',
  lang1_t: 'Spanish',
  lang1_d: 'Native',
  lang2_t: 'English',
  lang2_d: 'B2 (Cambridge FCE)',
  lang2_p: 'With experience living in New Zealand (4 months) and the U.S. (3 months).',
  proj_eyebrow: 'Work',
  proj_title: 'Projects',
  proj_hint: 'Each project covers the problem, the technical decisions, the architecture, my role and the technologies.',
  see_detail: 'See details', see_video: 'Watch video',
  p1_badge: 'Company',
  p1_c: 'Control Andina · 2025 – Present',
  p1_t: 'Custom web ERP',
  p1_d: 'An 8-module platform for a mining and industrial company: purchasing, inventory, projects, accounting with ARCA e-invoicing, fleet and staff. Integrates AI workflows, proactive and WhatsApp agents for quotes, invoices and alerts, double-entry accounting, and a single permissions matrix across UI, API and PostgreSQL (RLS).',
  p2_badge: 'Freelance',
  p2_c: 'For a client · 2026',
  p2_t: 'Suki Sushi — restaurant management system',
  p2_d: 'Orders from the register, online store, PedidosYa and WhatsApp on a single engine, with a real-time kitchen (SSE), MercadoPago checkout and ARCA e-invoicing. Computes recipe costs and real margin by channel, proactively suggests ingredient restocks, and extracts supplier invoices with schema-validated AI.',
  p3_badge: 'In production',
  p3_c: 'Dermatology practice · Team project · 2026',
  p3_t: 'DermaMED — practice management',
  p3_d: 'Replaced paper appointment books with one system for overlap-free scheduling, role-restricted medical records, sales, stock, cash register and follow-up reminders. My contribution: security (JWT in HttpOnly cookie and CSRF), access control, transactional sales, stock and register integrity, follow-up reminders, automated tests and production readiness.',
  p4_badge: 'Thesis',
  p4_c: 'Computer Engineering final project, UNSTA · 2026',
  p4_t: 'Vishing Detector — on-device, incremental vishing detection in Spanish',
  p4_d: 'A prototype that detects phone scams during the call, designed to run on the phone itself using speech recognition and local models, without sending audio or text to a server. It assesses risk turn by turn: on transcripts it flagged 88 of 100 simulated scams, and on an iPhone 15 Pro Max it responds in about 1 second. Team project.',
  p4_tag: 'On-device models',
  p5_badge: 'Hackathon',
  p5_c: 'Solana · Team project · 2026',
  p5_t: 'Lazo — installment purchases on Solana',
  p5_d: 'Enables 3- or 6-installment purchases without a credit card through a guarantor\'s capped backing, while merchants choose instant settlement or monthly tranches at a lower fee. Rust (Anchor) program with 178 automated tests, Next.js app and an explicit-approval overdue keeper.',
  h_problem: 'The problem',
  h_what: 'Technical decisions',
  h_role: 'Role',
  h_tech: 'Technologies',
  e_lead: 'A single platform for managing purchasing, inventory, accounting, projects, fleet and staff at a mining and industrial company, with AI-assisted document reading and one permissions rule across the whole application.',
  e_prob: 'The company operated with isolated systems, Excel spreadsheets, WhatsApp orders and USB-stick attendance records. Each process was managed in a different tool, with no shared view and no traceability.',
  e_w1: '<b>One source of truth for permissions:</b> functions (company-wide or per area) are resolved by one authorization function, and PostgreSQL RLS policies mirror it in the database. A parity test fails if the code matrix and the database matrix differ.',
  e_w2: '<b>Accounting integrity enforced by the database:</b> journal entries use double entry and the database rejects unbalanced ones; entries are immutable and are voided with a reversing entry.',
  e_w3: '<b>ARCA invoicing:</b> certificate-based authentication (WSAA), issuing with CAE (WSFE), taxpayer registry lookup and verification of received invoices, with a simulated mode to test without a certificate.',
  e_w4: '<b>AI with controlled cost:</b> PDFs are converted to text before being sent, and the original file is sent only when it has no extractable text; the provider, Claude or Gemini, is interchangeable behind the same interface; prompt caching and per-model cost logging keep spending under control.',
  e_w5: '<b>Human review of what the AI reads:</b> invoice reading is validated against a schema (Zod) and cross-checked with the purchase order within a tolerance. A comparison result is never saved automatically: the purchasing team reviews and edits it, and those corrections are recorded to refine the business rules.',
  e_w6: '<b>Real time and proactive agents:</b> the comparison reports its progress over Server-Sent Events and handles a dropped stream; proactive agents and scheduled jobs send alerts for operational due dates, the tax calendar and ARCA certificate expiry, and sync the BNA exchange rate.',
  e_w7: '<b>Tests against the real database:</b> tests run on a local Supabase in Docker, including each table\'s RLS policies. The application can be deployed on Vercel or on a self-managed VPS with Docker, with encrypted backups and restore testing.',
  e_role: 'Responsible for the entire project: process mapping with plant, field and administration users, architecture, development assisted by AI coding agents (with cross-review) and rollout, including data migration, QA/QC testing and role-specific manuals.',
  s_lead: 'An end-to-end platform for a sushi restaurant: orders from several channels, a real-time kitchen, payments, invoicing and cost control. Freelance project, custom-built for the client.',
  s_prob: 'The restaurant needed its own system to take orders quickly across several channels, send them to the kitchen instantly, and charge, invoice and close the register without additional spreadsheets, while also knowing the real cost and margin of each product. The system was developed for the restaurant\'s opening and is currently being tested with demo data.',
  s_w1: '<b>Real time without additional infrastructure:</b> events are stored in PostgreSQL and announced with LISTEN/NOTIFY; the server distributes them over Server-Sent Events, with a heartbeat and replay of missed events on reconnect. The event and the operation share the same transaction: if it rolls back, no notification is sent.',
  s_w2: '<b>Calculations centralized on the server:</b> prices, totals, discounts and coupons are always computed on the server, and the browser sends only IDs and quantities. Amounts are integers in cents and every sensitive action is written to an audit log.',
  s_w3: '<b>MercadoPago payments:</b> webhooks are accepted only with a verified HMAC signature and a time window against replays, and each payment is idempotent: the same payment never creates two charges.',
  s_w4: '<b>ARCA invoicing:</b> WSAA and WSFE, credit notes and the invoice QR code; the certificate and private key are stored encrypted.',
  s_w5: '<b>PedidosYa, WhatsApp and proactive restocking:</b> the menu and availability sync with PedidosYa through an outbox queue; WhatsApp integration confirms orders via webhook and sends status updates, and purchasing suggests restock orders when ingredients run low.',
  s_w6: '<b>Supplier invoices with AI:</b> Claude reads the invoice (photo or PDF) and returns structured data through a forced tool call; the response is validated with Zod and normalized to cents. The model receives only the file, never customer data, and without an API key the flow continues in manual mode.',
  s_role: 'Responsible for the entire project: requirements with the client, design, development, testing and documentation.',
  d_lead: 'Management system for a dermatology practice, currently in production, which replaced paper appointment books.',
  d_prob: 'Daily operations were run on paper appointment books. Patients, appointments, medical records, health insurance and payments were not kept in a single place.',
  d_w1: '<b>Session and sensitive data:</b> the JWT is transmitted in an HttpOnly cookie with double-submit CSRF protection; medical records are included in the response only for users with a doctor role, and a policy limits each record to its doctor or to management.',
  d_w2: '<b>Multiple roles:</b> a person can hold several roles; access is resolved with role middleware and per-resource policies, and API routes require authentication.',
  d_w3: '<b>Atomic sales:</b> invoice, items, stock deduction and payment are saved in the same transaction, and the cash register uses row locking to prevent two open shifts at once; there are concurrency and stock-reversal tests.',
  d_w4: '<b>No physical deletes:</b> patients, appointments, medical records and invoices use soft deletes, and invoice changes are recorded in a history.',
  d_w5: '<b>Scheduling without overlaps:</b> free slots are computed from each doctor\'s availability, and a validation rule prevents overlapping appointments.',
  d_w6: '<b>Follow-up:</b> when an appointment is completed, a follow-up reminder is created according to the service, and new users receive an invitation by email.',
  d_role: 'Team project. My contribution: security and access control, integrity of sales, stock and cash register data, follow-up reminders, automated tests and production readiness.',
  v_lead: 'A phone-scam detector designed to run on the phone itself: it analyzes the call as it takes place, without sending the audio or the transcript to any server.',
  v_prob: 'In vishing (voice phishing), the caller pretends to be a bank, an agency or a relative so that the person reads out a code, hands over a password or transfers money during the call. To be useful, the warning must arrive in time and the conversation must not leave the phone.',
  v_w1: '<b>One recognizer per channel:</b> each person on the call is transcribed separately with Parakeet TDT 0.6B v3 (quantized, via sherpa-onnx). Phrases are segmented by energy, and Silero VAD is used only to filter out non-speech, since segmenting with Silero fragmented the phrases.',
  v_w2: '<b>Incremental, per-turn queries:</b> the detector is queried each time the other person finishes speaking; if text arrives during an evaluation, the next one takes the latest available text, without accumulating pending queries.',
  v_w3: '<b>Small model on the device:</b> Gemma 4 E4B runs on llama.cpp. On iPhone, the engine ran out of memory with the default configuration; this was solved by disabling the prompt cache and reducing the context checkpoints, a decision recorded in an ADR.',
  v_w4: '<b>Evaluation with criteria defined in advance:</b> it measured whether the warning arrives before the first risky request, using synthetic conversations reserved for the final evaluation and translated transcripts of real calls. On transcripts, it flagged 88 of 100 simulated scams; on an iPhone 15 Pro Max it responds in about 1 second. The full path, from audio to warning, was demonstrated on an internet call, and the components were measured on iPhone and Samsung phones.',
  v_role: 'Computer Engineering final project (UNSTA), with a faculty advisor. Team: Antenucci Mateo, Albarracín Ignacio, Grosso Luciano and Villalobo Evaristo. The work was organized with GitHub Issues and code reviews (pull requests), and architecture decisions were documented as ADRs.',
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
  contact_lead: 'To discuss a project or ask a question, email is the most direct way to reach me.',
  send_email: 'Email',
  send_email_btn: 'Send an email',
  footer_a: 'Layout based on the',
  footer_b: 'template by codewithsadee (MIT license).',
  about_p3: 'I believe technology should protect the people who use it: safeguard their privacy and make their work simpler. I follow the same principle with artificial intelligence and automated workflows: the system processes, organizes and proposes, and the decision always stays with a person.',
  about_p4: 'I lived in New Zealand for four months and in the United States for three, where I learned to adapt to different environments and understand other ways of working and seeing things. In 2025 I trained for and ran a marathon: months of preparation that tested my resilience and taught me how to sustain demanding goals day by day, through discipline and consistency.',
  feat_title: 'Featured projects',
  feat1_t: 'Custom web ERP · Control Andina',
  feat1_d: 'AI workflows, proactive agents, inventory, projects and ARCA accounting.',
  feat2_t: 'Suki Sushi',
  feat2_d: 'Multi-channel orders (register, web, PedidosYa and WhatsApp), live kitchen, costs and invoicing.',
  feat3_t: 'DermaMED',
  feat3_d: 'Practice management in production: scheduling, role-based medical records and cash register.',
  feat4_t: 'Thesis · vishing detection',
  feat4_d: 'On-device phone-scam detector using speech recognition and local models.',
  feat5_t: 'Lazo · installment purchases on Solana',
  feat5_d: 'Guarantor-backed installment plans and flexible merchant settlement in Rust (Anchor) and Next.js.',
  feat_link: 'See all projects →',
  job_it: 'IT infrastructure and support: migration of 20 corporate email accounts to Google Workspace, account administration and operational continuity.',
  sk3_t: 'Applied AI, automation and local models',
  sk3_a: 'Claude API',
  sk3_b: 'Gemini API',
  sk3_c: 'Document extraction and validation',
  sk3_d: 'On-device local inference',
  sk3_e: 'Automated AI workflows',
  sk3_f: 'AI agents',
  sk3_g: 'Process automation',
  sk3_h: 'Structured outputs (tool use / Zod)',
  sk3_i: 'Human-in-the-loop review',
  sk3_j: 'Cost control and prompt caching',
  sk3_k: 'Proactive agents',
  sk3_l: 'WhatsApp agents',
  sk3_m: 'Local models',
  sk3_n: 'Speech recognition',
  sk4_d: 'Parallel coding agents',
  sk4_e: 'Planning',
  sk4_f: 'Cross-model review',
  ar_erp_1: 'Plant, field and administration',
  ar_erp_2: 'access by function or area',
  ar_erp_3: 'session',
  ar_erp_4: 'rate limit',
  ar_erp_5: 'Web application',
  ar_erp_6: 'Next.js · screens and API',
  ar_erp_7: 'RLS permissions in the database',
  ar_erp_8: 'Zod schema · cost per model',
  ar_erp_9: 'invoicing: WSAA and WSFE',
  ar_erp_10: 'Daily jobs',
  ar_erp_11: 'alerts and BNA exchange rate',
  ar_erp_12: 'Attendance clock receiver',
  ar_erp_13: 'clock-ins · Node and ADMS',
  ar_erp_14: 'write to PostgreSQL',
  ar_erp_15: 'Automated processes',
  ar_erp_16: 'External service',
  ar_suki_1: 'Register',
  ar_suki_2: 'internal use',
  ar_suki_3: 'Web store',
  ar_suki_4: 'public',
  ar_suki_5: 'external channel',
  ar_suki_6: 'multi-venue',
  ar_suki_7: 'local_id on every table',
  ar_suki_8: 'Server',
  ar_suki_9: 'Next.js · computes prices and totals',
  ar_suki_10: 'orders and events · pg_notify',
  ar_suki_11: 'replay with Last-Event-ID',
  ar_suki_12: 'Live screens',
  ar_suki_13: 'kitchen, tracking and printing',
  ar_suki_14: 'Data and real time',
  ar_suki_15: 'HMAC-signed webhook',
  ar_suki_16: 'invoicing: WSAA and WSFE',
  ar_suki_17: 'outbox queue',
  ar_suki_18: 'invoice reading · Zod',
  ar_suki_19: 'Integrations',
  ar_suki_20: 'External service',
  ar_derma_1: 'Front desk',
  ar_derma_2: 'Doctors',
  ar_derma_3: 'Management',
  ar_derma_4: 'Web application',
  ar_derma_5: 'JWT in HttpOnly cookie',
  ar_derma_6: 'double-submit CSRF',
  ar_derma_7: 'roles and policies',
  ar_derma_8: 'REST API',
  ar_derma_9: 'Sales and stock',
  ar_derma_10: 'in a single transaction',
  ar_derma_11: 'Register and schedule',
  ar_derma_12: 'available slots per doctor',
  ar_derma_13: 'Follow-up',
  ar_derma_14: 'reminders by service',
  ar_derma_15: 'Business services',
  ar_derma_16: 'soft deletes on clinical data and invoices',
  ar_derma_17: 'Docker containers',
  ar_tesis_1: 'Protected person',
  ar_tesis_2: 'audio channel',
  ar_tesis_3: 'The other person',
  ar_tesis_4: 'audio channel',
  ar_tesis_5: 'Segmentation and voice filter',
  ar_tesis_6: 'energy cut · Silero VAD',
  ar_tesis_7: 'Transcription per channel',
  ar_tesis_8: 'Turn closing',
  ar_tesis_9: 'when the other person finishes speaking',
  ar_tesis_10: 'reads the conversation so far',
  ar_tesis_11: 'Risk assessment',
  ar_tesis_12: 'Warning with the reason',
  ar_tesis_13: 'if the risk reaches the threshold',
  ar_tesis_14: 'audio and text never leave the device',
  ar_tesis_15: 'On the phone',
  dg_erp_label: 'ERP architecture diagram: users, Next.js app with API, PostgreSQL database with RLS, AI layer, ARCA, daily jobs and the attendance clock receiver.',
  dg_suki_label: 'Suki architecture diagram: order channels, Next.js server, PostgreSQL with events, real time over SSE, and the MercadoPago, ARCA, PedidosYa and Claude integrations.',
  dg_derma_label: 'DermaMED architecture diagram: browser, Next.js frontend, Laravel API with JWT and roles, business services and PostgreSQL, all in Docker containers.',
  dg_tesis_label: 'Vishing detector diagram: two audio channels, energy cut with Silero filter, Parakeet, turn closing, Gemma 4 E4B and a warning with the reason, all local on the device.',
  h_arch: 'Architecture',
  h_links: 'Links',
  s_w7: '<b>Costs and margins:</b> recipes with real cost and margin per product and per sales channel. Business logic lives in pure functions with their own tests (Vitest).',
  h_gallery: 'Video',
  gs_video_label: 'Video: a night of work at Suki, from the order to closing the register',
  gs_video: 'A full night in two and a half minutes: register, kitchen, web store, delivery, purchasing and closing. In Spanish, with English subtitles.',
  gs_note: 'This is the real system with demo data: sales, prices, customers and suppliers are invented. The MercadoPago, ARCA, PedidosYa and WhatsApp connections are built and go live with the restaurant\'s own accounts.',
  gd_video_label: 'Video: a tour of DermaMED, from paper schedules to the system',
  gd_video: 'From paper schedules to the system: appointments, medical history, sales and register, and follow-up reminders. In Spanish.',
  gd_note: 'The data on screen is for demonstration only: no patient, professional, appointment or amount is real.',
  ge_video_label: 'Video: a tour of the Control Andina ERP modules',
  ge_video: 'All eight modules in just over a minute: purchasing, inventory, projects, accounting, expenses from the phone and expiration alerts. In Spanish.',
  ge_note: 'The data on screen is for demonstration only: no supplier, project, vehicle, amount or employee is real.',
  cv_suki: 'Suki web store on a phone',
  cv_derma: 'DermaMED appointment schedule',
  cv_erp: 'Quote comparison in the ERP',
  cv_vishing: 'Possible scam warning during a phone call',
  gv_video_label: 'Video: a simulated call and the Vishing Detector warning',
  gv_video: 'A simulated call, the warning while it is still in progress, and how everything is processed inside the phone. In Spanish.',
  cv_lazo: 'Lazo installment purchase simulator',
  v_repo: 'Public repository on GitHub',
  l_lead: 'A prototype for buying in installments without a credit card: someone you trust backs the plan with an up-front cap, and the merchant chooses between getting paid right away or waiting for a lower fee.',
  gl_video_label: 'Video: Lazo pitch',
  gl_video: 'The project pitch, in English with subtitles.',
  gl_note: 'The public demo runs as a browser simulator on fictional data with no real money; the latest program version is tested locally and pending upgrade on the test network (devnet).',
  l_prob: 'In Argentina many people work and get paid every month yet still cannot access a credit card to pay in installments. Lazo proposes a transparent model: buyers see every installment before confirming, guarantors back the plan with their card knowing the exact maximum exposure up front (with no wallet required), and each completed plan builds an on-chain record toward better terms.',
  l_w1: '<b>Rust (Anchor) program with in-process tests:</b> models 3- and 6-installment plans, guarantor coverage over principal and agreed interest, reputation tiers and merchant payout schedules (instant or monthly tranches backed by pool liquidity reservations), validated by 36 unit tests and 142 LiteSVM acceptance tests.',
  l_w2: '<b>Typed client behind a single interface:</b> the TypeScript client is generated from the IDL via Codama behind one interface shared by the browser simulator and the devnet client; the devnet client checks the devnet genesis hash at runtime and fails closed on any mismatch.',
  l_w3: '<b>Identity and card privacy kept off-chain:</b> KYC (Didit) and guarantor card registration (Mobbex) run in sandbox mode via signed webhooks; Solana stores only a cryptographic reference to the guarantee, never personal or card data.',
  l_w4: '<b>Explicit-approval keeper loop:</b> a Node.js service polls overdue installments and writes dry-run proposals only to an idempotent journal; executing any recovery effect requires explicit operator confirmation.',
  l_role: 'Prototype built by a team of 2 for a Solana hackathon (Colosseum Crypto World\'s Fair · Superteam Argentina).',
  l_demo: 'Interactive demo (simulator)',
  dg_lazo_label: 'Lazo architecture diagram: buyer, wallet-free guarantor and merchant, Next.js app with Codama client, Anchor program on Solana devnet, external sandbox KYC and card providers, and overdue keeper.',
  ar_lazo_1: 'Buyer',
  ar_lazo_2: '3 or 6 installments',
  ar_lazo_3: 'Guarantor',
  ar_lazo_4: 'fixed cap · no wallet',
  ar_lazo_5: 'Merchant',
  ar_lazo_6: 'instant or tranche payout',
  ar_lazo_7: 'Web app and API',
  ar_lazo_8: 'Next.js · Codama client (simulator / devnet)',
  ar_lazo_9: 'devnet guard',
  ar_lazo_10: 'Cuotas program',
  ar_lazo_11: 'Rust · Anchor · pool and reputation',
  ar_lazo_12: 'KYC and cards',
  ar_lazo_13: 'Didit and Mobbex (sandbox)',
  ar_lazo_14: 'overdue · dry-run and idempotency',
  ar_lazo_15: 'External service (sandbox)',
  feat6_t: 'SCARA · digital twin of a robotic arm',
  feat6_d: 'Webots simulation with C++ firmware, a web control program and a custom protocol.',
  cv_scara: 'SCARA robotic arm simulated in Webots',
  p6_badge: 'University',
  p6_c: 'Digital Twins course final project, UNSTA · Team project · 2026',
  p6_t: 'SCARA — digital twin of a robotic arm',
  p6_d: 'Webots simulation of a four-axis robotic arm, assembled from the parts of the original design. From the browser you move the robot, record points and play back paths, and you can trigger faults to see how it responds. The C++ firmware that runs in the simulation also compiles for the Arduino UNO.',
  c_lead: 'Digital twin of a SCARA robotic arm: it lets you operate it, teach it paths and test faults before it is built.',
  h_shots: 'Screenshots',
  gc_video_label: 'Video: how the SCARA works and what happens when a motor misses steps',
  gc_video: 'How it is put together, how it finds its position at startup and what happens when it hits something it cannot see. An animation made with the parts and results of the simulation. In Spanish.',
  gc_1: 'The arm in Webots, assembled from the parts of the original SolidWorks design.',
  gc_1_alt: 'Simulated SCARA arm: gray tower, red upper arm, blue forearm and green tool',
  gc_2: 'The control program during playback: the recorded points and, on the right, the position the firmware estimates next to the simulated one. In Spanish.',
  gc_2_alt: 'SCARA control program showing the table of points in a path',
  gc_note: 'The robot has not been built: motor, mass and limit values are provisional, and the firmware has not been tested on a real board yet.',
  c_prob: 'Our professor gave us the parts of the arm in SolidWorks and the robot documentation. The robot itself, a program to operate it and a communication protocol were missing. The design also has no encoders: the firmware works out its position by counting the steps it commands and, if a motor misses any, it does not know. We needed a model that would show that behavior without having the robot.',
  c_w1: '<b>One firmware for the simulation and the board:</b> the C++ core reaches the hardware through six operations, and only that layer changes between Webots and the Arduino UNO. Compiled for the UNO, it takes 50% of program memory and 63% of RAM.',
  c_w2: '<b>Custom protocol, <code>scara/1</code>:</b> text over TCP, one line per message and integers only. If the firmware receives no messages for one second, it stops the robot.',
  c_w3: '<b>Motors that can miss steps:</b> the ones in Webots are ideal, so the stepper motors were modeled separately, with their torque–speed curve. Hall sensors set the reference at startup and make missed steps detectable.',
  c_w4: '<b>Full check before moving:</b> the program validates the entire path (limits, reach, speeds, elbow position and collisions with the tower, the base or the floor). If anything fails, the robot does not move and the reason is shown.',
  c_w5: '<b>Faults on demand:</b> a separate, simulation-only channel triggers missed steps, stuck sensors, connection drops, resets and collisions. The system went through a set of ten trials in Webots.',
  c_role: 'Digital Twins course final project (Seminar I, Computer Engineering, UNSTA). Team: Albarracín Ignacio, Antenucci Mateo, Grosso Luciano and Villalobo Evaristo. My contribution: assembling the robot in Webots, the simulation of collisions and contact (the force reaches the motors and makes them miss steps), the controls to trigger them from the browser, the trials with obstacles, pushes and moving the robot by hand, the diagnosis of the startup interruptions, the validation runs on macOS, the final report with the protocol documentation and the study guides for the team.',
  dg_scara_label: 'SCARA diagram: the browser connects to the Python control program, which talks over TCP to the C++ firmware inside Webots; the firmware drives the simulated motors and the physics of the arm.',
  ar_scara_1: 'Browser',
  ar_scara_2: 'keyboard, points and paths',
  ar_scara_3: 'Control program',
  ar_scara_4: 'Python · kinematics, planning and validation',
  ar_scara_5: 'inside the simulation',
  ar_scara_6: 'C++ · the same code compiles for the Arduino UNO',
  ar_scara_7: 'Motors and Hall sensors',
  ar_scara_8: 'steps, available torque and faults',
  ar_scara_9: 'Arm and surroundings',
  ar_scara_10: 'joints, contacts and obstacles'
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
  // subtítulos del video: el audio y los textos en pantalla están en español
  document.querySelectorAll('video').forEach(function (video) {
    Array.from(video.textTracks).forEach(function (track) { track.mode = track.language === lang ? 'showing' : 'disabled'; });
  });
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
    dialog.querySelectorAll('video').forEach(function (video) { video.pause(); });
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
