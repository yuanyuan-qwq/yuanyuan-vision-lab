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

## Final result

passed
