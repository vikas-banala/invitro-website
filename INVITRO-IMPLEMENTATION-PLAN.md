# INVITRO — Implementation Plan and Completion Procedure

**Project path:** `C:\Users\barmy\invitro`  
**Reference (rhythm only, no copied assets):** https://en.euro.vet/  
**Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind 4, CSS tokens  
**Date:** 10 Sep 2026  

This document is the full plan of action: current status, remaining work, how each phase is executed, how the site goes live, and what to do if work must continue in a later session.

---

## 1. What the finished product is

A public INVITRO marketing site with:

- Editorial landing page (header, full-screen interactive hero, content sections, footer)
- Four original inline SVG lab objects (tissue culture, mushrooms, oil bottle, nano-gel droplet)
- Pointer-capture drag to a central target, with snap / return, keyboard and tap fallbacks
- Design system limited to five colors, one sans-serif (Outfit), thin strokes, generous space
- SEO metadata, security headers, accessible form
- Production deploy on a public URL (Vercel or equivalent)

Legal constraint: match euro.vet **interaction and layout rhythm**. Do **not** copy SVG paths, branding, copy, animals, or assets.

---

## 2. Reference-site analysis (Phase 1) — what to emulate

Observed structure of euro.vet (content described, not copied):

| Layer | Behavior to preserve |
|---|---|
| Scroll order | Full-viewport hero with interactive composition first, then about / capability blocks, process or story, products, news-like content, contact / offices |
| Header | Wordmark left, sparse uppercase nav right, transparent over hero, denser after scroll |
| Type | Light / thin large headlines, small tracked labels, modest body size |
| Color rhythm | Pale field, dark ink for diagrams, one accent |
| Spacing | Tall hero (~100vh), large vertical gaps between sections |
| SVG layout | Central circular target, objects on an orbit, faint concentric rings, small scientific labels |
| Interaction | Drag object toward center; magnetic pull; snap if in hit radius; return if not; hover scale |
| Mobile | Stacked composition; objects below or around target; menu collapse; 44px targets |
| Footer | Brand + contact block, secondary locations |

INVITRO mapping (not a clone):

1. Hero — headline + drag composition  
2. About  
3. Capabilities  
4. Research process (`SELECT → CULTURE → CULTIVATE → EXTRACT → REFINE → APPLY`)  
5. Products  
6. Sustainability (INVITRO-specific; euro.vet has “goal / partners”)  
7. Contact form  
8. Footer  

---

## 3. Audit of `C:\Users\barmy\invitro` (as of this plan)

### Already in place (~80–85% of product code)

| Area | Status |
|---|---|
| App shell `app/page.tsx`, `layout.tsx`, `globals.css` | Done — page is composed of section components, not a monolith |
| Design tokens (5 colors, type, space, stroke, motion, breakpoints) | Done in `:root` |
| Header + mobile menu + scroll styling | Done |
| Hero copy + scroll indicator | Done |
| Interactive biology + pointer capture + magnet + snap/return | Done |
| Keyboard, fallback buttons, reduced-motion | Mostly done |
| Four original SVG icons with inner renderers + title/desc | Done (not animal art) |
| About, capabilities, process, products, sustainability, contact, footer | Done |
| SEO title, description, OG text, viewport, robots | Done |
| Security headers in `next.config.ts` | Done |
| Contact success state (client only) | Done — no email backend yet |

### Remaining (~15–20% product + 100% of “go live”)

1. **Polish:** apply `hovered` motion state; SVG hover/active CSS classes; focus/touch tuning  
2. **Quality:** production build, lint, no console errors, overflow, contrast  
3. **SEO extras:** OG image (layout has text OG, no image), favicon already via `app/icon.tsx`  
4. **Live site:** git remote (optional), Vercel/Netlify deploy, custom domain if available  
5. **Optional later:** form email/API, analytics, real company copy/address  
6. **README** still default create-next-app — replace with INVITRO run/deploy notes  

---

## 4. How work will be done (method)

1. Work only inside `C:\Users\barmy\invitro` after workspace root is that folder.  
2. Keep components split as specified. Shared data lives in `lib/biology.ts`.  
3. Prefer CSS transitions. No extra motion library unless snap sequencing fails.  
4. Never paste euro.vet SVG or text.  
5. After code changes: `npm run lint`, `npm run build`, then browser check of hero + form + nav.  
6. Token budget: if this session cannot finish deploy, write `D:\ai\INVITRO-PROGRESS.md` with exact next commands.

---

## 5. Phase-by-phase procedure

### Phase 2 — Design system (complete, verify)

Tokens already defined:

- Background `#f6f1e8`, primary `#1b3d2f`, secondary `#8fa389`, text `#2c2a26`, accent `#c48a2a`  
- Font: Outfit via `next/font` → `--font-sans`  
- Motion: 180 / 320 / 520 / 900 ms, orbit 48s  
- Breakpoints: 640 / 768 / 1024 / 1280  

Action: do not add a sixth brand color. Oil fill may use primary/accent already in the five.

### Phase 3 — Page structure (complete)

Keep this tree. Do not collapse into `page.tsx`.

```
app/page.tsx layout.tsx globals.css icon.tsx
components/ site-header hero-section interactive-biology
  draggable-bio-object central-bio-target
  about capabilities process products sustainability contact site-footer
components/svg/ tissue-culture mushroom oil-bottle nano-gel-droplet
  (+ bio-illustration router, center-bio-diagram)
lib/ biology.ts use-in-view.ts use-prefers-reduced-motion.ts
```

### Phase 4 — Header (complete, small a11y pass)

Verify: wordmark, five links, transparent then `is-scrolled`, `aria-expanded`, Escape closes menu, 44px toggle, underline on hover/focus.

### Phase 5–8 — Hero, SVG, drag, a11y (core remaining polish)

Verify and finish:

- Pointer down → capture → drag → magnet → snap or return  
- States: idle, hovered, dragging, snapping, completed  
- Enter/Space snap, arrows cycle, Escape home, fallback list  
- `prefers-reduced-motion` already kills CSS animation; keep JS timeouts at 0  
- Mobile stacked layout: target above object row, tap-to-select via fallback + tap slop  

Gaps to close in code:

- Set `hovered` on pointer enter/leave when not dragging  
- CSS `.bio-illustration.is-active` and icon inner class hover  
- Ensure completed object reveals center diagram (already in `central-bio-target`)

### Phase 9 — Content (complete, copy lock)

Keep claims non-medical. Form: name, email, company, message, client validation, success UI.

Optional live-mail: `app/api/contact/route.ts` using Resend/Formspree later. Not required to ship the page.

### Phase 10–12 — Motion, responsive, SEO

Already in `globals.css` + metadata + CSP headers. Remaining: OG image (`app/opengraph-image.tsx` if time), confirm research id `#research`.

### Phase 13 — Validation checklist (must run before calling the site done)

Desktop, mobile, nav, menu, hover, mouse drag, touch drag, snap, return, keyboard, reduced motion, form errors + success, no horizontal scroll, no console errors, contrast, title/description, Lighthouse-ish load (Next production).

---

## 6. Making it a live website (complete procedure)

### A. Local production proof

```
cd C:\Users\barmy\invitro
npm install
npm run lint
npm run build
npm run start
```

Open http://localhost:3000 and complete Phase 13.

### B. Hosting (recommended: Vercel)

1. Install CLI if needed: `npm i -g vercel`  
2. From project folder: `vercel login` then `vercel --prod`  
3. Confirm HTTPS URL.  
4. In Vercel project settings: Production branch, Node, no extra env required for static form success.  
5. Custom domain (when DNS exists): add domain in Vercel → CNAME `@` or `www` to `cname.vercel-dns.com` → set `metadataBase` in `app/layout.tsx` to the real URL.

Alternative: Netlify (`npx netlify deploy --prod`), Cloudflare Pages, or any Node host running `next start` after `next build`.

### C. Git (optional but recommended)

```
git init   # if not already a repo
git add .
git commit -m "INVITRO landing page"
git remote add origin <url>
git push -u origin main
```

Connect the repo to Vercel for auto-deploy on push.

### D. After go-live

- Replace `metadataBase` (`https://invitro.lab` placeholder) with the real domain  
- Add real contact email / address in footer  
- Wire form to email only when a provider key exists  
- Do not add copied euro.vet assets  

---

## 7. Ordered work for the implementing agent (this and next sessions)

1. Write this plan to `D:\ai` (this file).  
2. Move agent root to `C:\Users\barmy\invitro`.  
3. Close remaining interaction/CSS/SEO gaps.  
4. Replace README with run + deploy instructions.  
5. Lint + production build.  
6. Browser-verify hero drag, keyboard, mobile menu, form.  
7. Deploy to Vercel if CLI/auth available; otherwise leave exact deploy commands in progress file.  
8. If tokens run out: write `D:\ai\INVITRO-PROGRESS.md` with files changed, commands left, and how to resume.

---

## 8. Definition of done

- All listed components exist and are used from `page.tsx`  
- Four original botanical/scientific SVGs, no animal placeholders  
- Drag + magnet + snap + return + keyboard + tap fallback + reduced motion  
- Design tokens match the five-color system  
- Checklist in Phase 13 passes  
- Public HTTPS URL **or** documented blocker (no Vercel login) plus `npm run build` success  
- No proprietary euro.vet assets in the repo  

---

## 9. Token / session handoff

If a later session must continue:

Read this file, then `D:\ai\INVITRO-PROGRESS.md` if it exists.  
Do not restart from a blank app. Continue from `C:\Users\barmy\invitro`.  
Next session priority: any failing checklist item, then deploy, then form backend.
