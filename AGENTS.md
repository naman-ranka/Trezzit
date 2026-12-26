# trezzit.com: the marketing site

**This repository is public.** Nothing private goes into it: no logins, no
internal notes, nothing copied from the private Trezzit repos. Pages, SEO,
structure, preview and deploy: `README.md`. This page is what the files
can't tell you.

## What a visitor reads is the owner's decision

Propose wording, don't ship it. What the site says now rests on this:

- Never introduce Trezzit as a bill-splitting app. Splitting is one way
  expenses enter the ledger. Pages for a splitting search (`/split`,
  `/trips`, `/roommates`) may lead with the split, and each still shows the
  reader their own share landing in their own spending.
- Don't say "itemized ledger" to visitors; show it, as the home hero does.
- Keep it short: use-case pages are 220 to 320 words, FAQ answers one
  sentence.
- Every product claim is true of the app today. If you can't verify one
  against the code, leave it out.
- Made-up data is vegetarian: no meat, fish, seafood or egg in sample
  receipts, demos or screenshots.

## What only the owner changes

- **The text of the legal pages** (`privacy`, `terms`, `your-data`,
  `delete-account`, `support`). Store and directory listings point reviewers
  at them, and each sentence is a promise about people's data. A privacy
  change waits until the behaviour it describes is live, and the effective
  date is the owner's call. Restyling is fine if text, ids and links diff
  identical against `main`. Edit inside `<article class="doc">` by hand;
  never regenerate them (the HTML here is the newest text), and tell the
  owner the Markdown source needs the same change.
- **The URLs and anchors.** `/delete-account` is required by Google Play;
  `/support`, `/privacy` and `/mcp` are in the listings, and the Claude
  directory needs working example prompts on `/mcp`. The app links to
  `/privacy#who-helps-us-run-trezzit`. Never rename or remove any, the old
  `/mcp` anchors included.
- **What `/mcp` says the connector can do**, tool names included.
- **Store wording.** The badges are the stores' official artwork: never
  recoloured or redrawn, never under 40px high, never beside "free" or a
  price. `/splitwise-alternative` has no store button beside "Sign up and
  import": nobody has checked the import in the phone apps.

## Working here

- Preview with `npx serve public -l 4173` (a plain file server 404s every
  nav link; `vercel.json` redirects don't apply locally). `npm run build`
  only rewrites a stylesheet no page loads: it must pass on Vercel, but
  don't commit its output.
- A merge to `main` deploys to trezzit.com, and the owner merges. There is no
  CI: check each changed page at 320, 390 and 1280 px, light and dark, with
  JavaScript off and the console open.
- **A rejected deploy is silent.** A key Vercel no longer accepts in
  `vercel.json` once left a nine-month-old site live with no error. After a
  merge, look for the new production deployment.
- The nav and footer are repeated in every page: change all of them.
- **Figures are computed and also typed by hand.** The demos compute them
  with `_kit/split-engine.js` (its tests: `/assets/_kit/test`); the static
  tables, no-JavaScript fallbacks, `aria-label`s, JSON-LD and share images
  repeat them. Change a sample and all of those change. FAQ JSON-LD equals
  the visible text word for word.
- A sample receipt is always labelled as a sample, also when a visitor
  leaves and returns in the middle of a real scan.
- **Scanning your own photo** loads the app's scanner (`/embed/scan.js`)
  and is live only on trezzit.com and this site's Vercel previews. The
  backend's CORS settings match the preview host pattern: renaming the Vercel
  project breaks preview scans. This site merges last, after the backend
  and the app.
- `<html data-os>` is set before first paint, and `/app` sends a phone to its
  store; with JavaScript off every page still shows the web button and both
  badges. Opened from the app (`?in-app=1`, remembered for the tab), a page
  never shows a store offer. The QR code is a committed picture of `https://trezzit.com/app`.
- Reserve a demo's height: a late font or a loading demo must not move the
  page. Update `lastmod` in `sitemap.xml` when a page's content changes.
- No page uses `scripts/optimize_images.py`, `input.css`, the Tailwind and
  PostCSS configs or `assets/.well-known/`, but Vercel's build needs
  `input.css` and the configs. Don't build on them; removing any is the
  owner's call.
- Keep the `/s/:token` redirect in `vercel.json`: shared bill links may use it.
