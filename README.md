# Photographer Portfolio

A world-class, cinematic photographer portfolio homepage built with React, Tailwind CSS, and Framer Motion.

## Features

- **Custom Camera Cursor**: Smooth-following camera icon cursor with hover and click animations
- **Hero Section**: Full-screen hero with 4-image automatic crossfade and micro-parallax effect
- **Responsive Header**: Clean navigation with smooth animations and mobile hamburger menu
- **Premium Design**: Minimal, cinematic aesthetic with subtle grain overlay
- **Performance Optimized**: Respects `prefers-reduced-motion` for accessibility
- **Touch-Friendly**: Swipe gestures on mobile, auto-disables custom cursor on touch devices

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The site will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Customization

### Replace Hero Images

Update the `heroImages` array in `src/components/Hero.jsx` with your own high-quality WebP/AVIF images:

```javascript
const heroImages = [
  '/images/hero-1.webp',
  '/images/hero-2.webp',
  '/images/hero-3.webp',
  '/images/hero-4.webp',
];
```

### Update Navigation Links

Modify the `navItems` in `src/components/Header.jsx`:

```javascript
const navItems = [
  { label: 'MY WORK', href: '#work' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
];
```

### Customize Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  'dark-bg': '#0a0a0a',
  'dark-overlay': 'rgba(0, 0, 0, 0.4)',
}
```

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Google Fonts** - Cormorant Garamond & Inter

## Performance

- All animations run at 60fps
- Respects user's motion preferences
- Optimized for WebP/AVIF image formats
- Lazy loading for non-critical images
- Code-split ready for future components

## License

MIT
