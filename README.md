# 🎨 Dacca Retro

> A story-driven marketing agency website with a retro-modern, cinematic design philosophy.

![Design Philosophy](https://img.shields.io/badge/Design-Retro%20Modern-F7A22F?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=for-the-badge&logo=tailwind-css)

---

## 🎬 Overview

**Dacca Retro** is not your typical marketing agency website. It's a visual manifesto — a cinematic experience that merges vintage editorial aesthetics with modern experimental design. Built for storytellers who understand culture and emotion.

### Design Philosophy

- **Retro-Modern**: Vintage editorial posters meet contemporary digital interfaces
- **Story-First**: Narrative-driven, not sales-driven
- **Cinematic**: Every section feels like a film frame
- **Experimental**: Asymmetrical layouts, bold negative space, typography as art
- **Cultural**: Understanding emotion, identity, and impact

---

## ✨ Key Features

### 🎨 Visual Design
- **Unconventional Navbar**: Vertical logo placement, magazine-style navigation
- **Cinematic Hero**: Fragmented typography, parallax effects, asymmetrical grid
- **Film Grain Texture**: Subtle print-inspired overlay
- **Bold Color Palette**: Deep Maroon `#751512` + Retro Orange `#F7A22F`
- **Experimental Typography**: Oversized, cropped, layered text elements

### 🧩 Architecture
- **Component-Based**: Modular, reusable React components
- **Type-Safe**: Full TypeScript support
- **Design System**: Centralized tokens, utilities, and constants
- **Performance**: Next.js 15 with Image optimization
- **Responsive**: Mobile-first, adaptive layouts

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project
cd daccaretro

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
daccaretro/
├── app/                      # Next.js app directory
│   ├── globals.css          # Global styles & design tokens
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
│
├── components/              # React components
│   ├── layout/             # Layout components
│   │   ├── Navbar.tsx      # Navigation component
│   │   └── Footer.tsx      # Footer component
│   ├── sections/           # Page sections
│   │   ├── Hero.tsx        # Hero section
│   │   └── Manifesto.tsx   # Manifesto section
│   └── ui/                 # Reusable UI components
│       ├── Button.tsx      # Button component
│       ├── Container.tsx   # Container wrapper
│       └── Section.tsx     # Section wrapper
│
├── lib/                     # Utilities & configurations
│   ├── fonts.ts            # Font definitions
│   ├── constants.ts        # Design system constants
│   └── utils.ts            # Helper functions
│
├── types/                   # TypeScript type definitions
│   └── index.ts
│
├── public/                  # Static assets
│
├── COMPONENT_GUIDE.md       # Component documentation
└── README.md               # This file
```

---

## 🎨 Design System

### Color Palette
```css
--deep-maroon: #751512;    /* Primary background */
--retro-orange: #F7A22F;   /* Accent & CTA */
--off-white: #F5F5F0;      /* Primary text */
--muted-black: #1A1A1A;    /* Supporting backgrounds */
--soft-beige: #E8E4DC;     /* Alternative backgrounds */
```

### Typography
- **Display**: Bebas Neue — Bold, expressive headlines
- **Sans**: Space Grotesk — Clean, modern body text
- **Mono**: Inter — Editorial details & metadata

### Spacing Scale
```
xs: 8px   sm: 16px   md: 24px   lg: 32px
xl: 48px  2xl: 64px  3xl: 96px
```

---

## 🧩 Component Usage

### Quick Import
```tsx
import { Navbar, Hero, Manifesto, Footer, Button, Section } from '@/components';
```

### Button Component
```tsx
<Button variant="primary" size="md" href="/work">
  EXPLORE WORK
</Button>
```

**Variants:** `primary` | `secondary` | `outline`  
**Sizes:** `sm` | `md` | `lg`

### Section Component
```tsx
<Section background="maroon" padding="lg">
  <Container size="lg">
    {/* Your content */}
  </Container>
</Section>
```

---

## 🎯 Design Principles

### 1. Non-Traditional Layouts
❌ No centered hero blocks  
❌ No left-aligned standard sections  
✅ Asymmetrical grids  
✅ Bold negative space  
✅ Typography as visual element

### 2. Retro-Modern Aesthetic
✅ Flat colors only (no gradients)  
✅ Film grain texture  
✅ Print-inspired composition  
✅ High contrast palette

### 3. Story-First Approach
✅ Fragmented, layered text  
✅ Cinematic visual hierarchy  
✅ Cultural & emotional imagery  
✅ Editorial metadata presentation

---

## 📱 Responsive Design

| Breakpoint | Width | Layout |
|------------|-------|--------|
| Mobile | < 768px | Stacked, hamburger menu |
| Tablet | 768px - 1024px | Adapted grid |
| Desktop | > 1024px | Full asymmetrical layout |

---

## ⚡ Performance

- **Next.js 15**: Latest optimizations
- **Image Optimization**: Automatic WebP conversion
- **Font Loading**: Optimized Google Fonts strategy
- **Code Splitting**: Route-based splitting
- **Lazy Loading**: Components loaded on demand

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 15 | React framework |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Google Fonts | Custom typography |
| CSS Custom Properties | Design tokens |

---

## 📝 Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
```

---

## 🎭 Design Inspiration

- Vintage editorial posters from 1960s-1970s
- Brutalist web design movement
- Swiss typography & International Typographic Style
- Cultural print media from South Asia
- Cinematic title sequences (Saul Bass, etc.)

---

## 📚 Documentation

- [Component Guide](./COMPONENT_GUIDE.md) - Detailed component documentation
- [Design System](./lib/constants.ts) - Design tokens & constants
- [Type Definitions](./types/index.ts) - TypeScript types

---

## 🔮 Future Enhancements

- [ ] Case study showcase section
- [ ] About/Studio page with team profiles
- [ ] Smooth page transitions with Framer Motion
- [ ] Scroll-triggered animations (GSAP)
- [ ] Image gallery component with lightbox
- [ ] Contact form with validation
- [ ] Blog/Stories section
- [ ] Dark/Light mode toggle (with retro palette)
- [ ] Micro-interactions & hover effects
- [ ] Loading screen animation

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 💬 Contact

**Dacca Retro**  
📧 hello@daccaretro.com  
📍 Dhaka, Bangladesh  
🌐 [daccaretro.com](#)

---

<div align="center">

**Built with ❤️ for storytellers who understand culture.**

[View Demo](#) • [Report Bug](#) • [Request Feature](#)

</div>
# daccaretro
