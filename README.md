# Portfolio

Projects and writing at **[jayashruthi.com](https://jayashruthi.com)**.

Built with Next.js, React and CSS, with project pages for IntentLab and GeneCraft, a writing archive and an About page. Source: [shrut10/portfolio](https://github.com/shrut10/portfolio).

## Run locally

Use Node.js 22, then:

```sh
npm ci
npm run dev
```

## Check and build

```sh
npm run lint
npm run build
npm start
```

Pages are pre-rendered. The homepage includes a threshold comparison based on archived EEG predictions and an interactive clearing where visitors can drop apples with a click, tap or the keyboard. Contact links on About open the visitor’s email app.

## Edit the website

Most wording lives in **`content/site.js`**. See **[EDITING.md](EDITING.md)** for the file map, preview steps, publishing instructions and design references.

## Deployment

The `main` branch of `shrut10/portfolio` is connected to Vercel and serves **jayashruthi.com**. GitHub Actions runs lint, a production build and a production dependency audit. Environment variables are not required for this portfolio; IntentLab’s demo and API are hosted separately.

## Design

The portfolio uses compact dark panels with Comic Sans MS and a local Comic Neue fallback. Nubia links home from the corner and cycles through four clay poses. Reduced motion keeps her still. The clearing animates only while visible and respects reduced motion.

The puppet sheet lives in `public/art`. Rebuild the share preview with `npm run social-image` after changing it.
