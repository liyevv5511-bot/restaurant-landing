# Osteria Lumina — Restaurant Landing Page

A complete, production-ready, fully responsive landing page for a modern
wood-fired Italian restaurant. Built with **React + Vite**, **Tailwind CSS**,
**Framer Motion**, and **lucide-react**.

## Features

- Sticky navbar with scroll-aware background and a mobile hamburger menu
- Full-screen hero with background image, overlay, and on-load fade-in
- About section with story, image, and highlight stats
- Menu with categories (Starters / Mains / Desserts) in a responsive card grid
- Gallery grid with hover zoom
- Testimonials with star ratings
- Reservation form with **client-side validation** and a **success state**
  (no backend required)
- Contact details + embedded map
- Accessible, semantic, keyboard-navigable markup
- Tasteful scroll/hover animations

## Tech stack

| Tool          | Purpose                |
| ------------- | ---------------------- |
| React + Vite  | App framework & build  |
| Tailwind CSS  | Styling                |
| Framer Motion | Animations             |
| lucide-react  | Icons                  |
| Google Fonts  | Playfair Display + Inter |

## Getting started

Requires Node.js 18+ (tested on Node 26).

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually <http://localhost:5173>).

### Other scripts

```bash
npm run build     # production build into /dist
npm run preview   # preview the production build locally
```

## Editing content

All copy and data live in **`src/data/content.js`** — restaurant name, address,
hours, menu items, gallery images, and testimonials. Edit that one file to
re-skin the page; you generally won't need to touch the components.

Brand colors and fonts are defined in **`tailwind.config.js`** under
`theme.extend.colors` (terracotta + cream) and `fontFamily`.

## Project structure

```
.
├── index.html              # HTML shell + Google Fonts
├── package.json
├── vite.config.js
├── tailwind.config.js      # brand colors, fonts, animations
├── postcss.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx            # app entry
    ├── App.jsx             # composes all sections
    ├── index.css          # Tailwind layers + shared component classes
    ├── data/
    │   └── content.js      # ← all editable content
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Menu.jsx
        ├── Gallery.jsx
        ├── Testimonials.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        └── Reveal.jsx      # reusable scroll-reveal animation wrapper
```

## Notes

- Images are loaded from [Unsplash](https://unsplash.com) so the page looks
  real out of the box. Swap the URLs in `content.js` for your own photos.
- The map is an OpenStreetMap embed placeholder — replace the `iframe` `src`
  in `Contact.jsx` with your real location (or a Google Maps embed).
- The reservation form is front-end only. Wire `handleSubmit` in
  `Contact.jsx` to your API/booking provider when ready.
