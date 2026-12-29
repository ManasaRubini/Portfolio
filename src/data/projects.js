/**
 * Portfolio Projects Data
 *
 * To add a screenshot: place your image inside public/projects/ and set screenshot: '/projects/your-file.png'.
 * To add repository or live links: set githubUrl / liveUrl to valid URLs.
 * Leave null to hide unavailable links or display clearly marked visual placeholders.
 */

export const projects = [
  {
    id: 'localpulse',
    slug: 'localpulse',
    name: 'LocalPulse',
    tagline: 'Hyperlocal civic engagement & AI-assisted public service discovery',
    category: 'Civic Technology | AI | Full-Stack Development',
    filterTags: ['AI', 'Full-Stack', 'Civic Tech'],
    status: 'Developed',
    achievement: '1st Place, DevFusion 3.0 (IIT Bombay)',
    featured: true,
    accent: '#8B5CF6',
    techStack: ['Flutter', 'FastAPI', 'Google Gemini API', 'OpenStreetMap APIs'],
    shortDescription:
      'A hyperlocal civic engagement platform for issue reporting, complaint tracking, community events, and nearby essential service discovery with a Gemini-powered conversational AI assistant.',
    overview:
      'Developed a hyperlocal civic engagement platform for issue reporting, complaint tracking, community events, and nearby essential service discovery. Integrated a Gemini-powered conversational AI assistant with contextual civic information and implemented location-based service discovery using OpenStreetMap APIs.',
    problemStatement:
      'Residents often lack a single, accessible channel to report local civic issues, follow complaint status, discover neighborhood events, and locate essential public services around them.',
    solutionSummary:
      'LocalPulse brings reporting, tracking, events, and location-aware service lookup into one cohesive mobile-first experience backed by FastAPI, enriched with OpenStreetMap APIs and a contextual Google Gemini conversational assistant.',
    features: [
      { title: 'Location-based civic issue reporting', state: 'implemented' },
      { title: 'Complaint tracking workflow', state: 'implemented' },
      { title: 'Community events discovery', state: 'implemented' },
      { title: 'Nearby essential service discovery', state: 'implemented' },
      { title: 'AI-powered civic assistant (Gemini API)', state: 'implemented' },
      { title: 'OpenStreetMap APIs integration', state: 'implemented' },
    ],
    architectureOverview: [
      { layer: 'Client Layer', detail: 'Flutter cross-platform application for issue reporting, events, tracking, and chat interaction.' },
      { layer: 'Backend API Layer', detail: 'FastAPI services coordinating civic reports, tracking records, and contextual assistant requests.' },
      { layer: 'AI Layer', detail: 'Google Gemini API integrated as a conversational assistant grounded with civic context.' },
      { layer: 'Geospatial Layer', detail: 'OpenStreetMap APIs powering location-based discovery of nearby essential services.' },
    ],
    screenshot: null, // e.g. '/projects/localpulse-cover.png'
    githubUrl: null, // Add repository URL when public
    liveUrl: null, // Add live demo URL when deployed
  },
  {
    id: 'kaiora',
    slug: 'kaiora',
    name: 'Kaiora',
    tagline: 'AI-Powered Bidirectional Sign Language Communication Extension',
    category: 'AI | Accessibility | Computer Vision',
    filterTags: ['AI', 'Accessibility', 'Computer Vision'],
    status: 'In Development',
    achievement: null,
    featured: true,
    accent: '#A78BFA',
    techStack: ['Python', 'Flask', 'OpenCV', 'LSTM', 'MySQL'],
    shortDescription:
      'Developing a privacy-preserving Chrome extension to bridge communication between Indian Sign Language users and Tamil/English speakers during video calls, starting with authenticated two-way messaging infrastructure.',
    overview:
      'Developing a privacy-preserving Chrome extension to enable real-time communication between Indian Sign Language users and Tamil/English speakers during video calls. Currently building the authenticated two-way messaging infrastructure, while AI-based continuous sign recognition, multilingual translation, and speech processing are planned for future integration.',
    problemStatement:
      'Video calls rarely provide accessible, privacy-conscious bridges between Indian Sign Language (ISL) users and Tamil or English speaking participants, creating communication barriers in everyday digital interactions.',
    solutionSummary:
      'Kaiora is architected as a privacy-preserving browser extension paired with a Python/Flask and MySQL backend. The current milestone focuses on authenticated two-way messaging infrastructure. Continuous sign recognition (OpenCV & LSTM), multilingual translation, and speech processing are planned stages—not yet operational.',
    statusNotice:
      'Development transparency: Authenticated two-way messaging infrastructure is actively being built. Continuous sign recognition, multilingual translation, and speech processing are planned capabilities and are not yet fully operational.',
    features: [
      { title: 'Privacy-preserving browser extension foundation', state: 'in-progress' },
      { title: 'Authenticated two-way messaging infrastructure', state: 'in-progress' },
      { title: 'Video-call accessibility workflow', state: 'in-progress' },
      { title: 'Continuous Indian Sign Language recognition (OpenCV + LSTM)', state: 'planned' },
      { title: 'Multilingual translation (ISL / Tamil / English)', state: 'planned' },
      { title: 'Speech processing integration', state: 'planned' },
    ],
    architectureOverview: [
      { layer: 'Extension Client (Active)', detail: 'Privacy-preserving Chrome extension interface designed for video-call accessibility sessions.' },
      { layer: 'Messaging & Auth Backend (Active)', detail: 'Python and Flask services backed by MySQL for authenticated two-way messaging.' },
      { layer: 'Computer Vision Pipeline (Planned)', detail: 'OpenCV frame handling and LSTM sequence modeling for continuous sign recognition.' },
      { layer: 'Language & Speech Layer (Planned)', detail: 'Multilingual translation between ISL, Tamil, and English alongside speech processing.' },
    ],
    screenshot: null, // e.g. '/projects/kaiora-cover.png'
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'temple-billing-system',
    slug: 'temple-billing-system',
    name: 'Temple Billing & Receipt Management System',
    tagline: 'Digitized donation billing with automated receipts & structured transaction records',
    category: 'Backend Development | Database Systems',
    filterTags: ['Backend', 'Database'],
    status: 'Developed',
    achievement: null,
    featured: true,
    accent: '#C4B5FD',
    techStack: ['Python', 'FastAPI', 'SQLite'],
    shortDescription:
      'A web-based billing solution replacing manual temple donation receipt books with automated receipt generation, unique numbering, REST APIs, and organized SQLite transaction storage.',
    overview:
      'Developed a web-based billing solution to digitize temple donation collection. Replaced manual receipt handling with automated receipt generation and unique numbering. Implemented REST APIs and SQLite integration to maintain organized transaction records, simplify donation tracking, and reduce manual record-keeping.',
    problemStatement:
      'Manual paper-based receipt handling during temple donation collection is slow, error-prone, and difficult to organize or retrieve for routine donation tracking.',
    solutionSummary:
      'A streamlined FastAPI and SQLite web solution that automates receipt creation with unique sequential/structured numbering and stores transaction records cleanly via REST APIs.',
    features: [
      { title: 'Donation billing workflow', state: 'implemented' },
      { title: 'Automated receipt generation', state: 'implemented' },
      { title: 'Unique receipt numbering', state: 'implemented' },
      { title: 'REST API integration', state: 'implemented' },
      { title: 'Organized transaction management', state: 'implemented' },
      { title: 'SQLite relational database storage', state: 'implemented' },
    ],
    architectureOverview: [
      { layer: 'Web Interface', detail: 'Form-driven donation entry and receipt view designed to streamline billing tasks.' },
      { layer: 'REST API Service', detail: 'Python FastAPI backend handling billing entries, validation, and receipt generation.' },
      { layer: 'Persistence Layer', detail: 'SQLite database maintaining organized donation records and unique receipt identifiers.' },
    ],
    screenshot: null, // e.g. '/projects/temple-billing-cover.png'
    githubUrl: null,
    liveUrl: null,
  },
];

export const projectFilterCategories = ['All', 'AI', 'Full-Stack', 'Computer Vision', 'Accessibility', 'Backend', 'Database'];
