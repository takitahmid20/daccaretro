/**
 * Type Definitions for Dacca Retro Components
 */

// Color types
export type ColorVariant = 'deep-maroon' | 'retro-orange' | 'off-white' | 'muted-black' | 'soft-beige';

// Typography types
export type FontFamily = 'display' | 'sans' | 'mono';

// Component size types
export type ComponentSize = 'sm' | 'md' | 'lg';

// Button types
export type ButtonVariant = 'primary' | 'secondary' | 'outline';

// Container types
export type ContainerSize = 'sm' | 'md' | 'lg' | 'full';

// Section types
export type SectionBackground = 'maroon' | 'light' | 'dark';
export type SectionPadding = 'none' | 'sm' | 'md' | 'lg' | 'xl';

// Navigation types
export interface NavItem {
  label: string;
  href: string;
}

// Animation types
export type AnimationSpeed = 'slow' | 'normal' | 'fast';
