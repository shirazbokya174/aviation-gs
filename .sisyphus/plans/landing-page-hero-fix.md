# Landing Page Hero Section Fixes

## TL;DR

> **Quick Summary**: Fix padding issues, convert two-card design to single card with aviation images, and resolve footer gap in the landing page hero section.
>
> **Deliverables**:
>
> - Hero section with proper padding and breathing space
> - Single card design with aviation images (user-provided)
> - Full-height layout with no footer gap
> - Card design matching TitanX reference style
>
> **Estimated Effort**: Short
> **Parallel Execution**: NO - sequential task (single file)
> **Critical Path**: Fix padding → Convert to single card → Fix footer gap

---

## Context

### Original Request

User is experiencing several issues with their landing page hero section:

1. No padding / breathing space in components
2. Right-side cards don't match the TitanX reference design
3. Need to convert two cards into single card with aviation images
4. Gap at bottom above footer (content not taking full height)

### Interview Summary

**Key Discussions**:

- Padding issue: "what we facing there is no breathing space in components i dont see any padding"
- Reference: User uploaded reference image showing left content + right two cards
- Images: User will handle image generation themselves ("assume image already created")

### Research Findings

- Use `100dvh` (dynamic viewport height) instead of hardcoded `calc(100vh-140px)`
- Hero sections need 80-120px vertical padding on desktop
- Use 8px grid spacing system: 16px, 24px, 32px, 48px for breathing room
- Single centered card pattern is modern best practice for hero sections

---

## Work Objectives

### Core Objective

Fix the landing page hero section to have proper padding, single card design with aviation images, and full-height layout without footer gaps.

### Concrete Deliverables

- Updated hero section with proper padding (80-120px vertical)
- Single card replacing the two "From/To" cards with image placeholder
- Fixed footer gap using proper `min-h-[calc(100dvh-80px)]` calculation
- Card design matching TitanX reference style

### Definition of Done

- [ ] Hero section has visible padding and breathing space
- [ ] Two cards replaced with single card containing image
- [ ] No gap between main content and footer
- [ ] Card design matches reference (rounded corners, shadows, borders)

### Must Have

- Proper padding on all hero elements
- Full viewport height layout working correctly
- Single card with image placeholder ready for user's aviation image

### Must NOT Have

- No padding / cramped elements
- Two separate cards (old design)
- Gap above footer
- Hardcoded height calculations that break on mobile

---

## Verification Strategy

> **ZERO HUMAN INTERVENTION** — ALL verification is agent-executed.

### QA Policy

Every task MUST include agent-executed QA scenarios:

- **Frontend/UI**: Use Playwright to verify layout, take screenshots

### Test Decision

- **Infrastructure exists**: NO (no test framework in this project)
- **Automated tests**: None needed for this CSS fix
- **Agent-Executed QA**: Playwright for visual verification

---

## Execution Strategy

This is a single-file fix in `apps/web/app/(public)/page.tsx`. No parallelization needed.

---

## TODOs

- [ ] 1. Fix hero section padding and add breathing space

  **What to do**:
  - Update hero container padding from `py-20 lg:py-32` to proper spacing
  - Add internal padding to card components
  - Add spacing between elements in the card (16px, 24px increments)
  - Ensure 80-120px vertical padding on desktop

  **Must NOT do**:
  - Remove existing structure, just add padding
  - Overcrowd elements

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: This is primarily a CSS/styling fix for visual layout
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - None needed for this CSS task

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Sequential
  - **Blocks**: Task 2
  - **Blocked By**: None (can start immediately)

  **References**:
  - `apps/web/app/(public)/page.tsx:6` - Current hero container
  - `apps/web/app/(public)/page.tsx:46-108` - Current card structure
  - Research: 80-120px vertical padding for hero sections

  **Acceptance Criteria**:
  - [ ] Hero has visible padding (not cramped)
  - [ ] Card elements have breathing space between them

  **QA Scenarios**:

  Scenario: Hero section has proper padding
  Tool: Playwright
  Preconditions: Page loaded at localhost:3000
  Steps: 1. Navigate to landing page 2. Take screenshot of hero section 3. Measure visible padding around content
  Expected Result: Visible padding around hero content (not touching edges)
  Evidence: .sisyphus/evidence/task-1-padding-check.png

  Scenario: Card has internal breathing space
  Tool: Playwright
  Preconditions: Page loaded
  Steps: 1. Take screenshot of card area 2. Verify spacing between card internal elements
  Expected Result: Elements not cramped, have visible gaps
  Evidence: .sisyphus/evidence/task-1-card-spacing.png

  **Commit**: NO

- [ ] 2. Convert two cards to single card with aviation image

  **What to do**:
  - Replace the flex container with two cards (`From this` → `To this`)
  - Create single card design matching TitanX reference
  - Add image placeholder for user's aviation image
  - Match styling: rounded corners, borders, shadows, gradients

  **Must NOT do**:
  - Remove the text content from left side
  - Break the responsive layout

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Creating/modifying visual card component
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - None

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Sequential
  - **Blocks**: Task 3
  - **Blocked By**: Task 1

  **References**:
  - `apps/web/app/(public)/page.tsx:37-108` - Current two-card structure
  - Research: Single centered card pattern for hero sections

  **Acceptance Criteria**:
  - [ ] Single card instead of two cards
  - [ ] Image placeholder ready for aviation image
  - [ ] Card matches reference design style

  **QA Scenarios**:

  Scenario: Single card renders correctly
  Tool: Playwright
  Preconditions: Page loaded
  Steps: 1. Navigate to landing page 2. Take screenshot of right side (card area)
  Expected Result: One card visible (not two)
  Evidence: .sisyphus/evidence/task-2-single-card.png

  **Commit**: NO

- [ ] 3. Fix footer gap - full height layout

  **What to do**:
  - Fix the min-height calculation in hero section
  - Change from `min-h-[calc(100vh-140px)]` to `min-h-[calc(100dvh-80px)]`
  - Verify footer sits at bottom with no gap
  - Test on different viewport sizes

  **Must NOT do**:
  - Break the existing header/footer layout

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: CSS layout fix
  - **Skills**: []
  - **Skills Evaluated but Omitted**:
    - None

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Sequential
  - **Blocks**: None
  - **Blocked By**: Task 2

  **References**:
  - `apps/web/app/(public)/page.tsx:6` - Hero container with min-height
  - `apps/web/app/(public)/layout.tsx:9` - Main layout structure
  - Research: Use `100dvh` for proper viewport handling

  **Acceptance Criteria**:
  - [ ] No gap between content and footer
  - [ ] Hero takes full viewport height
  - [ ] Works on mobile without breaking

  **QA Scenarios**:

  Scenario: No footer gap
  Tool: Playwright
  Preconditions: Page loaded
  Steps: 1. Navigate to landing page 2. Scroll to bottom 3. Take screenshot showing footer area
  Expected Result: Footer directly follows content, no visible gap
  Evidence: .sisyphus/evidence/task-3-no-footer-gap.png

  Scenario: Full viewport height on desktop
  Tool: Playwright
  Preconditions: Desktop viewport (1920x1080)
  Steps: 1. Navigate to landing page (don't scroll) 2. Take full page screenshot
  Expected Result: Hero fills viewport, footer at bottom
  Evidence: .sisyphus/evidence/task-3-full-height.png

  **Commit**: NO

---

## Final Verification Wave

- [ ] F1. **Visual QA - All Issues Fixed** — `playwright`
      Verify all three fixes: padding, single card, no footer gap.
      Output: `Padding [OK/FAIL] | Single Card [OK/FAIL] | Footer Gap [OK/FAIL] | VERDICT`

- [ ] F2. **Responsive Check** — `playwright`
      Test on mobile viewport to ensure layout still works.
      Output: `Mobile [OK/FAIL] | VERDICT`

---

## Success Criteria

### Verification Commands

- Navigate to http://localhost:3000
- Verify hero section has padding (not cramped)
- Verify single card with image placeholder
- Verify no gap above footer
- Verify responsive on mobile

### Final Checklist

- [ ] All padding issues resolved
- [ ] Single card design implemented
- [ ] Footer gap fixed
- [ ] Mobile responsive still works
