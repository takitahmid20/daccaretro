/**
 * Design System Constants for Dacca Retro
 */

// Color Palette
export const COLORS = {
  deepMaroon: '#751512',
  retroOrange: '#F7A22F',
  offWhite: '#F5F5F0',
  mutedBlack: '#1A1A1A',
  softBeige: '#E8E4DC',
} as const;

// Breakpoints
export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

// Animation Durations
export const DURATIONS = {
  fast: 150,
  normal: 300,
  slow: 500,
  verySlow: 1000,
} as const;

// Spacing Scale
export const SPACING = {
  xs: '0.5rem',    // 8px
  sm: '1rem',      // 16px
  md: '1.5rem',    // 24px
  lg: '2rem',      // 32px
  xl: '3rem',      // 48px
  '2xl': '4rem',   // 64px
  '3xl': '6rem',   // 96px
} as const;

// Typography Scale
export const FONT_SIZES = {
  xs: '0.75rem',     // 12px
  sm: '0.875rem',    // 14px
  base: '1rem',      // 16px
  lg: '1.125rem',    // 18px
  xl: '1.25rem',     // 20px
  '2xl': '1.5rem',   // 24px
  '3xl': '1.875rem', // 30px
  '4xl': '2.25rem',  // 36px
  '5xl': '3rem',     // 48px
  '6xl': '3.75rem',  // 60px
  '7xl': '4.5rem',   // 72px
  '8xl': '6rem',     // 96px
  '9xl': '8rem',     // 128px
} as const;

// Navigation Items
export const NAV_ITEMS = [
  { label: 'WORK', href: '/work' },
  { label: 'STUDIO', href: '/studio' },
  { label: 'STORIES', href: '/stories' },
  { label: 'CONTACT', href: '/contact' },
] as const;

// Social Links
export const SOCIAL_LINKS = {
  linkedin: 'https://linkedin.com/company/daccaretro',
  behance: 'https://behance.net/daccaretro',
  instagram: 'https://instagram.com/daccaretro',
} as const;

// Contact Information
export const CONTACT = {
  email: 'hello@daccaretro.com',
  location: 'Dhaka, Bangladesh',
  established: '2024',
} as const;

// Animation Easing
export const EASING = {
  linear: 'linear',
  easeIn: 'ease-in',
  easeOut: 'ease-out',
  easeInOut: 'ease-in-out',
  custom: 'cubic-bezier(0.4, 0, 0.2, 1)',
} as const;
