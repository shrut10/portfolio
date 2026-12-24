# Updating jayashruthi.com

## Project pages and writing

Edit `content/site.js` for project details, writing, the short project descriptions on the homepage and the contact details on About. Keep dates in ISO format because the homepage sorts the three newest essays by publication date. The `updates` list contains dated headlines and links, newest first. Use `featuredProjects` for the two projects on the homepage, and `projects` for the rest of the catalogue. Only featured entries appear in the homepage search list. Search descriptions live in `content/search.js`.

For an essay thumbnail, put the original in `public/writing` and retain the source and licence in the post’s `image` object. Use `fit: 'contain'` for diagrams. The writing archive includes the image credits. Project previews use the existing screenshot path in each project’s `image` field. Check `lib/seo.js` when changing titles or URLs.

About contains the biography and contact links. The old `/contact` route redirects to `/about#contact`.

## EEG chart

The portfolio reads a snapshot from `content/thresholds.json`. Each pair contains the counts of correct and incorrect commands for one participant at a given confidence threshold. Subtracting both from 45 gives the number withheld. Refresh the snapshot from the public predictions in an adjacent IntentLab checkout with

```sh
node scripts/thresholds.cjs ../intentlab-bci/web/trial-explorer.json
```

The generator checks 945 unique trials and 21 participants. At 60% the chart should show 141 correct and 41 wrong, with at least one command for 16 people. At 75% those counts are 24, 3 and 4. The link beside the chart shares the selected threshold with the trial explorer. The single trial demo keeps its own setting.

## Layout and motion

The portfolio uses Comic Sans MS and loads the bundled Comic Neue files when the system lacks it. The desktop menu sits beside the project list. Smaller screens keep the links in a row above the panels. The four poses in `public/art/nubia-hat.webp` are timed in `components/Nubia.module.css`. The clearing and its caption live in `components/ThrongletField.jsx`. The canvas uses `public/art/close-clearing.webp` as the fixed set. The waterfall, branches and birds in `components/clearing.js` follow its 1672 by 941 coordinate system. Each figure in `components/walkers.js` uses the same four clay poses in `public/art/walkers.webp` for standing, stepping with either foot and blinking. Check the tunic centres and sole positions when replacing these poses. The apple frames live in `public/art/apple.webp`. The clay hand beside the cursor explanation illustrates the imagined movement and plays independently of the EEG predictions. The hand, walkers and apple each use a square sheet with two rows and two columns. Global styles live in `app/styles/globals.css`.

After changing Nubia or the featured project titles, update `public/social-card.svg` as needed, run `npm run social-image` and check the generated preview.

## Checks

Run `npm run lint` and `npm run build`, then preview with `npm start`. Check the mobile menu, keyboard controls, reduced motion, contact redirect and threshold handoff. Pushing to main publishes the portfolio through Vercel.
