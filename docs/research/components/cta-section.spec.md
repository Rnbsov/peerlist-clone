# CTASection Specification

## Overview
- **Target file:** `src/components/CTASection.tsx`
- **Screenshot:** `docs/design-references/desktop-full.png`
- **Interaction model:** static (username input is decorative)

## DOM Structure
```
section (maxWidth: 1200px, margin: 0 auto, padding: 64px 24px, textAlign: center)
  h2 "Join a growing community of the most in(credible) people!"
  div.username-input-group (same as hero)
    span.prefix "peerlist.io/"
    input[placeholder=username]
    button.submit
  p.hint "Claim your username before it's too late!"
```

## Computed Styles (exact values)

### Section container
- maxWidth: 1200px, margin: 0 auto, padding: 64px 24px
- display: flex, flexDirection: column, alignItems: center, gap: 16px
- backgroundColor: white

### H2
- fontSize: 40px, fontWeight: 400, fontFamily: instrument
- color: #0d0d0d, lineHeight: 48px, textAlign: center
- maxWidth: 568px

### Username input group
- Same as Hero input: flex row, border 1px solid #e2e8f0, borderRadius: 12px, height: 44px
- Prefix: 14px, color #64748b
- Input: 14px/500w, borderless
- Submit: green bg #00aa45, white text, borderRadius 8px

### Hint text
- fontSize: 14px, fontWeight: 400, color: #64748b (slate-500)

## Text Content (verbatim)
- H2: "Join a growing community of the most in(credible) people!"
- Input prefix: "peerlist.io/"
- Input placeholder: "username"
- Hint: "Claim your username before it's too late!"

## Assets
- ArrowRight from icons.tsx (in submit button)

## Responsive Behavior
- **Desktop (1440px):** H2 40px, input group inline
- **Mobile (390px):** H2 ~28px, input group full-width
