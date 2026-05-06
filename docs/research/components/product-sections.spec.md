# ProductSections Specification

## Overview
- **Target file:** `src/components/ProductSections.tsx`
- **Screenshot:** `docs/design-references/fullpage-scrolled.png`
- **Interaction model:** static
- **Note:** Three nearly identical sections (Launchpad, Scroll, Jobs) — build one reusable component, render 3 times with different data

## DOM Structure (repeated 3x)
```
section (maxWidth: 1200px, margin: 0 auto, padding: 48px 24px)
  div.flex.flex-col.items-center.gap-4
    h3 "Working on a project?" / "Share your work!" / "Looking for a job?"
    p.description "..."
    div.image-container
      img[src=project-light.webp / scroll-light.webp / job-hunt-light.webp] rounded-2xl
    a.cta-link "Learn more →" / "Get started →" / "Find jobs →"
```

## Computed Styles (exact values)

### Section container
- maxWidth: 1200px, margin: 0 auto, padding: 48px 24px
- textAlign: center

### H3
- fontSize: 20px, fontWeight: 600, fontFamily: Geist
- color: #0d0d0d, lineHeight: 28px, textAlign: center

### Description
- fontSize: 14px, fontWeight: 400, fontFamily: Geist
- color: #334155, textAlign: center, maxWidth: 480px

### Image
- borderRadius: 16px (rounded-2xl), width: 100%, maxWidth: 568px
- objectFit: cover, margin: 0 auto

### CTA link
- fontSize: 14px, fontWeight: 600, color: #00aa45
- display: inline-flex, alignItems: center, gap: 4px
- Uses ArrowRight icon

## Section Data

### Section 1: Launchpad
- H3: "Working on a project?"
- Description: "Launch your project on Peerlist and get early adopters, feedback, and visibility."
- Image: `public/images/sections/project-light.webp` (1705x1320)
- CTA: "Learn more" → /launchpad

### Section 2: Scroll
- H3: "Share your work!"
- Description: "Share your projects, articles, and updates with a community of builders."
- Image: `public/images/sections/scroll-light.webp` (1137x520)
- CTA: "Get started" → /scroll

### Section 3: Jobs
- H3: "Looking for a job?"
- Description: "Find startup jobs that match your skills and interests. Get referred by the community."
- Image: `public/images/sections/job-hunt-light.webp` (1137x800)
- CTA: "Find jobs" → /jobs

### Divider between sections
- width: 80px, border: 2px solid #e2e8f0 (border-gray-200), height: 4px (box-content), margin: 0 auto

## Assets
- project-light.webp, scroll-light.webp, job-hunt-light.webp
- ArrowRight from icons.tsx

## Responsive Behavior
- **Desktop (1440px):** Centered, image ~568px max
- **Mobile (390px):** Full-width image, smaller padding
