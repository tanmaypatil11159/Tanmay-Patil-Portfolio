import type { PersonalInfo } from '../types';

/**
 * Centralized personal branding and configuration.
 * Update email, resumeUrl, and VITE_FORMSPREE_ENDPOINT (in .env) before deploying.
 */
export const personalInfo: PersonalInfo = {
  name: 'Sharayu Patil',
  firstName: 'Sharayu',
  lastName: 'Patil',
  monogram: 'TP',
  greeting: "HELLO, I'M",
  heroRoleLine: 'Full-Stack Developer | UI/UX Enthusiast | Problem Solver',
  heroRoles: [
    'Full-Stack Developer',
    'UI/UX Enthusiast',
    'Problem Solver',
  ],
  introRoles: [
    'Full-Stack Developer',
    'UI/UX Enthusiast',
    'Problem Solver',
    'AI Enthusiast',
  ],
  heroDescription:
    'I build scalable web applications, explore AI-powered solutions, and enjoy solving challenging problems through code.',
  tagline:
    'Building digital experiences, solving complex problems, and turning ideas into reality.',
  roles: [
    'Software Engineer',
    'Full-Stack Developer',
    'C++ Programmer',
    'Problem Solver',
    'AI Enthusiast',
  ],
  goals: [
    'Scalable software systems',
    'Full-stack engineering',
    'AI-powered applications',
    'Algorithmic problem solving',
  ],
  education: {
    degree: 'B.E. in Computer Engineering',
    institution: 'Pune Institute of Computer Technology (PICT), Pune',
    shortInstitution: 'PICT, Pune',
    location: 'Pune, India',
    statusNote: 'Update graduation year & CGPA in src/data/personal.ts',
  },
  aboutHeading: 'Beyond the Code.',
  aboutParagraphs: [
    "I'm Tanmay Patil, a Computer Engineering student at Pune Institute of Computer Technology (PICT), Pune, working toward becoming a well-rounded Software Development Engineer.",
    'My work sits at the intersection of full-stack engineering, algorithmic thinking in C++, and modern AI-powered applications. I enjoy taking an idea from architecture and API design through to a responsive, thoughtfully crafted interface.',
    'Whether building real-time communication systems, exploring LLM workflows, or practicing data structures and algorithms, I focus on writing clean, maintainable code that solves real-world problems.',
  ],
  aboutHighlights: [
    { label: 'Focus', value: 'Full-Stack & Scalable Systems' },
    { label: 'Core Language', value: 'C++ / TypeScript / Python' },
    { label: 'Exploration', value: 'GenAI & LLM Applications' },
    { label: 'Mindset', value: 'DSA & Clean Architecture' },
  ],
  location: 'Pune, India',
  email: 'itanmaypatil@gmail.com',
  isEmailPlaceholder: false,
  // TODO: Place your PDF at public/resume/Tanmay_Patil_Resume.pdf and set isResumePlaceholder to false
  resumeUrl: '/resume/Tanmay_Patil_Resume.pdf',
  isResumePlaceholder: true,
  // Configure VITE_FORMSPREE_ENDPOINT in your .env file (e.g. https://formspree.io/f/xxxxxxx)
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT ?? '',
  footerCredit: 'Designed & Built by Tanmay Patil.',
};
