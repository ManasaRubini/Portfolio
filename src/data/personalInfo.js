import portraitImage from '../assets/images/manasa-portrait.jpg';

export const personalInfo = {
  monogram: 'MR',
  brand: 'Manasa Rubini',
  name: 'Manasa Rubini G M K',
  firstName: 'Manasa Rubini',
  lastName: 'G M K',
  displayName: 'Manasa Rubini G M K',
  title: 'AI & Data Science Undergraduate',
  secondaryTitle: 'Building Intelligent Solutions',
  tagline: 'Turning Ideas into Intelligent Solutions.',
  heroSupportingText:
    'Exploring artificial intelligence, building practical applications, and creating technology that addresses real-world challenges.',
  location: 'Kanyakumari, Tamil Nadu, India',
  locationShort: 'Kanyakumari, Tamil Nadu',
  email: 'manasarubini06@gmail.com',
  phone: '+91 8300890882',
  phoneHref: 'tel:+918300890882',
  linkedin: 'https://www.linkedin.com/in/manasa-rubini-g-m-k',
  github: 'https://github.com/ManasaRubini',

  // Uploaded professional portrait (set to null to switch to an abstract initial card)
  portrait: portraitImage,
  portraitAlt: 'Portrait of Manasa Rubini G M K, AI & Data Science Undergraduate',

  // Place your PDF at public/resume/Manasa_Rubini_Resume.pdf (or update this path)
  resumeUrl: '/resume/Manasa_Rubini_Resume.pdf',
  resumeFileName: 'Manasa_Rubini_GMK_Resume.pdf',

  // Direct form-to-email endpoint (defaults to FormSubmit.co delivering directly to your inbox;
  // override with VITE_FORMSPREE_ENDPOINT in Vercel/Netlify env vars if using Formspree instead)
  contactFormEndpoint:
    import.meta.env.VITE_FORMSPREE_ENDPOINT ||
    'https://formsubmit.co/ajax/manasarubini06@gmail.com',

  heroBadge: {
    label: '1st Place | DevFusion 3.0 | IIT Bombay',
    href: '#achievements',
  },

  about: {
    sectionTitle: 'Beyond the Code',
    paragraphs: [
      "I'm Manasa Rubini G M K, an Artificial Intelligence and Data Science undergraduate passionate about building practical AI-powered applications. My interests span machine learning, deep learning, computer vision, generative AI, and backend development.",
      'I have hands-on knowledge of programming, data structures, machine learning, and deep learning, along with experience developing AI-based applications, computer vision systems, and backend services using Python, Java, and SQL.',
      'I enjoy exploring how intelligent technologies and data-driven approaches can address real-world challenges and create meaningful, accessible digital experiences.',
    ],
    philosophy:
      'I am a curious AI and Data Science developer who enjoys building meaningful solutions.',
    highlights: [
      {
        title: 'Artificial Intelligence',
        description:
          'Exploring generative AI, conversational assistants, NLP, RAG, and agentic workflows grounded in real utility.',
        icon: 'BrainCircuit',
      },
      {
        title: 'Machine Learning',
        description:
          'Applying supervised and unsupervised learning, neural networks, and careful model evaluation to structured problems.',
        icon: 'Layers',
      },
      {
        title: 'Computer Vision',
        description:
          'Working with OpenCV and sequence modeling concepts to build accessible, perception-driven applications.',
        icon: 'ScanEye',
      },
      {
        title: 'Backend Development',
        description:
          'Designing clean REST APIs and relational database systems with Python, FastAPI, Flask, SQLite, MySQL, and PostgreSQL.',
        icon: 'Server',
      },
    ],
  },
};

// Keep empty until verified internship/work experience is completed and confirmed.
// Note: The internship offer from DevFusion 3.0 is accurately listed in achievements.js.
export const verifiedExperience = [];
