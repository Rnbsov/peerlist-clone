# HeroSection Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** static (username input is decorative)

## DOM Structure
```
section.hero (minHeight: calc(100vh - 176px), paddingTop: 80px on sm+)
  div.inner.flex.flex-col.items-center.gap-10 (maxWidth: 568px, gap: 40px)
    a.banner-pill[href="/ads"] "🎉 NEW: Introducing Peerlist Ads"
    h1 "The Professional Network for builders to show & tell!"
    h2 "Showcase your work, launch projects, find jobs & grow your network."
    div.username-input-group
      span.prefix "peerlist.io/"
      input[placeholder=username]
      button.submit (disabled)
    div.avatars-container (relative, ~80 avatars spread)
    p.counter "210,826+ peers and counting..."
```

## Computed Styles (exact values)

### Section container
- display: flex, flexDirection: column, alignItems: center, justifyContent: center
- gap: 16px, minHeight: calc(100vh - 176px), paddingTop: 80px (sm+)
- backgroundColor: white

### Banner pill
- display: inline-flex, alignItems: center
- backgroundColor: #0f172a (dark slate), color: black (text on dark bg = white? Actually text is on dark bg)
- Wait: `bg-gray-900 text-black` — but text appears white. Actual: bg dark, text is likely white/green
- borderRadius: 9999px (full), height: 36px, padding: 0 16px
- fontSize: 14px, fontWeight: 500
- Contains ExternalLinkIcon at end

### H1
- fontSize: 48px, fontWeight: 400, fontFamily: instrument
- color: #000000, lineHeight: 57.6px, textAlign: center

### H2
- fontSize: 18px, fontWeight: 400, fontFamily: Geist
- color: #334155 (slate-700), lineHeight: 28px, textAlign: center

### Username input group
- display: flex, alignItems: center
- border: 1px solid #e2e8f0, borderRadius: 12px
- backgroundColor: white, height: 44px
- Prefix "peerlist.io/": fontSize: 14px, color: #64748b (slate-500), padding-left: 12px
- Input: fontSize: 14px, fontWeight: 500, border: none, outline: none, flex: 1
- Submit button: disabled, bg #00aa45 (but opacity reduced when disabled), color: white, borderRadius: 8px, padding: 8px 16px, fontSize: 14px, fontWeight: 600

### Avatars container
- position: relative, width: ~800px, height: ~120px
- 80 avatars, each: position absolute, width: 40px, height: 40px, borderRadius: 50%, border: 2px solid white, objectFit: cover
- Spread in a roughly grid/random layout across the container

### Counter
- fontSize: 14px, fontWeight: 400, fontFamily: Geist
- color: #64748b (slate-500), textAlign: center

## States & Behaviors

### Username input states
- **Default:** Input empty, submit disabled, border #e2e8f0
- **Typing:** Input has text, submit becomes active (green bg)
- **Available:** Green checkmark, text "Username is available!", color green
- **Taken:** Red X, text "Username is taken", color #eb5757

## Assets
- Avatar images: Use placeholder avatars (40x40 rounded squares with initials or generic profile images)
- ExternalLinkIcon from icons.tsx (in banner pill)

## Text Content (verbatim)
- Banner: "🎉 NEW: Introducing Peerlist Ads"
- H1: "The Professional Network for builders to show & tell!"
- H2: "Showcase your work, launch projects, find jobs & grow your network."
- Input prefix: "peerlist.io/"
- Input placeholder: "username"
- Submit: "→" or arrow
- Counter: "210,826+ peers and counting..."

## Responsive Behavior
- **Desktop (1440px):** Full layout, avatars spread wide, maxWidth 568px for text
- **Tablet (768px):** Similar, avatars narrower spread
- **Mobile (390px):** Text smaller (H1 ~32px), avatars fewer/smaller, input full-width
- **Breakpoint:** sm (640px) for padding changes
