# Design QA — Technical AI Lab Portfolio

## Evidence

- Reference: `C:\Users\yuan\AppData\Local\Temp\codex-clipboard-9f0c09c0-e685-4f17-b061-41b68a36a501.png` (1487 × 1058)
- Desktop implementation: `.codex-qa/design-desktop-1440x1024-v2.png` (browser content area 1425 × 1013 at a 1440 × 1024 viewport)
- Normalized comparison: `.codex-qa/design-comparison.png`
- Additional responsive inspection: 820 × 1024 tablet and 390 × 844 mobile
- Pixel density: 1×
- State: initial page load; mobile menu also verified open, Escape-close, and closed

## Comparison history

### Pass 1

- **P1 · Image aspect ratio:** the hero pipeline expanded beyond its intended height because global responsive image sizing did not explicitly preserve height. This pushed the featured-work strip well below the reference fold. Fixed in `app/globals.css` with responsive `height: auto` behavior.

### Pass 2

- Navigation, headline hierarchy, navy/lime palette, technical pipeline, and featured-work strip preserve the reference composition.
- The implementation intentionally adds a recruiter-facing professional summary, a second inquiry action, and an explicit “illustrative, not measured results” caption. These additions shift the role ribbon below the first desktop viewport but preserve the approved hierarchy and avoid unsupported performance claims.
- The generated pipeline illustration matches the subject and visual language of the reference without fake metrics or live-status labels.
- Tablet and mobile layouts have no horizontal overflow, clipped controls, or overlapping sections. The navigation collapses to a labelled button with practical touch targets.

## Accessibility and behavior

- Semantic navigation, headings, sections, and labelled controls are present.
- Keyboard focus is visible; the mobile menu opens from a button and closes with Escape.
- The active navigation state updates through section observation.
- All project and portrait images loaded with descriptive alternative text.
- Reduced-motion preferences disable non-essential animation and smooth scrolling.
- Browser console inspection found no warnings or errors from the application.

## Final result

Passed. No unresolved P0, P1, or P2 findings remain.
