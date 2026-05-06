# Navbar Specification

## Overview
- **Target file:** `src/components/Navbar.tsx`
- **Screenshot:** `docs/design-references/navbar-section.png`
- **Interaction model:** click-driven (mobile menu toggle)

## DOM Structure
```
nav.sticky.top-0.z-50.w-full.border-b.border-gray-200.bg-white/80.backdrop-blur-md
  div.flex.items-center.justify-between.mx-auto (maxWidth: 1200px, padding: 0 24px, height: 56px)
    div.left (logo area)
      a[href="/"] > img.light-logo + img.dark-logo + svg.mobile-logo-mark
    div.right (actions)
      div.nav-links (hidden on mobile)
        a[href="/scroll"] "Scroll"
        a[href="/jobs"] "Jobs"
        a[href="/launchpad"] "Launchpad"
      a.login-btn "Log in"
      a.cta-btn "Create Profile"
      button.hamburger (mobile only)
  div.mobile-menu (absolute, hidden by default)
```

## Computed Styles (exact values)

### Nav container
- position: sticky, top: 0, zIndex: 50
- width: 100%, borderBottom: 1px solid #e2e8f0
- backgroundColor: rgba(255,255,255,0.8), backdropFilter: blur(12px)

### Inner container
- display: flex, alignItems: center, justifyContent: space-between
- maxWidth: 1200px, margin: 0 auto
- padding: 0 24px, height: 56px

### Logo
- Light: width 124px, height 31.8px, display: block (hidden on dark, hidden on mobile)
- Dark: display: none (shown on dark mode, hidden on mobile)
- Mobile mark: 32x32 SVG, display: none on lg+

### Nav links
- display: none (flex on lg+), gap: 12px, alignItems: center
- Font: 14px/500 Geist, color: #0d0d0d
- Hover: color transitions, underline or opacity change

### Login button
- fontSize: 14px, fontWeight: 600, lineHeight: 20px
- color: #0d0d0d, backgroundColor: white
- padding: 6px 16px, borderRadius: 12px
- border: 1px solid #e2e8f0
- boxShadow: 0 1px 2px rgba(0,0,0,0.05)
- transition: all 0.075s cubic-bezier(0.4, 0, 1, 1)

### Create Profile CTA
- fontSize: 14px, fontWeight: 600, color: white
- backgroundColor: #00aa45
- padding: 6px 16px, borderRadius: 12px
- border: 1px solid #1e874b
- boxShadow: 0 1px 2px rgba(0,170,69,0.2), inset 0 1px 0 rgba(255,255,255,0.1)
- transition: all 0.075s cubic-bezier(0.4, 0, 1, 1)
- Hover: backgroundColor: #009541

### Hamburger button
- display: block (lg:hidden), padding: 4px, borderRadius: 4px

### Mobile menu
- position: absolute, top: 56px, width: 100%
- backgroundColor: white, boxShadow: 0 4px 6px rgba(0,0,0,0.05)
- opacity: 0, pointerEvents: none by default
- transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- When open: opacity: 1, pointerEvents: auto

## States & Behaviors

### Mobile menu toggle
- **Trigger:** Click on hamburger button
- **State A (closed):** opacity: 0, pointerEvents: none
- **State B (open):** opacity: 1, pointerEvents: auto, transform: translateY(0)
- **Transition:** all 0.3s cubic-bezier(0.4, 0, 0.2, 1)

### Button hover states
- **Login:** boxShadow increases slightly
- **Create Profile:** backgroundColor: #00aa45 → #009541

## Assets
- Light logo: `public/images/logos/peerlist-logo-full-light.svg`
- Dark logo: `public/images/logos/peerlist-logo-full-dark.svg`
- Mobile logo mark: `PeerlistLogoMark` from icons.tsx
- Hamburger icon: `MenuIcon` from icons.tsx
- Arrow icon: `ArrowRight` from icons.tsx

## Text Content (verbatim)
- Nav links: "Scroll", "Jobs", "Launchpad"
- Login: "Log in"
- CTA: "Create Profile"

## Responsive Behavior
- **Desktop (1440px):** Full nav with links, login + CTA side by side
- **Tablet (768px):** Same as desktop but narrower padding
- **Mobile (390px):** No nav links visible, hamburger menu appears, logo switches to mark only
- **Breakpoint:** lg (1024px) for nav links visibility
