# 📊 Project Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        DACCA RETRO                               │
│                  Retro-Modern Marketing Agency                   │
└─────────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┴─────────────┐
                │                           │
        ┌───────▼────────┐         ┌────────▼────────┐
        │   NEXT.JS APP  │         │   DESIGN SYSTEM │
        │   DIRECTORY    │         │   TOKENS        │
        └───────┬────────┘         └────────┬────────┘
                │                           │
    ┌───────────┼───────────┐              │
    │           │           │              │
┌───▼───┐  ┌───▼────┐  ┌───▼───┐      ┌──▼───────┐
│layout │  │ page   │  │globals│      │constants │
│.tsx   │  │ .tsx   │  │.css   │      │fonts.ts  │
└───┬───┘  └───┬────┘  └───────┘      │utils.ts  │
    │          │                       └──────────┘
    │          │
    │     ┌────▼─────────────────┐
    │     │   COMPONENTS         │
    │     └────┬─────────────────┘
    │          │
    │    ┌─────┼──────┐
    │    │     │      │
    │  ┌─▼───┐ │  ┌───▼────┐
    │  │LAYOUT│ │  │SECTIONS│
    │  └─┬───┘ │  └───┬────┘
    │    │     │      │
    │  ┌─▼─────▼┐  ┌─▼──────────┐
    │  │Navbar  │  │Hero        │
    │  │Footer  │  │Manifesto   │
    │  └────────┘  └────────────┘
    │
    │         ┌───────────┐
    └─────────►   UI      │
              └─────┬─────┘
                    │
           ┌────────┼────────┐
           │        │        │
        ┌──▼──┐  ┌──▼───┐ ┌─▼────┐
        │Button│ │Container│Section│
        └──────┘ └────────┘ └──────┘
```

---

## 🎯 Component Hierarchy

```
App (layout.tsx)
└── Home Page (page.tsx)
    ├── Navbar (layout)
    ├── Hero (section)
    ├── Manifesto (section)
    └── Footer (layout)
```

---

## 🔄 Data Flow

```
┌──────────────┐
│  Constants   │ ────► Define design tokens
└──────┬───────┘       (colors, spacing, etc.)
       │
       ▼
┌──────────────┐
│ Tailwind     │ ────► Generate utility classes
│ Config       │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Global CSS   │ ────► Apply design system
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Components   │ ────► Render UI
└──────────────┘
```

---

## 🎨 Design System Flow

```
DESIGN TOKENS (constants.ts)
    ↓
CSS VARIABLES (globals.css)
    ↓
TAILWIND CLASSES (tailwind.config.ts)
    ↓
COMPONENTS (components/*)
    ↓
USER INTERFACE
```

---

## 📦 Component Dependencies

### Navbar Component
```
Navbar
├── Uses: NAV_ITEMS from constants
├── Uses: Link from next/link
└── Renders: Logo, Navigation, Mobile Menu
```

### Hero Component
```
Hero
├── Uses: Parallax scroll effect
├── Uses: Custom typography
└── Renders: Headline, Description, CTA, Visual elements
```

### Manifesto Component
```
Manifesto
├── Uses: Three principles array
├── Uses: Grid layout
└── Renders: Statement, Principles, Quote
```

---

## 🚀 Build Process

```
1. Developer writes code
   ↓
2. TypeScript compiles
   ↓
3. Tailwind generates CSS
   ↓
4. Next.js bundles
   ↓
5. Fonts optimized
   ↓
6. Images optimized
   ↓
7. Static pages generated
   ↓
8. Production build ready
```

---

## 🔧 Development Workflow

```
┌─────────────┐
│ Make Change │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│  Hot Reload │ ◄────┐
└──────┬──────┘      │
       │             │
       ▼             │
┌─────────────┐      │
│View Browser │      │
└──────┬──────┘      │
       │             │
       ▼             │
┌─────────────┐      │
│Test Changes │      │
└──────┬──────┘      │
       │             │
       ├─ Need Fix ──┘
       │
       ▼
┌─────────────┐
│   Complete  │
└─────────────┘
```

---

## 📁 File Relationships

```
page.tsx
├── imports Navbar from components/layout/Navbar
├── imports Hero from components/sections/Hero
├── imports Manifesto from components/sections/Manifesto
└── imports Footer from components/layout/Footer

layout.tsx
├── imports fonts from lib/fonts
└── imports globals.css

Each Component
├── may import Button from components/ui/Button
├── may import Container from components/ui/Container
├── may import Section from components/ui/Section
└── uses Tailwind classes for styling
```

---

## 🎭 State Management

```
Currently: Component-level state (useState)
           │
           ├── Navbar: Menu open/close
           └── Hero: Scroll position

Future Options:
├── React Context (for global state)
├── Zustand (lightweight state management)
└── Redux Toolkit (complex state needs)
```

---

## 🌐 Routing Structure

```
/ (Root)
├── /work (Future)
├── /studio (Future)
├── /stories (Future)
└── /contact (Future)
```

---

## 🎨 Styling Strategy

```
Global Styles (globals.css)
├── CSS Custom Properties (design tokens)
├── Base styles (html, body)
├── Utility classes (.hero-grain, .stroke-text)
└── Animations

Tailwind (tailwind.config.ts)
├── Color palette
├── Font families
└── Custom animations

Component Styles
└── Inline Tailwind classes
```

---

## 📊 Performance Optimizations

```
Next.js Built-in:
├── ✅ Automatic code splitting
├── ✅ Image optimization
├── ✅ Font optimization
└── ✅ Static page generation

Custom:
├── ✅ Debounced scroll handlers
├── ✅ Lazy component loading
└── ✅ Optimized animations
```

This architecture ensures:
- 🎯 **Modularity** — Easy to extend and maintain
- ⚡ **Performance** — Fast load times and smooth interactions
- 🎨 **Consistency** — Unified design system
- 📱 **Responsiveness** — Works on all devices
- ♿ **Accessibility** — Semantic HTML and ARIA labels
