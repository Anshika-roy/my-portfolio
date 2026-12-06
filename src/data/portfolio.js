/**
 * Central portfolio content for The Enchanted Garden.
 * Populated from verified GitHub repository audits and approved resume details.
 */

export const NAV_LINKS = [
  { id: 'entrance', label: 'Entrance' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_DATA = {
  eyebrow: 'Welcome to the Enchanted Forest',
  name: 'Anshika Roy',
  headline: 'Computer Engineering Student · AI/ML · Web Development',
  intro:
    'Building practical, hands-on software across machine learning, full-stack TypeScript web platforms, and AI prototyping.',
  ctaLabel: 'Enter the Garden',
};

export const ABOUT_DATA = {
  eyebrow: '01 / Forest Clearing',
  title: 'About Me',
  subtitle: 'Computer Engineering · AI/ML, Full-Stack Web Craft & Practical Prototyping.',
  paragraphs: [
    'I am Anshika Roy, a Computer Engineering student passionate about AI/ML, full-stack web development, and emerging technologies.',
    'Working across Python, TypeScript, React, Express, Prisma, and machine learning tooling, I focus on building practical, structured software solutions — including ongoing work exploring AI-generated voice-cloning detection (VaaniGuard).',
  ],
  highlights: [
    {
      label: 'Education',
      value: 'Computer Engineering',
    },
    {
      label: 'Focus Areas',
      value: 'AI/ML · Full-Stack Web Development · Practical Prototyping',
    },
    {
      label: 'Current Exploration',
      value: 'VaaniGuard · AI Voice-Cloning & Speech Analysis (Ongoing)',
    },
  ],
};

/* Core orbital medallions stay balanced across 4 rings; full catalog lists all 7 stack categories */
export const SKILLS_DATA = {
  eyebrow: '02 / Celestial Greenhouse',
  title: 'Skills & Craft',
  subtitle:
    'Technologies powering my AI/ML, full-stack, and interactive 3D web builds — inspect orbiting specimens or browse all 7 categories below.',
  rings: [
    { id: 1, label: 'Ring I · Core Languages' },
    { id: 2, label: 'Ring II · Frontend Craft' },
    { id: 3, label: 'Ring III · Backend & Data' },
    { id: 4, label: 'Ring IV · AI/ML & Tooling' },
  ],
  items: [
    {
      id: 'python',
      name: 'Python',
      category: 'Languages · AI/ML',
      ring: 1,
      angle: 25,
      accent: 'gold',
      species: 'cosmos',
      summary:
        'Applied across machine learning exploration, FastAPI services, data analysis notebooks, and automation scripts.',
    },
    {
      id: 'js',
      name: 'JavaScript',
      category: 'Languages · Web',
      ring: 1,
      angle: 145,
      accent: 'blush',
      species: 'woodland',
      summary:
        'Interactive frontend logic, Express APIs, Socket.IO real-time flows, and PWA offline state handling.',
    },
    {
      id: 'cpp',
      name: 'C++',
      category: 'Languages · CS',
      ring: 1,
      angle: 265,
      accent: 'lavender',
      species: 'woodland',
      summary:
        'Object-oriented programming, data structures, and foundational algorithmic problem-solving.',
    },
    {
      id: 'react',
      name: 'React.js',
      category: 'Frontend',
      ring: 2,
      angle: 60,
      accent: 'lavender',
      species: 'cosmos',
      summary:
        'Component architecture, role-based dashboards, and responsive TypeScript UIs built for GreenPulse, AegisVault, FinanceFlow, and AgriMind.',
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      category: 'Frontend',
      ring: 2,
      angle: 240,
      accent: 'moonlight',
      species: 'bellflower',
      summary:
        'Utility-first styling for clean, responsive interfaces alongside HTML5, CSS3, Vite, and Bootstrap.',
    },
    {
      id: 'three',
      name: 'Three.js',
      category: 'Frontend · 3D WebGL',
      ring: 2,
      angle: 150,
      accent: 'gold',
      species: 'woodland',
      summary:
        'Real-time 3D WebGL scenes, low-poly procedural wildlife and foliage, custom GLSL vertex ripples, and raycast hover interaction.',
    },
    {
      id: 'gsap',
      name: 'GSAP',
      category: 'Frontend · Motion',
      ring: 2,
      angle: 330,
      accent: 'lavender',
      species: 'cosmos',
      summary:
        'ScrollTrigger choreography, staggered botanical UI transitions, and continuous scroll-linked 3D camera curves.',
    },
    {
      id: 'fastapi',
      name: 'FastAPI',
      category: 'Backend',
      ring: 3,
      angle: 20,
      accent: 'gold',
      species: 'cosmos',
      summary:
        'Lightweight Python REST API backends wired with Pydantic schemas and SQLite persistence.',
    },
    {
      id: 'nodejs',
      name: 'Node.js',
      category: 'Backend',
      ring: 3,
      angle: 140,
      accent: 'blush',
      species: 'bellflower',
      summary:
        'Express REST APIs, webhook services, telemetry scripts, and server-side tooling across full-stack TypeScript/JS builds.',
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      category: 'Backend · Databases',
      ring: 3,
      angle: 260,
      accent: 'moonlight',
      species: 'woodland',
      summary:
        'Document and relational database modeling alongside PostgreSQL/Prisma, Supabase, SQLite, Firebase, and core DBMS principles.',
    },
    {
      id: 'sklearn',
      name: 'Scikit-learn',
      category: 'AI/ML',
      ring: 4,
      angle: 90,
      accent: 'gold',
      species: 'bellflower',
      summary:
        'Supervised ML workflows paired with Pandas, NumPy, and LLM APIs for telemetry risk scoring and data analysis.',
    },
    {
      id: 'docker',
      name: 'Docker',
      category: 'Tools & DevOps',
      ring: 4,
      angle: 270,
      accent: 'blush',
      species: 'woodland',
      summary:
        'Multi-stage containerization and Nginx serving configs used alongside Git, GitHub, Postman, VS Code, and Figma.',
    },
    {
      id: 'webgl',
      name: 'WebGL & GLSL',
      category: 'Interactive Graphics',
      ring: 4,
      angle: 180,
      accent: 'moonlight',
      species: 'bellflower',
      summary:
        'Shader injections for wind sway and water waves, HTML5 2D Canvas particle systems, and responsive animated SVG emblems.',
    },
    {
      id: 'webaudio',
      name: 'Web Audio API',
      category: 'Creative Web',
      ring: 4,
      angle: 0,
      accent: 'blush',
      species: 'cosmos',
      summary:
        'Synthesized ambient forest breeze, crickets, shimmer pads, and interactive botanical chime harmonics with zero external audio assets.',
    },
  ],
  categories: [
    {
      id: 'languages',
      label: 'Languages',
      items: ['Python', 'JavaScript', 'C++', 'HTML5', 'CSS3'],
    },
    {
      id: 'frontend',
      label: 'Frontend',
      items: ['React.js', 'Vite', 'Tailwind CSS', 'Bootstrap'],
    },
    {
      id: 'interactive-3d',
      label: 'Interactive & 3D',
      items: ['Three.js', 'GSAP', 'WebGL', 'GLSL', 'Web Audio API', 'HTML5 Canvas', 'SVG'],
    },
    {
      id: 'backend',
      label: 'Backend',
      items: ['FastAPI', 'Node.js', 'MongoDB', 'SQLite', 'Firebase'],
    },
    {
      id: 'aiml',
      label: 'AI/ML',
      items: ['Scikit-learn', 'Pandas', 'NumPy', 'OpenAI API'],
    },
    {
      id: 'tools',
      label: 'Tools',
      items: ['Git', 'GitHub', 'Docker', 'Postman', 'VS Code', 'Figma'],
    },
    {
      id: 'coursework',
      label: 'Coursework',
      items: ['DBMS', 'OOP'],
    },
  ],
};

export const EXPERIENCE_DATA = {
  eyebrow: '03 / Living Woodland',
  title: 'Experience & Education',
  subtitle:
    'Open-source participation, student technical leadership, and computer engineering foundations.',
  emptyState: {
    badge: 'Living Seed · Ready to Grow',
    headline: 'Every great journey begins with a seed.',
    description: 'Milestones taking root in software engineering and collaboration.',
    ctaLabel: 'Get in Touch',
    ctaHref: '#contact',
    dormantBranches: [],
  },
  items: [
    {
      id: 'gssoc-2026',
      category: 'Open Source',
      role: 'Open Source Contributor',
      organization: 'GirlScript Summer of Code (GSSoC)',
      period: '2026',
      accent: 'gold',
      summary:
        'Selected contributor collaborating on community repositories through structured Git and GitHub workflows.',
      highlights: [
        'Contributed to open-source projects using Git and GitHub.',
        'Worked on issues, pull requests, and code reviews.',
      ],
    },
    {
      id: 'acm-chapter',
      category: 'Leadership',
      role: 'Jr. Technical Chief',
      organization: 'ACM Student Chapter',
      period: '2026',
      accent: 'lavender',
      summary:
        'Supporting technical chapter operations, collaborative engineering activities, and event planning.',
      highlights: [
        'Assisted in technical planning and execution of club activities.',
        'Collaborated with team members on technical initiatives.',
      ],
    },
    {
      id: 'computer-engineering',
      category: 'Education',
      role: 'Computer Engineering',
      organization: 'Undergraduate Studies',
      period: '',
      accent: 'moonlight',
      summary:
        'Computer Engineering studies pairing core software fundamentals with hands-on AI/ML and full-stack web prototyping.',
      highlights: [
        'Core Coursework: DBMS and Object-Oriented Programming (OOP).',
        'Focused on AI/ML exploration, speech processing, and full-stack web engineering.',
      ],
    },
  ],
};

export const PROJECTS_DATA = {
  eyebrow: '04 / Glowing Clearing',
  title: 'Selected Projects',
  subtitle:
    'Five curated engineering builds — inspect source-verified architectures, status, and live deployments.',
  items: [
    {
      id: 'greenpulse',
      title: 'GreenPulse — Enterprise Device Lifecycle Intelligence Platform',
      shortDescription:
        'Full-stack TypeScript platform for device lifecycle monitoring, telemetry ingestion, hardware risk scoring and IT asset intelligence.',
      summary:
        'Full-stack TypeScript platform for device lifecycle monitoring, telemetry ingestion, hardware risk scoring and IT asset intelligence.',
      problem:
        'Enterprise IT teams lack a unified system to monitor workstation hardware degradation, automate critical device alerts, and plan fleet maintenance cycles.',
      solution:
        'Built a multi-tenant TypeScript platform connecting an OS telemetry collection agent to an Express + Prisma PostgreSQL API, weighted health scoring, automated alert insertion, and an OpenAI/rule-based Copilot.',
      architecture:
        'React 19 + TypeScript SPA (greenpulse-ai) paired with an Express + Prisma PostgreSQL backend (greenpulse-api) and Node.js hardware telemetry agent authenticated via SHA-256 device tokens.',
      techStack: [
        'React 19',
        'TypeScript',
        'Express',
        'Prisma',
        'PostgreSQL',
        'TanStack Query',
        'Recharts',
      ],
      tags: ['React 19', 'TypeScript', 'Prisma', 'PostgreSQL'],
      verifiedFeatures: [
        'Multi-tenant company authentication using JWT and bcryptjs password hashing',
        'Device enrollment with SHA-256 hashed agent tokens and raw OS CPU/RAM telemetry ingestion',
        'Automated database alert creation when thermal or low-battery thresholds are triggered',
        'OpenAI (gpt-4o-mini) Copilot endpoint with automatic rule-based fallback engine',
        'Logistic Regression hardware risk model evaluation trained on synthetic telemetry samples',
      ],
      disclosures: [
        'CPU temperature is estimated from CPU load rather than read from hardware temperature sensors.',
        'Sample agent storage usage, battery health, and SSD wear values use hardcoded defaults.',
        'Frontend includes a mock-data fallback mode (VITE_USE_MOCK) when the backend server is unreachable.',
        'Previously audited Vercel deployment returned HTTP 404; no live demo is linked.',
      ],
      projectStatus: 'Demo Unavailable',
      githubUrl: 'https://github.com/Anshika-roy/GreenPulse',
      demoUrl: '',
      screenshot: '',
      petalColor: 'gold',
      species: 'cosmos',
    },
    {
      id: 'aegisvault',
      title: 'AegisVault — Legal Intelligence & E2EE Case Platform',
      shortDescription:
        'Security-focused legal operations workspace combining statutory analysis, case risk engines, browser-side encryption and Supabase-backed services.',
      summary:
        'Security-focused legal operations workspace combining statutory analysis, case risk engines, browser-side encryption and Supabase-backed services.',
      problem:
        'Legal counsel and clients need privileged case communication alongside structured Indian statutory jurisdiction checks and risk assessment rather than scattered email threads.',
      solution:
        'Engineered a role-based legal workspace backed by Supabase PostgreSQL RLS, 5 Deno Edge Functions powered by Groq, browser-side Web Crypto E2EE chat, and unit-tested deterministic rule engines.',
      architecture:
        'React 19 + TypeScript Vite frontend communicating with Supabase Auth, RLS-protected PostgreSQL tables, and Deno Edge Functions executing deterministic jurisdiction/risk engines alongside Groq inference.',
      techStack: [
        'React 19',
        'TypeScript',
        'Supabase',
        'PostgreSQL',
        'Deno Edge Functions',
        'Groq API',
        'Web Crypto API',
      ],
      tags: ['React 19', 'TypeScript', 'Supabase', 'Web Crypto API'],
      verifiedFeatures: [
        'Browser-side AES-256-GCM message encryption with PBKDF2 SHA-256 key derivation',
        'Deterministic Indian statutory jurisdiction engine (incl. NI Act Sec. 142(2)(a) cheque-bounce routing)',
        'Category-weighted litigation risk scoring engine and IPC-to-BNS transposition helper',
        'Supabase authentication and Row-Level Security (RLS) policies for client and lawyer roles',
        'Groq-powered case analysis and cross-exam simulation Edge Functions with deterministic fallback',
        'Native Node unit tests validating the deterministic jurisdiction and risk engines',
      ],
      disclosures: [
        'Encrypted chat falls back to a per-case demo passphrase unless a custom passphrase is entered.',
        'LLM-backed Edge Functions use deterministic JSON fallbacks if upstream model inference fails.',
        'Previously audited Vercel deployment returned HTTP 503 (paused); no live demo is linked.',
      ],
      projectStatus: 'Demo Unavailable',
      githubUrl: 'https://github.com/Anshika-roy/-AegisVault',
      demoUrl: '',
      screenshot: '',
      petalColor: 'lavender',
      species: 'woodland',
    },
    {
      id: 'financeflow',
      title: 'FinanceFlow — Offline-First Finance PWA',
      shortDescription:
        'Installable React and TypeScript finance application with offline persistence, transaction tracking and a dynamic monthly calendar.',
      summary:
        'Installable React and TypeScript finance application with offline persistence, transaction tracking and a dynamic monthly calendar.',
      problem:
        'Personal expense trackers often fail without network connectivity and separate monthly calendar history from day-to-day budgeting and transaction logging.',
      solution:
        'Built an installable Progressive Web App storing transactions locally in Dexie (IndexedDB) with a custom Service Worker offline fallback, interactive calendar views, and optional Supabase AI chat hooks.',
      architecture:
        'Offline-first React 18 + TypeScript Vite PWA backed by Dexie IndexedDB tables and localStorage seed state, paired with a hand-written Service Worker (sw.js) and optional Supabase Edge Function (ai-chat).',
      techStack: [
        'React 18',
        'TypeScript',
        'Vite',
        'Dexie',
        'IndexedDB',
        'PWA',
        'Tailwind CSS',
        'Supabase',
      ],
      tags: ['React 18', 'TypeScript', 'IndexedDB', 'PWA'],
      verifiedFeatures: [
        'Offline-first IndexedDB storage and pending sync queue via Dexie',
        'Custom Service Worker shell precaching, installable manifest, and offline fallback page',
        'Dynamic monthly calendar grid with day summaries and interactive transaction creation',
        'Budget, balance, and category spending breakdown views powered by local transaction data',
        'Optional Supabase-authenticated Edge Function AI chat integration when backend keys are configured',
      ],
      disclosures: [
        'Operates offline against local seed/browser storage by default unless Supabase backend environment variables are configured.',
      ],
      projectStatus: 'Live Demo',
      githubUrl: 'https://github.com/Anshika-roy/financeflow',
      demoUrl: 'https://financeflow-nine-eta.vercel.app',
      screenshot: '/previews/financeflow-preview.png',
      petalColor: 'moonlight',
      species: 'bellflower',
    },
    {
      id: 'agrimind',
      title: 'AgriMind — AI Farming Dashboard & WhatsApp Assistant',
      shortDescription:
        'Agricultural dashboard prototype paired with a multimodal WhatsApp assistant using Groq-powered language, vision and transcription models.',
      summary:
        'Agricultural dashboard prototype paired with a multimodal WhatsApp assistant using Groq-powered language, vision and transcription models.',
      problem:
        'Smallholder farmers need practical crop, weather, and pest guidance in familiar messaging channels without learning complex desktop dashboards.',
      solution:
        'Paired an interactive React agricultural dashboard prototype (simulated sensors and UI workflows) with a standalone Express WhatsApp webhook bot integrating Groq text, Qwen vision, and Whisper audio transcription.',
      architecture:
        'Two separate services: a React 18 + Recharts frontend SPA driven by src/data/mockApi.js, and a Node.js/Express Kapso WhatsApp webhook backend (whatsapp-bot/) powered by the Groq SDK.',
      techStack: [
        'React 18',
        'Vite',
        'Tailwind CSS',
        'Recharts',
        'Node.js',
        'Express',
        'Groq SDK',
      ],
      tags: ['React 18', 'Express', 'Groq SDK', 'WhatsApp Bot'],
      verifiedFeatures: [
        'Live React farming dashboard prototype displaying weather, action cards, and soil visualizations',
        'Express WhatsApp webhook server supporting Kapso and Meta webhook payload formats',
        'Multilingual farming guidance via Groq Llama 3.3 with disk-persisted conversation memory',
        'Crop image inspection using Qwen vision model and voice-note transcription using Groq Whisper',
        'Arduino hardware sensor test sketch included alongside container deployment templates',
      ],
      disclosures: [
        'Web dashboard sensors, forecasts, and crop diagnosis views run on simulated data from src/data/mockApi.js (no live IoT connectivity on the web UI).',
        'Included farm_sensor_test.ino is a prototype sketch, not proof of deployed field hardware.',
      ],
      projectStatus: 'Live Demo',
      githubUrl: 'https://github.com/Anshika-roy/AI-Farming-Assistant',
      demoUrl: 'https://ai-farming-assistant-nu.vercel.app',
      screenshot: '/previews/agrimind-preview.png',
      petalColor: 'gold',
      species: 'woodland',
    },
    {
      id: 'vaaniguard',
      title: 'VaaniGuard — AI Voice-Cloning Detection System',
      shortDescription:
        'Ongoing AI/ML project exploring voice-cloning detection through acoustic and prosodic speech analysis.',
      summary:
        'Ongoing AI/ML project exploring voice-cloning detection through acoustic and prosodic speech analysis.',
      problem:
        'AI voice-cloning attacks can impersonate trusted speakers during calls to facilitate social engineering and fraud.',
      solution:
        'Currently exploring and designing a detection workflow examining acoustic and prosodic speech signals alongside risk-scoring and suspicious-call warning concepts.',
      architecture:
        'Ongoing private/local research and development; production APIs, model weights, and deployment endpoints are planned and not yet finalized.',
      techStack: [
        'AI/ML',
        'Speech Processing',
        'Deepfake Detection',
        'Cybersecurity',
      ],
      tags: ['AI/ML', 'Speech Processing', 'Deepfake Detection', 'Cybersecurity'],
      verifiedFeatures: [
        'Planned acoustic and prosodic speech feature analysis pipeline (in development)',
        'Proposed voice-cloning risk scoring approach for synthetic speech screening',
        'Proposed call-warning workflow concept to alert listeners to suspicious audio',
      ],
      disclosures: [
        'Ongoing project not yet published to public GitHub repositories; listed pipeline details represent active exploration and planned workflows rather than completed deployment.',
      ],
      projectStatus: 'Ongoing',
      githubUrl: '',
      demoUrl: '',
      screenshot: '',
      petalColor: 'blush',
      species: 'cosmos',
    },
  ],
};

export const OPEN_SOURCE_DATA = {
  eyebrow: '05 / Enchanted Network',
  title: 'Open Source',
  subtitle:
    'Verified repository contributions — real feature commits, synchronization fixes, and test repairs via GitHub.',
  githubUsername: 'Anshika-roy',
  githubProfileUrl: 'https://github.com/Anshika-roy',
  emptyState: {
    badge: '@Anshika-roy · Open Source',
    headline: 'Open Source Contribution Roots',
    description: 'Verified open-source contributions.',
    focusAreas: [],
  },
  contributions: [
    {
      id: 'collab-code-editor',
      name: 'Collab-Code-Editor',
      category: 'Open Source Fork · 11 Commits',
      language: 'JavaScript',
      languages: ['JavaScript', 'React', 'Express', 'Socket.IO'],
      accent: 'gold',
      commitsLabel: '11 verified commits by Anshika (fork contribution — upstream collaborative project)',
      summary:
        'Contributed editor state protection, server save persistence, download approval UX, and Jest test configuration fixes to a collaborative Socket.IO/Yjs code editor fork.',
      verifiedContributions: [
        'Added unsaved-changes confirmation guard before leaving active editing rooms',
        'Implemented server-side persistence for saved editor files',
        'Built download confirmation dialog with fileContents snapshot approval flow',
        'Fixed Jest CSS module mocks/transforms and EditorPage modal behavior',
      ],
      repoUrl: 'https://github.com/Anshika-roy/Collab-Code-Editor',
      prUrl: '',
      relatedIds: ['regenx'],
    },
    {
      id: 'regenx',
      name: 'ReGenX',
      category: 'Open Source Fork · 4 Commits',
      language: 'JavaScript',
      languages: ['JavaScript', 'Socket.IO', 'Express', 'PWA'],
      accent: 'lavender',
      commitsLabel: '4 verified commits by Anshika (fork contribution — collaborative project)',
      summary:
        'Contributed Socket.IO real-time synchronization, route display bug fixes, and unified zero-state dashboard rendering to a collaborative control-room PWA fork.',
      verifiedContributions: [
        'Implemented real-time synchronization support using Socket.IO and Express',
        'Fixed route display logic and DOM element handling in renderRider',
        'Added unified dashboard zero-state rendering system',
      ],
      repoUrl: 'https://github.com/Anshika-roy/ReGenX',
      prUrl: '',
      relatedIds: ['collab-code-editor'],
    },
  ],
};

export const ACHIEVEMENTS_DATA = {
  eyebrow: '06 / Sunken Vault',
  title: 'Achievements & Credentials',
  subtitle:
    'Verified hackathon milestones preserved in the reliquary alongside foundational AI and Python certifications.',
  emptyState: {
    badge: 'Vault Prepared',
    headline: 'The Sunken Botanical Reliquary',
    description: 'Milestones preserved inside the vault.',
    niches: [],
  },
  items: [
    {
      id: 'sih-internal-winner',
      category: 'Hackathon',
      title: 'SIH – Internal Hackathon Winner',
      issuer: 'Smart India Hackathon · Internal Selection',
      year: '',
      relic: 'seed-crystal',
      accent: 'gold',
      summary: 'Smart India Hackathon internal selection achievement.',
      highlights: ['Selected among internal teams for Smart India Hackathon.'],
      proofUrl: '',
    },
    {
      id: 'elite-her-top100',
      category: 'Hackathon',
      title: 'Elite Her Hackathon',
      issuer: 'Top 100 Team',
      year: '',
      relic: 'astrolabe-bloom',
      accent: 'lavender',
      summary: 'Recognized as a Top 100 Team in the Elite Her Hackathon.',
      highlights: ['Placed within Top 100 teams out of participating hackathon entries.'],
      proofUrl: '',
    },
    {
      id: 'lenovo-leap-finalist',
      category: 'Hackathon',
      title: 'Lenovo Leap',
      issuer: 'Hackathon Finalist',
      year: '',
      relic: 'laurel-seal',
      accent: 'blush',
      summary: 'Reached the finalist stage in the Lenovo Leap Hackathon.',
      highlights: ['Selected as a Hackathon Finalist in Lenovo Leap.'],
      proofUrl: '',
    },
    {
      id: 'gssoc-2026-selected',
      category: 'Open Source',
      title: 'GSSoC 2026',
      issuer: 'GirlScript Summer of Code · Selected Contributor',
      year: '2026',
      relic: 'starlight-lantern',
      accent: 'moonlight',
      summary: 'Selected Contributor for GirlScript Summer of Code 2026.',
      highlights: ['Participating in open-source issues, pull requests, and collaborative reviews.'],
      proofUrl: 'https://github.com/Anshika-roy',
    },
  ],
  certifications: [
    'Machine Learning Fundamentals',
    'Python Fundamentals',
    'Prompt Engineering',
    'Natural Language Processing',
    'Deep Learning Fundamentals',
    'AI Agent Development',
    'Botpress Chatbot Development',
  ],
};

export const CONTACT_DATA = {
  eyebrow: '07 / Moonlit Lake',
  title: 'Let’s Connect',
  subtitle:
    'Open to AI/ML projects, software engineering internships, and collaborative technical builds.',
  email: 'anshikaroy523@gmail.com',
  links: [
    { label: 'GitHub', href: 'https://github.com/Anshika-roy' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/anshika-roy-4524b233b' },
  ],
};
