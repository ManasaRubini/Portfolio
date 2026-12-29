/**
 * Verified Achievements Data
 *
 * Add optional certificate/event image paths under public/certificates/ and set image: '/certificates/...'
 * Do not claim offers as completed internships.
 */

export const achievements = [
  {
    id: 'devfusion-iitb',
    title: '1st Place – DevFusion 3.0',
    organization: 'IIT Bombay',
    featured: true,
    accent: 'gold-violet',
    badge: 'Winner',
    description:
      'Secured first place for developing LocalPulse and received an internship offer.',
    projectLink: '/projects/localpulse',
    projectLinkLabel: 'View LocalPulse',
    image: null, // Optional: '/certificates/devfusion-3.jpg'
    imageAlt: 'DevFusion 3.0 winner certificate at IIT Bombay',
  },
  {
    id: 'srm-urban-mobility-2026',
    title: 'Finalist – Reimagining Urban Mobility & Daily Commute in India 2026',
    organization: 'SRM',
    featured: false,
    accent: 'violet',
    badge: 'Finalist',
    description:
      'Selected as a finalist for an urban mobility solution.',
    projectLink: null,
    projectLinkLabel: null,
    image: null, // Optional: '/certificates/srm-mobility-2026.jpg'
    imageAlt: 'Finalist recognition for Reimagining Urban Mobility & Daily Commute in India 2026',
  },
];
