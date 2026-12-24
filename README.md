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

Pages are pre-rendered. The homepage includes a threshold comparison based on archived EEG predictions and an interactive clearing where visitors can feed the creatures or pause the scene. Contact links on About open the visitor’s email app.

## Edit the website

Most wording lives in **`content/site.js`**. See **[EDITING.md](EDITING.md)** for the file map, preview steps, publishing instructions and design references.

## Deployment

The `main` branch of `shrut10/portfolio` is connected to Vercel and serves **jayashruthi.com**. GitHub Actions runs lint, a production build and a production dependency audit. Environment variables are not required for this portfolio; IntentLab’s demo and API are hosted separately.

## Design

Alegreya headings and Source Sans 3 text sit over a moonlit valley. Nubia links home and cycles through four clay poses. Reduced motion keeps the landscape and puppet still and starts the clearing paused.

The landscape and puppet sheet live in `public/art`. Rebuild the share preview with `npm run social-image` if either changes.
