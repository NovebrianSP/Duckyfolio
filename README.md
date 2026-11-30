# Duckfolio

Duckfolio is a personal portfolio with a lake-and-duck theme. Its main content
is organized on one page with anchor navigation, layered parallax, and
animations that respect reduced-motion preferences.

## Fitur

- English by default, with an Indonesian translation toggle.
- Hero section with layered lake illustrations that move on scroll.
- About, education, experience, tech stack, projects, and contact sections on
  one page.
- Scrollable technology-logo carousel with manual controls.
- Anchor navigation, scroll progress indicator, and light/dark themes.
- Responsive layout and entrance animations.
- Legacy `/about`, `/project`, and `/project/showcase/[id]` URLs redirect to
  the relevant sections on the home page.

## Teknologi

- [Next.js](https://nextjs.org) 16 dengan App Router.
- [React](https://react.dev) 19.
- [TypeScript](https://www.typescriptlang.org).
- [Tailwind CSS](https://tailwindcss.com).
- [Framer Motion](https://motion.dev).
- [Lucide React](https://lucide.dev) for interface icons.
- [Simple Icons](https://simpleicons.org) for technology logos.

## Menjalankan Secara Lokal

Ensure Node.js and npm are installed, then run:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Perintah yang Tersedia

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Menyesuaikan Konten

- Update page sections and navigation in `app/page.tsx`.
- Update bilingual page copy in `data/portfolioCopy.ts`.
- Update project data in `data/projects.ts`.
- Replace photos and illustrations in `public`.
- Adjust global colors and scroll behavior in `app/globals.css`.
