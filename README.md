# OFFGRID (Next.js 15, TypeScript, Tailwind CSS 4)

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

- One folder per section in `src/components/`. Styles are Tailwind classes inside each component; shared theme, keyframes and scroll-reveal rules live in `src/app/globals.css`.
- Shared kit state: `src/context/KitContext.tsx`. Scroll helpers: `src/hooks/`.
- Product and feature copy: `src/data/`. Images: `public/images/`.
- Fonts (Anybody, Instrument Serif) load via `next/font/google`, so the first build needs internet access.
