# Website brief 1: Harbourline Advisory

For a Claude Code agent. Read all of it before writing code. Focus is **how it looks and feels**; there is no custom backend.

## 1. The business (fictional)

An Accra consulting firm that helps established mid-sized businesses with strategy, operations and finance.

**Goal of the site:** make a cautious business owner trust the firm and book a consultation.

**Quality bar:** strong visual hierarchy, excellent typography, responsive layouts, thoughtful animation, good interactions, professional branding, excellent mobile experience.

## 2. Art direction

Calm, confident, editorial. It should read like a well-made annual report, not a tech startup.

| Token | Value |
|---|---|
| Background | `#F7F5F0` warm paper |
| Text | `#14201C` near-black green |
| Deep surface | `#0F3D33` ink green |
| Accent | `#A87B32` brass: rules, numerals and large text only |
| Lines | `#DDD8CC` |

- **Type** (via `next/font/google`): Newsreader for headlines, Instrument Sans for everything else. Fluid sizes with `clamp()`; hero about 44px on phones to 96px on desktop; body measure 60 to 70 characters.
- **Layout:** 12-column grid, generous space, thin rules, square or 4px corners, mostly left-aligned.
- **Avoid:** gradient blobs, glass cards, three identical icon cards, centred everything, stock handshake photos.

## 3. Pages

- **Home:** hero with a plain promise and one real photo; sample client strip; three services as a large editorial list; one case study with a big result figure; how we work (numbered steps); one sample testimonial; recent insight; consultation call to action.
- **Services:** each service with problems solved, what is delivered, and FAQs (accordion).
- **Work:** case study list and one detail template.
- **About:** story, values, team with placeholder portraits.
- **Insights:** article list and article template with very good long-form typography.
- **Contact:** Tally form, email, phone placeholder, location.

## 4. Setup

Needs Node 22.21 or later (this Mac had 24.11.1 on 29 Dec 2026). Run from the folder that will hold both projects.

```bash
npx create-next-app@latest harbourline --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes
```

```bash
cd harbourline
```

```bash
npm i react@latest react-dom@latest gsap @gsap/react lenis next-sanity sanity @sanity/vision @sanity/image-url styled-components
```

```bash
npx shadcn@latest init -d
```

```bash
npx shadcn@latest add button sheet accordion
```

React Bits components (copied into the project as source you can edit):

```bash
npx shadcn@latest add @react-bits/SplitText-TS-TW @react-bits/CountUp-TS-TW @react-bits/LogoLoop-TS-TW
```

Some bring their own dependencies (such as `motion`). Keep what the CLI installs, but write new animation in GSAP only.

Versions checked on 29 Dec 2026: Next.js 16.5.3, React 19.3.1, GSAP 3.15.1, Tailwind 4.3.5, next-sanity 13.6.1, Sanity 7.1.0, Lenis 1.3.32. Use newer ones if available, and read their docs if an API differs.

## 5. Skills and tools for Claude

Already installed on this machine: `taste-skill` plugin 2.6.0, `web-design-guidelines` (Vercel Labs), `emil-design-eng`, `impeccable`.

Install the rest inside the project folder:

```bash
npx skills add greensock/gsap-skills --skill '*' -a claude-code
```

```bash
npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices -a claude-code
```

```bash
npx skills add sanity-io/agent-toolkit --skill sanity-best-practices --skill seo-aeo-best-practices -a claude-code
```

MCP servers (component search, and a real browser for screenshots):

```bash
npx shadcn@latest mcp init --client claude
```

```bash
claude mcp add --scope project playwright -- npx @playwright/mcp@latest
```

```bash
claude mcp add --scope project -t http Sanity https://mcp.sanity.io
```

Restart Claude Code afterwards. Sanity asks you to sign in yourself.

### Who decides what

Several design skills can disagree. Use them in this order:

1. **This brief** decides brand, content and scope.
2. **`taste-skill:design-taste-frontend`** leads design while building. Version 2.6.0, from the plugin.
3. **`taste-skill:taste-copywriting`** for all visible text.
4. **GSAP skills** for how animation is coded.
5. **`emil-design-eng`** for the feel of hovers, presses and transitions.
6. **`impeccable`** (critique, then polish) and **`web-design-guidelines`** as reviews after each section is built.

## 6. Signature interactions

1. Hero headline revealed line by line once (React Bits `SplitText`).
2. Case study figures count up when seen (`CountUp`).
3. Slow sample-client strip (`LogoLoop`), still under reduced motion.
4. Service rows: hovering draws a rule and reveals an image; on touch the image is simply shown.
5. "How we work": a progress line drawn with ScrollTrigger.

## 7. Motion rules

- One strong moment per screen at most. If everything moves, nothing stands out.
- Use `useGSAP()` from `@gsap/react` with a scoped ref, so animations clean up.
- Animate `transform` and `opacity` only.
- UI feedback (hover, press, menu) 150 to 250 ms. Entrances 500 to 800 ms, `power3.out`. No bounce.
- Respect `prefers-reduced-motion` with `gsap.matchMedia()`: show final states, no smooth scroll, no parallax.
- Content must be readable if JavaScript fails or an animation never fires.
- Lenis: desktop only, synced to ScrollTrigger through `gsap.ticker`.

## 8. Mobile

Design at 390px first, then widen. Also check 360, 768, 1280 and 1440.

- No horizontal scroll at any width.
- Touch targets at least 44 by 44px. Body text at least 16px.
- Nothing important depends on hover.
- Full-screen sheet menu with focus trap; closes on Escape and on navigation.
- Use `svh`/`dvh`, not `vh`. Respect safe-area insets.
- No scroll pinning or heavy backgrounds below 768px.

## 9. Images, logo and honesty

- Photos from Unsplash or Pexels. Check the licence on each, save files in `public/images/`, and record source and photographer in `CREDITS.md`.
- Serve them with `next/image`, with real `alt` text and set sizes. Give all photos one consistent crop and colour grade.
- Stand-in portraits are placeholders for the owner's photo. Keep them in one config file so they are easy to replace.
- Logo: make one simple SVG wordmark for Harbourline Advisory, plus a favicon and social share image.
- This is a portfolio concept, not a real company. Footer reads "Concept project by Kingsley Korankye Baidu".
- Label testimonials, client names and figures as samples. Use invented client names, never real companies' logos.

## 10. Content (Sanity) and forms (Tally)

**Phase 1:** get the look right using typed local data in `src/content/`, shaped like the schemas below.

**Phase 2:** move it into Sanity with the Studio at `/studio`. Run `npx sanity@latest init` (the owner signs in). Schemas: `siteSettings`, `service`, `caseStudy`, `insight`, `teamMember`, `testimonial`. Keep the local data as a fallback.

**Contact form:** build it in Tally (already built: name, company, email, phone, service needed, message). Embed with `data-tally-src`, load `https://tally.so/widgets/embed.js` through `next/script`, and call `Tally.loadEmbeds()` in `onReady` (not `onLoad`, or the form is empty after client-side navigation). The form ID is `PRl0Ae` (https://tally.so/r/PRl0Ae). Set `NEXT_PUBLIC_TALLY_FORM_ID=PRl0Ae` in `.env.local` and `.env.example`. It can be embedded from the start. The free plan shows "Made with Tally". The form sits in an iframe, so match its colours and font in Tally's own settings as far as they allow.

## 11. Build order

1. Read this brief and the skills. Propose the colour tokens, type scale and home page layout. **Stop for the owner's approval.**
2. Tokens, fonts, header, footer, mobile menu.
3. Home hero only, at all widths. **Show screenshots and stop.**
4. Remaining home sections, then other pages.
5. Motion, after layouts are right.
6. Review passes, then Sanity and Tally.

## 12. Done means

- [ ] Screenshots at 390, 768 and 1440 look deliberate, with no overflow or awkward wrapping.
- [ ] Clear reading order on every screen: one headline, one primary action.
- [ ] Keyboard navigation works and focus is visible. Text contrast meets WCAG AA.
- [ ] Reduced motion works.
- [ ] Lighthouse mobile on a production build: aim for 90+ performance, 95+ accessibility, best practices and SEO.
- [ ] No console errors, lorem ipsum or dead links. `npm run build` and `npm run lint` pass.
- [ ] `web-design-guidelines` and `impeccable` findings fixed or explained.
- [ ] README with setup steps and screenshots.

## 13. Licences and hosting

- GSAP: free, including all plugins, for commercial work (its own licence, not MIT).
- React Bits: MIT with Commons Clause. Fine inside client websites; you may not sell the components themselves.
- Vercel's free Hobby plan is for non-commercial use only. A portfolio used to win paid work may count as commercial, so read the terms first. Client sites need Pro or another host.

## 14. Owner details

- **Name on the site:** Kingsley Korankye Baidu
- **Tally form ID:** `PRl0Ae`
- **Sanity account:** the owner's own. They sign in (phase 2). Never ask for or type a password.
- **Owner photo:** wanted on the About/Studio page, not supplied yet. Use a fitting stock portrait (Unsplash or Pexels) for now, visibly captioned "Placeholder photo". Keep its path in one config file so it can be swapped.
