# Footer Specification

## Overview
- **Target file:** `src/components/Footer.tsx`
- **Screenshot:** `docs/design-references/fullpage-scrolled.png`
- **Interaction model:** static (hover states on links)

## DOM Structure
```
footer (backgroundColor: #0d0d0d or dark, padding: 64px 24px 80px)
  div.container (maxWidth: 1200px, margin: 0 auto)
    div.flex.flex-col-reverse.md:flex-row.gap-12
      div.left (logo + copyright)
        img.peerlist-full-name-logo (2234x480, displayed ~180x39)
        p "© 2026 Peerlist Inc."
      div.right (link columns)
        div.col "Main Pages"
          a[href] items
        div.col "Tools"
          a[href] items
        div.col "Legal"
          a[href] items
      div.mobile-app (mobile only)
        img.mobile-app-download-footer.webp
  div.bottom-bar (social icons + download)
    a.github → GitHubIcon
    a.linkedin → LinkedInIcon
    button "Download the app!" (fixed bottom-right on desktop)
```

## Computed Styles (exact values)

### Footer container
- backgroundColor: #0d0d0d (dark), color: white
- padding: 64px 24px 80px

### Logo
- width: ~180px, marginBottom: 16px

### Copyright
- fontSize: 14px, color: #94a3b8 (slate-400)

### Link columns
- display: flex, gap: 48px (desktop)
- Column heading: fontSize: 14px, fontWeight: 600, color: white, marginBottom: 12px
- Links: fontSize: 14px, color: #94a3b8, lineHeight: 24px
- Hover: color → white

### Social icons
- display: flex, gap: 16px, marginTop: 32px
- GitHubIcon, LinkedInIcon (24x24, white variant)

### Download button (fixed)
- position: fixed, bottom: 24px, right: 24px
- display: hidden (sm:flex), backgroundColor: #0d0d0d, color: white
- borderRadius: 12px, padding: 8px 16px, fontSize: 14px, fontWeight: 600
- boxShadow: 0 4px 12px rgba(0,0,0,0.15)
- zIndex: 40

## Link Data

### Main Pages
- Scroll → /scroll
- Startup Jobs → /jobs
- Peerlist Launchpad → /launchpad
- Search People → /search
- Peerlist Blog → /blog
- Advertise → /ads

### Tools
- Job Hunt AI → /job-hunt-ai
- GitHub Recap → /github-recap
- Layoffs Tracker → /layoffs
- Peerlist README Badge → /readme-badge
- Internshipp → /internshipp
- Resume Builder → /resume-builder
- Brand Kit → /brand-kit

### Legal
- Help → /help
- Privacy → /privacy
- Code of Conduct → /code-of-conduct
- TnC → /terms

## Assets
- Full name logo: `public/images/footer/peerlist-full-name-logo.png`
- Mobile download: `public/images/footer/mobile-app-download-footer.webp`
- QR code: `public/images/footer/app-qrcode.webp`
- GitHubIcon, LinkedInIcon from icons.tsx

## Responsive Behavior
- **Desktop (1440px):** 4-column layout (logo+copy | Main | Tools | Legal), fixed download button visible
- **Mobile (390px):** Columns stack, copyright below, mobile app download image shown, no fixed button
- **Breakpoint:** md (768px) for row→column switch
