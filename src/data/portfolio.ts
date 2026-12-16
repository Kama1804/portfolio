/* =========================================================
   All portfolio content lives here. Edit this file to change text.
   Images are served from /public, so '/assets/images/x.jpg'.
   ========================================================= */

export interface Project {
  id: string;
  index: string;
  category: string;
  title: string;
  cardTitle: string;
  summary: string;
  subtitle: string;
  /** Shown on the card and at the top of the briefing. Omit to hide. */
  image?: string;
  /** GitHub link. Omit to hide the repo button. */
  repo?: string;
  /** Live demo link. Omit to hide the demo button. */
  demo?: string;
  metrics?: { value: string; label: string }[];
  challenges: { title: string; detail: string }[];
  outcome: string;
  note?: string;
  cardTags: string[];
  tech: string[];
}

export interface Achievement {
  title: string;
  detail: string;
  /** Image or PDF in /public/assets/certs/. Omit to hide [ VIEW CERT ]. */
  certificateUrl?: string;
}

export const profile = {
  name: 'Kamaputra',
  role: '> DATA ANALYTICS // ML // BACKEND DEVELOPER',
  blurb:
    'Final-year Computer Science (Hons.) student at UNISEL. I turn raw data into insight, train models that hold up, and build the backend that ships them.',
  portrait: '/assets/images/kama.jpeg',
  playerId: 'ID: 55 // KAMA_ALPHONSO',
  stats: [
    ['NAME', 'Kamaputra'],
    ['CLASS', 'B.Sc. Computer Science (Hons.) · Final year'],
    ['GUILD', 'Universiti Selangor (UNISEL)'],
    ['SPEC', 'Data analytics · Machine learning · Backend Development'],
    ['STATUS', 'Open to opportunities']
  ] as [string, string][],
  bio: [
    "I'm a final-year Bachelor of Computer Science (Hons.) student at Universiti Selangor (UNISEL).",
    "I'm into data analytics and data science: turning raw data into insight, and using machine learning to solve practical problems.",
    "I also enjoy backend development, and I'm always looking to sharpen my skills and contribute to software that actually gets used."
  ]
};

export const contact = {
  email: 'kama.putra.kk@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kamaputra/',
  github: 'https://github.com/Kama1804'
};

export const DIARY_URL = 'https://diary.kamaputra.site';

export const projects: Project[] = [
  {
    id: 'fyp',
    index: 'MISSION 01',
    category: 'FORECASTING',
    title: 'AI-Powered Multi-Outlet Sales Forecasting',
    cardTitle: 'AI-Powered Sales Forecasting',
    summary:
      'A CSV-driven system that forecasts five days of sales per outlet, factors in weather, and turns demand into ingredient plans.',
    subtitle: 'CSV-driven forecasting and operational decision support',
    image: '/assets/images/mcs.webp',
    repo: 'https://github.com/Kama1804/-coffee_forecasting_system',
    challenges: [
      { title: 'Cleaning inconsistent outlet files', detail: 'Built a CSV ETL process with column checks, invalid-row filtering and duplicate-transaction prevention.' },
      { title: 'Reducing weather API delays', detail: 'Cached weather records by date and location in SQLite, then combined Prophet with holiday and weather data for five-day forecasts.' },
      { title: 'Turning data into decisions', detail: 'Mapped predicted drink demand to recipe-based ingredient lists and summarised key metrics for a Gemini-powered analytics chatbot.' }
    ],
    outcome: 'Delivered outlet-specific five-day revenue forecasts, an interactive dashboard, ingredient planning and PDF reporting.',
    cardTags: ['PYTHON', 'FLASK', 'PROPHET', 'SQLITE'],
    tech: ['Python', 'Flask', 'Prophet', 'SQLite', 'Gemini API', 'OpenWeather API', 'ETL']
  },
  {
    id: 'analytics',
    index: 'MISSION 02',
    category: 'DATA ANALYTICS & BI',
    title: 'Malaysia Household Economy & Cost-of-Living Analytics (2010–2026)',
    cardTitle: 'Malaysia Household Economy & Cost-of-Living',
    summary: 'Household income against living costs across 16 states, and how rising prices squeeze family savings.',
    subtitle: 'Household income, daily living costs and family savings across Malaysian states, using official OpenDOSM data.',
    image: '/assets/images/Dashboard_Overview.png',
    repo: 'https://github.com/Kama1804/malaysia-household-economy-analytics',
    challenges: [
      { title: 'Consolidating official data', detail: 'Cleaned and merged government datasets on household income, spending and price changes across all 16 states into one database.' },
      { title: 'Tracking real affordability', detail: 'Calculated and ranked how much disposable income families actually keep each month after essentials.' },
      { title: 'Dashboards & price-shock simulation', detail: 'Built Power BI dashboards and simulated price hikes to show how inflation hits household budgets in each state.' }
    ],
    outcome:
      'Revealed a clear cost-of-living divide: central states keep healthy monthly savings, while households in northern and east-coast states live on slim margins and are far more exposed to sudden price increases.',
    note: 'Data source: Department of Statistics Malaysia (OpenDOSM) — Household Income & Expenditure Survey (HIES) and Consumer Price Index (CPI).',
    cardTags: ['PYTHON', 'MYSQL', 'EXCEL', 'POWER BI', 'DAX'],
    tech: ['Python (Pandas)', 'MySQL', 'Excel', 'Power BI', 'DAX']
  },
  {
    id: 'brain',
    index: 'MISSION 03',
    category: 'COMPUTER VISION',
    title: 'NeuroScan AI — Brain Tumor Detection',
    cardTitle: 'NeuroScan AI — Brain Tumor Detection',
    summary: 'A YOLOv8 model that detects three tumor types in Kaggle MRI scans, reaching 92.10% mAP50 in academic testing.',
    subtitle: 'YOLOv8 object detection on a Kaggle MRI dataset',
    image: '/assets/images/Brain.jpg',
    repo: 'https://github.com/Kama1804/brain-tumor-dashboard-kamaputra',
    metrics: [
      { value: '92.10%', label: 'mAP50' },
      { value: '88.89%', label: 'PRECISION' },
      { value: '88.88%', label: 'RECALL' }
    ],
    challenges: [
      { title: 'Preparing medical imagery', detail: 'Used annotated train, validation and test MRI images at 640px with augmentation suited to grayscale scans.' },
      { title: 'Separating three tumor classes', detail: 'Fine-tuned a lightweight YOLOv8n detector to locate glioma, meningioma and pituitary tumors.' },
      { title: 'Assessing reliability', detail: 'Evaluated 308 unseen test images and compared mAP50 with the stricter mAP50–95 to find localisation limits.' }
    ],
    outcome:
      'On 308 test images the model reached 92.10% mAP50, 68.46% mAP50–95, 88.89% precision and 88.88% recall. A Streamlit prototype displayed scan predictions and explored simulated patient data.',
    note: 'Academic results on a Kaggle dataset; not validated for clinical diagnosis.',
    cardTags: ['PYTHON', 'YOLOV8', 'STREAMLIT'],
    tech: ['Python', 'YOLOv8n', 'Ultralytics', 'Streamlit', 'Pandas', 'CRISP-DM']
  },
  {
    id: 'kiracelik',
    index: 'MISSION 04',
    category: 'EDTECH · FULL-STACK',
    title: 'KiraCelik — Bilingual KSSR Maths Workbook & Assessment',
    cardTitle: 'KiraCelik — Bilingual Maths Workbook',
    summary:
      'A digital KSSR maths workbook for Year 1–3 pupils, with a tutor portal for question banks, exam papers and grading. In Malay and English.',
    subtitle: 'Interactive maths practice and assessment for Malaysian primary schools (KSSR Tahap 1)',
    image: '/assets/images/Kira.png',
    repo: 'https://github.com/Kama1804/kiracelik-dwibahasa',
    demo: 'https://kiracelik-dwibahasa.pages.dev',
    challenges: [
      { title: 'Feeling like a real workbook', detail: 'Topic-by-topic practice across the KSSR syllabus, with a digital scratch pad beside each question for working and long-form sums.' },
      { title: 'Giving tutors full control', detail: 'Built a question bank, a custom exam-paper builder, and review screens with half-mark grading and pass/fail decisions per pupil.' },
      { title: 'Syncing across devices', detail: 'Stored progress in Cloudflare D1 through Pages Functions, so pupils practise on a phone while tutors grade on a laptop.' }
    ],
    outcome:
      'A live bilingual (BM/EN) platform where the year-end exam unlocks at 70% topic mastery, backed by a 78-check verification suite and Playwright end-to-end tests.',
    cardTags: ['REACT', 'VITE', 'TAILWIND', 'CLOUDFLARE D1'],
    tech: ['JavaScript', 'React 18', 'Vite', 'Tailwind CSS', 'Cloudflare Pages Functions', 'Cloudflare D1 (SQLite)', 'Playwright']
  }
];

/* Matches the Tech Stack on github.com/Kama1804 */
export const loadout: { title: string; items: string[] }[] = [
  { title: 'Languages', items: ['PYTHON', 'JAVASCRIPT', 'PHP', 'SQL'] },
  { title: 'Data Analytics & Visualisation', items: ['PANDAS', 'NUMPY', 'POWER BI', 'EXCEL', 'PLOTLY'] },
  { title: 'AI, ML & Computer Vision', items: ['YOLOV8', 'SCIKIT-LEARN', 'OPENCV', 'PROPHET', 'NLTK', 'GEMINI API'] },
  { title: 'Web & Backend', items: ['FLASK', 'LARAVEL', 'REACT', 'STREAMLIT', 'HTML5', 'CSS3'] },
  { title: 'Databases', items: ['MYSQL', 'POSTGRESQL', 'SQLITE', 'FIREBASE'] },
  { title: 'Tools & Deployment', items: ['GIT', 'GITHUB', 'VS CODE', 'GOOGLE COLAB', 'DOCKER', 'CLOUDFLARE', 'RAILWAY', 'RENDER', 'NETLIFY'] }
];

export const education = [
  { cgpa: '3.88', cgpaLabel: 'CGPA · CURRENT', title: 'Bachelor of Computer Science (Hons.)', detail: 'Universiti Selangor (UNISEL) · Ongoing' },
  { cgpa: '3.71', cgpaLabel: 'CGPA · FINAL', title: 'Diploma in Computer Science (Industrial Computing)', detail: 'Universiti Selangor (UNISEL) · 2021–2024' }
];

export const achievements: Achievement[] = [
  { title: "Dean's List Awardee", detail: "Bachelor's: 4 semesters · Diploma: 3 semesters" },
  { title: '2nd Place — Humanoid Football League (First Class)', detail: 'AI Robotics Challenge 2026 Malaysia Open · Representing UNISEL' },
  { title: '5th Place — Top Coder Malaysia', detail: 'University level · 2025' },
  { title: 'AI in Data Analytics & Prompt Engineering', detail: 'Selangor Digital School & AI Nusantara' }
];

/* Main menu stages + what the home preview monitor shows for each. */
export interface Stage {
  key: string;
  idx: string;
  label: string;
  meta: string;
  href: string;
  locked?: boolean;
  preview: {
    title: string;
    image?: string;
    imagePosition?: string;
    tags?: string[];
    big?: string;
    bigCaption?: string;
    stats: [string, string][];
  };
}

export const stages: Stage[] = [
  {
    key: 'missions', idx: '01.', label: 'MISSIONS', meta: 'PROJECTS', href: '/projects',
    preview: { title: '01 // MISSIONS', image: '/assets/images/pixel/f1-car.svg', stats: [['CASE FILES', '04'], ['BEST mAP50', '92.10%'], ['DOMAINS', 'FORECAST · BI · CV · EDTECH']] }
  },
  {
    key: 'profile', idx: '02.', label: 'PLAYER PROFILE', meta: 'ABOUT', href: '/about',
    preview: { title: '02 // PLAYER PROFILE', image: '/assets/images/kama.jpeg', imagePosition: '50% 40%', stats: [['CLASS', 'CS (HONS.) · FINAL YEAR'], ['GUILD', 'UNISEL'], ['STATUS', 'OPEN TO WORK']] }
  },
  {
    key: 'loadout', idx: '03.', label: 'LOADOUT', meta: 'SKILLS', href: '/skills',
    preview: { title: '03 // LOADOUT', image: '/assets/images/pixel/f1-mechanic.svg', stats: [['CRATES', '06'], ['ITEMS', '34'], ['MAIN WEAPON', 'PYTHON']] }
  },
  {
    key: 'trophies', idx: '04.', label: 'TROPHIES', meta: 'EDUCATION', href: '/credentials',
    preview: { title: '04 // TROPHIES', image: '/assets/images/pixel/f1-trophy.svg', stats: [['CURRENT CGPA', '3.88'], ["DEAN'S LIST", '×7 SEMESTERS'], ['AI ROBOTICS MY OPEN', '2ND PLACE'], ['TOP CODER MY', '5TH PLACE']] }
  },
  {
    key: 'comms', idx: '05.', label: 'COMMS', meta: 'CONTACT', href: '/contact',
    preview: { title: '05 // COMMS', image: '/assets/images/pixel/f1-radio.svg', stats: [['SEEKING', 'SOFTWARE DEV · DATA ROLES'], ['LINKS', 'EMAIL · LINKEDIN · GITHUB']] }
  },
  {
    key: 'diary', idx: '06.', label: 'MY DIARY', meta: '', href: DIARY_URL, locked: true,
    preview: { title: '06 // MY DIARY', big: 'BONUS STAGE LOCKED', bigCaption: 'UNDER MAINTENANCE · 42%', stats: [['PHOTO ARCHIVE', 'UNDER CONSTRUCTION'], ['PERSONAL LOGS', 'COMING SOON']] }
  }
];

/* Loadout → missions: a skill is "field-tested" in a project when its name appears in
   that project's tech list or card tags (e.g. PANDAS matches 'Python (Pandas)'). */
const norm = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '');
export interface MissionRef { id: string; index: string; title: string }
export function missionsFor(skill: string): MissionRef[] {
  const k = norm(skill);
  return projects
    .filter((p) => [...p.tech, ...p.cardTags].some((t) => norm(t).includes(k)))
    .map((p) => ({ id: p.id, index: p.index, title: p.cardTitle }));
}
