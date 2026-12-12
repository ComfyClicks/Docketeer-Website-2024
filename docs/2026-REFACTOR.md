# Docketeer website modernization

Docketeer's public website was modernized by removing unnecessary dependencies and updating the remaining ones, bringing the site up to date and improving security. The changes also reduced downloads, improved the mobile experience, and made navigation and demos easier to use while keeping the site's branding and content.

## What changed

- Updated Vite, TypeScript and the remaining dependencies. Added linting and type checks, and replaced the old Jest/Babel test setup with Node's built-in test runner and Playwright.
- Replaced React with static HTML templates and plain JavaScript controls, removing it from the site, build and tests. The hero can load without waiting for scripts.
- Removed unused dependencies, outdated media and duplicate artwork, replaced Sass with plain CSS and CSS Modules, and replaced the Three.js background with a smaller Canvas star field.
- Optimized images, converted animated demos to video, and hosted fonts locally. Updated media tools to generate only the files used by the site. Demo videos download when they come into view or someone presses Play.
- Fixed mobile navigation, section links, keyboard focus and responsive layouts. Added consistent playback controls and support for reduced motion.
- Reduced background animation work and added a pause button. Demo videos pause offscreen and resume without overriding Stop or reduced-motion preferences.
- Shared repeated content and components. Improved search and social-sharing metadata, added security headers, and added optional privacy-aware monitoring.

## Before and after

These saved PageSpeed Insights reports compare the original live website with the deployed refactor. Both used Lighthouse 13.6.0 and Chromium 157, with a simulated mobile device on slow 4G and a desktop profile. Each column represents one lab run, not real-user data.

| Metric | Mobile before | Mobile after | Desktop before | Desktop after |
| --- | ---: | ---: | ---: | ---: |
| Performance score | 75 | 99 | 49 | 100 |
| Accessibility score | 52 | 100 | 55 | 100 |
| Best practices score | 96 | 100 | 73 | 100 |
| SEO score | 73 | 100 | 73 | 100 |
| Main content loading time (LCP) | 2.4 s | 1.8 s | 0.9 s | 0.4 s |
| Browser blocking time | 230 ms | 0 ms | 620 ms | 0 ms |
| Layout shift (CLS; lower is better) | 0.250 | 0.070 | 1.327 | 0.001 |
| Data downloaded (KiB) | 16,438 | 218 | 8,132 | 217 |

The reports are available for [mobile before](https://pagespeed.web.dev/analysis/https-docketeer-io/i0lpiykegx?hl=en&form_factor=mobile), [mobile after](https://pagespeed.web.dev/analysis/https-docketeer-io/21bvr2s97g?form_factor=mobile), [desktop before](https://pagespeed.web.dev/analysis/https-docketeer-io/i0lpiykegx?hl=en&form_factor=desktop) and [desktop after](https://pagespeed.web.dev/analysis/https-docketeer-io/21bvr2s97g?form_factor=desktop).

Local build sizes compare the archived original (`22d612c`) with the current working tree. Both used Node 26.12.1 and npm 11.20.0. These are uncompressed file sizes, separate from the download figures above.

| Build size | Before | After |
| --- | ---: | ---: |
| Complete website build | 94.64 MB | 8.58 MB |
| Initial JavaScript | 671.3 kB | 11.1 kB |

## Latest checks

The current working tree passed linting, type checks, the production build, 16 Node logic tests, nine CI-policy tests and 33 Chromium browser tests. All 26 previous unit-test cases were retained: 16 run in Node and ten now run in Playwright alongside the existing browser tests. The dependency audit found no vulnerabilities. Five before-and-after screenshot pairs matched exactly across desktop, mobile and narrow layouts.

Local Lighthouse performance scores were 100 on mobile and desktop. These are medians of three cold runs per profile on macOS, using Node 26.12.1, npm 11.20.0, Chromium 159 and Lighthouse 13.6.0 with simulated mobile and desktop throttling. They are separate from the live-site comparison above. Moving the tests removed 31 development packages; it does not itself make the website faster.

A local playback check also confirmed that videos stop decoding frames when scrolled offscreen. Actual hidden-tab transitions and physical-device behavior still need manual testing. Automated accessibility scores do not establish full accessibility compliance.

See [README](../README.md) for setup, checks and deployment instructions. Detailed reports and measurement evidence are kept outside the repository in the Docketeer Website archive.
