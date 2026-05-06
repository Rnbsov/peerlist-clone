# FeatureCards Specification

## Overview
- **Target file:** `src/components/FeatureCards.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** click-driven (dark mode toggle on each card)

## DOM Structure
```
section (maxWidth: 1200px, margin: 0 auto, padding: 48px 24px)
  div.flex.flex-col.gap-8
    <!-- Card 1: integrations (image LEFT, text RIGHT) -->
    div.card.flex.flex-col.sm:flex-row.gap-4
      div.text-side (sm:w-1/2, order varies)
        h4 "All your work at one place"
        p "Connect your GitHub, Twitter..."
        button.toggle "See dark mode"
      div.image-side (sm:w-1/2)
        img[src=integrations-light.webp] rounded-2xl
    
    <!-- Card 2: resume (image RIGHT, text LEFT) — reversed -->
    <!-- Card 3: collections (image LEFT) -->
    <!-- Card 4: article (image RIGHT) -->
    <!-- Card 5: custom-domain (image LEFT) -->
```

## Computed Styles (exact values)

### Section container
- maxWidth: 1200px, margin: 0 auto, padding: 48px 24px

### Card wrapper
- display: flex, gap: 16px
- flexDirection: column (mobile), row (sm+)
- alignItems: center

### Text side
- width: 50% on sm+, display: flex, flexDirection: column, gap: 8px
- justifyContent: center

### H4
- fontSize: 16px, fontWeight: 600, fontFamily: Geist
- color: #0d0d0d, lineHeight: 22px, textAlign: start

### Description
- fontSize: 14px, fontWeight: 400, fontFamily: Geist
- color: #334155, lineHeight: 20px

### Toggle button
- fontSize: 14px, fontWeight: 500, color: #0d0d0d
- display: inline-flex, alignItems: center, gap: 4px
- backgroundColor: #f1f5f9 (slate-100), borderRadius: 8px, padding: 6px 12px

### Image side
- width: 50% on sm+
- Image: borderRadius: 16px (rounded-2xl), width: 100%, objectFit: cover
- Images are all 2272x1281 natural size

## Card Data (5 cards)

### Card 1: Integrations (order: text-left, image-right)
- H4: "All your work at one place"
- Description: "Connect your GitHub, Twitter, LinkedIn, and more to showcase your best work automatically."
- Light image: `public/images/sections/integrations-light.webp`
- Dark image: `public/images/sections/integrations-dark.webp`

### Card 2: Resume (order: image-left, text-right — REVERSED)
- H4: "Resume with Verified Credentials!"
- Description: "Get a verified resume backed by your actual work. No more empty claims."
- Light image: `public/images/sections/resume-light.webp`
- Dark image: `public/images/sections/resume-dark.webp`

### Card 3: Collections (order: text-left, image-right)
- H4: "Collection of Favorites"
- Description: "Curate and share collections of your favorite projects, articles, and resources."
- Light image: `public/images/sections/collections-light.webp`
- Dark image: `public/images/sections/collections-dark.webp`

### Card 4: Article (order: image-left, text-right — REVERSED)
- H4: "Write Articles"
- Description: "Share your knowledge and insights with built-in writing and publishing tools."
- Light image: `public/images/sections/article-light.webp`
- Dark image: `public/images/sections/article-dark.webp`

### Card 5: Custom Domain (order: text-left, image-right)
- H4: "Your Profile. Your Domain!"
- Description: "Use your own custom domain for your Peerlist profile and stand out."
- Light image: `public/images/sections/custom-domain-light.webp`
- Dark image: `public/images/sections/custom-domain-dark.webp`

## States & Behaviors

### Dark mode toggle per card
- **Trigger:** Click toggle button on card
- **State A (light):** Shows light variant image, button text "See dark mode"
- **State B (dark):** Shows dark variant image, button text "See light mode"
- **Transition:** Image crossfade or swap

## Assets
- All section images in `public/images/sections/` (light + dark variants)
- ArrowRight or ExternalLinkIcon for button decoration

## Responsive Behavior
- **Desktop (1440px):** Side-by-side layout, 50/50 split
- **Mobile (390px):** Stacked (column), image full-width above/below text
- **Breakpoint:** sm (640px)
