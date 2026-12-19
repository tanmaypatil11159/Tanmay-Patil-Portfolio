import interviewAiImg from '../assets/project-interview-ai.jpg';
import chatAppImg from '../assets/project-chat-app.jpg';
import greenCartImg from '../assets/project-greencart.jpg';
import pulzionImg from '../assets/project-pulzion26.png';
import type { Project } from '../types';

/**
 * Featured projects.
 * Concept preview visuals in src/assets/ can be swapped with live screenshots anytime.
 */
export const projects: Project[] = [
  {
    id: 'interview-ai',
    index: '01',
    title: 'InterviewAI',
    subtitle: 'AI-Powered Interview Platform',
    category: 'Full-Stack / GenAI',
    description:
      'An AI-powered platform that helps candidates practice interviews through dynamically generated questions, resume analysis, voice interviews, and AI-generated feedback.',
    longDescription:
      'InterviewAI brings resume-aware question generation, voice-driven mock interviews, and structured AI feedback into a unified dark-mode preparation workspace designed for software engineering candidates.',
    highlights: [
      'Dynamic technical and behavioral question generation tailored to candidate context.',
      'Resume analysis workflow to surface relevant discussion topics.',
      'Interactive voice interview experience with audio capture and structured playback cues.',
      'AI-generated feedback summaries to help candidates iterate on clarity and depth.',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'GenAI APIs'],
    image: interviewAiImg,
    imageAlt: 'Concept interface preview for InterviewAI showing voice waveform analysis and structured feedback cards',
    isImageIllustrative: true,
    github: {
      url: 'https://github.com/tanmaypatil11159/AI-Interview-Platform',
      isPlaceholder: false,
      label: 'GitHub',
    },
    liveDemo: {
      url: 'https://ai-interview-platform-pkbe.vercel.app/',
      isPlaceholder: false,
      label: 'Live Demo',
    },
    featured: true,
  },
  {
    id: 'realtime-chat-app',
    index: '02',
    title: 'ChatterBox',
    subtitle: 'Real-Time Chat Application',
    category: 'Full-Stack / Real-Time',
    description:
      'A real-time communication application featuring instant messaging, authentication, and persistent conversations.',
    longDescription:
      'Built on event-driven WebSocket architecture with Socket.io, ChatterBox supports low-latency message delivery, user authentication, and durable conversation storage backed by MongoDB.',
    highlights: [
      'Instant bi-directional messaging powered by Socket.io.',
      'User authentication and session handling for secure conversations.',
      'Persistent message history and conversation retrieval via MongoDB.',
      'Responsive messaging interface designed for desktop and mobile viewports.',
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
    image: chatAppImg,
    imageAlt: 'Concept interface preview for ChatterBox Real-Time Chat Application with sidebar presence indicators and message stream',
    isImageIllustrative: true,
    github: {
      url: 'https://github.com/tanmaypatil11159/chatterbox_pbl',
      isPlaceholder: false,
      label: 'GitHub',
    },
    liveDemo: {
      url: 'https://chatterbox-pbl-2.vercel.app/',
      isPlaceholder: false,
      label: 'Live Demo',
    },
    featured: true,
  },
  {
    id: 'greencart',
    index: '03',
    title: 'GreenCart',
    subtitle: 'E-Commerce Platform',
    category: 'Full-Stack / Commerce',
    description:
      'A full-stack e-commerce application with product browsing, shopping cart functionality, and backend integration.',
    longDescription:
      'GreenCart pairs a refined storefront browsing experience with persistent cart management and RESTful backend APIs, delivering a clean end-to-end full-stack commerce flow.',
    highlights: [
      'Structured product catalog with clean browsing and item details.',
      'Shopping cart state synchronized with backend persistence.',
      'REST API integration with Express and MongoDB data models.',
      'Mobile-friendly editorial storefront layout focused on clarity.',
    ],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: greenCartImg,
    imageAlt: 'Concept interface preview for GreenCart e-commerce platform displaying product grid and cart drawer',
    isImageIllustrative: true,
    github: {
      url: 'https://github.com/tanmaypatil11159/GreenCart',
      isPlaceholder: false,
      label: 'GitHub',
    },
    liveDemo: {
      url: 'https://green-cart-theta-one.vercel.app/',
      isPlaceholder: false,
      label: 'Live Demo',
    },
    featured: true,
  },

{
  id: 'pulzion-26-ems',
  index: '04',
  title: "Pulzion'26",
  subtitle: 'Event Management System — Frontend',
  category: 'Collaborative / Frontend Development',
  description:
    "A collaborative frontend development project for Pulzion'26, building the Event Management System (EMS) with a focus on responsive interfaces, reusable components, and engaging user experiences.",
  longDescription:
    "Worked as the Tech Lead for EMS Frontend, collaborating with the development team to build a responsive and animated Event Management System for Pulzion'26. Focused on frontend architecture, component reusability, UI development, and smooth user interactions.",
  highlights: [
    'Led frontend development and coordinated collaborative development workflows.',
    'Built responsive React-based user interfaces.',
    'Maintained clean and reusable component architecture.',
    'Implemented engaging UI animations and smooth interactions using GSAP.',
    'Collaborated with team members to deliver a consistent user experience.',
  ],
  technologies: [
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'GSAP',
  ],
  image: pulzionImg,
  imageAlt:
    "Pulzion'26 Event Management System frontend project preview",
  isImageIllustrative: true,
  github: {
    url: 'https://github.com/tanmaypatil11159/Pulzion26-Frontend',
    isPlaceholder: false,
    label: 'GitHub',
  },
  liveDemo: {
    url: 'https://pulzion.pictacm.in/',
    isPlaceholder: false,
    label: 'Live Demo',
  },
  featured: true,
},

];
