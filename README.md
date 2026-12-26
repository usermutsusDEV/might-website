# Might official website

Static React/Vite site for the official Might browser website.

## Local development

```bash
npm install
npm run dev
```

## Releases

Release metadata lives in `src/releases.js`. To add a release, add its ZIP archives to `public/releases/`, then add a release object and mark the latest one as `current: true`.

For GitHub Releases, change each `url` in `src/releases.js` to its release asset URL. This avoids committing large archives to the website repository. GitHub Pages itself cannot host files larger than 100 MB, so GitHub Releases is recommended for these current files.

## Deploy

Run `npm run build`, then deploy `dist/` to Netlify, Cloudflare Pages, or Vercel. Netlify and Vercel routing are already configured for the site’s five URLs.

GitHub Pages is configured for this repository. Releases are hosted on GitHub Releases because GitHub Pages cannot host the current Windows archive, which exceeds its 100 MB individual-file limit.
