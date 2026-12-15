# Navbar verification

The sticky header was checked at 360, 768, and 1280 px in both themes. Each combination has screenshots showing the header over plain text, the profile image, and project cards.

| Width | Theme | Text | Image | Project cards |
| ---: | --- | --- | --- | --- |
| 360 | Light | [View](light-360-text.png) | [View](light-360-image.png) | [View](light-360-projects.png) |
| 360 | Dark | [View](dark-360-text.png) | [View](dark-360-image.png) | [View](dark-360-projects.png) |
| 768 | Light | [View](light-768-text.png) | [View](light-768-image.png) | [View](light-768-projects.png) |
| 768 | Dark | [View](dark-768-text.png) | [View](dark-768-image.png) | [View](dark-768-projects.png) |
| 1280 | Light | [View](light-1280-text.png) | [View](light-1280-image.png) | [View](light-1280-projects.png) |
| 1280 | Dark | [View](dark-1280-text.png) | [View](dark-1280-image.png) | [View](dark-1280-projects.png) |

Checks passed:

- The header remains sticky at the top after scrolling; no scroll-direction or translateY hiding remains.
- Theme-aware foreground text maintains at least 4.5:1 contrast against worst-case black/white backdrops at the top and scrolled opacity levels.
- Section anchors clear the 80 px header plus the safe-area inset.
- The mobile menu still opens/closes, traps focus, dismisses from its backdrop, and locks/restores body scrolling.
- `npm run typecheck`, `npm run lint`, and `npm run build` pass. The Playwright suite reported 16 passed and 2 desktop skips; focused navbar/menu checks passed at the target breakpoints.
