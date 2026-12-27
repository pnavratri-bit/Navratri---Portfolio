/* ==========================================================================
   Navratri Priyadarshini — Exact Portfolio v2 Content & Case Study Data
   Zero information altered — 100% faithful to portfolio v2.
   ========================================================================== */

export const NAVRATRI_PROJECTS = [
  {
    id: 'rapido',
    categories: ['research', 'mobile'],
    title: 'Rapido · No-Network Booking',
    metric: 'Offline UX',
    meta: 'Concept · 2026',
    headline: "When the network disappears, the journey shouldn't",
    href: 'work/rapido/index.html',
    theme: 'green',
    tilt: '0deg',
    featured: false,
    image: 'assets/rapido/mock1.png',
    fallbackGradient: 'linear-gradient(135deg, #27733a 0%, #14401f 100%)',
  },
  {
    id: 'cleanbasket',
    categories: ['product', 'mobile'],
    title: 'Clean Basket',
    metric: 'Assignment',
    meta: 'Tutedude · 2026',
    headline: "Designing a laundry service around a busy user's routine",
    href: 'work/cleanbasket/index.html',
    theme: 'terracotta',
    tilt: '0deg',
    featured: false,
    image: 'assets/cleanbasket/mock1.png',
    fallbackGradient: 'linear-gradient(135deg, #c74d31 0%, #8c2817 100%)',
  },
  {
    id: 'worldwatch',
    categories: ['research', 'product'],
    title: 'World Watch',
    metric: 'Research',
    meta: 'In Progress',
    headline: 'Understanding crises. Making action easier.',
    href: 'work/worldwatch/index.html',
    theme: 'burgundy',
    tilt: '0deg',
    featured: false,
    image: '',
    svgBadge: `
      <svg viewBox="0 0 220 140" width="100%" height="100%" aria-hidden="true">
        <rect x="4" y="4" width="212" height="132" rx="10" fill="#2a1112" stroke="#f6c445" stroke-width="2.5"/>
        <circle cx="110" cy="54" r="28" fill="none" stroke="#f6c445" stroke-width="2.5"/>
        <ellipse cx="110" cy="54" rx="13" ry="28" fill="none" stroke="#f6c445" stroke-width="1.6"/>
        <line x1="82" y1="54" x2="138" y2="54" stroke="#f6c445" stroke-width="1.6"/>
        <text x="110" y="106" text-anchor="middle" fill="#fdf4d6" font-family="Montserrat,sans-serif" font-size="11" font-weight="800">DISCOVER → VERIFY → ACT</text>
      </svg>
    `,
    fallbackGradient: 'linear-gradient(135deg, #3a1a1b 0%, #241011 100%)',
  },
  {
    id: 'paytm',
    categories: ['product', 'mobile'],
    title: 'Paytm · Voice P2P',
    metric: 'Top 10 Finalist',
    meta: '1000+ Designers · 2026',
    headline: 'Payments should speak your Language.',
    href: 'work/paytm/index.html',
    theme: 'dark',
    tilt: '0deg',
    featured: false,
    image: '',
    svgBadge: `
      <div style="background:#ffffff; border-radius:8px; padding:6px 14px; margin-bottom:10px; box-shadow:0 3px 10px rgba(0,0,0,0.22);">
        <img src="assets/icons/paytm-logo.svg" alt="Paytm logo" style="height:22px; width:auto; display:block;" />
      </div>
      <div style="font-family:var(--font-display); font-size:11px; font-weight:800; color:#f6c445; letter-spacing:0.06em; margin-bottom:4px;">VOICE → P2P</div>
      <div style="font-family:var(--font-body); font-size:10.5px; font-weight:700; color:#fdf4d6; line-height:1.3;">Speak → Review →<br/>Authenticate → Sent</div>
    `,
    fallbackGradient: 'linear-gradient(135deg, #1e1e1e 0%, #101010 100%)',
  },
];

export const PROCESS_STEPS = [
  {
    number: 1,
    title: 'Frame the right problem',
    desc: 'Clarify what is really breaking before jumping to screens — UPSC systems thinking applied to product.',
    color: 'green',
  },
  {
    number: 2,
    title: 'Look for evidence',
    desc: 'User research, interviews, competitive reviews and keeping assumptions clearly separated from findings.',
    color: 'gold',
  },
  {
    number: 3,
    title: 'Turn insight into decisions',
    desc: 'Information architecture, user journeys, flows and edge cases that hold up under real-world friction.',
    color: 'maroon',
  },
  {
    number: 4,
    title: 'Validate the experience',
    desc: 'Wireframes, interactive Figma prototypes, usability testing and iterating thoughtfully from feedback.',
    color: 'gold',
  },
  {
    number: 5,
    title: 'AI as an execution tool',
    desc: 'Prompt writing, Lovable, Claude, Gemini and vibe coding — the concepts and decisions stay mine.',
    color: 'green',
  },
];

export const JOURNEY_ROWS = [
  { when: '2023 - MAR 2026', where: 'UPSC / SYSTEMS' },
  { when: 'MAY - SEPT 2026', where: 'TUTEDUDE / UI UX' },
  { when: '2026 / FINALIST', where: 'PAYTM / VOICE P2P' },
];

export const TOOLKIT_CARDS = [
  {
    name: 'Figma + FigJam',
    pill: 'UI & WORKSHOPS',
    icons: ['assets/icons/tools/figma.svg'],
    backTitle: 'FIGMA + FIGJAM',
    backText: 'UI design, auto-layout, design systems & interactive prototypes. FigJam for user flows, affinity & journey mapping.',
    backTheme: 'maroon',
    tilt: '-1.2deg',
  },
  {
    name: 'Framer + Miro',
    pill: 'WEB & RESEARCH',
    icons: ['assets/icons/tools/framer.svg', 'assets/icons/tools/miro.svg'],
    backTitle: 'FRAMER + MIRO',
    backText: 'Framer for responsive portfolio websites & micro-interactions. Miro for competitive audits & IA diagrams.',
    backTheme: 'green',
    tilt: '0.5deg',
  },
  {
    name: 'Sketch + Canva',
    pill: 'UI & DECKS',
    icons: ['assets/icons/tools/sketch.svg'],
    backTitle: 'SKETCH + CANVA',
    backText: 'Sketch for clean UI design & interface screens. Canva for case study decks, visual storytelling & layouts.',
    backTheme: 'maroon',
    tilt: '1deg',
  },
  {
    name: 'HTML, CSS & JS',
    pill: 'FRONT-END BASICS',
    icons: ['assets/icons/tools/html.svg', 'assets/icons/tools/js.svg'],
    backTitle: 'HTML, CSS & JAVASCRIPT',
    backText: 'Building responsive layouts, styling systems and interactive prototypes with HTML, CSS and JavaScript.',
    backTheme: 'green',
    tilt: '0.8deg',
  },
  {
    name: 'VS Code',
    pill: 'CODE & BUILD',
    icons: ['assets/icons/tools/vscode.svg'],
    backTitle: 'VS CODE',
    backText: 'Editing, organizing and shipping portfolio sites and front-end prototypes smoothly in VS Code.',
    backTheme: 'maroon',
    tilt: '-0.7deg',
  },
  {
    name: 'Lovable & AI Tools',
    pill: 'PROTOTYPING & VIBE CODE',
    icons: ['assets/icons/tools/claude.svg', 'assets/icons/tools/chatgpt.svg'],
    backTitle: 'CLAUDE / GEMINI / GPT',
    backText: 'Lovable & Stitch for rapid UI prototyping; Claude, Gemini & GPT for research synthesis, edge cases & vibe coding.',
    backTheme: 'green',
    tilt: '1.1deg',
  },
];

export const STORY_PANELS = [
  {
    scene: 'study',
    cap: 'UPSC preparation, 2023 to March 2026',
    tilt: '-1.5deg',
  },
  {
    scene: 'laptop',
    cap: '2026: learning UI/UX and Figma',
    tilt: '1.2deg',
  },
  {
    scene: 'now',
    cap: 'Now: designing, open to work',
    tilt: '-1deg',
  },
];

export const STORY_PROPS = {
  study: `<g transform="rotate(-6 31 37)"><rect x="10" y="18" width="38" height="34" fill="#ffe066"/><path d="M16 29H42M16 36H38M16 43H34" stroke="#a35a0a" stroke-width="2"/></g><g transform="rotate(5 168 44)"><rect x="150" y="24" width="38" height="34" fill="#ffd1c2"/><path d="M156 35H182M156 42H176M156 49H170" stroke="#a3402a" stroke-width="2"/></g><rect x="8" y="170" width="74" height="16" rx="2" fill="#f2a33a" stroke="#14213d" stroke-width="2"/><rect x="14" y="154" width="64" height="16" rx="2" fill="#c8553d" stroke="#14213d" stroke-width="2"/><rect x="10" y="138" width="68" height="16" rx="2" fill="#3b5b8c" stroke="#14213d" stroke-width="2"/>`,
  laptop: `<rect x="52" y="140" width="96" height="44" rx="4" fill="#1b2740" stroke="#14213d" stroke-width="2"/><rect x="58" y="146" width="22" height="32" rx="2" fill="#f4a42c"/><rect x="84" y="146" width="58" height="12" rx="2" fill="#fbf4e4"/><rect x="84" y="162" width="27" height="16" rx="2" fill="#fbf4e4"/><rect x="115" y="162" width="27" height="16" rx="2" fill="#9bb3e0"/><path d="M42 184H158L152 193H48Z" fill="#9aa3b5" stroke="#14213d" stroke-width="2"/>`,
  now: `<path d="M30 30l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#f4a42c"/><path d="M168 56l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fbf4e4"/><path d="M160 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#f4a42c"/><g transform="rotate(-8 50 160)"><rect x="12" y="142" width="76" height="36" rx="6" fill="#f4a42c" stroke="#14213d" stroke-width="2.5"/><text x="50" y="157" font-size="10" font-weight="700" fill="#14213d" text-anchor="middle" font-family="Montserrat,sans-serif">OPEN TO</text><text x="50" y="171" font-size="12" font-weight="700" fill="#14213d" text-anchor="middle" font-family="Montserrat,sans-serif">WORK</text></g>`,
};

export const CORE_UX_SKILLS = [
  'User Research',
  'Interviews',
  'User Journeys',
  'User Flows',
  'Information Architecture',
  'Wireframing & Prototyping',
  'Usability Testing',
  'Design Systems',
  'Figma & Auto Layout',
  'Sketch',
  'HTML, CSS & JavaScript',
  'VS Code',
  'Responsive Design',
  'Accessibility',
];

export const AI_SKILLS = [
  'Claude',
  'ChatGPT',
  'Gemini',
  'Lovable',
  'Vibe coding',
  'Prompt writing',
];

export const FAQ_ITEMS = [
  {
    question: 'UI/UX Design Intern · Tutedude',
    answer: 'May 2026 - Sept 2026. Worked on user-centered assignments, user flows, wireframes, prototypes and UI screens, iterating from feedback and usability considerations.',
  },
  {
    question: 'Independent Product & UX Work · 2026',
    answer: 'Rapido offline booking and World Watch research-led platform concept.',
  },
  {
    question: 'Paytm Design Competition · 2026',
    answer: 'Reached the final stage. Voice-first P2P payment concept based on a user conversation.',
  },
  {
    question: 'Education & Certifications',
    answerHtml: '<ul style="margin:0 0 0 18px; display:flex; flex-direction:column; gap:6px;"><li>Graduation, Rani Durgavati Vishwavidyalaya, Jabalpur (First Division, 2020-2023)</li><li>UI/UX Design Certification, Tutedude (IIT Delhi Initiative, Sept 2026)</li><li>Business Branding Certification, Coursera (May 2026)</li></ul>',
  },
  {
    question: 'What roles are you open to?',
    answer: 'Open to UI/UX & Product Design internships as well as junior Product Designer and UI/UX Designer roles in India.',
  },
  {
    question: 'How can we get in touch?',
    answerHtml: 'Email <a href="mailto:pnavratri@gmail.com">pnavratri@gmail.com</a> or connect on <a href="https://www.linkedin.com/in/navratri-priyadarshini-81b45b280" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>.',
  },
];
