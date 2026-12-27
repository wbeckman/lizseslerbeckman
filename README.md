# lizseslerbeckman.com

Portfolio site for Liz Sesler-Beckman, pianist in Erie, PA. Built with Vite and hosted on GitHub Pages. React powers the live calendar on the Upcoming page.

## Development

Install dependencies and start the local dev server:

```bash
npm install
npm run dev
```

Edit page content in `index.html`, `about/index.html`, `upcoming/index.html`, or `resonance-trio/index.html`. The shared header and head markup are in `src/partials/`.

## Deployment

Deployment is automatic — **just push to `main`**. GitHub Actions will build the site and deploy it to GitHub Pages. You can monitor deploys in the Actions tab of the repository.

GitHub Pages is configured to deploy via GitHub Actions (Settings → Pages → Source: GitHub Actions).

## Calendar

Upcoming gigs are pulled from a public Google Calendar iCal feed, proxied through a Cloudflare Worker at `weathered-mode-3913.wbeckman91715.workers.dev` to handle CORS. No API key required — the calendar is public. If the Worker ever needs to be updated, log in to dash.cloudflare.com → Workers & Pages.
