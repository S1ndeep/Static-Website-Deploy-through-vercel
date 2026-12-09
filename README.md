# Sri Chanukya School · Beyond the Horizon

A local school website with twelve connected WebGL chapters and separate artwork for each chapter when WebGL is unavailable. Desktop and portrait visitors get individual camera compositions. Navigation and admissions stay available throughout the experience.

## Preview locally

Use Node.js 22.13 or later on the Node 22 LTS line, or another supported release.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). On phones, Pause motion and Rotate campus are directly below the opening admissions links. If 3D is unavailable, Rotate campus switches between two rendered views. There is no motion to pause in the still preview. The live view follows the device’s reduced-motion preference until the visitor chooses Resume motion. The academic and technology chapters also let you focus individual objects.

## Prepare a release

Build from this repository with the committed lockfile and a supported Node.js runtime. Run `npm ci`, `npm run lint` and `npm run build`. Configure the existing Next.js host to build with `npm run build`. A Node host can serve the result with `npm start`. The public pages and enquiry drafts require no application environment variables.

On a staging URL, verify the campus opening, admissions and contact links, the three policy pages, and `/sitemap.xml`. Use the existing public domain and retain the previous release for rollback. The [deployment notes](docs/delivery.md) describe the school's publication checks.

## Prepare the GitHub review

Review tracked and untracked website files with `git status --short`. Use a review branch and the configured `origin` remote. Run both validation scripts before pushing that branch. The existing Vercel project may create previews from GitHub pushes. Merge to the production branch only once the school has approved the release, including the [privacy disclosures](docs/google-play-privacy-audit.md).

## Verify the production build

```sh
npm run lint
npm run build
npm start -- --hostname 127.0.0.1 --port 3010
```

In another terminal:

```sh
npx playwright install firefox webkit
node scripts/check-site.mjs
node scripts/check-google-play-privacy.mjs
```

The suite uses locally installed Chrome and Edge channels plus Playwright’s Firefox and WebKit. Set `SCS_PREVIEW_URL` to change the test address or `SCS_RECORD=0` to skip the video.

- [Chanakya emblem](docs/visual-upgrade/chanakya-emblem.png) · Current campus opening · [Desktop](docs/visual-upgrade/after/desktop-arrival.jpg) · [Mobile](docs/visual-upgrade/after/mobile-arrival.jpg) · [Mobile fallback](docs/visual-upgrade/after/fallback-mobile-arrival.jpg)
- Previous design comparison · [Before and after](docs/visual-upgrade/comparison.jpg) · [Fallback artwork overview](docs/visual-upgrade/fallback-overview.jpg)
- [Scroll-through recording](docs/visual-upgrade/scroll-through.webm)
- [Visual audit, asset sources, performance and backup](docs/visual-upgrade/notes.md) · [Machine-readable results](docs/visual-upgrade/verification.json)
- [Institutional source audit and release workflow](docs/delivery.md) · [School photograph inventory](docs/assets.md)

School data is in `src/data/site.ts` and `src/data/horizons.ts`. The school office confirms current admissions dates and transport availability.