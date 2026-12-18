export type ProjectCategory =
  | 'ALL WORK'
  | 'FULL-STACK & CLOUD'
  | 'AI & GENERATIVE AI'
  | 'DEEP LEARNING & CV'
  | 'NLP & ANALYTICS';

export interface ProjectItem {
  id: string;
  year: string;
  category: Exclude<ProjectCategory, 'ALL WORK'>;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  featured?: boolean;
  githubUrl?: string;
  liveUrl?: string;
  demoUrl?: string;
  visibility?: string;
  visualType: 'evoque' | 'voice-ai' | 'phishing' | 'currency-cnn' | 'voice-bi' | 'stemvault' | 'video-source' | 'transcriber';
  caseStudy: {
    overview: string;
    challenge: string;
    architecture: string[];
    impact: string[];
  };
}

export interface JourneyStage {
  stage: string;
  tag: string;
  title: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  ecosystem: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  badge: string;
  credentialId?: string;
}

export type TechCategory =
  | 'ALL TECHNOLOGIES'
  | 'FRONTEND ENGINEERING'
  | 'BACKEND & DATABASE'
  | 'AI / ML & NLP'
  | 'TOOLS & AI WORKFLOW';

export interface TechNode {
  id: string;
  name: string;
  short: string;
  category: Exclude<TechCategory, 'ALL TECHNOLOGIES'>;
  color: string;
  role: string;
  usedIn: string;
  x: number; // percentage 8-92
  y: number; // percentage 14-86
  delay: number;
}

export const PROFILE = {
  brand: 'muflih',
  brandTag: 'AI',
  firstName: 'MUFLIH',
  lastName: 'A.',
  displayLine1: 'MUFLIH',
  displayLine2: 'CODES.',
  role: 'Junior Full-Stack Developer & AI Integration Developer from Kerala, India.',
  tagline: 'Crafting intelligent systems and clean code in every product.',
  email: 'muflih20298@gmail.com',
  phone: '+91 90720 20298',
  whatsappNumber: '919072020298',
  whatsappUrl: 'https://wa.me/919072020298',
  location: 'Malappuram, Kerala, India',
  coordinates: '11.05° N, 76.07° E',
  timezone: 'IST / GMT+5:30',
  responseTime: 'Open to opportunities',
  github: 'https://github.com/muhammedmuflih',
  githubHandle: 'github.com/muhammedmuflih',
  linkedin: 'https://www.linkedin.com/in/muflih-a-b27644351',
  linkedinHandle: 'linkedin.com/in/muflih-a-b27644351',
  resumeUrl: '/portfolio/Muflih_A_Resume.pdf',
  educationShort: 'BCA · Diploma in AI & Data Science',
  quote: {
    before: 'Crafting ',
    highlight1: 'intelligent systems',
    middle: ' and ',
    highlight2: 'elegance',
    after: ' in every line of code.',
  },
  aboutParagraphs: [
    'I am a Junior Full-Stack Developer and AI Integration Developer from Malappuram, Kerala, pursuing a Bachelor of Computer Applications (BCA). I have completed a Diploma in Artificial Intelligence & Data Science at Learn Logic AI.',
    'My work combines full-stack web development and applied AI. EVOQUE uses Next.js, Django REST Framework and PostgreSQL; other projects explore speech interfaces, video processing and email classification.',
    'During my AI/ML internship at Tinos Software and Security Solutions LLP, I contributed to Flask APIs for a voice-driven analytics dashboard and worked with data visualizations.',
  ],
  pillars: [
    {
      index: '01',
      label: 'FULL-STACK ARCHITECT',
      title: 'Next.js & Django Systems',
      description:
        'Full-stack projects with TypeScript, Tailwind CSS, Django REST Framework, PostgreSQL, RBAC, and OTP verification.',
    },
    {
      index: '02',
      label: 'GENERATIVE AI & NLP',
      title: 'Speech & LLM Pipelines',
      description:
        'Multilingual OpenAI Whisper transcription, Google Gemini 1.5 Flash conversational memory, and spaCy NLP query engines.',
    },
    {
      index: '03',
      label: 'APPLIED ML & VISION',
      title: 'Applied ML Models',
      description:
        'Email classification, ResNet50 transfer learning, TensorFlow/Keras, and Flask-SocketIO interfaces.',
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'evoque',
    year: '2026',
    category: 'FULL-STACK & CLOUD',
    title: 'EVOQUE — Full-Stack E-Commerce Platform',
    subtitle: 'LIVE COMMERCE & MULTI-ROLE ADMIN SUITE',
    description:
      'A full-stack e-commerce storefront and multi-tier admin platform combining a responsive Next.js TypeScript frontend with a Django REST Framework & PostgreSQL backend, engineered for stock-safe order orchestration.',
    tech: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Django REST',
      'PostgreSQL',
      'Email OTP',
      'RBAC',
    ],
    featured: true,
    liveUrl: 'https://evoque.logicaimuflih.workers.dev/#products',
    visibility: 'PRIVATE REPO',
    visualType: 'evoque',
    caseStudy: {
      overview:
        'EVOQUE is a deployed e-commerce project with storefront browsing, product variants, inventory management, checkout and separate admin tools.',
      challenge:
        'Preventing overselling during concurrent cash-on-delivery checkouts while enforcing clear operational separation between customers, store administrators, and super administrators.',
      architecture: [
        'Next.js App Router + TypeScript storefront paired with a dedicated admin operations dashboard.',
        'Django REST Framework APIs backed by relational PostgreSQL schemas for variants, stock ledgers, and order states.',
        'Transactional stock-safe checkout pipeline with automated Email OTP verification and full order lifecycle tracking.',
        'Granular Role-Based Access Control (RBAC) isolating Customer, Admin, and Super Admin permissions.',
      ],
      impact: [
        'Inventory-aware cash-on-delivery checkout flow',
        '3-tier RBAC governance (Customer / Admin / Super Admin)',
        'Live storefront and separate admin tools',
      ],
    },
  },
  {
    id: 'stemvault',
    year: '2026',
    category: 'AI & GENERATIVE AI',
    title: 'StemVault AI',
    subtitle: 'LOCAL VOCAL & INSTRUMENTAL SEPARATION',
    description:
      'A React and Django application that separates vocals and instrumentals with Demucs. The local interface shows job progress, synchronized playback, and WAV downloads.',
    tech: ['React', 'Django', 'Python', 'Demucs', 'PyTorch', 'FFmpeg', 'yt-dlp'],
    githubUrl: 'https://github.com/muhammedmuflih/stemvault-ai',
    demoUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7539137018488832000/',
    visualType: 'stemvault',
    caseStudy: {
      overview: 'StemVault AI separates an authorized audio source into vocals and accompaniment for side-by-side listening.',
      challenge: 'Keep users informed during a processing job and let them compare the original and separated tracks.',
      architecture: [
        'React frontend submits a job to a Django REST API.',
        'A background worker prepares audio with yt-dlp and FFmpeg, then runs Demucs with PyTorch.',
        'The interface displays progress, synchronized previews, and WAV downloads.',
      ],
      impact: [
        'Local vocal and instrumental separation workflow',
        'Synchronized comparison and WAV downloads',
        'Demonstration video and public source repository',
      ],
    },
  },
  {
    id: 'video-source-finder',
    year: '2026',
    category: 'DEEP LEARNING & CV',
    title: 'AI Video Source Finder',
    subtitle: 'VIDEO CLUES & CANDIDATE SOURCE REVIEW',
    description:
      'A React and Django prototype that samples uploaded video frames, extracts OCR and perceptual-hash clues, and presents candidate links for human review.',
    tech: ['React', 'Django REST', 'Python', 'OpenCV', 'OCR', 'Perceptual Hashing'],
    githubUrl: 'https://github.com/muhammedmuflih/ai-video-source-finder',
    demoUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7521851055903633408/',
    visualType: 'video-source',
    caseStudy: {
      overview: 'The prototype helps a reviewer investigate possible sources of a video clip.',
      challenge: 'Turn an uploaded clip into useful search clues without claiming to identify every original source.',
      architecture: [
        'React upload interface connects to a Django REST API.',
        'The backend validates uploads and samples frames with OpenCV.',
        'OCR and perceptual hashes support candidate searches where configured; a person checks the results.',
      ],
      impact: [
        'Candidate links for manual review',
        'Genuine LinkedIn demonstration video',
        'Public source and setup instructions',
      ],
    },
  },
  {
    id: 'youtube-transcriber',
    year: '2025',
    category: 'NLP & ANALYTICS',
    title: 'YouTube Video Transcriber',
    subtitle: 'LOCAL WHISPER TRANSCRIPTION WORKFLOW',
    description:
      'A local Flask application that transcribes a YouTube video with Whisper, reports job progress, and offers TXT, MP3, and MP4 downloads.',
    tech: ['Python', 'Flask', 'Whisper', 'yt-dlp', 'FFmpeg', 'JavaScript'],
    githubUrl: 'https://github.com/muhammedmuflih/YouTube-Video-Transcriber',
    demoUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7374080448521543680/',
    visualType: 'transcriber',
    caseStudy: {
      overview: 'The local application turns an authorized YouTube URL into a transcript and processed media files.',
      challenge: 'Show useful progress during longer transcription jobs and make each output easy to download.',
      architecture: [
        'Flask starts a background job and exposes progress and download endpoints.',
        'yt-dlp obtains the media and FFmpeg prepares the audio.',
        'Whisper transcribes audio chunks; the interface offers TXT, MP3, and MP4 downloads.',
      ],
      impact: [
        'Locally tested transcription and downloads',
        'Genuine LinkedIn walkthrough',
        'No live hosting claim',
      ],
    },
  },
  {
    id: 'voice-ai',
    year: '2026',
    category: 'AI & GENERATIVE AI',
    title: 'Multilingual Generative AI Voice Assistant',
    subtitle: 'REAL-TIME SPEECH-TO-LLM-TO-VOICE PIPELINE',
    description:
      'A multilingual voice assistant prototype combining Whisper transcription, Gemini API responses and Web Speech API playback.',
    tech: [
      'Python',
      'OpenAI Whisper',
      'Gemini API',
      'Web Speech API',
      'Flask',
      'Rolling Context',
    ],
    visibility: 'PROJECT DEMO',
    visualType: 'voice-ai',
    caseStudy: {
      overview:
        'Built a voice-first conversational AI prototype that transcribes speech, generates responses and plays them aloud in the browser.',
      challenge:
        'Chaining high-accuracy multilingual transcription, low-latency LLM reasoning, and natural browser speech playback without breaking conversational continuity.',
      architecture: [
        'Speech-to-text layer powered by Whisper.',
        'Response generation through the Gemini API with conversation context.',
        'Browser text-to-speech playback through the Web Speech API.',
      ],
      impact: [
        'Multilingual speech-to-text workflow',
        'Conversation context for follow-up requests',
        'Client-side text-to-speech playback',
      ],
    },
  },
  {
    id: 'gmail-phishing',
    year: '2026',
    category: 'AI & GENERATIVE AI',
    title: 'AI Gmail Phishing Detector',
    subtitle: 'REAL-TIME ML EMAIL SECURITY ENGINE',
    description:
      'An email classification project using TF-IDF, scikit-learn and a Flask dashboard to flag potentially suspicious messages. Public demonstrations use synthetic data.',
    tech: [
      'Python',
      'scikit-learn',
      'Random Forest',
      'TF-IDF',
      'Flask-SocketIO',
      'Gunicorn',
    ],
    githubUrl: 'https://github.com/muhammedmuflih/AI-Gmail-Phishing-Detector',
    visualType: 'phishing',
    caseStudy: {
      overview:
        'Built an email classification dashboard that evaluates message text and displays potential phishing indicators.',
      challenge:
        'Distinguishing suspicious messages from legitimate examples while keeping public demonstrations private.',
      architecture: [
        'TF-IDF features and scikit-learn classifiers for message text.',
        'Sender and keyword signals shown alongside model output.',
        'Flask dashboard with SocketIO updates for classification results.',
      ],
      impact: [
        'Synthetic examples for public demonstrations',
        'Dashboard views for flagged messages',
        'Text classification and rule-based signals',
      ],
    },
  },
  {
    id: 'fake-currency-cnn',
    year: '2025',
    category: 'DEEP LEARNING & CV',
    title: 'Fake Currency Detection Using CNN',
    subtitle: 'TRANSFER LEARNING COMPUTER VISION SYSTEM',
    description:
      'A team computer vision project using a pretrained ResNet50 model to classify currency-note images, with a Flask interface.',
    tech: [
      'Python',
      'TensorFlow',
      'Keras',
      'ResNet50 CNN',
      'OpenCV',
      'Flask',
    ],
    githubUrl: 'https://github.com/muhammedmuflih/FAKE-CURRENCY-DETECTION',
    visualType: 'currency-cnn',
    caseStudy: {
      overview:
        'Contributed to a team project that classifies currency-note images using ResNet50 transfer learning and a Flask interface.',
      challenge:
        'Capturing subtle micro-print textures and visual authenticity cues on currency imagery without overfitting on limited training samples.',
      architecture: [
        'Transfer learning backbone using pretrained ResNet50 frozen/fine-tuned layers for rich spatial feature extraction.',
        'Custom fully connected classification head with Dropout regularization and Softmax probability output.',
        'Flask inference server + responsive HTML/CSS upload portal delivering real-time Authentic vs. Fake predictions.',
      ],
      impact: [
        'Fast single-upload image verification in the browser',
        'ResNet50 transfer learning used in the model workflow',
        'Training and inference demonstrated through project materials',
      ],
    },
  },
  {
    id: 'voice-to-insights',
    year: '2025',
    category: 'NLP & ANALYTICS',
    title: 'Voice-to-Insights Analytics Dashboard',
    subtitle: 'TINOS SOFTWARE INTERNSHIP · VOICE BI ENGINE',
    description:
      'Contributed during my AI/ML internship at Tinos Software and Security Solutions LLP to APIs for spoken analytics queries and dashboard visualizations.',
    tech: [
      'Python',
      'Flask',
      'spaCy NLP',
      'Plotly',
      'Chart.js',
      'REST APIs',
      'SQL',
    ],
    visibility: 'INTERNSHIP WORK',
    visualType: 'voice-bi',
    caseStudy: {
      overview:
        'Contributed to a voice-driven analytics dashboard designed to make data queries easier to explore.',
      challenge:
        'Translating free-form natural voice requests into reliable backend data queries and automatically selecting clean, interactive chart representations.',
      architecture: [
        'spaCy NLP parsing pipeline extracting metrics, entities, and analytical intents from transcribed voice queries.',
        'Modular Flask REST APIs handling query processing, aggregation, and JSON data payload formatting.',
        'Interactive frontend charting layer using Plotly and Chart.js to explore results.',
      ],
      impact: [
        'Voice-driven query workflow in a dashboard prototype',
        'Plotly and Chart.js visualizations for query results',
        'Flask API work during the Tinos internship',
      ],
    },
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    stage: 'STAGE 01',
    tag: 'Foundational Studies',
    title: 'Higher Secondary — Science Stream',
    organization: 'MSM HSS Kallingalparamba',
    period: 'June 2022 – March 2024',
    location: 'Malappuram, Kerala, India',
    summary:
      'Built strong analytical and quantitative fundamentals across Physics, Chemistry, Mathematics, and Biology — developing the mathematical intuition behind machine learning and algorithmic problem-solving.',
    highlights: [
      'Core quantitative training in Mathematics & analytical reasoning',
      'Developed structured scientific experimentation habits',
      'Sparked deep interest in software engineering and intelligent systems',
    ],
    ecosystem: ['Mathematics', 'Analytical Reasoning', 'Scientific Foundations'],
  },
  {
    stage: 'STAGE 02',
    tag: 'AI & Data Foundations',
    title: 'Diploma in Artificial Intelligence & Data Science',
    organization: 'Learn Logic AI',
    period: 'June 2024 – May 2025',
    location: 'Malappuram, Kerala, India',
    summary:
      'Hands-on study in Python, machine learning, exploratory data analysis, SQL databases, and business intelligence.',
    highlights: [
      'Practiced EDA, feature engineering and model evaluation',
      'Built supervised ML ensembles, CNNs, SQL schemas, and Power BI dashboards',
      'Earned Analytics Vidhya certification in Decision Trees (April 2025)',
    ],
    ecosystem: ['Python', 'Machine Learning', 'Deep Learning', 'Pandas', 'NumPy', 'SQL', 'Power BI'],
  },
  {
    stage: 'STAGE 03',
    tag: 'Computer Vision & Deployment',
    title: 'Deep Learning & Flask Model Deployment',
    organization: 'Independent AI Engineering',
    period: '2025',
    location: 'Kerala, India',
    summary:
      'Explored computer vision models and web interfaces, including a team ResNet50 currency-classification project.',
    highlights: [
      'Implemented pretrained ResNet50 transfer learning with custom dense & dropout layers',
      'Worked with Flask interfaces for image classification',
      'Created interactive ML web apps using Flask, Gradio, HTML, and CSS',
    ],
    ecosystem: ['TensorFlow', 'Keras', 'ResNet50', 'OpenCV', 'Flask', 'Gradio'],
  },
  {
    stage: 'STAGE 04',
    tag: 'Industry Internship',
    title: 'AI/ML Intern/Trainee',
    organization: 'Tinos Software and Security Solutions LLP',
    period: '11 June 2025 – 10 April 2026',
    location: 'Kochi, Kerala, India',
    summary:
      'Contributed to a voice-driven analytics dashboard, including Flask API work and data visualizations.',
    highlights: [
      'Worked on Flask APIs for voice-driven data queries',
      'Worked with Plotly and Chart.js dashboard visualizations',
      'Accelerated rapid prototyping and delivery with modern AI-assisted development workflows',
    ],
    ecosystem: ['Flask', 'spaCy', 'Plotly', 'Chart.js', 'REST APIs', 'NLP', 'AI Workflows'],
  },
  {
    stage: 'STAGE 05',
    tag: 'Full-Stack & Applied AI',
    title: 'EVOQUE, Voice GenAI & Security Engineering',
    organization: 'Full-Stack & AI Product Builds',
    period: '2026',
    location: 'Remote / Kerala, India',
    summary:
      'Built EVOQUE with Next.js, Django REST Framework and PostgreSQL, alongside prototypes exploring voice AI and email classification.',
    highlights: [
      'Shipped EVOQUE with product variants, stock-safe COD checkout, Email OTP & 3-tier RBAC',
      'Combined Whisper, Gemini API and browser speech playback in a voice AI prototype',
      'Built an email classification dashboard with scikit-learn and Flask-SocketIO',
    ],
    ecosystem: ['Next.js', 'TypeScript', 'Django REST', 'PostgreSQL', 'Whisper', 'Gemini API', 'SocketIO'],
  },
  {
    stage: 'STAGE 06',
    tag: 'Current Frontier',
    title: 'BCA & Modern AI-Native Engineering',
    organization: 'BCA studies · AI coursework',
    period: 'Present (Pursuing)',
    location: 'India / Global',
    summary:
      'Pursuing a Bachelor of Computer Applications (BCA) while continuing to build software and study AI workflows.',
    highlights: [
      'Continuing BCA studies to deepen computer science fundamentals',
      'Completed One Million Prompters — Prompt Engineering for AI Systems (Dubai Future Foundation)',
      'Building rapid, resilient AI-integrated full-stack apps using Cursor, Claude & Antigravity',
    ],
    ecosystem: ['BCA CS', 'Prompt Engineering', 'Next.js', 'Django', 'Cursor', 'Claude', 'Antigravity'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'One Million Prompters — Prompt Engineering for AI Systems',
    issuer: 'Dubai Centre for AI & Dubai Future Foundation',
    year: '2026',
    badge: 'AI SYSTEMS',
  },
  {
    title: 'AI/ML Developer Internship — Voice-to-Insights Analytics',
    issuer: 'Tinos Software and Security Solutions, Kochi',
    year: '2025–26',
    badge: 'INDUSTRY',
  },
  {
    title: 'Diploma in Artificial Intelligence & Data Science',
    issuer: 'Learn Logic AI, Malappuram',
    year: '2025',
    badge: 'DIPLOMA',
  },
  {
    title: 'Getting Started with Decision Trees',
    issuer: 'Analytics Vidhya',
    year: '2025',
    badge: 'CERTIFIED',
    credentialId: '4xsdjjodwd',
  },
];

export const TECH_CONSTELLATION: TechNode[] = [
  // Frontend Engineering
  {
    id: 'nextjs',
    name: 'Next.js',
    short: 'NX',
    category: 'FRONTEND ENGINEERING',
    color: '#ffffff',
    role: 'React framework for storefronts and dashboards',
    usedIn: 'EVOQUE E-Commerce Platform',
    x: 24,
    y: 22,
    delay: 0,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    short: 'TS',
    category: 'FRONTEND ENGINEERING',
    color: '#3178C6',
    role: 'End-to-end strict type safety for scalable UI & API contracts',
    usedIn: 'EVOQUE & Portfolio Architecture',
    x: 42,
    y: 16,
    delay: 0.6,
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    short: 'TW',
    category: 'FRONTEND ENGINEERING',
    color: '#38BDF8',
    role: 'Precision utility-first design systems & responsive dark UI',
    usedIn: 'EVOQUE Storefront & Admin Suite',
    x: 60,
    y: 20,
    delay: 1.2,
  },
  {
    id: 'plotly',
    name: 'Plotly & Chart.js',
    short: 'PL',
    category: 'FRONTEND ENGINEERING',
    color: '#6366F1',
    role: 'Interactive business intelligence & voice-driven data visualizations',
    usedIn: 'Voice-to-Insights Dashboard (Tinos)',
    x: 78,
    y: 24,
    delay: 1.8,
  },
  // Backend & Database
  {
    id: 'python',
    name: 'Python',
    short: 'PY',
    category: 'BACKEND & DATABASE',
    color: '#FACC15',
    role: 'Primary engineering language for AI/ML, NLP & backend APIs',
    usedIn: 'All AI, ML, Flask & Django Systems',
    x: 15,
    y: 44,
    delay: 0.3,
  },
  {
    id: 'django',
    name: 'Django REST',
    short: 'DJ',
    category: 'BACKEND & DATABASE',
    color: '#10B981',
    role: 'Secure REST APIs, ORM modeling, Email OTP & multi-role RBAC',
    usedIn: 'EVOQUE Backend Engine',
    x: 33,
    y: 42,
    delay: 0.9,
  },
  {
    id: 'flask',
    name: 'Flask & SocketIO',
    short: 'FL',
    category: 'BACKEND & DATABASE',
    color: '#E2E8F0',
    role: 'Lightweight ML inference APIs & real-time WebSocket streaming',
    usedIn: 'Phishing Detector, Currency CNN, Voice BI',
    x: 52,
    y: 38,
    delay: 1.5,
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    short: 'PG',
    category: 'BACKEND & DATABASE',
    color: '#60A5FA',
    role: 'ACID-compliant relational storage for stock-safe order pipelines',
    usedIn: 'EVOQUE Commerce Database',
    x: 70,
    y: 44,
    delay: 2.1,
  },
  {
    id: 'mysql',
    name: 'MySQL & SQL',
    short: 'SQL',
    category: 'BACKEND & DATABASE',
    color: '#38BDF8',
    role: 'Structured relational querying, analytics & database schema design',
    usedIn: 'Data Science & Analytics Pipelines',
    x: 86,
    y: 42,
    delay: 2.4,
  },
  // AI / ML & NLP
  {
    id: 'gemini',
    name: 'Google Gemini API',
    short: 'GM',
    category: 'AI / ML & NLP',
    color: '#22D3EE',
    role: 'Context-aware LLM reasoning with rolling conversation continuity',
    usedIn: 'Multilingual Generative AI Voice Assistant',
    x: 20,
    y: 66,
    delay: 0.4,
  },
  {
    id: 'whisper',
    name: 'OpenAI Whisper',
    short: 'WH',
    category: 'AI / ML & NLP',
    color: '#A78BFA',
    role: 'High-accuracy multilingual Speech-to-Text with auto language detection',
    usedIn: 'Multilingual Generative AI Voice Assistant',
    x: 38,
    y: 64,
    delay: 1.1,
  },
  {
    id: 'tensorflow',
    name: 'TensorFlow / Keras',
    short: 'TF',
    category: 'AI / ML & NLP',
    color: '#FB923C',
    role: 'Deep learning & pretrained ResNet50 CNN transfer learning',
    usedIn: 'Fake Currency Detection CNN',
    x: 56,
    y: 62,
    delay: 1.7,
  },
  {
    id: 'sklearn',
    name: 'scikit-learn',
    short: 'SK',
    category: 'AI / ML & NLP',
    color: '#F59E0B',
    role: 'TF-IDF vectorization and scikit-learn classification',
    usedIn: 'AI Gmail Phishing Detector',
    x: 74,
    y: 66,
    delay: 2.2,
  },
  {
    id: 'spacy',
    name: 'spaCy NLP',
    short: 'SP',
    category: 'AI / ML & NLP',
    color: '#06B6D4',
    role: 'Natural language parsing converting voice queries to data queries',
    usedIn: 'Voice-to-Insights Dashboard (Tinos)',
    x: 88,
    y: 64,
    delay: 0.8,
  },
  {
    id: 'opencv',
    name: 'OpenCV & Pandas',
    short: 'CV',
    category: 'AI / ML & NLP',
    color: '#34D399',
    role: 'Image preprocessing, NumPy matrix pipelines & exploratory analysis',
    usedIn: 'Currency CNN & Data Science Projects',
    x: 11,
    y: 26,
    delay: 1.4,
  },
  // Tools & AI Workflow
  {
    id: 'git',
    name: 'Git & GitHub',
    short: 'GH',
    category: 'TOOLS & AI WORKFLOW',
    color: '#F97316',
    role: 'Version control, branching workflows & open-source portfolio hosting',
    usedIn: 'Full-stack and AI projects',
    x: 27,
    y: 84,
    delay: 0.7,
  },
  {
    id: 'powerbi',
    name: 'Power BI & Excel',
    short: 'BI',
    category: 'TOOLS & AI WORKFLOW',
    color: '#EAB308',
    role: 'Executive KPI dashboards, data modeling & visual storytelling',
    usedIn: 'Analytics & BI Reporting',
    x: 45,
    y: 83,
    delay: 1.3,
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    short: 'AG',
    category: 'TOOLS & AI WORKFLOW',
    color: '#22D3EE',
    role: 'Agentic AI development environment for rapid full-stack shipping',
    usedIn: 'Vibe Coding & Rapid Prototyping',
    x: 63,
    y: 84,
    delay: 1.9,
  },
  {
    id: 'cursor',
    name: 'Cursor & Claude',
    short: 'AI',
    category: 'TOOLS & AI WORKFLOW',
    color: '#C084FC',
    role: 'AI-assisted architectural iteration, debugging & code generation',
    usedIn: 'Full-Stack & AI Product Workflows',
    x: 80,
    y: 82,
    delay: 2.5,
  },
];
