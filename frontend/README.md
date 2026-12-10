# Day Night Elder Care

React + Vite website styled with Tailwind CSS.

## Project structure

```text
src/
├── components/
│   ├── forms/       # Contact form
│   ├── layout/      # Site header and footer
│   ├── shared/      # Reusable hero, buttons, titles, and callout
│   ├── Brand.jsx
│   └── ServiceCard.jsx
├── data/            # Navigation, contact details, services, gallery, hero slides
├── pages/           # One component per route
├── App.jsx          # Routes and shared page animations
├── index.css        # Tailwind entry, theme tokens, and shared visual effects
└── main.jsx         # React app entry point
```

## Where to make changes

- Page content and page layout: edit the matching file in `src/pages/`.
- Shared navigation, footer, hero, or service cards: edit the matching file in `src/components/`.
- Phone, address, service list, gallery photos, and hero slides: edit `src/data/siteData.js`.
- Spacing, layout, typography, and responsive utilities: use Tailwind classes in the relevant JSX file.
- Site-wide theme, animations, and detailed shared effects: edit `src/index.css`.

## Commands

- `npm run dev` starts the local development server.
- `npm run build` creates a production build in `dist/`.
- `npm run preview` serves the production build locally.
