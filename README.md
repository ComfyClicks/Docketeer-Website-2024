# Docketeer Website

The public website for [Docketeer](https://docketeer.io/), an open-source Docker and Kubernetes management application. This repository contains the marketing website, not the application itself.

See [2026 Refactor](docs/2026-REFACTOR.md) for the modernization summary and measured results.

## Local development

Use Node.js **26.x** and npm **11.20.0**, as specified in `package.json`. After installing Node.js:

```sh
npm install --global npm@11.20.0
npm ci
npm run dev -- --host 127.0.0.1
```

Open the URL printed by Vite. Preview a production build with `npm run build`, then `npm run preview -- --host 127.0.0.1`. Keep local servers on loopback.

The build generates static HTML from small TypeScript template functions. Visitors receive plain JavaScript for navigation, demo playback and animation. Keep markup in the components and browser behavior in their matching TypeScript modules. Use the `html` tag from `src/html.ts` to compose templates; it escapes text and quoted attribute values. The development server renders the same templates and reloads the page when source files change.

## Project structure

- `src/components/`: page sections, shared components and content data.
- `src/assets/`: source images and media, plus optimized variants.
- `public/`: static files, including crawl resources and social-sharing artwork.
- `tests/unit/`: Node logic tests and HTML template checks.
- `tests/e2e/`: Playwright browser and accessibility checks.
- `scripts/`: CI policies, media processing and deployment verification.
- `docs/2026-REFACTOR.md`: refactor rationale and results.

## Validation and CI

Before submitting changes, run:

```sh
npm run check
npm run audit:ci
```

`check` runs Oxlint, the TypeScript checks and production build, Node logic tests, and CI-policy tests. Use `npm run test:watch` during development. Node runs the TypeScript tests directly; use explicit `.ts` extensions when importing source files in those tests.

For browser/accessibility checks and performance measurements, install Chromium once, then build before testing:

```sh
npx --no-install playwright install chromium
npm run build
npm run test:browser
npm run test:performance
```

`test:browser` includes the UI regression checks and the broader desktop/mobile browser suite. Use `npm run test:ui` to run just the UI regression checks.

Automatic GitHub Actions checks run for relevant pull requests targeting `master`, including the Playwright UI regression checks. Additional desktop/mobile browser or performance checks are available through **Actions → Website checks → Run workflow**. There are no scheduled runs. Generated reports remain in ignored `reports/`, `playwright-report/` and `test-results/` directories.

Dependency audit rules are in `scripts/ci/audit.mjs`, with regression tests alongside it. The policy rejects production vulnerabilities and unexpected development advisories. Its narrow historical Picomatch exception expires December 17, 2026; review the advisory and dependency paths before changing or extending it. Do not run `npm audit fix` as part of setup.

## Updating media

Update source assets and regenerate their optimized variants rather than editing generated files alone. From the repository root:

```sh
python3 scripts/media/optimize-static.py
```

This regenerates portraits and logos using ImageMagick (`magick`) and `cwebp` on PATH. Inspect the resulting crops and review the asset diff.

Demo conversion requires Python 3.10+ and FFmpeg/ffprobe on PATH. FFmpeg must include the `libx264`, `libaom-av1` and `libwebp` encoders. The demo definitions in `scripts/media/demos.py` cover exactly the eight demos used by the website.

Generate and verify a separate set for review:

```sh
python3 scripts/media/convert-demos.py --output-dir reports/media/review
python3 scripts/media/verify-demos.py --output-dir reports/media/review
```

Compare posters and playback with the current site before copying the reviewed files into `src/assets/demos/optimized/recordings/`. Omit `--output-dir` to generate or verify that directory directly. The tools produce only the current H.264/AV1 videos and WebP posters. Verification checks codecs, dimensions, source durations and complete decoding. Detailed results go in ignored `reports/media/`.

## Deployment

The existing Vercel Hobby project is `docketeer-2026/docketeer-website-2024`, connected to this repository with production branch `master`. Build settings are Vite, repository root, `npm run build`, and output directory `dist`. The Node.js version for new builds comes from `engines.node` in `package.json`. A feature-branch push does not update production.

1. Run validation and create a preview deployment for the intended branch or commit in the existing Vercel project.
2. Confirm its commit and build logs. Check mobile navigation, keyboard focus, feature cards, demo playback, images and browser console errors.
3. Record the current production deployment as a rollback target before releasing. Merge the reviewed changes into `master` through the normal review process, then verify that the resulting production deployment serves `docketeer.io`.
4. Compare the served release with a local build of the same source and environment settings:

   ```sh
   mkdir -p reports/release
   node scripts/ops/verify-deployment.mjs https://docketeer.io/ reports/release/check.json
   ```

The verifier reads public responses and checks metadata, entry assets, crawl files and security headers; it does not deploy. Use a fresh output filename for each run. If verification fails or important behavior regresses, restore the recorded known-good deployment through Vercel’s rollback controls and verify the public site again.

### Optional monitoring

Monitoring defaults to off. After verifying the corresponding free-tier services in the existing Vercel project, set the chosen `VITE_ENABLE_WEB_ANALYTICS` and `VITE_ENABLE_SPEED_INSIGHTS` switches to `true` in **Production**, then rebuild/deploy. See `.env.example` for the supported switches.

Monitoring does not initialize on local or preview origins and respects supported privacy preferences. Verify actual script delivery, payloads and dashboard ingestion after activation. To disable an integration, set its switch to `false` and redeploy. Enabling source integrations alone does not prove production monitoring is working.
