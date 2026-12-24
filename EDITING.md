# Updating jayashruthi.com

## Project pages and writing

Edit `content/site.js` for project details, writing, the short project descriptions on the homepage and the contact details on About. Keep dates in ISO format because the homepage sorts the three newest essays by publication date. The featured project order lives in `app/page.jsx` and search entries live in `content/search.js`. Check `lib/seo.js` when changing titles or URLs.

About contains the biography and contact links. The old `/contact` route redirects to `/about#contact`.

## EEG chart

The portfolio reads a snapshot from `content/thresholds.json`. Each pair contains the counts of correct and incorrect commands for one participant at a given confidence threshold. Subtracting both from 45 gives the number withheld. Refresh the snapshot from the public predictions in an adjacent IntentLab checkout with

```sh
node scripts/thresholds.cjs ../intentlab-bci/web/trial-explorer.json
```

The generator checks 945 unique trials and 21 participants. At 60% the chart should show 141 correct and 41 wrong, with at least one command for 16 people. At 75% those counts are 24, 3 and 4. The link beside the chart shares the selected threshold with the trial explorer. The single trial demo keeps its own setting.

## Layout and motion

The landscape in `public/art/hills.webp` sits behind the page. The four poses in `public/art/nubia-mage.webp` are timed in `components/Nubia.module.css`. After changing either image, run `npm run social-image` and check the generated preview. Global styles live in `app/styles/globals.css`.

## Checks

Run `npm run lint` and `npm run build`, then preview with `npm start`. Check the mobile menu, keyboard controls, reduced motion, contact redirect and threshold handoff. Pushing to main publishes the portfolio through Vercel.
