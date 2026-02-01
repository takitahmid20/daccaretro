import { Inter, Space_Grotesk, Bebas_Neue } from 'next/font/google';

// Display font - Bold, expressive headlines
export const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

// Sans-serif font - Clean, modern body text
export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

// Mono font - Editorial details
export const inter = Inter({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});
