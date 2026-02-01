import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
}: ButtonProps) {
  const baseStyles = 'font-sans tracking-[0.2em] transition-all duration-300 inline-flex items-center justify-center';
  
  const variants = {
    primary: 'bg-retro-orange text-deep-maroon hover:bg-retro-orange/90',
    secondary: 'bg-deep-maroon text-off-white border border-retro-orange hover:bg-retro-orange hover:text-deep-maroon',
    outline: 'bg-transparent text-off-white border border-off-white hover:bg-off-white hover:text-deep-maroon',
  };

  const sizes = {
    sm: 'px-6 py-2 text-xs',
    md: 'px-8 py-3 text-sm',
    lg: 'px-12 py-4 text-base',
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
