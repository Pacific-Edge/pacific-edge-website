# Pacific Edge AI — Product Design System (Janice UI)

> **Status: Phase 2, live (2026-07-28).** The product this document was pointing at now exists:
> the receptionist portal in `janice-agent` (`src/janice/portal/`, branch
> `feat/portal-fluent-design`). **This document describes that portal as built, and the as-built
> portal is the canonical reference.** Everything on the marketing site that *depicts* the product
> (dashboard mockups, feed cards, modals, per-industry visuals) mirrors the portal, so the site
> showcases the actual product rather than a lookalike. This document is still a **sibling to
> `DESIGN-SYSTEM.md`, not a replacement for it**: the marketing site's own chrome (nav, hero,
> buttons, section layout, full-expression tier) keeps running on `DESIGN-SYSTEM.md` unchanged.
> See §0 for exactly where the line is.

---

## 0. Why a second design system, and where the line is

`DESIGN-SYSTEM.md` is right for a marketing site: bold, animated, brand-forward, one mint accent
carrying the whole identity. It is wrong for a tool a receptionist stares at for eight hours a day
next to Tracker (their 2004-era Windows practice-management software). Two different jobs, two
different visual languages — that split is deliberate, not a gap to reconcile away.

**The line:** anything that is *chrome around the product* (nav, footer, hero, CTA panels, section
headings, the landing page's shaders/gradients/3D-tilt) stays on `DESIGN-SYSTEM.md`. Anything that
*is or depicts the product* — the live portal itself, a dashboard mockup, a product modal, a "live
feed" card, an industry signature visual — follows this document, scoped on the site under a
`.pe-product` wrapper class so the two systems never bleed into each other.

**One-line idea (from the original creative-direction doc, `design/Pacific_Edge_Design_Language.docx`,
Jul 2026): familiar bones, Pacific Edge skin.** Structure = Microsoft Fluent / Windows-familiar
(dental front-desk staff live in Tracker all day); skin = Pacific Edge colors and typography only.

**Authority rule (2026-07-28):** where a mockup and the live portal disagree, the portal wins.
Mockups are portraits of the product; the product is not a portrait of the mockups.

---

## 1. Scope — the two surfaces

**Surface A, canonical: the live portal** (`janice-agent/src/janice/portal/`). FastAPI + Jinja2 +
plain CSS, no client framework. §6 and §9 describe it as built. To see the real thing while
designing, run `scripts/dev-portal.sh` in `janice-agent` and browse `http://127.0.0.1:8000`
(seeded synthetic data, no real login needed; the script prints the session cookie).

**Surface B, mirror: the marketing-site product depictions.** Ten components were swept onto this
system on 2026-07-28 (table below). They predate the live portal and still carry three deviations
that are now **superseded** (see the convergence list after the table).

| Component | File | Kind | Treatment | Status |
|---|---|---|---|---|
| Dashboard preview | `public/dashboard-mock.html` | Literal UI | Full Fluent chrome | ✅ |
| Ops dashboard card | `components/home/OpsDashVisual.tsx` | Literal UI | Full Fluent chrome | ✅ |
| Why-Us pillar mocks (×3 of 4) | `components/home/WhyUsSection.tsx` | Literal UI | Full Fluent chrome | ✅ — the 4th pillar visual (`LocalVisual`, pulse rings around "Vancouver, BC") turned out not to be a UI mockup at all (a location/brand illustration), left untouched |
| Live feed card | `components/ui/graphics/MockFeedCard.tsx` | Literal UI | Full Fluent chrome | ✅ (styled via shared `.mock*` rules in `styles/legacy.css`, used 14× across 6 pages) |
| Scripted chat demo | `components/demo/ScriptedChatDemo.tsx`, `components/ui/PhoneShowcase.tsx` | Literal UI (native-chat exception, §7) | Light touch | ✅ no changes needed — every element is inside the iOS-authenticity frame or is marketing section-heading chrome out of scope |
| Recall ring | `components/ui/graphics/RecallRing.tsx` | Illustration | Recolor only | ✅ |
| Dispatch radar | `components/ui/graphics/DispatchRadar.tsx` | Illustration | Recolor only | ✅ (also removed a decorative ping/glow-bloom animation, kept as static rings) |
| Coverage panel | `components/ui/graphics/CoveragePanel.tsx` | Illustration | Recolor only | ✅ (gained gold: it has a genuine revenue-recovered moment — new `.mock-pill.gold` chip variant) |
| Practice-type map | `components/ui/graphics/PracticeTypeMap.tsx` | Illustration | Recolor only | ✅ no changes needed — pure inline SVG, no radius/shadow of its own. Follow-up: the phone-mockup frame around it lives in a sibling component, `components/subpage-sections/dental/PracticeTypesSection.tsx`, not yet swept |

**Convergence pass owed on the site repo** (so mockups match the portal exactly; each item was a
deliberate mockup-side choice at the time, now superseded by the as-built product):

1. **Radius:** mockups still use 0px; the product ships 2px controls/cards/chips and 4px
   menus/dialogs/toasts. Migrate `--product-radius` to `2px` and `--product-radius-lg` to `4px`.
2. **Floating-layer shadows:** mockups are all-flat; the product gives genuinely floating layers
   (menus, dialogs, toasts, the login card) the Fluent shadow set (§2). Embedded cards and
   `ProductFrame` stay shadowless: they are flat surfaces, and flat surfaces are stroke-only in
   both systems, so most mockups need no change here. Only a mockup that depicts a floating layer
   (a modal, a toast) shows its shadow.
3. **Icons:** mockups use `lucide-react`; the product vendors **Fluent System Icons** (Microsoft,
   MIT). Literal-UI mockups should switch to Fluent System Icons so chrome glyphs match the
   product pixel-for-pixel. Illustrations (Recall ring etc.) are unaffected.

New mockups and modals built from this document start from the as-built values directly and have
no legacy to converge.

---

## 2. Tokens

**Canonical source: `janice-agent/src/janice/portal/static/css/tokens.css`** (the live product).
The `--product-*` block in the marketing repo's `app/globals.css` is the site-side mirror, scoped
to `.pe-product` (never let those tokens leak into marketing chrome). Two copies means drift risk:
when a token-level decision changes, update both files and this document in the same change.

### Accent (mint = the one action color)

| Portal token | Site mirror | Value | Use |
|---|---|---|---|
| `--accent` | `--color-accent` | `#4af0c0` | Primary action fill, selected state, focus, the nav selection bar |
| `--on-accent` | `--color-on-accent` | near-black (`#0b2b22` in portal) | Text on mint. Mint never carries white text (Windows accent-button behavior on light accents) |
| `--accent-hover` | `--product-mint-hover` | `color-mix(in oklab, accent 88%, black)` | Primary button/row hover |
| `--accent-pressed` | `--product-mint-pressed` | `color-mix(in oklab, accent 74%, black)` | Primary button/row press |
| `--accent-ink` | (add on site when needed) | `#127A5E` | Mint as TEXT: links, link-buttons, focus outlines, active nav icons (5.3:1 AA on white). This is the docx's deep mint, repurposed as the text-tier mint |
| `--accent-tint-20` | (add on site when needed) | `color-mix(in oklab, accent 18%, white)` | Selected row / selected nav fill |
| `--accent-tint-10` | (add on site when needed) | `color-mix(in oklab, accent 9%, white)` | Subtle brand-tinted callouts (e.g. the inbox draft-reply quote) |

### Gold (money/success moments only)

| Portal token | Site mirror | Value | Use |
|---|---|---|---|
| `--gold` | `--product-gold` | `#c79a3b` | Badge/chip fill, dark text only |
| `--gold-ink` | `--product-gold-ink` | `#8a6410` | Gold-as-text on white (~5.4:1 AA) |
| `--gold-tint` | `--product-gold-tint` | `#fbf3e0` | Light background for gold chips and winner rows |
| `--gold-bright` | `--product-gold-bright` | `#f2b705` | Decorative shine only. **Never behind text** (fails contrast by design) |

Gold reach: gold appears only inside product surfaces (portal + `.pe-product` mockups), not in
marketing chrome. Extending it to a sitewide third accent stays deferred, explicitly.

### Neutrals and semantics (Fluent-tuned; carry ~90% of every product surface)

| Portal token | Value | Use |
|---|---|---|
| `--canvas` | `#F3F4F6` | App background behind cards/panels |
| `--surface` | `#FFFFFF` | Cards, panels, rows, top bar, rail |
| `--subtle` | `#F0F1F3` | Row hover, table header fill, disabled fill |
| `--stroke` | `#E1E3E6` | Dividers, table lines, card borders (1px) |
| `--stroke-strong` | `#C8CBD0` | Input and secondary-button borders |
| `--ink` | `#1A1A1A` | Primary text (never pure `#000`) |
| `--text-2` | `#5C6066` | Secondary text, labels, captions |
| `--disabled` | `#A0A3A8` | Disabled text/controls only |
| `--success` / `--success-tint` | `#107C41` / `#E6F2EC` | Confirmed / booked / done chips |
| `--danger` / `--danger-tint` | `#C4314B` / `#FAEAED` | Destructive, errors |
| `--warning` / `--warning-tint` | `#B88217` / `#FAF2DF` | Warnings, pending states; dark text only |

On the site, mockups may keep mapping to the closest existing `--color-*` neutral where one exists;
when drawing full-app mockups (a whole shell, a modal), prefer these exact hexes so screenshots of
the mockup and the product are indistinguishable.

### Shape, type, metrics, shadows, motion

| Token | Value | Use |
|---|---|---|
| `--radius-ctl` | `2px` | Buttons, inputs, cards, chips. **Supersedes the mockups' earlier 0px** (see history) |
| `--radius-surface` | `4px` | Menus, dialogs, toasts, the login card |
| `--font` | `"Segoe UI Variable Text","Segoe UI",system-ui,-apple-system,Roboto,Helvetica,Arial,sans-serif` | All product text |
| type ramp | caption 12/16 · body 14/20 · subtitle 16/22 · title-3 20/26 · title-2 24/32 · title-1 28/36 | Two weights only: Regular 400 and Semibold 600 (never Bold 700) |
| spacing | 4px grid | `--ctl-h: 32px` controls · `--row-h: 40px` nav/table rows · `--topbar-h: 48px` · rail `260px` / collapsed `48px` |
| `--shadow-menu` | `0 4px 8px rgba(0,0,0,.14), 0 0 2px rgba(0,0,0,.12)` | Menus, toasts |
| `--shadow-dialog` | `0 8px 16px rgba(0,0,0,.14), 0 0 2px rgba(0,0,0,.12)` | Dialogs, side panels, the login card |
| `--shadow-modal` | `0 32px 64px rgba(0,0,0,.18), 0 0 8px rgba(0,0,0,.10)` | Centered modals on scrim |
| motion | 100–200ms, ease-out | Functional only; see §4. Login reveal is the one exception (§6.1) |

Note on mint: the docx that originated this system proposed its own placeholder mint (`#127A5E`)
sized to pass AA as a white-text button fill. That's **not** the button fill we use — the brand mint
(`#4af0c0`) carries near-black text, which satisfies the Fluent contrast rule without a hex change,
and `#127A5E` lives on as `--accent-ink`, the text-tier mint.

---

## 3. Primitive kit (site-side mockup components)

`components/ui/product/` in the site repo — every §1 mockup composes these rather than hand-rolling
its own card/chip/stat markup. Each primitive now has an exact portal counterpart; keep them
visually identical.

| Component | Portal counterpart | Role |
|---|---|---|
| `ProductFrame` | `.card` | Flat card: `--radius-ctl` (2px after convergence), 1px `--stroke`, 16px padding, **no shadow** (flat surface, stroke-only) |
| `StatusChip` | `.badge` variants | Caption 12 Semibold, 2px/8px padding, 2px radius. Variants: `open` (mint tint + accent-ink), `pending` (warning tint), `filled`/`won`/`revenue` (gold tint + gold-ink), `success` (success tint), `neutral` (subtle + text-2), `danger` (danger tint) |
| `StatTile` | `.stat-tile` | Caption label in text-2 above, title-1 28px Semibold number below. `gold` variant for money metrics only — everything else stays neutral so gold keeps meaning something |
| `DataRow` | data-grid row | Icon + label + trailing chip, 40px row, 1px divider, hover = subtle fill |
| `LiveDot` | (none yet in portal) | Flat pulsing dot (opacity pulse only, no glow ring). Reduced-motion guarded |

---

## 4. Core rules

- Neutrals carry ~90% of any product surface. Brand color only on actionable/selected things.
- Mint = the ACTION color (buttons, selected rows, links, focus, active nav, on-toggles). Mint
  fills carry near-black text; mint as text uses `--accent-ink`.
- Gold = the MONEY/success color only (revenue recovered, slot filled/won, priority, premium) —
  sparing, product-scoped (see §2).
- One primary (mint) action per view — same rule as `DESIGN-SYSTEM.md` §4.1, just enforced here too.
- **Radius: 2px on controls/cards/chips, 4px on menus/dialogs/toasts** (`--radius-ctl` /
  `--radius-surface`). Circular only for avatars/toggles/radios. This is the as-built product value
  and now applies to mockups too (supersedes the earlier 0px mockup ruling; see history).
- **Flat surfaces get strokes, floating layers get shadows.** Cards, tables, panels, the rail and
  top bar separate with 1px `--stroke`, never a shadow, and never `backdrop-filter`, gradients, or
  glow. Genuinely floating layers (menus, dialogs, toasts, the login card) carry the Fluent shadow
  set from §2 — those are the only shadows in the system.
- Hover darkens (never recolors); press darker still; focus = visible 2px stroke (never color
  alone).
- Motion: 100–200ms ease-out, functional only — faster and flatter than the marketing site's
  1.0–1.4s luxurious-glide default (§ Motion & Animation in the global `CLAUDE.md`). **This is an
  intentional exception**: the product is a tool used all day, not a first-impression reveal. The
  login screen is the one expressive product surface (§6.1).
- No gradients, no white text on gold, no gold buttons (gold is dark-text badges only), no white
  text on mint.

---

## 5. Component recipes (as built in the portal)

The exact recipes the live portal ships (`static/css/app.css`); mockups depicting these copy them.

- **Buttons** (`.btn`): 32px default / 24px `.btn-sm` / 40px large, 0 12–16px padding, 2px radius,
  Semibold 14 label, optional 16–20px leading icon.
  - Primary (`.btn-primary`): mint fill, near-black text → hover `--accent-hover` → press
    `--accent-pressed`. One per view.
  - Secondary (`.btn-secondary`): white fill, ink text, 1px `--stroke-strong` → hover subtle fill.
  - Subtle (`.btn-subtle`): transparent, ink text → hover subtle fill. Command bars, row actions.
  - Link (`.link-btn`): `--accent-ink` text, underline on hover. Inline and row-level actions.
  - Destructive (`.btn-danger`): danger fill, white text.
  - Disabled: subtle fill + disabled text. Focus: 2px `--accent-ink` outline, offset.
  - Never a gold button.
- **Data grid**: sticky header row (Semibold 14 on subtle fill, 1px bottom stroke), 40–44px rows,
  1px `--stroke` dividers, no zebra, hover = subtle fill, selected = mint tint + mint left
  indicator, right-aligned numerics, row actions as subtle/link buttons. Winner rows (slot filled)
  use gold tint + gold-ink: the gold moment.
- **Status chips, not colored text** — see the variant table in §3.
- **Cards**: white surface, 1px stroke, 2px radius, 16px padding, flat.
- **Stat tiles**: caption label over title-1 number; gold reserved for revenue/recovery metrics.
- **Forms**: 32px inputs, 1px `--stroke-strong`, 2px radius, label above in Semibold 14. Focus =
  `--accent-ink` border + inset bottom accent (the Microsoft bottom-underline signature). Errors:
  danger border + danger caption + icon, never color alone.
- **Toasts**: bottom-right, white, 1px stroke, 4px radius, `--shadow-menu`, 3px colored left accent
  bar (mint-ink = success default, danger, warning). Auto-dismiss.
- **Dialogs**: centered on a dim scrim, white, 4px radius, `--shadow-modal`, subtitle-16 title, one
  primary action bottom-right. (Vocabulary defined in the portal CSS; no live modal yet.)
- **Icons: Fluent System Icons** (Microsoft, MIT), 20px regular weight in nav/command bars, 16px
  inline. Vendored as inline SVG in the portal (`templates/_icons.html`; strict CSP rules out icon
  fonts/CDNs). Site mockups converge to the same set (§1 item 3); illustrations are exempt.

---

## 6. App shell (as built)

The live portal shell (`templates/base.html`), which mockups of "the app" should reproduce:

- **Three zones:** left nav rail (260px), top bar (48px), content on `--canvas` gray.
- **Left rail:** white, 1px right stroke. Brand lockup at top (22px mint PE mark, 2px radius,
  "Janice" Semibold). Grouped two-level nav with caption group labels in text-2:
  **Work** (Openings, To-Do, Inbox) · **Records** (SMS Log, Patients, Dentist, Activity) ·
  **Insights** (Metrics) · **System** (Settings, Guide). Items are 40px rows, 20px icon + 14px
  label. Selected = 3px mint left bar + `--accent-tint-20` fill + Semibold label + `--accent-ink`
  icon ("the Windows selection signature"). Hover = subtle gray fill, never a color change.
  Collapses to a 48px icon-only rail (hamburger toggles, persisted); becomes an overlay drawer
  with scrim under 640px.
- **Top bar:** white, 1px bottom stroke: hamburger, clinic name (left) · staff name, circular
  initials avatar, subtle Sign out (right). No global search yet (needs a search backend; planned,
  center slot per the docx).
- **Content area:** page title in title-2, subtitle in text-2, optional command bar of
  subtle/small buttons above the working surface (tables, cards, forms).
- **List-detail (master-detail)** remains the target pattern for the cancellation queue (~360px
  list pane + detail pane); the current build navigates Openings → Review & send as full pages.
  Treat list-detail as a future refinement, not the as-built state.
- Full creative-direction detail stays in `design/Pacific_Edge_Design_Language.docx`; where it and
  the built portal differ, the portal wins (§0 authority rule).

### 6.1 Login screen (Entra sign-in grammar)

Standalone pre-auth surface (`src/janice/portal/templates/login.html`), does not share the app
shell. Full-viewport canvas gray; centered white card (max 440px, 1px stroke, 4px radius,
dialog-tier shadow: it genuinely floats). Card content, top to bottom: PE mark + "Pacific Edge AI"
lockup, "Sign in" (title-3, Semibold), "to continue to Janice" subtitle, one full-width 40px
secondary-style button per configured IdP ("Continue with Microsoft" / "Continue with Google"),
helper note in caption/text-2. Caption footer below the card. No username/password fields ever
(Cognito-brokered OIDC; the chooser re-enters `/login?idp=slug`).
**Motion exception:** login is the one expressive product surface. It keeps the slow staggered
glide-and-settle reveal (~1.1s quint-out, 14px travel, hierarchy-ordered stagger,
`prefers-reduced-motion` collapses to instant). Everything past the login uses the 100–200ms
functional motion of §4.

---

## 7. Named exceptions

- `ScriptedChatDemo`/`PhoneShowcase` already carry a documented, pre-existing exception
  (`DESIGN-SYSTEM.md` §4.10): three native-iOS colors for chat-bubble authenticity. That exception
  stands as-is — don't force Fluent chrome onto an iMessage screenshot. Only the *surrounding* chrome
  (labels, captions outside the phone frame) picks up `--product-font`/tokens.
- The four illustrations (§1) keep their existing Outfit typography and shapes — they're recolored to
  `--color-accent`/`--product-gold*`/ink tokens, not rebuilt as literal app screens.

---

## 8. Do / Don't

**Do**
- Treat the live portal as ground truth: when drawing a mockup or modal, run
  `scripts/dev-portal.sh` and copy the real screen rather than designing from memory.
- Compose the primitive kit (§3) — don't hand-roll a card/chip/stat-number per component.
- Keep gold to money/success moments only, and only inside product surfaces (§2).
- Reuse the real brand mint (`#4af0c0`) with dark text — never the docx's placeholder as a fill;
  use `#127A5E` only as `--accent-ink` (text-tier mint).
- Ship every animation with a `prefers-reduced-motion` fallback, same as the rest of the site.

**Don't**
- Let product tokens leak outside `.pe-product` into marketing chrome (or vice versa).
- Add `backdrop-filter`, gradients, or glow effects anywhere in scope; shadows belong to floating
  layers only (§4).
- Put white text on gold or mint, or make a gold button.
- Rebuild an illustration (RecallRing, DispatchRadar, CoveragePanel, PracticeTypeMap) as literal app
  UI — recolor only.
- Invent app chrome in a mockup that the portal doesn't have (e.g. a global search box, tabs the
  shell doesn't ship): mockups may simplify the real UI but must not fictionalize it.

---

## 9. Product portal implementation (janice-agent repo)

The canonical surface: `src/janice/portal/` (FastAPI + Jinja2, server-rendered, no client
framework). First implemented 2026-07-28 on branch `feat/portal-fluent-design`.

- **Tokens:** `static/css/tokens.css` (canonical; §2 mirrors it).
- **Component kit:** `static/css/app.css` (shell, buttons, grid, chips, stat tiles, forms, toasts,
  dialog/menu vocabulary). `static/css/login.css` (pre-auth page only).
- **Icons:** `templates/_icons.html`, 13 vendored Fluent System Icons as inline SVG macros
  (calendar, tasks, inbox, chat, people, calendar-day, history, trending, settings, guide, menu,
  sign-out, person).
- **Shell:** `templates/base.html` + the grouped `NAV_GROUPS` model in `portal/ui.py` (role-aware
  filtering built in; nothing hidden today).
- **Hard constraint for all future portal work:** strict CSP (`style-src`/`script-src 'self'`, no
  inline styles/scripts/handlers, self-hosted everything). External CSS/JS files only; icons as
  inline SVG markup; fonts system-only (Segoe UI ships with Windows).
- **Local review environment:** `scripts/dev-portal.sh` (throwaway Postgres + synthetic data +
  seeded session; prints the `sid` cookie). Use it to screenshot real screens for mockup work.

---

## Document history

- **2026-07-28 — created.** Reconciled `design/design-language.md` + `design/Pacific_Edge_Design_Language.docx`
  (ChatGPT-authored creative-direction doc, unaware of this codebase's actual tokens) against the live
  site. Landed `--product-*` tokens in `app/globals.css`. Scope confirmed: all 10 inventoried
  components, product-only gold for now, two-tier gold ramp, primitive-kit-first build order.
- **2026-07-28 — radius/shadow correction.** After a live look at the first rollout (`OpsDashVisual`
  on the home page), overrode the docx's 2px "sweet spot" radius to full 0px, and dropped
  `--shadow-mock` from `ProductFrame` entirely — the softened middle ground didn't read as rigid/
  Windows-enterprise enough. Sharp corners + stroke-only, no exceptions.
- **2026-07-28 — full mockup rollout complete.** All 10 inventoried components (§1) done, via 4
  parallel subagents for the remaining `dashboard-mock.html`/phone-chat/4-illustrations work after
  the first three (tokens, `OpsDashVisual`, `WhyUsSection`, `MockFeedCard`) landed sequentially.
  `tsc`/`lint:css`/`eslint` clean project-wide. One accidental side effect caught and fixed: a
  subagent's working tree had briefly deleted `twosides-desktop.png` (unrelated to its assigned
  task) — restored via `git checkout` before this pass was called done.
- **2026-07-28 — product portal implemented.** The live receptionist portal in janice-agent
  (`src/janice/portal/`) built onto this system: Fluent three-zone shell (grouped left rail, 48px
  top bar, canvas content), full component kit, Entra-style login (§6.1), vendored Fluent System
  Icons, replacing the demo-era "Clinic Calm" CSS entirely. Portal-side decisions: 2px/4px radius,
  floating-layer shadows, `--accent-ink` text-tier mint, accent tint pair.
- **2026-07-28 — as-built convergence; portal becomes canonical.** Thomas approved the built
  portal's look and set the goal that site mockups match the product exactly (the site must
  showcase the real product). Document restructured around the as-built portal (§2 tokens, §5
  recipes, §6 shell). The three mockup-side deviations (0px radius, all-flat/no floating shadows,
  lucide icons) are **superseded**; the earlier "0px, no exceptions" ruling is retired, and §1
  lists the convergence pass owed on the site repo. Added the §0 authority rule: where mockup and
  portal disagree, the portal wins.
