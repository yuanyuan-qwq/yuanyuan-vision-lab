# Design QA — Technical AI Lab Portfolio

## Evidence

### Portfolio direction

- Reference: `C:\Users\yuan\AppData\Local\Temp\codex-clipboard-9f0c09c0-e685-4f17-b061-41b68a36a501.png` (1487 × 1058)
- Desktop implementation: `.codex-qa/design-desktop-1440x1024-v2.png` (browser content area 1425 × 1013 at a 1440 × 1024 viewport)
- Normalized comparison: `.codex-qa/design-comparison.png`
- Additional responsive inspection: 820 × 1024 tablet and 390 × 844 mobile

### SMARTSTOCK gallery

- Source visual truth: three supplied interface captures at approximately 940 × 550 pixels each.
- Browser-rendered implementation: `.codex-qa/smartstock-gallery-focused.png` (577 × 300)
- Combined source/implementation comparison: `.codex-qa/smartstock-comparison.png`
- Desktop viewport: 1280 × 720 CSS pixels at 1× density
- Mobile viewport: 390 × 844 CSS pixels at 1× density

### TomaTrac gallery

- Source visual truth:
  - `E:\Downloads\Project helper\15.jpg` (1920 × 1080), mobile product overview
  - `E:\Downloads\Project helper\14.jpg` (1920 × 1080), disease recognition interface
  - `E:\Downloads\Project helper\TomoTrac.JPG` (2246 × 2058), methodology poster
  - `E:\Downloads\Project helper\21.jpg` (1920 × 1080), CNN training notebook
  - `E:\Downloads\Project helper\22.jpg` (1920 × 1080), YOLO training output
- Desktop full-view evidence: `.codex-qa/tomatrac-desktop-viewport.png` at a 1280 × 900 viewport (1265 × 900 CSS content area)
- Desktop focused evidence: `.codex-qa/tomatrac-gallery-focused.png` (592 × 452)
- Mobile full-view evidence: `.codex-qa/tomatrac-mobile-viewport.png` at a 390 × 844 viewport (375 × 844 CSS content area)
- Combined source/implementation comparison: `.codex-qa/tomatrac-source-implementation-comparison.png` (1800 × 1200)
- State: TomaTrac project card visible with all five supplied images loaded

### Time Management Flutter application

- Source visual truth: `E:\Downloads\Project helper\12.jpg` (1920 × 1080), showing sign-in, focus timer, task creation, and productivity-statistics screens.
- Desktop full-view evidence: `.codex-qa/time-management-desktop.png` at a 1280 × 900 viewport (1265 × 900 CSS content area).
- Desktop focused evidence: `.codex-qa/time-management-focused.png` (580 × 300).
- Mobile full-view evidence: `.codex-qa/time-management-mobile.png` at a 390 × 844 viewport (375 × 844 CSS content area).
- Combined source/implementation comparison: `.codex-qa/time-management-comparison.png` (1800 × 720).
- State: Time Management project card visible with the supplied image loaded; the unrelated expense/banking reference was intentionally excluded.

## Full-view comparison

- The desktop portfolio retains the approved navy-and-lime hierarchy, typography, and project-card system.
- The TomaTrac desktop gallery uses a 577 × 430 CSS-pixel mosaic: the product overview leads, the disease and methodology views support it, and the two training views form a balanced evidence row.
- At 390 × 844, the gallery becomes a two-column layout. Product, disease, and methodology assets span the full card width; CNN and YOLO training remain paired beneath them.
- No horizontal overflow or clipped source content was observed at either viewport.
- The Time Management source remains fully visible at 577 × 300 CSS pixels on desktop and 345 × 230 CSS pixels on mobile, with the surrounding source-purple color blending into the contained image area.

## Focused region comparison

- The side-by-side comparison confirms that all five authentic supplied assets are present and preserve their source content.
- Images use `object-fit: contain`, so phone frames, training curves, console output, and methodology content are not cropped or stretched.
- Each tile has a concise navy-and-lime caption and opens the full-size local image for closer inspection.
- The mobile product overview is visually dominant, while the methodology and training images remain identifiable and accessible at their original size through the full-size links.
- The Time Management comparison confirms all four supplied application screens remain present and uncropped; the caption stays clear without covering important interface content.

## Fidelity surfaces

- **Fonts and typography:** Existing Geist and Geist Mono hierarchy remains unchanged; captions use the established technical-label treatment.
- **Spacing and layout rhythm:** The mosaic aligns to the existing project visual boundaries on desktop and changes to a compact, readable flow on mobile.
- **Colors and visual tokens:** Tile borders, caption overlays, and backgrounds use the established navy, lime, and soft-line tokens.
- **Image quality and asset fidelity:** The five supplied JPEGs are copied directly into `public/`; no source image is regenerated, filtered, or cropped.
- **Time Management image fidelity:** The supplied 1920 × 1080 JPEG is copied directly, rendered with `object-fit: contain`, and linked to its full-size public asset.
- **Copy and content:** Descriptive alternative text and captions identify the product overview, disease recognition, system methodology, CNN training, and YOLO training evidence.

## Accessibility and behavior

- All five images have descriptive alternative text.
- Each full-size image link has an explicit accessible name and a visible keyboard focus state.
- The TomaTrac navigation signal was activated in-browser and correctly scrolled the project into view.
- All image links resolve to local public assets; browser inspection confirmed all five images loaded successfully.
- Browser console inspection found no application warnings or errors.
- The Time Management image has descriptive alternative text, an explicit full-size-link accessible name, a visible keyboard focus treatment, and no responsive overflow.
- Reduced-motion rules continue to disable nonessential animation, and the gallery introduces no interaction trap.

## Comparison history

- Portfolio pass 1 found a hero image aspect-ratio issue; responsive `height: auto` behavior resolved it.
- Portfolio pass 2 passed with no unresolved P0, P1, or P2 findings.
- SMARTSTOCK pass 1 passed without requiring a P0, P1, or P2 fix iteration.
- TomaTrac pass 1 passed: all supplied assets remained uncropped, the desktop hierarchy was clear, the mobile layout was readable, and no P0, P1, or P2 fix iteration was required.
- Time Management pass 1 passed: the supplied product image remained uncropped and legible in both desktop and mobile project cards. No P0, P1, or P2 fix iteration was required.

## Findings

- No actionable P0, P1, or P2 findings.

## Follow-up polish

- P3: The detailed methodology and training text is intentionally compact inside the project card; each tile opens a full-size image for detailed reading.
- P3: Small text inside the Time Management screenshots is compact at card size; the image opens full-size for detailed inspection.

## Fuzzy C-Means gallery QA

- Source visual truth:
  - `C:\Users\yuan\AppData\Local\Temp\codex-clipboard-4f5400cf-07c2-4188-af46-617103bd84d0.png` (1273 x 1353), data preparation, statistics, correlations, and distributions.
  - `C:\Users\yuan\AppData\Local\Temp\codex-clipboard-1f3ae221-42f8-41b5-bf45-0c1fa7a32f16.png` (1212 x 1142), outlier inspection, FCM modelling steps, and clustered results.
- Browser-rendered implementation:
  - Desktop full view: `.codex-qa/fuzzy-desktop.png` at a 1280 x 900 viewport (1265 x 900 CSS content area, 1x density).
  - Desktop focused view: `.codex-qa/fuzzy-focused.png` (577 x 300).
  - Mobile full view: `.codex-qa/fuzzy-mobile.png` at a 390 x 844 viewport (375 x 844 CSS content area, 1x density).
  - Combined source/implementation comparison: `.codex-qa/fuzzy-comparison.png` (1400 x 1200).
- State and layout: both authentic report pages loaded; desktop uses a two-column 576.5 x 300 CSS-pixel gallery, while mobile stacks the complete pages in a 345 x 693.7 CSS-pixel gallery.
- Full-view comparison: the portfolio keeps the approved navy-and-lime project-card system, and no horizontal overflow appears at either viewport.
- Focused comparison: both pages are preserved without crop or distortion. Their source order, diagrams, tables, and text regions remain intact, with full-size links available for detailed reading.
- Fonts and typography: the report artwork remains unmodified; captions use the established Geist Mono technical-label treatment.
- Spacing and layout rhythm: the equal desktop columns align with the existing card boundary; the mobile stack preserves natural aspect ratios and a clear reading order.
- Colors and visual tokens: source-white pages remain neutral against the navy card, while captions and dividers use the established lime and soft-line tokens.
- Image quality and asset fidelity: both supplied PNGs are copied directly, with `object-fit: contain` on desktop and natural aspect ratios on mobile; no regeneration, filtering, stretching, or crop is applied.
- Copy and content: captions distinguish data preparation from FCM modelling, and descriptive alternative text names the visible statistics, correlations, outlier plots, modelling steps, and clustered results.
- Accessibility and behavior: both links have explicit accessible names, visible keyboard focus treatment, successful image loading, and no responsive overflow. Browser console inspection found no warnings or errors.
- Primary interactions tested: responsive stacking and both full-size image links were present and keyboard-addressable in the rendered DOM.
- Comparison history: Fuzzy C-Means pass 1 passed with no actionable P0, P1, or P2 differences, so no fix iteration was required.
- Findings: no actionable P0, P1, or P2 findings.
- Follow-up polish (P3): report text is intentionally compact inside the card; each page opens full-size for detailed reading.

## Dijkstra project image QA

- Source visual truth: `E:\Downloads\Project helper\18.jpg` (1920 x 1080), showing the weighted data-centre network, adjacency matrix, shortest-path output, highlighted route, and outlier analysis.
- Browser-rendered implementation:
  - Desktop full view: `.codex-qa/dijkstra-desktop.png` at a 1280 x 900 viewport (1265 x 889 captured CSS area, 1x density).
  - Desktop focused view: `.codex-qa/dijkstra-focused.png` (577 x 300).
  - Mobile full view: `.codex-qa/dijkstra-mobile.png` at a 390 x 844 viewport (390 x 844 capture, 1x density).
  - Combined source/implementation comparison: `.codex-qa/dijkstra-comparison.png` (1600 x 560).
- State and layout: the authentic 16:9 project board loaded inside the Dijkstra card at 577 x 300 CSS pixels on desktop and 362 x 230 CSS pixels on mobile.
- Full-view comparison: the card stays aligned with the two-column desktop project grid and the single-column mobile flow, with no horizontal document overflow.
- Focused comparison: the network graph, matrix, console output, highlighted optimal route, and outlier-analysis panels are all preserved without crop or distortion. The source-purple background blends with the contained image area.
- Fonts and typography: source typography remains embedded and unmodified; the caption uses the existing Geist Mono technical-label treatment.
- Spacing and layout rhythm: the image uses the established 300-pixel desktop and 230-pixel mobile project-visual heights, retaining consistent card proportions.
- Colors and visual tokens: the authentic purple board is retained while the caption, focus treatment, and card border use the portfolio's navy-and-lime tokens.
- Image quality and asset fidelity: the supplied JPEG is copied directly and rendered with `object-fit: contain`; no regeneration, filtering, stretching, or crop is applied.
- Copy and content: the visible caption identifies shortest-path analysis, while descriptive alternative text names the network, matrix conversion, route, and outlier evidence.
- Accessibility and behavior: the image has descriptive alternative text, the full-size link has an explicit accessible name and keyboard focus treatment, the image loaded successfully, and browser console inspection found no warnings or errors.
- Primary interactions tested: the full-size evidence link is present and keyboard-addressable in the rendered DOM; responsive desktop and mobile states were inspected.
- Comparison history: Dijkstra pass 1 passed with no actionable P0, P1, or P2 differences, so no fix iteration was required.
- Findings: no actionable P0, P1, or P2 findings.
- Follow-up polish (P3): small text inside the evidence board is compact at card size; the image opens full-size for detailed reading.

## Final result

passed
