# Portfolio

Personal website of **Samuel Megolla Expósito**, final-year Computer Engineering student at Universidad de La Laguna.

![Home page in dark mode](docs/home.webp)

- Dark by default, with an optional light theme
- English and Spanish
- Projects with category filters and a detail drawer
- Responsive, keyboard accessible and respectful of reduced-motion settings

The hand on the home page is a TypeScript port of the gesture classifier from
[my webcam physics game](https://github.com/SamuelMegollaExposito/Reconocimiento-de-gestos-y-motor-de-f-sicas-2D).

**Stack:** React, TypeScript (strict), Vite, Tailwind CSS, Framer Motion and Lucide.

## Local development

You need Node.js 22.12 or later. With nvm, run `nvm use` to get the version in `.nvmrc`.

```bash
npm install
npm run dev
```

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Starts the development server        |
| `npm run build`   | Checks types and builds into `dist/` |
| `npm run preview` | Serves the production build          |
| `npm run lint`    | Runs ESLint                          |
| `npm run format`  | Formats the code with Prettier       |

## Updating the content

All personal details, projects, skills and education live in [`src/data/portfolio.ts`](src/data/portfolio.ts).
Every visible text has an `en` and an `es` version, and the build fails if one is missing.

### Add a featured project

1. Save a 16:10 screenshot (1280 × 800 works well) in `public/projects/`.
2. Add an entry to `featuredProjects`. The order of the array is the order on the page.

```ts
{
  slug: 'my-project',
  title: 'My Project',
  year: 2027,
  origin: 'personal',            // or 'coursework'
  categories: ['full-stack'],    // 'full-stack' | 'systems' | 'university'
  summary: { en: 'What it is.', es: 'Qué es.' },
  demonstrates: { en: 'Technical skills it proves.', es: 'Habilidades técnicas que demuestra.' },
  overview: { en: 'Introduction for the drawer.', es: 'Introducción para el panel.' },
  highlights: [{ en: 'One technical decision.', es: 'Una decisión técnica.' }],
  stack: ['TypeScript', 'React'],
  repoUrl: `${GITHUB}/my-project`,
  demoUrl: 'https://example.com', // optional
  cover: {
    kind: 'image',
    src: 'projects/my-project.webp',
    alt: { en: 'Description of the screenshot', es: 'Descripción de la captura' },
  },
}
```

Smaller projects go in `repositories`, which feeds the "More work" list.

### Add the CV

Save the file as `public/cv.pdf` and set `cvPath: 'cv.pdf'` in `profile`. The download button appears on its own.

## Deployment

**Vercel:** import the repository. Vercel detects Vite and needs no configuration.

**GitHub Pages:** in the repository, open _Settings → Pages_ and choose **GitHub Actions** as the source. Every push to
`main` then runs [`deploy.yml`](.github/workflows/deploy.yml), which checks, builds and publishes the site.

## Project structure

```
src/
  data/          Site content and its types
  i18n/          Interface labels in both languages
  preferences/   Language and theme state
  lib/           Gesture classifier and asset paths
  components/    Page sections and shared UI
public/          Screenshots and favicon
```
