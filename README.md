# Portfolio

A minimal software-engineer portfolio built with React, Vite, and Tailwind CSS.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy that folder to Vercel, Netlify, GitHub Pages,
or any static host.

## Where to edit

All real content is placeholder — replace it before you publish:

- `src/components/Hero.jsx` — name, headline, intro copy, resume link
- `src/components/Work.jsx` — the `projects` array (name, description, stack, link)
- `src/components/Log.jsx` — the `entries` array (your work history)
- `src/components/Stack.jsx` — the `groups` array (your tools/skills)
- `src/components/Contact.jsx` — email address and social links
- `index.html` — page title and meta description

Drop an actual PDF at `public/resume.pdf` to make the "download resume"
button work (create a `public/` folder if it doesn't exist yet).

## Design tokens

Colors, fonts, and spacing live in `tailwind.config.js` under `theme.extend`
if you want to adjust the palette (`paper`, `ink`, `slate`, `signal`) or
typography (`display`, `body`, `mono`).
