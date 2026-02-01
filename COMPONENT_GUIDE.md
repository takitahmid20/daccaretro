# Dacca Retro — Component Architecture

## 🎨 Design System Overview

A retro-modern, story-driven design system for a cinematic marketing agency experience.

### Color Palette
- **Deep Maroon** `#751512` - Primary background
- **Retro Orange** `#F7A22F` - Accent & CTA
- **Off White** `#F5F5F0` - Primary text
- **Muted Black** `#1A1A1A` - Supporting backgrounds
- **Soft Beige** `#E8E4DC` - Alternative backgrounds

### Typography
- **Display Font**: Bebas Neue - Bold, expressive headlines
- **Sans Font**: Space Grotesk - Clean, modern body text
- **Mono Font**: Inter - Editorial details & metadata

---

## 📁 Project Structure

```
daccaretro/
├── app/
│   ├── globals.css          # Global styles & design tokens
│   ├── layout.tsx            # Root layout with font loading
│   └── page.tsx              # Home page composition
├── components/
│   ├── layout/
│   │   └── Navbar.tsx        # Unconventional navbar with editorial style
│   ├── sections/
│   │   └── Hero.tsx          # Cinematic hero with asymmetrical layout
│   └── ui/
│       ├── Button.tsx        # Reusable button component
│       ├── Container.tsx     # Responsive container wrapper
│       └── Section.tsx       # Reusable section wrapper
├── lib/
│   └── fonts.ts              # Font configuration & exports
└── tailwind.config.ts        # Tailwind customization
```

---

## 🧩 Component Usage

### Navbar
```tsx
import Navbar from '@/components/layout/Navbar';

<Navbar />
```
**Features:**
- Unconventional vertical logo placement
- Magazine-style editorial navigation
- Mobile-responsive hamburger menu
- Fixed positioning with backdrop

### Hero Section
```tsx
import Hero from '@/components/sections/Hero';

<Hero />
```
**Features:**
- Asymmetrical grid layout
- Fragmented, oversized typography
- Parallax scroll effects
- Abstract visual composition
- Editorial bottom metadata

### Button Component
```tsx
import Button from '@/components/ui/Button';

<Button variant="primary" size="md" href="/work">
  EXPLORE
</Button>
```
**Variants:** `primary` | `secondary` | `outline`  
**Sizes:** `sm` | `md` | `lg`

### Container Component
```tsx
import Container from '@/components/ui/Container';

<Container size="lg">
  {/* Your content */}
</Container>
```
**Sizes:** `sm` | `md` | `lg` | `full`

### Section Component
```tsx
import Section from '@/components/ui/Section';

<Section background="maroon" padding="lg">
  {/* Your content */}
</Section>
```
**Backgrounds:** `maroon` | `light` | `dark`  
**Padding:** `none` | `sm` | `md` | `lg` | `xl`

---

## 🎯 Design Principles

### 1. **Non-Traditional Layouts**
- Avoid centered hero blocks
- Use asymmetrical grids
- Embrace negative space
- Typography as visual element

### 2. **Retro-Modern Aesthetic**
- Flat colors only (no gradients)
- Film grain texture overlay
- Print-inspired composition
- High contrast palette

### 3. **Story-First Approach**
- Fragmented, layered text
- Cinematic visual hierarchy
- Cultural & emotional imagery
- Editorial metadata presentation

### 4. **Interactive Elements**
- Smooth parallax scrolling
- Hover state transitions
- Animated accent elements
- Responsive behavior

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. View in Browser
Open [http://localhost:3000](http://localhost:3000)

---

## 🎨 Customization Guide

### Adding New Sections
Create new section components in `components/sections/`:

```tsx
// components/sections/Work.tsx
export default function Work() {
  return (
    <Section background="dark" padding="xl">
      <Container>
        {/* Your content */}
      </Container>
    </Section>
  );
}
```

### Extending Color Palette
Update both `globals.css` and `tailwind.config.ts`:

```css
/* globals.css */
:root {
  --new-color: #000000;
}
```

```ts
// tailwind.config.ts
colors: {
  'new-color': '#000000',
}
```

### Custom Typography
Add new font variants in `lib/fonts.ts`:

```ts
import { Your_Font } from 'next/font/google';

export const yourFont = Your_Font({
  subsets: ['latin'],
  variable: '--font-custom',
});
```

---

## 📱 Responsive Behavior

- **Mobile**: < 768px - Stacked layout, hamburger menu
- **Tablet**: 768px - 1024px - Adapted grid, balanced spacing
- **Desktop**: > 1024px - Full asymmetrical layout, parallax effects

---

## ✨ Special Effects

### Film Grain Texture
Applied via CSS pseudo-elements with SVG noise:
```css
.hero-grain::before { /* Subtle texture overlay */ }
```

### Parallax Scrolling
JavaScript-driven transform on scroll:
```tsx
const handleScroll = () => {
  // Parallax logic in Hero.tsx
};
```

### Stroke Text Effect
Outlined typography for visual hierarchy:
```css
.stroke-text {
  -webkit-text-stroke: 2px currentColor;
  -webkit-text-fill-color: transparent;
}
```

---

## 🎬 Animation Philosophy

- **Subtle & Intentional**: Animations enhance, not distract
- **Smooth Transitions**: 300ms duration standard
- **Parallax Depth**: Layered movement creates cinematic feel
- **Hover States**: Clear feedback without being excessive

---

## 🛠️ Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Google Fonts** - Custom typography
- **CSS Custom Properties** - Design tokens

---

## 📝 Best Practices

1. **Keep Components Small**: Single responsibility principle
2. **Use Design Tokens**: Reference CSS variables
3. **Maintain Consistency**: Follow established patterns
4. **Optimize Performance**: Use Next.js Image, lazy loading
5. **Accessibility First**: Semantic HTML, ARIA labels

---

## 🎭 Design Inspiration

- Vintage editorial posters
- Brutalist web design
- Swiss typography
- Cultural print media
- Cinematic title sequences

---

## 📚 Future Enhancements

- [ ] Add case study section
- [ ] Create about/studio page
- [ ] Implement smooth page transitions
- [ ] Add scroll-triggered animations
- [ ] Create image gallery component
- [ ] Add contact form with validation

---

**Built with ❤️ for storytellers who understand culture.**
