import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const EASE_OUT_EXPO = 'power4.out';
export const EASE_EDITORIAL = 'power3.out';

export { gsap, ScrollTrigger };
