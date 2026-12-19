
import { FaCss3Alt } from 'react-icons/fa6';

import {
  RiOpenaiFill,
  RiLockPasswordLine,
  RiRobot2Line,
  RiFlashlightLine,
} from 'react-icons/ri';

import {
  SiAnaconda,
  SiBootstrap,
  SiC,
  SiCplusplus,
  SiDribbble,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiFlask,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiGreensock,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiJsonwebtokens,
  SiJupyter,
  SiLangchain,
  SiLottiefiles,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiNodemon,
  SiNpm,
  SiNumpy,
  SiOpenrouter,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiReacthookform,
  SiReactrouter,
  SiRedux,
  SiRender,
  SiScikitlearn,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from 'react-icons/si';

import { VscVscode, VscJson } from 'react-icons/vsc';

import {
  CanvaLogo,
  GoogleAIStudioLogo,
  PlaywrightLogo,
  PythonLogo,
} from '../sections/Skills/brandLogos';

import type { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Languages',
    description:
      'Core systems, scripting, and strongly typed programming languages.',
    skills: [
      { name: 'C', logo: SiC, color: '#00599C' },
      { name: 'C++', logo: SiCplusplus, color: '#00599C' },
      {
        name: 'Python',
        logo: PythonLogo,
        color: '#3776AB',
        isMultiColor: true,
      },
      {
        name: 'JavaScript',
        logo: SiJavascript,
        color: '#F7DF1E',
        logoBacking: '#111111',
      },
      { name: 'TypeScript', logo: SiTypescript, color: '#3178C6' },
    ],
  },

  {
    id: 'frontend',
    index: '02',
    title: 'Frontend Development',
    description:
      'Modern UI frameworks, state management, forms, styling, and motion.',
    skills: [
      { name: 'HTML5', logo: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', logo: FaCss3Alt, color: '#1572B6' },
      { name: 'React', logo: SiReact, color: '#087EA4' },
      { name: 'Redux', logo: SiRedux, color: '#764ABC' },
      { name: 'React Router', logo: SiReactrouter, color: '#CA4245' },
      { name: 'React Hook Form', logo: SiReacthookform, color: '#EC5990' },
      { name: 'Tailwind CSS', logo: SiTailwindcss, color: '#06B6D4' },
      { name: 'Bootstrap', logo: SiBootstrap, color: '#7952B3' },
      { name: 'Vite', logo: SiVite, color: '#646CFF' },
      { name: 'GSAP', logo: SiGreensock, color: '#0AE448' },
    ],
  },

  {
    id: 'backend',
    index: '03',
    title: 'Backend Development',
    description:
      'Server-side runtimes, REST APIs, real-time sockets, and authentication.',
    skills: [
      { name: 'Node.js', logo: SiNodedotjs, color: '#339933' },
      { name: 'Express.js', logo: SiExpress, color: '#000000' },
      { name: 'REST API', logo: VscJson, color: '#009688' },
      { name: 'FastAPI', logo: SiFastapi, color: '#009688' },
      { name: 'Flask', logo: SiFlask, color: '#000000' },
      { name: 'Socket.io', logo: SiSocketdotio, color: '#010101' },
      { name: 'JWT', logo: SiJsonwebtokens, color: '#000000' },
      { name: 'bcrypt', logo: RiLockPasswordLine, color: '#00599C' },
      { name: 'Nodemon', logo: SiNodemon, color: '#76D04B' },
    ],
  },

  {
    id: 'databases',
    index: '04',
    title: 'Databases & Services',
    description:
      'Document stores, relational databases, and managed backend services.',
    skills: [
      { name: 'MongoDB', logo: SiMongodb, color: '#47A248' },
      { name: 'MySQL', logo: SiMysql, color: '#4479A1' },
      { name: 'PostgreSQL', logo: SiPostgresql, color: '#4169E1' },
      { name: 'Firebase', logo: SiFirebase, color: '#DD2C00' },
    ],
  },

  {
    id: 'ai',
    index: '05',
    title: 'AI & Generative AI',
    description:
      'Foundation model APIs, orchestration frameworks, and AI developer studios.',
    skills: [
      { name: 'OpenAI', logo: RiOpenaiFill, color: '#000000' },
      { name: 'Google Gemini', logo: SiGooglegemini, color: '#4796E3' },
      { name: 'OpenRouter', logo: SiOpenrouter, color: '#6467F2' },
      { name: 'LangChain', logo: SiLangchain, color: '#1C3C3C' },
      {
        name: 'Hugging Face',
        logo: SiHuggingface,
        color: '#FFD21E',
        needsContrastShadow: true,
      },
      {
        name: 'Google AI Studio',
        logo: GoogleAIStudioLogo,
        color: '#4285F4',
      },
    ],
  },

  {
    id: 'ml',
    index: '06',
    title: 'Data Science & ML',
    description:
      'Numerical computing, data analysis, machine learning, and notebook tooling.',
    skills: [
      { name: 'NumPy', logo: SiNumpy, color: '#013243' },
      { name: 'Pandas', logo: SiPandas, color: '#150458' },
      { name: 'Scikit-learn', logo: SiScikitlearn, color: '#F7931E' },
      { name: 'Anaconda', logo: SiAnaconda, color: '#44A833' },
      { name: 'Jupyter', logo: SiJupyter, color: '#F37626' },
    ],
  },

  {
    id: 'testing',
    index: '07',
    title: 'Testing & Automation',
    description:
      'API inspection workflows and automated end-to-end browser testing.',
    skills: [
      { name: 'Postman', logo: SiPostman, color: '#FF6C37' },
      {
        name: 'Playwright',
        logo: PlaywrightLogo,
        color: '#2EAD33',
        isMultiColor: true,
      },
    ],
  },

  {
    id: 'cloud',
    index: '08',
    title: 'Cloud & Deployment',
    description:
      'Modern hosting platforms for fast builds and reliable web deployments.',
    skills: [
      { name: 'Vercel', logo: SiVercel, color: '#000000' },
      { name: 'Render', logo: SiRender, color: '#000000' },
    ],
  },

  {
    id: 'tools',
    index: '09',
    title: 'Developer Tools & Design',
    description:
      'Version control, editors, package tooling, motion assets, and design platforms.',
    skills: [
      { name: 'Git', logo: SiGit, color: '#F05032' },
      { name: 'GitHub', logo: SiGithub, color: '#181717' },
      { name: 'VS Code', logo: VscVscode, color: '#007ACC' },
      { name: 'NPM', logo: SiNpm, color: '#CB3837' },
      { name: 'LottieFiles', logo: SiLottiefiles, color: '#00DDB3' },
      {
        name: 'Canva',
        logo: CanvaLogo,
        color: '#00C4CC',
        isMultiColor: true,
      },
      { name: 'Dribbble', logo: SiDribbble, color: '#EA4C89' },
    ],
  },

  {
    id: 'ai-tools',
    index: '10',
    title: 'AI Tools',
    description:
      'AI-powered coding assistants, conversational AI platforms, and LLM tools.',
    skills: [
      { name: 'Google Antigravity', logo: VscVscode, color: '#4285F4' },
      { name: 'ChatGPT', logo: RiOpenaiFill, color: '#10A37F' },
      { name: 'Google Gemini', logo: SiGooglegemini, color: '#4796E3' },
      { name: 'Claude', logo: RiRobot2Line, color: '#D97757' },
      { name: 'Groq LLM', logo: RiFlashlightLine, color: '#F55036' },
    ],
  },
];
