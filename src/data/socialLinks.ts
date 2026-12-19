import type { SocialLink } from '../types';
import { personalInfo } from './personal';

export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/tanmaypatil11159',
    url: 'https://github.com/tanmaypatil11159',
    isPlaceholder: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/tanmay-patil-b5729632a',
    url: 'https://www.linkedin.com/in/tanmay-patil-b5729632a/',
    isPlaceholder: false,
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'leetcode.com/u/tanmaypatil95',
    url: 'https://leetcode.com/u/tanmaypatil95/',
    isPlaceholder: false,
  },
  {
    id: 'email',
    label: 'Email',
    handle: personalInfo.email,
    url: `mailto:${personalInfo.email}`,
    isPlaceholder: personalInfo.isEmailPlaceholder,
  },
];
