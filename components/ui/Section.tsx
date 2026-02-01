import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  background?: 'maroon' | 'light' | 'dark';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

export default function Section({ 
  children, 
  className = '',
  id,
  background = 'maroon',
  padding = 'lg'
}: SectionProps) {
  const backgrounds = {
    maroon: 'bg-deep-maroon',
    light: 'bg-soft-beige',
    dark: 'bg-muted-black',
  };

  const paddings = {
    none: '',
    sm: 'py-12',
    md: 'py-20',
    lg: 'py-32',
    xl: 'py-40',
  };

  return (
    <section 
      id={id}
      className={`${backgrounds[background]} ${paddings[padding]} ${className}`}
    >
      {children}
    </section>
  );
}
