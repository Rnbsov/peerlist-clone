# ProfileSection Specification

## Overview
- **Target file:** `src/components/ProfileSection.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** static

## DOM Structure
```
section (maxWidth: 1200px, margin: 0 auto, padding: 48px 24px)
  div.flex.flex-col.items-center.gap-4
    h3 "Your most meaningful work profile!"
    div.image-container (relative, maxWidth: 568px)
      img[src=thumbnail-light.webp] (rounded-2xl)
      button.play-btn (lg:hidden, absolute overlay)
    a.cta-link "Create Profile" → /signup
    p.description "Add your details..."
```

## Computed Styles (exact values)

### Section container
- maxWidth: 1200px, margin: 0 auto, padding: 48px 24px

### H3
- fontSize: 20px, fontWeight: 600, fontFamily: Geist
- color: #0d0d0d, lineHeight: 28px, textAlign: center

### Image container
- maxWidth: 568px, width: 100%
- Image: borderRadius: 16px (rounded-2xl), objectFit: cover
- Displayed size: ~568x320 (natural 1137x640)

### Play button
- position: absolute, center of image
- display: block (lg:hidden only)
- padding: 4px, borderRadius: 8px
- backgroundColor: rgba(255,255,255,0.9), backdropBlur
- Uses PlayIcon from icons.tsx

### CTA link
- fontSize: 14px, fontWeight: 600, color: #00aa45
- display: inline-flex, alignItems: center, gap: 4px
- Hover: underline or color darkens

### Description
- fontSize: 14px, fontWeight: 400, fontFamily: Geist
- color: #334155, textAlign: center

## Assets
- Profile image: `public/images/sections/thumbnail-light.webp`
- Dark variant: `public/images/sections/thumbnail-dark.webp`
- PlayIcon from icons.tsx

## Text Content (verbatim)
- H3: "Your most meaningful work profile!"
- CTA: "Create Profile"
- Description: "Add your details, build your profile, and let your work speak for itself."

## Responsive Behavior
- **Desktop (1440px):** Centered layout, image ~568px wide
- **Mobile (390px):** Image full-width, play button visible
