# 🚀 Quick Start Guide

Welcome to **Dacca Retro** — Let's get your retro-modern website running!

## 📋 Prerequisites

Make sure you have installed:
- **Node.js** 18.0 or higher
- **npm** or **yarn**

Check your versions:
```bash
node --version
npm --version
```

---

## 🎯 Step-by-Step Setup

### 1️⃣ Install Dependencies

```bash
npm install
```

This will install:
- Next.js 16
- React 19
- Tailwind CSS 4
- TypeScript 5
- Required fonts (Bebas Neue, Space Grotesk, Inter)

---

### 2️⃣ Start Development Server

```bash
npm run dev
```

Your site will be running at:
🌐 **http://localhost:3000**

---

### 3️⃣ Explore the Design

Once the server is running, you'll see:

✨ **Navbar** — Unconventional vertical logo, magazine-style navigation  
🎬 **Hero Section** — Cinematic layout with parallax effects  
📜 **Manifesto Section** — Three-principle design showcase  
🦶 **Footer** — Editorial-style footer with links

---

## 🎨 Customization

### Change Colors

Edit [`app/globals.css`](app/globals.css):
```css
:root {
  --deep-maroon: #751512;    /* Your primary color */
  --retro-orange: #F7A22F;   /* Your accent color */
}
```

Also update [`tailwind.config.ts`](tailwind.config.ts):
```ts
colors: {
  'deep-maroon': '#751512',
  'retro-orange': '#F7A22F',
}
```

### Update Content

Edit navigation items in [`lib/constants.ts`](lib/constants.ts):
```ts
export const NAV_ITEMS = [
  { label: 'YOUR PAGE', href: '/your-page' },
];
```

### Modify Hero Text

Edit [`components/sections/Hero.tsx`](components/sections/Hero.tsx):
```tsx
<h1 className="font-display...">
  <span>YOUR</span>
  <span>CUSTOM</span>
  <span>TEXT</span>
</h1>
```

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `app/page.tsx` | Home page composition |
| `app/globals.css` | Global styles & design tokens |
| `components/layout/Navbar.tsx` | Navigation component |
| `components/sections/Hero.tsx` | Hero section |
| `components/sections/Manifesto.tsx` | Manifesto section |
| `lib/constants.ts` | Design system constants |
| `lib/fonts.ts` | Font configurations |

---

## 🛠️ Common Commands

```bash
# Development
npm run dev              # Start dev server with hot reload

# Production
npm run build            # Build optimized production bundle
npm run start            # Start production server

# Code Quality
npm run lint             # Check code quality with ESLint
```

---

## 🎭 Design Features You'll See

✅ **Film Grain Texture** — Subtle print-inspired overlay  
✅ **Parallax Scrolling** — Layered movement on scroll  
✅ **Asymmetrical Grid** — Non-traditional layouts  
✅ **Experimental Typography** — Oversized, cropped headlines  
✅ **Smooth Transitions** — 300ms hover states  
✅ **Responsive Design** — Mobile, tablet, desktop optimized  

---

## 📱 Test Responsiveness

Open in browser and test:
- **Mobile**: Resize to < 768px width
- **Tablet**: Resize to 768px - 1024px
- **Desktop**: Resize to > 1024px

Or use browser DevTools:
1. Press `F12` or `Cmd+Option+I`
2. Click "Toggle Device Toolbar"
3. Select different devices

---

## 🆘 Troubleshooting

### Port 3000 Already in Use?
```bash
# Kill the process
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

### Module Not Found Error?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors?
```bash
# Check TypeScript config
npx tsc --noEmit
```

---

## 🎯 Next Steps

1. ✅ **Explore Components** — Check [`COMPONENT_GUIDE.md`](COMPONENT_GUIDE.md)
2. ✅ **Add New Sections** — Create in `components/sections/`
3. ✅ **Customize Colors** — Update design tokens
4. ✅ **Add Pages** — Create new routes in `app/`
5. ✅ **Deploy** — Use Vercel, Netlify, or your preferred host

---

## 📚 Learn More

- [Component Documentation](COMPONENT_GUIDE.md)
- [Full README](README.md)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

## 💡 Pro Tips

🔥 **Hot Reload** — Changes appear instantly in browser  
🎨 **Use Design Tokens** — Reference CSS variables for consistency  
📦 **Component-Based** — Build with small, reusable components  
♿ **Accessibility** — Use semantic HTML and ARIA labels  
⚡ **Performance** — Next.js Image optimization is built-in  

---

## ✨ Have Fun!

You're now ready to build something amazing with **Dacca Retro**.

Need help? Check the documentation or open an issue.

**Happy coding! 🎨🚀**
