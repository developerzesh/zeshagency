export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  year: string;
  client: string;
  overview: string;
  challenge: string;
  solution: string;
  results: string[];
  images: string[];
  tags: string[];
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: '1',
    title: 'Meridian',
    category: 'Brand Identity',
    year: '2024',
    client: 'Meridian Hospitality Group',
    overview:
      'A complete brand overhaul for a luxury hospitality group spanning 12 properties worldwide.',
    challenge:
      'Meridian had grown through acquisitions, resulting in 12 distinct brand identities that confused guests and diluted their luxury positioning.',
    solution:
      "We developed a flexible brand system with a core identity that adapts to each property's locale. Clean lines, generous whitespace, and a restrained palette.",
    results: [
      'Brand recognition +280%',
      'Booking conversion +45%',
      'Guest satisfaction +32%',
      '3 industry design awards',
    ],
    images: [
      '/images/project-meridian.jpg',
      '/images/service-brand.jpg',
      '/images/about-office.jpg',
    ],
    tags: ['Brand Strategy', 'Visual Identity', 'Digital Design', 'Art Direction'],
  },
  {
    id: '2',
    title: 'Vertex Labs',
    category: 'Digital Product',
    year: '2024',
    client: 'Vertex Labs Inc.',
    overview:
      'A ground-up redesign of a SaaS analytics platform that drove 340% increase in user engagement.',
    challenge:
      'The interface was built by engineers for engineers, with a steep learning curve that drove 60% of trial users to churn.',
    solution:
      'We redesigned around progressive disclosure — surface simplicity with depth on demand.',
    results: [
      'User engagement +340%',
      'Trial-to-paid +180%',
      'Support tickets -65%',
      'NPS 12 to 72',
    ],
    images: [
      '/images/project-vertex.jpg',
      '/images/service-dev.jpg',
      '/images/service-design.jpg',
    ],
    tags: ['Product Design', 'UX Strategy', 'Design System', 'Prototyping'],
  },
  {
    id: '3',
    title: 'Aether',
    category: 'Web Experience',
    year: '2023',
    client: 'Aether Audio',
    overview:
      'An immersive WebGL experience for a premium audio brand that won 3 Awwwards.',
    challenge:
      "Aether needed a digital experience that matched their flagship headphone's premium positioning.",
    solution:
      'A fully immersive 3D experience with audio-reactive particles and scroll-driven animations.',
    results: [
      '3 Awwwards',
      'Launch sales +400%',
      'Avg. session 4.2 min',
      '15+ design publications',
    ],
    images: [
      '/images/project-aether.jpg',
      '/images/service-motion.jpg',
      '/images/about-office.jpg',
    ],
    tags: ['WebGL', 'Creative Development', '3D Design', 'Interaction Design'],
  },
  {
    id: '4',
    title: 'Prism',
    category: 'Creative Direction',
    year: '2023',
    client: 'Prism Technologies',
    overview:
      'A multi-channel launch campaign that generated 2M+ impressions in 48 hours.',
    challenge:
      'Prism was entering a crowded market with a genuinely different but hard-to-explain product.',
    solution:
      'A campaign around "seeing differently" using prismatic visual effects across all touchpoints.',
    results: [
      '2M+ impressions / 48hrs',
      '45% brand awareness',
      '50K waitlist signups',
      '200+ influencer shares',
    ],
    images: [
      '/images/project-prism.jpg',
      '/images/service-creative.jpg',
      '/images/about-office.jpg',
    ],
    tags: ['Campaign Strategy', 'Creative Direction', 'Visual Identity', 'Content Creation'],
  },
];
