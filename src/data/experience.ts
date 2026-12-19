
import type { ExperienceItem } from '../types';

/**
 * Experience and Leadership timeline entries.
 */
export const experiences: ExperienceItem[] = [
  {
    id: 'pulzion-25',
    index: '01',
    organization: "Pulzion'25",
    role: 'Hackathon Volunteer — Event Operations & Coordination',
    type: 'Volunteering',
    period: '2025',
    isPeriodPlaceholder: false,
    location: 'PICT, Pune',
    summary:
      "Contributed to organizing and managing the hackathon at Pulzion'25, supporting event operations, participant coordination, and on-ground execution to ensure a smooth and engaging experience for participants.",
    contributions: [
      'Assisted in coordinating hackathon activities and managing event operations.',
      'Supported participant communication, scheduling, and on-ground coordination.',
      'Collaborated with the organizing team to ensure smooth execution of hackathon activities.',
    ],
    technologies: [
      'Event Management',
      'Hackathon Coordination',
      'Team Collaboration',
      'Operations',
    ],
  },
  {
    id: 'pulzion-26',
    index: '02',
    organization: "Pulzion'26",
    role: 'Tech Lead — EMS Frontend',
    type: 'Leadership',
    period: '2026',
    isPeriodPlaceholder: false,
    location: 'PICT, Pune',
    summary:
      "Leading frontend engineering for the Event Management System (EMS) for Pulzion'26, coordinating development workflows and crafting responsive, animated web experiences.",
    contributions: [
      'Frontend development leadership across the EMS web application.',
      'Collaborating with team members to maintain clean, reusable component architecture.',
      'Building React-based interfaces with thoughtful layout, responsiveness, and motion.',
    ],
    technologies: [
      'React',
      'Frontend Architecture',
      'UI Animations',
      'Team Collaboration',
    ],
  },
];
