# Draft: Landing Page Hero Section Fixes

## Requirements Confirmed (from user interview)

### Issues to Fix:

1. **Padding Issue**: "No breathing space in components" - components have NO padding
2. **Card Design**: Right-side cards don't match the reference design
3. **Single Card Conversion**: Convert two cards into single card with aviation images
4. **Gap at Bottom**: Footer has gap above it - content not taking full height

### User Clarifications:

- User will handle image generation themselves ("image generation i will take care so you have to assume image already created")
- Reference image was uploaded showing left content + right two cards
- Need to match reference design on the right side cards

## Technical Findings

### Root Causes Identified:

1. **No Padding**: Current hero section has `py-20 lg:py-32` but cards have minimal internal spacing
2. **Gap Issue**: `min-h-[calc(100vh-140px)]` is wrong - should be `min-h-[calc(100dvh-80px)]` accounting for 80px header
3. **Layout**: Flex layout is correct but min-height calculation is wrong

### Recommended Fixes (from research):

- Use `100dvh` (dynamic viewport height) instead of fixed calculations
- Add proper spacing using 8px grid: 16px, 24px, 32px, 48px
- Hero sections need 80-120px vertical padding on desktop
- Single centered card pattern for modern hero sections

## Scope:

- IN: Fix hero section padding, convert to single card with images, fix footer gap
- OUT: Image generation (user will handle), other pages

## Test Strategy:

- Agent-Executed QA: Browser verification
