# Portfolio

Personal website of **Samuel Megolla Expósito**, final-year Computer Engineering student at Universidad de La Laguna.

![Home page in dark mode](docs/home.webp)

- Dark by default, with an optional light theme
- English and Spanish
- Projects with category filters and a detail drawer
- Responsive, keyboard accessible and respectful of reduced-motion settings

On large screens, the project blocks at the top have real physics: throw one around, or click it to open the project.

**Stack:** React, TypeScript (strict), Vite, Tailwind CSS, Framer Motion, Matter.js and Lucide.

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
  title: { en: 'My Project', es: 'Mi proyecto' },
  year: 2027,
  origin: 'personal',            // or 'coursework'
  categories: ['full-stack'],    // 'full-stack' | 'ai' | 'systems' | 'university'
  summary: { en: 'What it is.', es: 'Qué es.' },
  demonstrates: { en: 'The technical side.', es: 'La parte técnica.' },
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

Projects without an interface can use a drawn cover from `DrawnCovers.tsx`.

Smaller projects go in `repositories`, which feeds the "More work" list. Their `group` sets the subject they appear under.

### Update the CV

Replace `public/cv.pdf`. To hide the download button, set `cvPath: null` in `profile`.

### Contact form

The site has no server, so the form posts to [Web3Forms](https://web3forms.com), which forwards each message by email.
Create an access key there and set it as `contactFormKey` in `profile`. The key is public by design: it only allows
sending messages to its owner. The form is hidden while the key is `null`.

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
  lib/           Block physics, hand poses and asset paths
  components/    Page sections and shared UI
public/          Screenshots and favicon
```
