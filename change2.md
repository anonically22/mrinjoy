# MRINJOY Partners — Change 2: Font weight revert + editorial index rollout

## Still standing from Change 1

- Hero section: no changes. Client wants it exactly as-is.
- Color palette: no changes.

---

## 1. Revert: font weight

Client does not want bold headings. Whatever was applied in the last pass,
revert it.

- No `font-bold` or `font-semibold` anywhere on headings, section titles, or
  card/row titles.
- Headings use medium weight (500) at most. Body copy stays regular (400).
- This applies site-wide, not just the section touched in Change 1 — audit
  all pages for any bold creeping in from the typography update, including
  the homepage stats numbers, section headings, and nav labels.

---

## 2. Add serif font token

Add a serif display font as a proper Tailwind token (not an inline
`font-family` override per component) so every page pulls from the same
source:

- Pick one: Fraunces, Source Serif 4, or Newsreader (Google Fonts, free)
- Register it as `font-serif` in the Tailwind theme config
- Load the font file/import once, globally (in `index.css` or the root
  layout), not per page
- Use `font-serif` for H1/H2 and section titles across all pages. Keep the
  existing sans for body copy, nav, buttons, and labels.

---

## 3. Roll out the editorial index component

The numbered-row component (delivered separately as `EditorialIndex.jsx`)
replaces the current card-grid pattern. Apply it to:

**Homepage — "What We Protect" services section**
Replace the 6-card grid with the index component. Content: Trademark
Registration, Patent Filing, Copyright Registration, Design Registration,
IP Consultation, Web Design & Development — same copy already on the page,
just re-laid-out as numbered rows instead of cards.

**Homepage — FAQ section**
Restyle the existing accordion rows to match the index component's visual
language (number, hairline divider, no card background). Keep the
expand/collapse interaction — just the resting visual style changes.

**New — Industries section (Phase 2, not this pass)**
Not in scope yet. Flagging here only so the component is built with this
future use in mind — don't hardcode anything services-specific into the
shared component.

Do not touch the "Our Process" (01–04) section — it already follows this
numbered pattern and doesn't need conversion.

---

## 4. Verify before marking done

- No bold weights anywhere (grep for `font-bold` / `font-semibold` in
  components touched this pass and in Change 1)
- Serif token resolves correctly on all pages, not just homepage
- Services section and FAQ visually match the index row pattern: hairline
  dividers, no card backgrounds, no box shadows, arrow affordance only
- Hero and color palette remain untouched

---

## Out of scope for this pass

- Industries pages, Resources/blog, testimonials
- About, Contact, and service detail pages (next change file)
- Accessibility and performance passess