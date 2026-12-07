# MRINJOY Partners — Change 1: Editorial redesign (Phase 1)

## Do not touch

**Hero section — no changes.** Client wants it exactly as-is. This applies to the
homepage hero only (eyebrow label, "Protecting What / You Create." headline, the
subtext line, and both CTA buttons). Do not restyle, do not change copy, do not
change fonts or spacing in this section. Everything below the hero is in scope.

**Color palette — no changes.** Keep the existing tokens (cream/off-white
background, near-black text, mustard/gold accent). Do not introduce new colors
anywhere in this pass. All work below is layout, structure, and typography only.

---

## 1. Fix the sticky nav overlap bug

The fixed/sticky header is overlapping page content on scroll — confirmed on two
separate pages (homepage footer/marquee area, and the "04 Launch & Support" step
on the Web Design & Development page). This points to a z-index or scroll-trigger
issue in the shared nav component, not a one-off.

- Audit the header component's `position: sticky` / `fixed` logic
- Check z-index stacking against section content site-wide (not just the two
  instances already seen)
- Verify on all existing pages, not just homepage

---

## 2. Typography system

Introduce a proper type scale so every page (not just homepage) shares one voice:

- **Display/headline serif**: pick one of Fraunces, Source Serif 4, or Newsreader
  (Google Fonts) for H1/H2 across all pages. Currently only the homepage script
  accent reads as "editorial" — the Web Design & Development page H1 uses a
  different rounded sans and reads like a different site. Standardize.
- **Body/UI sans**: keep current sans for body copy, labels, nav, buttons.
- **Eyebrow labels**: keep the existing tracked-out mono/small-caps label style
  (e.g. "INTELLECTUAL PROPERTY LAW FIRM · INDIA") — this is a good editorial
  device already, reuse it as a section label pattern site-wide.
- Add these as Tailwind config tokens (`font-serif`, `font-sans`, `font-label` or
  similar) rather than hardcoding font-family per component, so pages inherit
  consistently.

---

## 3. Replace card-grid sections with editorial index rows

Build one reusable component: a numbered row list (number · serif title ·
description · trailing arrow · hairline divider) to replace the current
shadow/rounded card grids. Use it for:

- Services section (homepage "What We Protect")
- Industries section (new)
- FAQ list (restyle existing accordion rows to match this visual language)

Pattern per row:
- Number (01, 02, 03…) in muted small text, left-aligned, fixed width
- Serif title (~19–20px)
- Secondary-color description text below title
- Trailing arrow icon, muted
- 0.5px top border (hairline rule) between rows, no card backgrounds, no box
  shadows, no rounded card containers

This reuses the numbering language already established in the "Our Process"
(01–04) section — the goal is one consistent system across the whole site
instead of each section inventing its own layout.

---

## 4. Site architecture — Phase 1 pages to build

Priority: ship these before Industries/Resources (Phase 2) or Blog/testimonials
(Phase 3).

```
Home                (existing — hero untouched, sections below redesigned)
About
  - Our story / Mission / Vision / Expertise / Why us
Services (hub page, uses editorial index component)
  - Trademark Registration
  - Patent Filing
  - Copyright Registration
  - Design Registration
  - IP Consultation
  - Web Design & Development
Contact
  - Form (mailto: or connected inbox), map, business hours, phone/email
Legal
  - Privacy Policy
  - Terms of Use
  - Disclaimer
```

Each service detail page should contain, in this order: Hero, Overview,
Benefits, Process, Timeline, Required Documents, FAQs, CTA, Related Services.

Do not start Industries pages, Resources/blog, or testimonials in this pass —
those are Phase 2/3 and depend on written content that doesn't exist yet.

---

## 5. Homepage section order (below hero — unchanged hero stays first)

```
1. Hero                    — unchanged
2. Client statistics       — keep, animate on scroll
3. Featured services       — convert to editorial index component (see §3)
4. Why choose us           — new section
5. Our process             — keep existing 01–04 pattern
6. FAQ                     — restyle to editorial index component (see §3)
7. Contact CTA
8. Footer
```

---

## 6. Technical / SEO cleanup (carries over from earlier audit)

- Confirm `mrinjoypartners.com` has a full domain-level 301 redirect to
  `mrinjoypartners.in` (not just removed from Search Console) — check DNS/host
  config directly.
- Grep the codebase for any remaining hardcoded `.com` references: canonical
  tags, Open Graph URLs, JSON-LD, `scripts/generate-sitemap.js`, anything in
  `src/seo`.
- Confirm `robots.txt` on `.in` points to the correct absolute sitemap URL.
- Each page needs unique: title, description, canonical, OpenGraph, Twitter
  card, and robots meta — never reused across pages.
- Add JSON-LD structured data: `Organization`, `WebSite`, `LegalService`,
  `BreadcrumbList`, `FAQPage` (on the FAQ section), `LocalBusiness`.

---

## Out of scope for this pass

- Industries pages, Resources/blog, testimonials, success stories
- Color palette changes
- Hero section changes
- Accessibility and performance passes (separate future pass)