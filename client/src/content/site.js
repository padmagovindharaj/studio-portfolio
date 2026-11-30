// Studio copy that is not stored in the database. Edit here to change wording site-wide.

export const STUDIO = {
  name: 'Your Studio', // PLACEHOLDER: replace with the studio name
  tagline: 'Building digital experiences. Creating business value.',
  email: 'hello@yourstudio.in', // PLACEHOLDER
  phone: '+91 90000 00000', // PLACEHOLDER
  socials: [
    { label: 'LinkedIn', href: '#' },
    { label: 'GitHub', href: '#' },
    { label: 'Instagram', href: '#' },
  ],
};

export const NAV = [
  { key: 'home', label: 'Home', to: '/' },
  { key: 'projects', label: 'Projects', to: '/#work' },
  { key: 'about', label: 'About', to: '/#about' },
];

export const HERO = {
  chip: 'Digital product studio · India',
  intro:
    'We are a modern software development studio specializing in website development, custom web applications and digital product engineering. Combining thoughtful design with reliable technology, we turn ideas into digital experiences that are functional, scalable and built for real-world business needs.',
  doing: ['Web Development', 'UI/UX Design', 'Custom Applications', 'E-commerce Solutions', 'Cloud & Deployment'],
};

export const MARQUEE = ['React', 'Angular', 'Java', 'Spring Boot', 'Node.js', 'Python', 'SQL', 'AWS', 'Figma', 'WooCommerce'];

export const ABOUT = {
  story: [
    {
      lead: 'We are an independent software development studio formed by a team of experienced developers',
      text: ' with expertise in frontend development, backend engineering, database management, cloud technologies and UI/UX design.',
    },
    {
      text: 'Our goal is to help startups, entrepreneurs and established businesses transform their ideas into reliable, scalable and user-friendly digital products. You work directly with the people who design and write the code.',
    },
  ],
  teams: [
    { code: '<frontend/>', title: 'Frontend & UI/UX', text: 'React, Angular and Figma: interfaces that are clear, fast and easy to use.' },
    { code: '<backend/>', title: 'Backend & data', text: 'Java, Spring Boot, Node.js, Python and SQL: the logic and data that keep products running.' },
    { code: '<cloud/>', title: 'Cloud & support', text: 'AWS deployment, updates and technical support after launch.' },
  ],
  vision: 'To become a trusted digital technology partner for businesses by delivering innovative, reliable and scalable software solutions.',
  mission: [
    'Turn business ideas into practical digital products.',
    'Deliver high-quality and user-friendly applications.',
    'Build scalable and maintainable software.',
    'Establish long-term relationships with clients.',
  ],
};

export const TESTIMONIALS = [
  { quote: 'Ask the Rudho founder for two lines on the new store: what changed after launch, and what working with you was like.', name: 'Founder', role: 'Rudho · rudho.in', tied: true },
  { quote: 'Once the expense tracker has users, add a line from one of them about what it helps them do.', name: 'User', role: 'Expense tracker', tied: true },
  { quote: 'A third testimonial goes here. Even one line about how easy you were to work with builds trust.', name: 'Client name', role: 'Company', tied: false },
];

export const CONTACT_CHANNELS = [
  { label: 'Email', value: STUDIO.email, href: `mailto:${STUDIO.email}` },
  { label: 'WhatsApp', value: STUDIO.phone, href: `https://wa.me/${STUDIO.phone.replace(/\D/g, '')}` },
  { label: 'Video call', value: 'Free discovery call' },
  { label: 'Reply time', value: 'Within 24 hours' },
];

export const FAQ = [
  { q: 'What kind of projects do you take on?', a: 'Websites, custom web applications, e-commerce stores, UI/UX design, and cloud deployment and maintenance.' },
  { q: 'Who will I work with?', a: 'Directly with the team that designs and builds your product. No account managers in between.' },
  { q: 'Do I own the code and accounts?', a: 'Yes. Your code, domain, hosting and every account are yours from day one.' },
  { q: 'How long does a project take?', a: 'It depends on the scope. After the free discovery call we share a clear plan and timeline before any work starts.' },
];
