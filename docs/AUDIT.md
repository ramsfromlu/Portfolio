# Portfolio Animation and Responsive Baseline

Date: 2026-12-15

## Environment

- Next.js 16.5.1 App Router, React 19.3.1, Tailwind CSS 4.3.3, Framer Motion 15.0.2.
- Microsoft Edge 159.0.4402.55 was used for browser measurements.
- Lighthouse 13.8.0 ran against the production build at `http://127.0.0.1:3001`.
- The existing Chromium Playwright binary cannot launch in this Windows environment (`spawn UNKNOWN`). Production smoke checks and viewport captures therefore used Edge through Playwright.
- No source files were changed to collect this baseline. The existing Contact light-theme fix was already in the worktree.

## Lighthouse baseline

| Form factor | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT | INP |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Desktop | 100 | 100 | 100 | 100 | 0.3 s | 0 | 0 ms | Not available in this lab run |
| Mobile | 84 | 100 | 100 | 100 | 1.0 s | 0 | 620 ms | Not available in this lab run |

Lighthouse reported 428 KiB total transferred on desktop and 376 KiB on mobile. The page loaded 243,777 bytes of JavaScript across nine script resources. The mobile audit is below the requested Performance target of 90; it is the baseline, not a post-upgrade result. INP is a field metric and was not provided by this local Lighthouse run; the browser's event observer also received no interaction sample.

Raw reports: [desktop Lighthouse JSON](audit/baseline/lighthouse-desktop.json), [mobile Lighthouse JSON](audit/baseline/lighthouse-mobile.json).

## Responsive baseline

The production page was captured at 18 viewport sizes: 280×850, 320×850, 360×850, 375×850, 390×850, 412×850, 480×850, 600×850, 768×850, 820×850, 844×390 (phone landscape), 1024×768 (tablet landscape), 1024×900, 1180×850, 1280×900, 1440×900, 1920×1080, and 2560×1440.

No viewport had document-level horizontal scrolling (`documentElement.scrollWidth` did not exceed `clientWidth`). At 280 px, however, the four Skills cards measured about 269 px inside a 248 px grid track and were clipped by their parent. This is an internal overflow defect despite the page itself not scrolling horizontally.

At 280 px, the project carousel's four screenshot-picker buttons were only 12×12 px. The mobile menu opened, but Escape did not close it. The current mobile menu also has no focus trap or body-scroll lock. These controls and behaviors need improvement.

The hero uses a `100vh`-based minimum height, rather than a small-viewport-safe unit. The global reduced-motion stylesheet exists, but not every Framer Motion component has an explicit reduced-motion policy. The mobile screenshot also shows dense, tall single-column content; section spacing and text wrapping should be reviewed without changing the approved content or visual identity.

The full-page baseline screenshots include all page sections at each viewport:

| Viewport | Screenshot |
| --- | --- |
| 280×850 | [280x850.jpg](audit/baseline/280x850.jpg) |
| 320×850 | [320x850.jpg](audit/baseline/320x850.jpg) |
| 360×850 | [360x850.jpg](audit/baseline/360x850.jpg) |
| 375×850 | [375x850.jpg](audit/baseline/375x850.jpg) |
| 390×850 | [390x850.jpg](audit/baseline/390x850.jpg) |
| 412×850 | [412x850.jpg](audit/baseline/412x850.jpg) |
| 480×850 | [480x850.jpg](audit/baseline/480x850.jpg) |
| 600×850 | [600x850.jpg](audit/baseline/600x850.jpg) |
| 768×850 | [768x850.jpg](audit/baseline/768x850.jpg) |
| 820×850 | [820x850.jpg](audit/baseline/820x850.jpg) |
| 844×390, phone landscape | [844x390.jpg](audit/baseline/844x390.jpg) |
| 1024×768, tablet landscape | [1024x768.jpg](audit/baseline/1024x768.jpg) |
| 1024×900 | [1024x900.jpg](audit/baseline/1024x900.jpg) |
| 1180×850 | [1180x850.jpg](audit/baseline/1180x850.jpg) |
| 1280×900 | [1280x900.jpg](audit/baseline/1280x900.jpg) |
| 1440×900 | [1440x900.jpg](audit/baseline/1440x900.jpg) |
| 1920×1080 | [1920x1080.jpg](audit/baseline/1920x1080.jpg) |
| 2560×1440 | [2560x1440.jpg](audit/baseline/2560x1440.jpg) |

Machine-readable viewport results: [responsive-baseline.json](audit/baseline/responsive-baseline.json).

## Existing checks and features

- `npm run typecheck`, `npm run lint`, and `npm run build` pass at baseline.
- `npm run test:e2e` cannot run cleanly with the bundled Chromium binary. Its baseline also has brittle assertions: it expects a mobile menu immediately after a click before hydration, matches two identical carousel captions, and assumes a specific dark-mode class after a theme-toggle click.
- Edge production smoke checks confirmed that the mobile menu opens, the theme toggle switches both themes, the Web filter shows LumBarong, and project navigation works. There were no browser page errors during those checks.
- Real iOS/Android devices, Safari, Firefox, WebKit, axe, and 4× CPU-throttled scroll smoothness have not been tested yet.

## Post-upgrade results

The final production build was audited in Microsoft Edge 159 at `http://127.0.0.1:3001`. Desktop scored 100 in Performance, Accessibility, Best Practices, and SEO. Two mobile Lighthouse runs scored 87 and 82; both reported 0.9 s LCP and zero CLS, while TBT varied from 520 ms to 760 ms. The mobile Performance target of 90 was not met, and the spread indicates substantial lab-run variability. The first run transferred 437 KiB overall versus 376 KiB at baseline, so the mobile performance result is mixed rather than a conclusive improvement.

Raw reports: [desktop Lighthouse JSON](audit/after/lighthouse-desktop.json), [mobile Lighthouse JSON (87)](audit/after/lighthouse-mobile.json), [mobile repeat (82)](audit/after/lighthouse-mobile-repeat.json).

The same 18 viewport sizes were captured after the upgrade. A browser scan at each size found no document-level horizontal overflow.

| Viewport | Post-upgrade screenshot |
| --- | --- |
| 280×850 | [280x850.jpg](audit/after/280x850.jpg) |
| 320×850 | [320x850.jpg](audit/after/320x850.jpg) |
| 360×850 | [360x850.jpg](audit/after/360x850.jpg) |
| 375×850 | [375x850.jpg](audit/after/375x850.jpg) |
| 390×850 | [390x850.jpg](audit/after/390x850.jpg) |
| 412×850 | [412x850.jpg](audit/after/412x850.jpg) |
| 480×850 | [480x850.jpg](audit/after/480x850.jpg) |
| 600×850 | [600x850.jpg](audit/after/600x850.jpg) |
| 768×850 | [768x850.jpg](audit/after/768x850.jpg) |
| 820×850 | [820x850.jpg](audit/after/820x850.jpg) |
| 844×390, phone landscape | [844x390.jpg](audit/after/844x390.jpg) |
| 1024×768, tablet landscape | [1024x768.jpg](audit/after/1024x768.jpg) |
| 1024×900 | [1024x900.jpg](audit/after/1024x900.jpg) |
| 1180×850 | [1180x850.jpg](audit/after/1180x850.jpg) |
| 1280×900 | [1280x900.jpg](audit/after/1280x900.jpg) |
| 1440×900 | [1440x900.jpg](audit/after/1440x900.jpg) |
| 1920×1080 | [1920x1080.jpg](audit/after/1920x1080.jpg) |
| 2560×1440 | [2560x1440.jpg](audit/after/2560x1440.jpg) |
