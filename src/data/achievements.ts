import type { AchievementItem } from '../types';

/**
 * Milestones & Achievements.
 * Unverified scores, rankings, and awards are intentionally represented as editable placeholders.
 */
export const achievements: AchievementItem[] = [
{
  id: 'general-mills-internship',
  category: 'Internship',
  title: 'Digital & Technology Intern',
  detail: 'Secured an internship at General Mills, Mumbai, as a Digital & Technology Intern.',
  placeholderValue: 'General Mills · Mumbai',
  isPlaceholder: false,
  iconKey: 'code',
},
  {
    id: 'leetcode',
    category: 'Problem Solving',
    title: 'LeetCode & DSA Practice',
    detail: 'Consistent practice in C++ covering core data structures, algorithms, and problem-solving patterns.',
    placeholderValue: 'Add verified solved count / streak',
    isPlaceholder: true,
    iconKey: 'code',
  },
  {
    id: 'academics',
    category: 'Academics',
    title: 'Academic Milestones',
    detail: 'Computer Engineering coursework at Pune Institute of Computer Technology (PICT), Pune.',
    placeholderValue: 'Add verified CGPA / honors',
    isPlaceholder: true,
    iconKey: 'graduation',
  },
  {
    id: 'leadership',
    category: 'Leadership',
    title: "Tech Lead — Pulzion'26 EMS Frontend",
    detail: 'Leading React-based frontend development, team collaboration, and website animation work for the EMS platform.',
    placeholderValue: 'Verified Role',
    isPlaceholder: false,
    iconKey: 'users',
  },
  {
    id: 'hackathons',
    category: 'Competitions',
    title: 'Hackathons & Technical Events',
    detail: 'Showcase hackathon builds, finalist placements, or technical event recognitions here.',
    placeholderValue: 'Add verified events / awards',
    isPlaceholder: true,
    iconKey: 'sparkles',
  },
];
