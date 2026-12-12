# Docketeer's 2026 website refactor

Docketeer's home page used to load React, a 3D engine for the stars and animated GIFs for the demos. Now the browser gets the page as HTML. It can start loading the whale right away and wait to download a demo until someone scrolls to it or presses Play.

## What changed

We kept the original dark gradient and stars, made the whale a little smaller and added an illustration for each feature. The feature and team cards sit in narrower rows. When the last profile ends up in a row by itself, it stays centered.

The navigation highlights the section you're reading. You can open the mobile menu with a keyboard, and the fixed header leaves room for the focused link or heading.

Each of the eight demos has a WebP poster and a video. Videos pause when you scroll past them. If you press Stop, scrolling back won't start them again. The star field has its own pause button. Both the stars and the demos respect your device's reduced motion setting.

## How the site works

Vite builds the page from TypeScript templates. CSS Modules replaced Sass, and a canvas draws the stars in place of Three.js. The site serves its own fonts and includes social previews and security headers. Analytics and Speed Insights are off by default.

We moved the tests from Jest and Babel to Node's built-in test runner and Playwright. The browser tests cover everyday tasks like choosing a demo with a keyboard and reading the cards with enlarged text.

## Local build on December 12, 2026

We built the updated site from the working tree based on `edc4c36`, including the new artwork, layout changes and dependency updates. We ran `npm ci` and `npm run check` on macOS 26.7.1 with Node.js 26.12.1 and npm 11.20.0.

The table compares uncompressed files on disk. The first row counts every file in `dist/`, including recordings that visitors may never play. The second counts the JavaScript referenced by `dist/index.html`. The original figures come from an archived build of `22d612c` using the same Node and npm versions.

| Files | Original build | December 12 build |
| --- | ---: | ---: |
| Entire site | 94.64 MB | 8.61 MB |
| Initial JavaScript | 671.3 kB | 11.5 kB |

Linting, type checks and the production build passed, along with 16 unit tests, nine CI policy tests and 38 Chromium tests. The dependency audit found no known vulnerabilities. The media verifier decoded all 21 video and poster files.

### Local performance

We ran `npm run test:performance` against the local production preview using Lighthouse 13.8.0 and Chromium 160.0.8195.19. Each profile used Lighthouse's default simulated throttling and three cold page loads. The table shows the median for each metric.

| Metric | Mobile | Desktop |
| --- | ---: | ---: |
| Performance score | 89 | 100 |
| Accessibility score | 100 | 100 |
| Best practices score | 100 | 100 |
| SEO score | 100 | 100 |
| Largest contentful paint | 1.86 s | 0.53 s |
| Total blocking time | 402 ms | 0 ms |
| Layout shift (CLS) | 0.001 | 0.002 |

The three mobile scores were 64, 92 and 89. The first run recorded nearly seven seconds of blocking time. Lighthouse flagged a slower CPU than expected on the other two runs. Desktop scored 100 each time. These local tests can't tell us how the site performs on visitors' phones. The automated accessibility checks also leave room for manual testing with a keyboard and screen reader.

In a separate network check, we loaded the local preview with the cache disabled at 390 × 844 and 1440 × 900. At both sizes, the browser loaded 11,543 bytes of decoded JavaScript and requested no GIFs or MP4s before scrolling.

## Earlier PageSpeed Insights results

These saved reports compare two earlier deployments of [docketeer.io](https://docketeer.io/), before and after the original refactor. Each column comes from one lab run with Lighthouse 13.6.0 and Chromium 157. The mobile runs simulated slow 4G. The results describe those deployments only. PageSpeed's download figures count what the browser requested during the test.

| Metric | Mobile before | Mobile after | Desktop before | Desktop after |
| --- | ---: | ---: | ---: | ---: |
| Performance score | 75 | 99 | 49 | 100 |
| Accessibility score | 52 | 100 | 55 | 100 |
| Best practices score | 96 | 100 | 73 | 100 |
| SEO score | 73 | 100 | 73 | 100 |
| Main content loading time (LCP) | 2.4 s | 1.8 s | 0.9 s | 0.4 s |
| Total blocking time | 230 ms | 0 ms | 620 ms | 0 ms |
| Layout shift (CLS) | 0.250 | 0.070 | 1.327 | 0.001 |
| Data downloaded (KiB) | 16,438 | 218 | 8,132 | 217 |

The reports are available for [mobile before](https://pagespeed.web.dev/analysis/https-docketeer-io/i0lpiykegx?hl=en&form_factor=mobile), [mobile after](https://pagespeed.web.dev/analysis/https-docketeer-io/21bvr2s97g?form_factor=mobile), [desktop before](https://pagespeed.web.dev/analysis/https-docketeer-io/i0lpiykegx?hl=en&form_factor=desktop) and [desktop after](https://pagespeed.web.dev/analysis/https-docketeer-io/21bvr2s97g?form_factor=desktop).

The November 21, 2026 release went live after [PR #4](https://github.com/ComfyClicks/Docketeer-Website-2024/pull/4) merged. A second PageSpeed run that afternoon scored 99 on mobile and 100 on desktop. Neither report had real-user data. [Mobile repeat](https://pagespeed.web.dev/analysis/https-docketeer-io/4vt9sbw5yz?form_factor=mobile) · [Desktop repeat](https://pagespeed.web.dev/analysis/https-docketeer-io/4vt9sbw5yz?form_factor=desktop)

See the [README](../README.md) for instructions on running the checks and releasing the site.
