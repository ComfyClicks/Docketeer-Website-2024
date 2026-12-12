# Docketeer website

This repo powers [docketeer.io](https://docketeer.io/), the home page for Docketeer's open-source Docker Desktop extension. You can edit the site, play its demos and run the tests without installing Docker or Kubernetes.

The [2026 refactor notes](docs/2026-REFACTOR.md) explain how the site changed and how we measured it.

## Run the site locally

Use Node.js **26.x** and npm **11.20.0**. If you need to change your npm version, run `npm install --global npm@11.20.0` after installing Node.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open the address Vite prints in your terminal, usually [http://127.0.0.1:3001](http://127.0.0.1:3001). The page reloads when you edit files in `src/`. Keep local servers bound to `127.0.0.1`.

To preview the production site locally, run `npm run build` followed by `npm run preview -- --host 127.0.0.1`.

## Where to make changes

| What you're changing | Where to look |
| --- | --- |
| Page layout and text | Each section has a folder in [src/components](src/components/). |
| Feature descriptions and demo details | [featureData.ts](src/components/Features/featureData.ts) and [demoData.ts](src/components/Demo/demoData.ts) |
| Team profiles and social links | [currDocketeerTeam.ts](src/components/Team/currDocketeerTeam.ts) for profiles with portraits, [others.ts](src/components/Team/others.ts) for additional contributors |
| Colors, spacing and typography | [global.css](src/global.css) for shared styles, the CSS module next to each component for section styles |
| Images and recordings | [src/assets](src/assets/) for source files and optimized copies |
| Sitemap, icons and social sharing image | [public](public/) |

Vite uses the same TypeScript templates in development and during the production build. The build writes the page to `dist/index.html`, so visitors can read it before JavaScript starts. Use the [`html` template tag](src/html.ts) for markup. It escapes text and quoted attribute values. Keep browser behavior such as navigation and playback in separate modules.

## Check your changes

Run these commands before opening a pull request.

```sh
npm run check
npm run audit:ci
```

`check` runs Oxlint, checks TypeScript, builds the site and runs the [unit tests](tests/unit/) and [CI policy tests](scripts/ci/). Use `npm run test:watch` while working on the unit tests. Node runs them directly, so include the `.ts` extension when importing a TypeScript file in a test.

`audit:ci` fails on any production vulnerability. For development dependencies, high and critical findings fail the check. Low and moderate findings appear in the report. Avoid running `npm audit fix` during setup because it can change the lockfile.

The [audit policy](scripts/ci/audit.mjs) allows one Picomatch advisory on specific development paths until midnight UTC on December 17, 2026. Review the affected packages before changing the exception.

### Browser and performance tests

Install Chromium the first time you run these tests and whenever you update Playwright. Both suites use the most recent production build. You can skip the build step if you just ran `npm run check` and haven't changed the site since.

```sh
npx --no-install playwright install chromium
npm run build
npm run test:browser
npm run test:performance
```

- `npm run test:ui` runs the quick checks for layout and interactions.
- `npm run test:browser` includes those checks plus desktop and mobile tests for navigation, playback and accessibility. See [tests/e2e](tests/e2e/).
- `npm run test:performance` runs Lighthouse three times per device profile. It also checks that the initial page loads at most [350,000 bytes of decoded JavaScript](scripts/ci/performance-policy.mjs) and requests no GIFs or MP4s.

[GitHub Actions](.github/workflows/run_tests.yml) runs the quick checks, including `test:ui`, on pull requests to `master` that touch the site, tests or build configuration. To add the desktop and mobile checks or run Lighthouse, choose **Actions → Website checks → Run workflow** and select **browser** or **performance**. There are no scheduled runs.

Local reports go in `reports/`, `playwright-report/` and `test-results/`. Git ignores all three directories.

## Update images and demos

### Portraits and logos

Edit the source images first. For example, the hero whale comes from `src/assets/docketeerlogo.png`. Install ImageMagick and the WebP tools so your shell can find `magick` and `cwebp`. From the repo root, run the following command and check the resulting crops in `src/assets/optimized/`.

```sh
python3 scripts/media/optimize-static.py
```

### Demo recordings

[scripts/media/demos.py](scripts/media/demos.py) lists the eight recordings. To convert them, use Python 3.10 or later, FFmpeg and ffprobe. Your FFmpeg build needs the `libx264`, `libaom-av1` and `libwebp` encoders.

Generate a separate copy so you can compare the new posters and videos with the current ones.

```sh
python3 scripts/media/convert-demos.py --output-dir reports/media/review
python3 scripts/media/verify-demos.py --output-dir reports/media/review
```

The verifier checks the file list, codecs, dimensions and durations, then decodes each file. Review the posters (WebP) and videos (H.264 and AV1) before copying them into `src/assets/demos/optimized/recordings/`. Without `--output-dir`, both commands work directly in that directory. Reports go in `reports/media/`.

## Release the site

Use the existing Vercel project `docketeer-2026/docketeer-website-2024`. The production branch is `master`. Vercel runs `npm run build` from the repo root with the Vite preset and serves `dist/`. Keep the Node version in sync with `engines.node` in [package.json](package.json).

1. Run the checks above and open a Vercel preview for the commit you plan to release. Confirm the commit in the build logs.
2. Try the mobile menu, tab through the page and play the demos. Check the cards, images and browser console.
3. Save the current production deployment URL in case you need to roll back. Once the pull request is approved, merge it into `master` and confirm that [docketeer.io](https://docketeer.io/) serves the new deployment.
4. Build the same commit locally with the same environment settings, then compare it with the live site.

```sh
mkdir -p reports/release
node scripts/ops/verify-deployment.mjs https://docketeer.io/ reports/release/check.json
```

The verifier reads the public site and compares metadata, scripts, styles, crawl files and security headers. It doesn't deploy anything. Choose a new report filename each time. If a release breaks the site, roll back to the saved deployment in Vercel and repeat the checks.

### Optional monitoring

Web Analytics and Speed Insights are off by default. Check that the service you want is available on the project's plan, then enable it in Vercel. Set the matching variable from [.env.example](.env.example) to `true` in **Production** and redeploy.

- `VITE_ENABLE_WEB_ANALYTICS` enables Web Analytics.
- `VITE_ENABLE_SPEED_INSIGHTS` enables Speed Insights.

Monitoring runs only on `https://docketeer.io`. It skips browsers that send Global Privacy Control or Do Not Track. After a release, check that the scripts load, inspect what they send and confirm that data appears in the Vercel dashboard. To turn a service off, set its variable to `false` and redeploy.
