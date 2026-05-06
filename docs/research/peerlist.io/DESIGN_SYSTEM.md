# Peerlist.io Design System & Page Topology

## Page Structure (top-to-bottom, ~5912px total)

1. **Navbar** (56px) - sticky, backdrop-blur, `h-14`
2. **Hero** (~817px) - `gap-4 justify-center sm:min-h-[calc(100vh-176px)] sm:pt-20`
3. **Profile Section** - "Your most meaningful work profile!"
4. **Feature Cards** (5 cards, alternating left-right layout)
5. **Divider** - `w-20 border-2 border-gray-200`
6. **Launchpad Section** - "Working on a project?"
7. **Scroll Section** - "Share your work!"
8. **Jobs Section** - "Looking for a job?"
9. **Divider** (same style)
10. **FAQ Section** - 3 Q&A accordion pairs
11. **CTA Section** - "Join a growing community..."
12. **Footer** - Logo, links, copyright

## Color Palette

| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| brand-green | #00aa45 | rgb(0,170,69) | CTA buttons, accent |
| brand-green-dark | #009541 | rgb(0,149,65) | CTA hover |
| text-primary | #0d0d0d | rgb(13,13,13) | Headings |
| text-secondary | #334155 | rgb(51,65,85) | Descriptions, H2 subtitle |
| text-tertiary | #64748b | rgb(100,116,139) | Counter, muted text |
| text-light | #94a3b8 | rgb(148,163,184) | Subtle text |
| error | #eb5757 | rgb(235,87,87) | Username taken |
| white | #ffffff | - | Background |
| black | #000000 | - | Banner pill text |
| border | #e2e8f0 | rgb(226,232,240) | Input/card borders |
| dark-bg | #0f172a | rgb(15,23,42) | Banner pill bg |

## Typography

| Element | Font | Size | Weight | Line Height | Color |
|---------|------|------|--------|-------------|-------|
| H1 (hero) | instrument | 48px | 400 | 57.6px | #0d0d0d |
| H2 (hero sub) | Geist | 18px | 400 | 28px | #334155 |
| H2 (CTA) | instrument | 40px | 400 | 48px | #0d0d0d |
| H3 (section) | Geist | 20px | 600 | - | #0d0d0d |
| H4 (card) | Geist | 16px | 600 | 22px | #0d0d0d |
| Body | Geist | 14px | 400 | - | #334155 |
| Nav links | Geist | 14px | 500 | - | - |
| Nav login | Geist | 14px | 600 | - | - |
| Counter | Geist | 14px | 400 | - | #64748b |
| Banner pill | Geist | 14px | 600 | - | black |

## Spacing & Layout

- **Container**: `max-w-[1200px] mx-auto px-5`
- **Navbar inner**: `max-w-[1200px] mx-auto px-5 h-14`
- **Section padding**: `py-20` or `py-12`
- **Card radius**: `rounded-2xl` (16px)
- **Avatar size**: `w-10 h-10` (40x40)
- **Input height**: `h-10` (40px)
- **CTA button**: `h-9 px-4 rounded-full`

## Component Specifications

### Navbar
- Sticky, `top-0`, backdrop-blur
- Logo SVG left, nav links center, CTA right
- Links: Scroll, Jobs, Launchpad
- CTA: "Create Profile" button (white on #00aa45, rounded-full)
- Login link: "Log in" (600 weight)

### Hero
- Banner pill: `bg-gray-900 text-black rounded-full h-9 px-4` (🎉 prefix)
- H1: "The Professional Network for builders to show & tell!"
- Username input group: `peerlist.io/` + input + submit button
- 80 profile avatars absolutely positioned in spread layout
- Counter: "210,826+ peers and counting..."

### Feature Cards (5)
1. **Integrations** - "All your work at one place" - `integrations-light.webp`
2. **Resume** - "Resume with Verified Credentials!" - `resume-light.webp`
3. **Collections** - "Collection of Favorites" - `collections-light.webp`
4. **Article** - "Write Articles" - `article-light.webp`
5. **Custom Domain** - "Your Profile. Your Domain!" - `custom-domain-light.webp`

Each card: `flex sm:flex-row gap-4`, image `rounded-2xl`, toggle button for dark variant

### Standalone Sections
- **Launchpad**: "Working on a project?" + `project-light.webp`
- **Scroll**: "Share your work!" + `scroll-light.webp`
- **Jobs**: "Looking for a job?" + `job-hunt-light.webp`

### FAQ Accordion
- 3 items, expand/collapse
- Questions: 16px/600w Geist
- Answers: 14px/400w Geist

### Footer
- `pb-20 flex flex-col-reverse md:flex-row`
- Logo + copyright
- Main Pages links, Tools links, Legal links
- App download CTA with QR code

## Key Interactions
- Username availability checker (3 states: default/available/taken)
- Feature card dark mode image toggle
- FAQ accordion expand/collapse
- Fixed "Download the app!" FAB (bottom-right, desktop only)
- Video play button on profile thumbnail (mobile only)

## Assets

### Images (CloudFront base: `dqy38fnwh4fqs.cloudfront.net/website/`)
- `peerlist-logo-full-light.svg` (218x56)
- `peerlist-logo-full-dark.svg`
- `thumbnail-light.webp` / `thumbnail-dark.webp` (1137x640)
- `integrations-light.webp` / `integrations-dark.webp` (2272x1281)
- `resume-light.webp` / `resume-dark.webp` (2272x1281)
- `collections-light.webp` / `collections-dark.webp` (2272x1281)
- `article-light.webp` / `article-dark.webp` (2272x1281)
- `custom-domain-light.webp` / `custom-domain-dark.webp` (2272x1281)
- `project-light.webp` / `project-dark.webp` (1705x1320 / 1136x880)
- `scroll-light.webp` / `scroll-dark.webp` (1137x520)
- `job-hunt-light.webp` / `job-hunt-dark.webp` (1137x800)
- `mobile-app-download-footer.webp`
- `app-qrcode.webp` (2048x2048)
- `peerlist-full-name-logo.png` (2234x480)

### Profile Avatars (40+)
- From `dqy38fnwh4fqs.cloudfront.net/` and `lh3.googleusercontent.com/`
- Display: `w-10 h-10 rounded-full`, absolutely positioned
