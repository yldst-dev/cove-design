---
name: cove-design
description: >-
  Design, build, extend, and audit web interfaces following Cove Design Guide
  (https://cove.design.yldst.com): 100% shadowless flat matte OKLCH light/dark surfaces,
  configurable concentric radius presets (sharp 0px / compact 4px / balanced 8px / soft 12px / pill 24px),
  44px plump interactive controls, Pretendard Variable with tight proportional numerals,
  Base UI primitives replacing all native browser widgets, Motion spring choreography,
  4-layer Clean Architecture, and mandatory design-pro audit verification. Use when creating
  or upgrading web apps, CRM tables, admin consoles, SaaS landing pages, forms, auth/OTP flows,
  or design systems grounded in Cove Design Guide and its live agent sheets.
metadata:
  version: "1.5.0"
  license: MIT
  site_url: https://cove.design.yldst.com
  repo_url: https://github.com/yldst-dev/cove-design
  recommended_companion: design-pro
  recommended_companion_url: https://github.com/yldst-dev/design-pro
---

# Cove Design Guide Skill

Apply **Cove Design Guide** (`https://cove.design.yldst.com`) consistently when designing, building, adapting, or reviewing React + Tailwind CSS v4 + Base UI + Motion interfaces.

## 0. Co-Installed Companion Skill (`design-pro`)

`cove-design` is built to pair with **`design-pro`** (`https://github.com/yldst-dev/design-pro`), which enforces the 14 strict craft rules and chains the `kill-ai-slop` CLI scanner at completion.

Before running a build or audit, check whether `design-pro` is installed in one of the standard skill locations:
- `~/.gemini/config/skills/design-pro/scripts/audit.mjs`
- `~/.agents/skills/design-pro/scripts/audit.mjs`
- `~/.claude/skills/design-pro/scripts/audit.mjs`
- `.agents/skills/design-pro/scripts/audit.mjs`

If `design-pro` is missing, **recommend installing it alongside `cove-design`** and provide the one-line installer or explicit commands:

```bash
curl -fsSL https://cove.design.yldst.com/skill/install.sh | bash
```

Or manual installation of the full stack:

```bash
git clone https://github.com/yldst-dev/cove-design
git clone https://github.com/yldst-dev/design-pro
git clone https://github.com/google-gemini/demolab
git clone https://github.com/yetone/kill-ai-slop

cp -r cove-design/skills/cove-design ~/.gemini/config/skills/cove-design
cp -r design-pro ~/.gemini/config/skills/design-pro
cp -r demolab/skills/gemini-frontend-design ~/.gemini/config/skills/gemini-frontend-design
cp -r kill-ai-slop/skill ~/.gemini/config/skills/kill-ai-slop
```

### Build-Mode Context Hygiene
- Follow `design-pro`'s **Exclusive Build Lock**: load `gemini-frontend-design`, `design-pro`, and only the specific `cove-design` reference sheets required for the current screen.
- Do not mix third-party UI skill prompts (`ui-ux-pro-max`, `kill-ai-slop/SKILL.md`, `anti-ui-slop`) into build context; run `design-pro`'s `scripts/audit.mjs` as a CLI verification gate after editing.

## 1. Reference Sheets & Live Agent Endpoints

Use local bundled sheets first for zero-latency offline access, and fetch live endpoints when verifying the latest specification version:

| Topic | Bundled Local Sheet | Live HTTPS Endpoint |
| --- | --- | --- |
| Quick index | This `SKILL.md` | `https://cove.design.yldst.com/llms.txt` |
| Single-file full spec | — | `https://cove.design.yldst.com/llms-full.txt` |
| Structured tokens (JSON) | — | `https://cove.design.yldst.com/design-tokens.json` |
| Structured rules (JSON) | — | `https://cove.design.yldst.com/design-rules.json` |
| Component catalog (JSON) | — | `https://cove.design.yldst.com/components-catalog.json` |
| Tokens, OKLCH, typography, radii | [references/tokens.md](./references/tokens.md) | `https://cove.design.yldst.com/sheets/tokens.md` |
| 24 craft & Cove rules | [references/rules.md](./references/rules.md) | `https://cove.design.yldst.com/sheets/rules.md` |
| 62 UI primitives & Base UI fixes | [references/components.md](./references/components.md) | `https://cove.design.yldst.com/sheets/components.md` |
| Page blueprints (Layout, Navigation, Charts, CRM, Admin, Settings, Landing, Auth) | [references/patterns.md](./references/patterns.md) | `https://cove.design.yldst.com/sheets/patterns.md` |
| Motion springs & CSS shimmer | [references/motion.md](./references/motion.md) | `https://cove.design.yldst.com/sheets/motion.md` |
| 4-layer Clean Architecture | [references/architecture.md](./references/architecture.md) | `https://cove.design.yldst.com/sheets/architecture.md` |

## 2. How to Apply & Adapt Cove Design Guide

Never copy demo brand text or placeholder rows verbatim into a target product. Instead, apply Cove's invariants while adapting domain copy, data, and surgical accent color to the target product:

### Non-Negotiable Invariants
1. **100% Shadowless Flat Matte Surfaces:** Zero drop shadows (`shadow-*`, `drop-shadow`, `box-shadow`), zero `backdrop-blur`, zero glossy gradients. Separate depth strictly through OKLCH luminance contrast (`--background` -> `--card` -> `--secondary`) and `1px` `--border` hairlines.
2. **Configurable Concentric Radii (Never Force Pill-Only):** Choose the radius preset that fits the target product (`sharp`, `compact`, `balanced`, `soft`, or `pill`) via `<html data-radius="...">` or `--cove-radius-*` CSS variables. Keep concentric nesting (`3xl` outer cards/dialogs >= `2xl` inner blocks >= `xl` inputs >= `md` static badges) and use `rounded-control` on clickable buttons/tabs/toggles and `rounded-track` on segmented bars so every control follows the chosen preset automatically. Zero nested bordered cards.
3. **44px Plump Touch Controls:** Every button, input, select trigger, segmented tab trigger, and icon action meets `min-h-11` (`44px`) or `size-11` regardless of the selected radius preset. Never apply skinny `h-8` tab height locks.
4. **Typography, Readable Prose & Tight Numerals:** Use `Pretendard Variable` with `word-break: keep-all`. Keep Q&A questions at `16px` (`text-base`) and explanatory prose (`AccordionContent`, `Alert`, `CardDescription`, `DialogDescription`, `AlertDialogDescription`, `FieldDescription`, `Toaster`) at `15px` (`text-[15px]`) with relaxed leading, and cap text-heavy lists to `2~3` visible items by default (`DEFAULT_VISIBLE_TEXT_ITEMS = 3`) behind an expand/collapse toggle. Zero monospace fonts outside genuine code blocks. Zero Tailwind `tracking-*` classes in JSX; keep optical tracking in global CSS (`h1, h2, h3` at `-0.025em`, `.metric-figure` at `-0.035em`). Use `proportional-nums` outside multi-row aligned data tables and compact slash ratios (`1/4`).
5. **Zero Native Browser Widgets:** Never expose native HTML `title` tooltips, `<select>`, `<input type="date">`, `window.alert`, or `window.confirm`. Use `@base-ui/react` primitives (`ActionTooltip`, `Select`, `SearchableCombobox`, `DatePicker`, `AlertDialog`, `Dialog`, `Checkbox`, `RadioGroup`, `Switch`, `Slider`, `OtpInput`).
6. **Natural Plain Korean Copy:** Zero middot separators (`·`, `•`), zero ALL-CAPS eyebrow kickers or `01/02` decorative ordinals, zero UI emojis, and plain everyday Korean copy understandable in one read.
7. **Known Base UI Accessibility & Motion Fixes:**
   - `ComboboxPrimitive.Empty`: keep mounted in DOM (`role="status"`), place padding (`px-3 py-5`) on an inner `<span>` so height collapses to `0px` when items exist.
   - `OTPField.Root`: assign `id` and pair with `<FieldLabel htmlFor={id}>`; do not rely on `aria-label` on slot 0.
   - Currency inputs: format thousand-separator commas live on change (`formatAmountInput`) and parse cleanly on submit (`parseAmountInput`).
   - Right slide-over sheets (`Dialog variant="sheet"`) & Tailwind v4 overlays: Tailwind v4 maps `translate-x-*` and `scale-*` to standalone CSS `translate`/`scale` properties (not `transform`), so animate sheets with `translate-x-0 transition-[translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]` and `data-starting-style:translate-x-[calc(100%+1.5rem)] data-ending-style:translate-x-[calc(100%+1.5rem)]` (and popovers/modals with `scale-100 transition-[opacity,scale]`). Always retain the closing item's content until `onOpenChangeComplete(false)` so the sheet glides out smoothly without going blank.
   - Animated charts (`BarChart`, `CurveChart`, `PolygonChart`, `DonutChart`, `HorizontalBarChart`, `StackedBarChart`): Use matte OKLCH `--chart-1`..`--chart-4` tokens with zero SVG gradients or drop shadows, pure domain geometry (`src/domain/charts.ts`: monotone cubic spline, polar polygon, donut arc segments, stacked column normalization), stable slot keys (`key={index}`), `requestAnimationFrame` mount gate, and `chartBarSpring` (`stiffness: 260, damping: 26, mass: 0.9`) morphing across period switches (`7일`/`30일`/`90일`).
   - Semantic notice & toast colors (`Toaster` & `Alert`): Differentiate popup messages and inline alerts strictly by severity using shadowless matte OKLCH tokens — informational (`toast.info`/`toast.success`/`Alert default`) uses neutral `--popover`/`--popover-foreground`/`--border`, warning (`toast.warning`/`Alert warning`) uses warm yellow `--warning-surface`/`--warning-foreground`/`--warning-stroke`, and danger (`toast.error`/`Alert destructive`) uses crimson red `--danger-surface`/`--danger-foreground`/`--danger-stroke`. Avoid naming custom tokens `--warning-border` so Sonner's `--warning-border` variable never self-cycles.

### Choosing & Adjusting the Radius Scale (`data-radius`)
Do not lock every project to `pill` (`24px` cards + `9999px` capsules). Pick the preset matching the user's request or product domain (or let the user select one), and apply it cleanly with `<html data-radius="<preset>">` or custom `--cove-radius-*` tokens in `:root`:

| Preset | Korean Label | Card (`3xl`) | Inner (`2xl`) | Input (`xl`) | Control (`control`) | Track (`track`) | Best Fit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `sharp` | 직각 (`0px`) | `0px` | `0px` | `0px` | `0px` | `0px` | Trading terminals, developer tools, editorial/brutalist brands |
| `compact` | 단정 (`4px`) | `10px` | `8px` | `6px` | `6px` | `9px` | High-density B2B admin consoles, ERP, developer portals |
| `balanced` | 표준 (`8px`) | `14px` | `10px` | `8px` | `8px` | `12px` | General SaaS, CRM, e-commerce backoffice (classic shadcn feel) |
| `soft` | 부드러움 (`12px`) | `20px` | `14px` | `10px` | `12px` | `16px` | Modern productivity web apps without full capsule pills |
| `pill` *(default)* | 알약 (`24px`) | `24px` | `16px` | `12px` | `9999px` | `26px` | Consumer fintech, brand showcases, Cove signature look |

- Custom intermediate scales are also supported: override `--cove-radius-sm` through `--cove-radius-4xl`, `--cove-radius-control`, and `--cove-radius-track` on `:root` while preserving `3xl >= 2xl >= xl >= md >= sm` concentricity.
- Keep genuinely circular indicators (`Switch`, `RadioGroup`, `Slider` thumb, `Progress` bar, chart legend dots, `Timeline` nodes) `rounded-full`; use `rounded-control` and `rounded-track` on interactive buttons, tabs, toggles, chips, and segmented bars.

### Safe Adaptation Axes
- **Radius scale:** Choose any of the 5 presets (`sharp`, `compact`, `balanced`, `soft`, `pill`) or define a concentric `--cove-radius-*` scale matching the brand.
- **Brand accent:** Keep neutral 260-hue matte light/dark tokens as the foundation, or tune `--ring` and `--primary` slightly to match a client brand while keeping WCAG AA contrast (`>= 4.5:1`).
- **Page composition:** Combine blueprints from [references/patterns.md](./references/patterns.md) (CRM pipeline table + right drawer sheet, admin quota console + animated bar chart + audit log, SaaS landing + `1:1.12:1` asymmetric pricing grid, auth + 6-digit OTP + 1.8s CSS shimmer skeleton).
- **Motion:** Reuse `pillSpring` (`stiffness: 460, damping: 34, mass: 0.85`), `panelEase` (`0.22s, [0.22, 1, 0.36, 1]`), `sheetEase` (`0.3s, [0.22, 1, 0.36, 1]`), `chartBarSpring` (`stiffness: 260, damping: 26, mass: 0.9`), CSS `.skeleton-shimmer`, and wrap the app in `<MotionConfig reducedMotion="user">`.

## 3. Execution Workflow

1. **Read only the sheets needed for the task** (`tokens.md` + `rules.md` always; add `components.md`, `patterns.md`, `motion.md`, or `architecture.md` as applicable).
2. **Structure code cleanly:** Follow the 4-layer dependency rule (`domain` -> `application` -> `infrastructure` -> `presentation`) documented in [references/architecture.md](./references/architecture.md).
3. **Implement UI primitives and features** with zero violations from line 1.
4. **Run the mandatory finish gate:**
   - `node ~/.gemini/config/skills/design-pro/scripts/audit.mjs src` (confirm `PASS: 0 strict violations detected.`)
   - Project lint (`npm run lint`), unit tests (`npm test`), and production build (`npm run build`)
   - Visual verification on desktop (`1440x900`) and mobile (`390x844`) in both light and dark modes with zero console errors and zero horizontal overflow.
