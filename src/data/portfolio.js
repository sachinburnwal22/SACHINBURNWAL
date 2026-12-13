export const PROFILE = {
  firstName: 'sachin',
  fullName: 'Sachin Burnwal',
  roleLine1: 'Full-Stack &',
  roleLine2: 'AI Developer',
  email: 'sachinburnwal2004@gmail.com',
  github: 'https://github.com/sachinburnwal22',
  linkedin: 'https://www.linkedin.com/in/sachinburnwal1/',
  resume: '/resume.html',
  website: 'https://sachinburnwal.me',
  location: 'Kolkata, India',
  timezone: 'Asia/Kolkata',
  quote: {
    before: 'Engineering ',
    highlight1: 'resilient web systems',
    middle: ' and ',
    highlight2: 'human-centered AI',
    after: ' with quiet precision.',
  },
};

export const DOOR_COUNTERS = [
  { value: 8.0, decimals: 1, suffix: '', label: 'B.Tech CSE GPA', pos: 'tl' },
  { value: 99.9, decimals: 1, suffix: '%', label: 'Production Uptime', pos: 'tr' },
  { value: 120, decimals: 0, suffix: '+', label: 'SARATHI Dialects', pos: 'bl' },
  { value: 300, decimals: 0, suffix: '+', label: 'NGO Participants', pos: 'br' },
];

export const ABOUT = {
  portraitCaption: 'Kolkata · LPU B.Tech CSE',
  statementBefore: 'I build ',
  statementAccent: 'full-stack architectures and applied AI',
  statementAfter: ' that hold up in production.',
  paragraph:
    'Computer Science undergraduate at Lovely Professional University (GPA 8.0), currently leading full-stack development and site reliability at Stealthwingtechnologies Pvt. Ltd. alongside AI model engineering with Infosys Springboard.',
  facts: [
    { label: 'Based in', value: 'Kolkata, West Bengal' },
    { label: 'Studying', value: 'B.Tech CSE · LPU' },
    { label: 'Batch', value: '2023 – 2027' },
    { label: 'CGPA', value: '8.0 / 10.0' },
    { label: 'Interned at', value: 'Infosys Springboard 6.0' },
    { label: 'Focus', value: 'MERN · AI/ML · Three.js' },
  ],
};

export const WORK_FILMS = [
  {
    id: 'agroinsight',
    kind: 'AgriTech · AI Intelligence',
    title: 'AgroInsight',
    line: 'Data-driven crop intelligence, soil insights, and actionable farming analytics.',
    image: '/work-agroinsight.jpg',
    link: 'https://github.com/sachinburnwal22/AgroInsight',
    live: 'https://agro-insight-mu.vercel.app/',
  },
  {
    id: 'resume-builder',
    kind: 'Generative AI · SaaS',
    title: 'AI-Driven Resume Builder',
    line: 'Prompt-to-ATS resume generation powered by Google Gemini API and JWT.',
    image: '/work-resume.png',
    link: 'https://github.com/sachinburnwal22/ResumeBuilder',
    live: 'https://airesumebuilder-9kvc.vercel.app/',
  },
  {
    id: 'sarathi',
    kind: 'Assistive AI · SIH24',
    title: 'SARATHI',
    line: 'Supportive Assistive Reach for Accessible Teaching & Holistic Inclusion.',
    image: '/work-sarathi.jpg',
    link: 'https://github.com/ShreshthTarwey/SARATHI-S4-100',
    live: 'https://sarathi-assist.vercel.app/',
  },
  {
    id: 'virsa',
    kind: 'DevOps · Cloud-Native',
    title: 'Virsa',
    line: 'Containerized full-stack architecture with Docker, Kubernetes orchestration, and CI/CD.',
    image: '/work-virsa.jpg',
    link: 'https://github.com/sachinburnwal22/Virsa',
  },
  {
    id: 'investment-agent',
    kind: 'FinTech · Autonomous AI',
    title: 'AlphaMind AI',
    line: 'AI-powered investment research analyst generating institutional-grade reports.',
    image: '/work-alphamind.jpg',
    link: 'https://github.com/sachinburnwal22/Investement-Research-agent-frontend',
    live: 'https://investement-research-agent-frontend.vercel.app/',
  },
  {
    id: 'stealthwing',
    kind: 'Production · MERN',
    title: 'Stealthwing Technologies',
    line: 'Primary corporate platform, DNS & hosting reliability at 99.9% uptime.',
    image: '/3d-portfolio.png',
    link: 'https://github.com/sachinburnwal22/StealthWingTechnologies',
    live: 'https://stealthwingtechnologies.in/',
  },
];

export const CORE_PROJECTS = [
  {
    id: 'agroinsight',
    kind: 'AgriTech & AI Intelligence · Vercel Live',
    name: 'AgroInsight',
    hook: 'Smart agricultural analytics and crop intelligence built for clarity.',
    beats: [
      {
        caption: 'The problem',
        text: 'Farmers and agri-analysts lack accessible, unified dashboards to interpret crop health, weather, and yield signals.',
      },
      {
        caption: 'What I built',
        text: 'A responsive web platform delivering structured crop insights, environmental metrics, and interactive advisory workflows.',
      },
      {
        caption: 'The result',
        text: 'Deployed live on Vercel with fast, intuitive agricultural diagnostics ready for real-world field decisions.',
      },
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Data Visualization', 'Vercel'],
    github: 'https://github.com/sachinburnwal22/AgroInsight',
    live: 'https://agro-insight-mu.vercel.app/',
    url: 'agro-insight-mu.vercel.app',
    mockType: 'agroinsight',
  },
  {
    id: 'resume-builder',
    kind: 'Full-Stack Generative AI · Apr – May 2025',
    name: 'AI Resume Builder',
    hook: 'Prompt-to-ATS resumes with live compatibility scoring.',
    beats: [
      {
        caption: 'The problem',
        text: 'Candidates struggle to tailor resumes for modern Applicant Tracking Systems without losing structure or clarity.',
      },
      {
        caption: 'What I built',
        text: 'Full-stack MERN application integrating Google Gemini API for prompt-based resume generation, JWT auth, and MongoDB persistence.',
      },
      {
        caption: 'The result',
        text: 'Built-in ATS score checker evaluates keyword compatibility and outputs clean, recruiting-ready resumes in seconds.',
      },
    ],
    stack: ['React', 'Node.js', 'Express', 'Gemini API', 'MongoDB', 'JWT Auth'],
    github: 'https://github.com/sachinburnwal22/ResumeBuilder',
    live: 'https://airesumebuilder-9kvc.vercel.app/',
    url: 'airesumebuilder-9kvc.vercel.app',
    mockType: 'resume',
  },
  {
    id: 'sarathi',
    kind: 'Assistive AI · SIH24 · Live',
    name: 'SARATHI',
    hook: 'Voice-first assistive communication across 120+ languages and dialects.',
    beats: [
      {
        caption: 'The problem',
        text: 'Specially-abled individuals face steep barriers in multilingual digital communication and rapid emergency signaling.',
      },
      {
        caption: 'What I built',
        text: 'Android & Web assistive suite featuring SARATHISWAR, a voice-enabled NLP chatbot, plus a voice-triggered Emergency GPS module.',
      },
      {
        caption: 'The result',
        text: 'Enabled 120+ language and dialect interactions with real-time location sharing triggered entirely by voice.',
      },
    ],
    stack: ['AI/ML', 'JavaScript', 'Web', 'Voice Recognition', 'NLP', 'Real-time GPS'],
    github: 'https://github.com/ShreshthTarwey/SARATHI-S4-100',
    live: 'https://sarathi-assist.vercel.app/',
    url: 'sarathi-assist.vercel.app',
    mockType: 'sarathi',
  },
];

// Grouped into 3 families matching the 3 ball tones:
// 'black' (Languages & Core), 'blue' (Frameworks & AI/ML), 'white' (Tools & Platforms)
export const SKILLS = [
  // Black balls (white text)
  { name: 'JavaScript', tone: 'black' },
  { name: 'Python', tone: 'black' },
  { name: 'Java', tone: 'black' },
  { name: 'C++', tone: 'black' },
  { name: 'C', tone: 'black' },
  { name: 'HTML', tone: 'black' },
  { name: 'CSS', tone: 'black' },
  { name: 'MySQL', tone: 'black' },
  { name: 'ORACLE', tone: 'black' },
  { name: 'PHP', tone: 'black' },

  // Blazer-blue balls (black text)
  { name: 'React.js', tone: 'blue' },
  { name: 'Node.js', tone: 'blue' },
  { name: 'Express.js', tone: 'blue' },
  { name: 'Tailwind CSS', tone: 'blue' },
  { name: 'GSAP', tone: 'blue' },
  { name: 'Three.js', tone: 'blue' },
  { name: 'SpringBoot', tone: 'blue' },
  { name: 'NLP', tone: 'blue' },
  { name: 'LLM', tone: 'blue' },
  { name: 'Machine Learning', tone: 'blue' },
  { name: 'Deep Learning', tone: 'blue' },

  // White balls (hairline edge)
  { name: 'Git & GitHub', tone: 'white' },
  { name: 'MongoDB', tone: 'white' },
  { name: 'Docker', tone: 'white' },
  { name: 'Kubernetes', tone: 'white' },
  { name: 'Postman', tone: 'white' },
  { name: 'Figma', tone: 'white' },
  { name: 'Firebase', tone: 'white' },
  { name: 'REST APIs', tone: 'white' },
  { name: 'Vercel', tone: 'white' },
  { name: 'Linux', tone: 'white' },
  { name: 'Hostinger', tone: 'white' },
  { name: 'Render', tone: 'white' },
];

export const JOURNEY = [
  {
    year: '2021',
    progress: 0.06,
    period: 'April 2021 – April 2022',
    title: 'Senior Secondary Education',
    place: 'Kendriya Vidyalaya Maithon Dam · Jharkhand',
    line: 'Completed Senior Secondary with a 9.2 CGPA, building a strong analytical foundation.',
  },
  {
    year: '2023',
    progress: 0.28,
    period: 'August 2023 – Present',
    title: 'B.Tech in Computer Science & Engineering',
    place: 'Lovely Professional University · Punjab',
    line: 'Maintaining an 8.0 GPA while focusing on Full-Stack Web Development, AI/ML, and systems.',
  },
  {
    year: '2024',
    progress: 0.5,
    period: 'June 2024 – August 2024',
    title: 'Volunteer Educator',
    place: 'Rupnarayanpur Peace Welfare Organisation · On-Site',
    line: 'Taught ~50 underprivileged students (+20% literacy) and coordinated 10+ outreach sessions for 300+ participants.',
  },
  {
    year: '2025',
    progress: 0.72,
    period: 'March 2025 – Present',
    title: 'Full-Stack Developer & Site Manager',
    place: 'Stealthwingtechnologies Pvt. Ltd. · Remote',
    line: 'Led MERN stack development, DNS/hosting configuration, and backend APIs at 99.9% uptime.',
  },
  {
    year: '2025',
    progress: 0.88,
    period: 'Sept 2025 – Nov 2025',
    title: 'AI Intern (AICTE Affiliated)',
    place: 'Infosys Springboard Virtual Internship 6.0 · Remote',
    line: 'Hands-on ML & AI model development: data preprocessing, model training, evaluation, and deployment.',
  },
  {
    year: '2027',
    progress: 1.0,
    period: "What's Next · Class of 2027",
    title: 'Production AI & Full-Stack Engineering',
    place: 'Open to Software & AI Engineering Roles',
    line: 'Bringing reliable web architecture, generative AI workflows, and interactive craft to ambitious teams.',
  },
];

export const ACHIEVEMENTS = [
  {
    number: 1,
    decimals: 0,
    suffix: 'st',
    caption: 'Prize · Paranox 2.0 National Hackathon',
    sub: 'Top Winner (Team S5-100) · 20,119 Students & 1,552 Projects · Sonipat',
  },
  {
    number: 4,
    decimals: 0,
    suffix: '×',
    caption: 'National-Level Hackathons Qualified',
    sub: 'Team Leader across all 4 National Finals',
  },
  {
    number: 99.9,
    decimals: 1,
    suffix: '%',
    caption: 'Production Website Uptime',
    sub: 'Stealthwingtechnologies Pvt. Ltd. · MERN & DNS',
  },
  {
    number: 120,
    decimals: 0,
    suffix: '+',
    caption: 'Languages & Dialects Supported',
    sub: 'SARATHISWAR AI Chatbot · SIH24 Assistive Suite',
  },
  {
    number: 300,
    decimals: 0,
    suffix: '+',
    caption: 'Community Outreach Participants',
    sub: '10+ Learning Sessions · Rupnarayanpur Peace Welfare',
  },
  {
    number: 8.0,
    decimals: 1,
    suffix: '',
    caption: 'B.Tech Computer Science GPA',
    sub: 'Lovely Professional University · 2023 – Present',
  },
];

export const CERTIFICATIONS = [
  {
    num: '01',
    name: '1st Prize — Paranox 2.0 National Innovation Hackathon (Team Leader, S5-100)',
    issuer: 'TechXNinjas · Rishihood University, Sonipat · Nov 2025',
    hasGallery: true,
  },
  {
    num: '02',
    name: '4× National-Level Hackathon Qualifier — Team Leader',
    issuer: 'Led teams to 4 National Finals',
  },
  {
    num: '03',
    name: 'Selected Contributor — GirlScript Summer of Code (GSSoC) 2025',
    issuer: 'GirlScript · Sept 2025',
  },
  {
    num: '04',
    name: 'Advanced Docker and Kubernetes',
    issuer: 'Coursera / Packt Publishing · Sept 2025',
  },
  {
    num: '05',
    name: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    issuer: 'Oracle · Aug 2025 (Valid Aug 2027)',
  },
  {
    num: '06',
    name: 'Certified Ethical Hacker',
    issuer: 'Warlock Security · Feb 2024',
  },
];

export const HACKATHON_GALLERY = [
  {
    src: '/paranox-cert.jpg',
    caption: 'Certificate of Outstanding Performance & Trophy — Paranox 2.0 Grand Finale (Nov 15–16, 2025)',
  },
  {
    src: '/paranox-stage.jpg',
    caption: 'Top Winner Team (S5-100 · Sachin Burnwal) on stage at Newton School of Technology, Sonipat',
  },
  {
    src: '/paranox-trophy.jpg',
    caption: 'Team S5-100 holding the 1st Prize Winner Trophy',
  },
  {
    src: '/paranox-team.jpg',
    caption: 'Team Leader & teammates with medals and trophy after the Grand Finale',
  },
];
