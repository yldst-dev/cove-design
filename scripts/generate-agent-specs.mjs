import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

import {
  AGENT_ENDPOINTS,
  COVE_COMPONENT_CATALOG,
  COVE_DESIGN_RULES,
  COVE_PATTERN_BLUEPRINTS,
  COVE_RADIUS_SCALE,
  COVE_SEMANTIC_TOKENS,
  buildEndpointUrl,
} from "../src/domain/agent-spec.ts"
import {
  COVE_BRAND_NAME,
  COVE_REPO_URL,
  COVE_SITE_URL,
  COVE_VERSION,
  DESIGN_PRO_REPO_URL,
} from "../src/domain/guide.ts"
import { DEFAULT_RADIUS_PRESET, RADIUS_PRESETS } from "../src/domain/radius.ts"

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const publicDir = path.join(rootDir, "public")
const sheetsPublicDir = path.join(publicDir, "sheets")
const skillPublicDir = path.join(publicDir, "skill")
const skillSourceDir = path.join(rootDir, "skills", "cove-design")
const skillRefsDir = path.join(skillSourceDir, "references")

const cssSource = fs.readFileSync(path.join(rootDir, "src", "index.css"), "utf8").trim()
const motionSource = fs
  .readFileSync(path.join(rootDir, "src", "presentation", "lib", "motion.ts"), "utf8")
  .trim()
const skillMdSource = fs.readFileSync(path.join(skillSourceDir, "SKILL.md"), "utf8")
const installShSource = fs.readFileSync(path.join(skillSourceDir, "scripts", "install.sh"), "utf8")

function writeFile(targetPath, content) {
  fs.mkdirSync(path.dirname(targetPath), { recursive: true })
  fs.writeFileSync(targetPath, `${content.trimEnd()}\n`, "utf8")
}

const RULE_AUTOMATION_DETAILS = {
  shadowless: {
    auditRuleId: "shadowless",
    forbidTokens: ["shadow", "shadow-sm", "shadow-md", "shadow-lg", "shadow-xl", "shadow-2xl", "drop-shadow", "box-shadow"],
    requireTokens: ["border border-border", "bg-card", "bg-secondary"],
  },
  "no-glassmorphism": {
    auditRuleId: "no-glassmorphism",
    forbidTokens: ["backdrop-blur", "backdrop-blur-sm", "backdrop-blur-md", "backdrop-blur-lg"],
    requireTokens: ["bg-card", "bg-popover", "bg-foreground/45"],
  },
  "concentric-radii": {
    auditRuleId: "manual-triage",
    forbidTokens: ["nested Card inside Card", "ad-hoc mixed border-radius pixels outside --cove-radius-*"],
    requireTokens: [
      "data-radius=\"sharp|compact|balanced|soft|pill\"",
      "--cove-radius-3xl / --cove-radius-2xl / --cove-radius-xl / --cove-radius-control / --cove-radius-track",
    ],
  },
  "oklch-dual-theme": {
    auditRuleId: "manual-triage",
    forbidTokens: ["hardcoded hex colors", "rainbow gradients"],
    requireTokens: ["oklch(... 260)", "CSS semantic variables"],
  },
  "semantic-notice-tones": {
    auditRuleId: "playwright-style-check",
    forbidTokens: [
      "rendering warning/error toasts in neutral popover gray",
      "--warning-border: var(--warning-border) CSS custom property self-cycle",
      "border-border overriding Sonner richColors border-color",
    ],
    requireTokens: [
      "Sonner richColors mapped to --popover (info), --warning-surface/--warning-foreground/--warning-stroke (warning), --danger-surface/--danger-foreground/--danger-stroke (error)",
      "Alert variants default, warning, and destructive sharing the same OKLCH tokens",
    ],
  },
  "no-mono-font": {
    auditRuleId: "no-mono-font",
    forbidTokens: ["font-mono", "JetBrains_Mono", "Geist_Mono", "--font-mono", "monospace"],
    requireTokens: ["Pretendard Variable", "font-sans"],
  },
  "no-default-ai-font": {
    auditRuleId: "no-default-ai-font",
    forbidTokens: ["Inter", "Geist", "Space_Grotesk"],
    requireTokens: ["Pretendard Variable", "word-break: keep-all"],
  },
  "no-tracking-class": {
    auditRuleId: "no-tracking-class",
    forbidTokens: ["tracking-tight", "tracking-wide", "tracking-wider", "tracking-widest", "tracking-[...]"],
    requireTokens: ["h1, h2, h3 { letter-spacing: -0.025em }", ".metric-figure { letter-spacing: -0.035em }"],
  },
  "proportional-numerals": {
    auditRuleId: "no-loose-tabular-nums",
    forbidTokens: ["tabular-nums outside <td>", "1 / 4 spaced ratios"],
    requireTokens: ["font-variant-numeric: proportional-nums", ".metric-figure", "1/4"],
  },
  "no-interpunct-separator": {
    auditRuleId: "no-interpunct-separator",
    forbidTokens: ["·", "•", "・", "∙", "‧"],
    requireTokens: ["flex gap-2", "plain Korean phrasing"],
  },
  "no-kicker-ordinal": {
    auditRuleId: "no-kicker-ordinal",
    forbidTokens: ["01 · ORIGIN", "ALL-CAPS eyebrow kickers"],
    requireTokens: ["direct Korean h1/h2 headings"],
  },
  "plain-korean-copy": {
    auditRuleId: "plain-korean-jargon",
    forbidTokens: ["translationese", "stiff jargon", "UI emojis"],
    requireTokens: ["concise everyday Korean labels"],
  },
  "readable-prose-density": {
    auditRuleId: "playwright-visual-check",
    forbidTokens: [
      "13px prose paragraphs in Q&A, Alert, Dialog, or Card descriptions",
      "rendering 6+ text-heavy rule, endpoint, or preset cards expanded at once without a toggle",
    ],
    requireTokens: [
      "16px (text-base) AccordionTrigger Q&A questions and 15px (text-[15px] leading-7/leading-relaxed) explanatory prose",
      "DEFAULT_VISIBLE_TEXT_ITEMS = 3 via sliceVisibleItems with expand/collapse button and auto-expand during search",
    ],
  },
  "plump-touch-controls": {
    auditRuleId: "no-skinny-tabs",
    forbidTokens: ["group-data-horizontal/tabs:h-8", "h-[calc(100%-1px)]", "rounded-control on static badges"],
    requireTokens: ["min-h-11", "rounded-control on buttons/tabs/toggles", "rounded-track on segmented tracks"],
  },
  "zero-native-browser-ui": {
    auditRuleId: "manual-triage",
    forbidTokens: ["HTML title attribute tooltips", "native <select>", "native <input type=\"date\">", "window.confirm"],
    requireTokens: ["ActionTooltip", "Select", "SearchableCombobox", "DatePicker", "AlertDialog"],
  },
  "comma-formatted-currency": {
    auditRuleId: "domain-test",
    forbidTokens: ["unformatted 12000000 input strings"],
    requireTokens: ["formatAmountInput", "parseAmountInput", "Intl.NumberFormat(\"ko-KR\")"],
  },
  "no-springy-hover": {
    auditRuleId: "no-springy-hover",
    forbidTokens: ["hover:-translate-y-*", "hover:scale-*", "transition-all"],
    requireTokens: ["transition-colors duration-200", "pillSpring", "panelEase"],
  },
  "no-pulsing-dot": {
    auditRuleId: "no-pulsing-dot",
    forbidTokens: ["animate-pulse"],
    requireTokens: [".skeleton-shimmer", "LoaderCircleIcon animate-spin"],
  },
  "sheet-slide-transition": {
    auditRuleId: "playwright-motion-check",
    forbidTokens: [
      "transition-[opacity,transform] with Tailwind v4 translate-x-* or scale-*",
      "clearing sheet children immediately on close before transitionend",
    ],
    requireTokens: [
      "translate-x-0 transition-[translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
      "data-starting-style:translate-x-[calc(100%+1.5rem)] data-ending-style:translate-x-[calc(100%+1.5rem)]",
      "retain rendered content until Dialog onOpenChangeComplete(false)",
    ],
  },
  "chart-bar-motion": {
    auditRuleId: "playwright-motion-check",
    forbidTokens: [
      "key={point.label} remounting chart bars on period change",
      "initial={false} skipping mount rise on charts",
      "SVG linearGradient glow or drop-shadow filters on charts",
      "overshooting Catmull-Rom curves outside 0..max bounds",
    ],
    requireTokens: [
      "OKLCH matte --chart-1 through --chart-4 tokens with flat fillOpacity",
      "Fritsch-Carlson monotone cubic spline (buildSmoothCurvePath), polar polygon vertices (computeRadarVertices), and donut arc geometry (computeDonutSegments)",
      "requestAnimationFrame mount gate + chartBarSpring morphing across period switches",
      "keyboard-focusable buttons with ActionTooltip and live header readout",
    ],
  },
  "combobox-empty-zero-height": {
    auditRuleId: "playwright-visual-check",
    forbidTokens: ["padding directly on ComboboxPrimitive.Empty", "display: none on role=status"],
    requireTokens: ["inner <span className=\"block px-3 py-5 ...\"> inside ComboboxPrimitive.Empty"],
  },
  "otp-label-binding": {
    auditRuleId: "playwright-a11y-check",
    forbidTokens: ["aria-label on OTPFieldInput slot 0 without htmlFor"],
    requireTokens: ["FieldLabel htmlFor={id} + OTPField.Root id={id}"],
  },
  "clean-architecture-layers": {
    auditRuleId: "architecture.test.ts",
    forbidTokens: ["domain importing react/application/infrastructure/presentation"],
    requireTokens: ["domain -> application -> infrastructure -> presentation"],
  },
  "mandatory-finish-gate": {
    auditRuleId: "audit.mjs",
    forbidTokens: ["shipping with strict audit hits or console errors"],
    requireTokens: ["audit.mjs PASS 0", "oxlint 0", "npm test pass", "npm run build pass"],
  },
}

const tokensSheet = `# Cove Design Guide: Tokens & Surface Sheet

Live JSON: ${COVE_SITE_URL}/design-tokens.json

## 1. Visual Philosophy
- **100% Shadowless Flat Matte:** Separate layers exclusively with OKLCH surface lightness contrast and 1px \`--border\` hairlines. Never add drop shadows or \`backdrop-blur\`.
- **Single Neutral Hue (260):** Both light and dark themes share cool neutral hue \`260\` with one restrained blue focus ring (\`--ring\`) and one red danger token (\`--destructive\`).
- **Typography:** Single sans family \`Pretendard Variable\` with \`word-break: keep-all\`, proportional numerals globally, and optical kerning strictly inside CSS (\`h1, h2, h3\` and \`.metric-figure\`).

## 2. OKLCH Semantic Palette (${COVE_SEMANTIC_TOKENS.length} Variables)

| Token | Role | Light | Dark |
| --- | --- | --- | --- |
${COVE_SEMANTIC_TOKENS.map((t) => `| \`${t.token}\` | ${t.role} | \`${t.light}\` | \`${t.dark}\` |`).join("\n")}

## 3. Configurable Concentric Radius Scale (5 Presets)

Select one preset on \`<html data-radius="...">\` (default: \`${DEFAULT_RADIUS_PRESET}\`) or override \`--cove-radius-*\` variables in \`:root\`. Use \`rounded-control\` on clickable buttons/tabs/toggles and \`rounded-track\` on segmented pill tracks so switching presets updates containers and controls concentrically.

| Preset | Label | Card (\`3xl\`) | Inner (\`2xl\`) | Input (\`xl\`) | Control (\`control\`) | Track (\`track\`) | Badge (\`md\`) | Recommended For |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
${RADIUS_PRESETS.map(
  (p) =>
    `| \`${p.id}\` | ${p.label} (${p.shortMetric}) | \`${p.values["3xl"]}\` | \`${p.values["2xl"]}\` | \`${p.values.xl}\` | \`${p.values.control}\` | \`${p.values.track}\` | \`${p.values.md}\` | ${p.recommendedFor} |`,
).join("\n")}

### Semantic Radius Roles

| Token | Range | CSS Variable | Usage |
| --- | --- | --- | --- |
${COVE_RADIUS_SCALE.map((r) => `| \`${r.token}\` | ${r.px} | \`${r.rem}\` | ${r.usage} |`).join("\n")}

## 4. Typography & Touch Targets
- Page title (\`h1\`): \`30px\` (\`text-3xl\`), \`font-semibold\`, \`letter-spacing: -0.025em\`
- Section title (\`h2\` / \`CardTitle\`): \`20px\` (\`text-xl\`), \`font-semibold\`, \`letter-spacing: -0.025em\`
- Q&A question & card item heading (\`AccordionTrigger\`): \`16px\` (\`text-base\`), \`font-semibold\`
- Body & explanatory prose (\`AccordionContent\`, \`Alert\`, \`CardDescription\`, \`DialogDescription\`, \`AlertDialogDescription\`, \`FieldDescription\`, \`Toaster\`): \`15px\` (\`text-[15px]\`), \`leading-relaxed\` / \`leading-7\`
- Secondary metadata & compact table cells: \`13px\` (\`text-[13px]\`), \`text-muted-foreground\`
- Display figures (\`.metric-figure\`): \`proportional-nums\`, \`"pnum" on, "kern" on\`, \`letter-spacing: -0.035em\`
- Minimum interactive target height: \`44px\` (\`min-h-11\` / \`h-11\`)
- Text-heavy list density cap: default \`2~3\` visible items (\`DEFAULT_VISIBLE_TEXT_ITEMS = 3\`) with an expand/collapse button and auto-expansion during search

## 5. Production CSS Source (\`src/index.css\`)

\`\`\`css
${cssSource}
\`\`\`
`

const rulesSheet = `# Cove Design Guide: Craft Rules & Verification Sheet

Live JSON: ${COVE_SITE_URL}/design-rules.json
Companion Gate: ${DESIGN_PRO_REPO_URL}

## 1. Automated & Structural Rules (${COVE_DESIGN_RULES.length} Rules)

${COVE_DESIGN_RULES.map((rule, index) => {
  const auto = RULE_AUTOMATION_DETAILS[rule.id]
  return `### ${index + 1}. ${rule.title} (\`${rule.id}\`)
- **Source:** \`${rule.source}\` | **Severity:** \`${rule.severity}\` | **Category:** \`${rule.category}\`
- **Require:** ${rule.require}
- **Avoid:** ${rule.avoid}
- **Forbid patterns:** ${auto.forbidTokens.map((t) => `\`${t}\``).join(", ")}
- **Preferred patterns:** ${auto.requireTokens.map((t) => `\`${t}\``).join(", ")}`
}).join("\n\n")}

## 2. Mandatory Verification Gate

Run these checks before marking any UI task complete:

\`\`\`bash
node ~/.gemini/config/skills/design-pro/scripts/audit.mjs src
npm run lint
npm test
npm run build
\`\`\`

Confirm:
1. \`design-pro\` reports \`PASS: 0 strict violations detected.\`
2. \`oxlint\` reports 0 errors and 0 warnings.
3. Unit and architecture tests pass with 0 failures.
4. Desktop (\`1440x900\`) and mobile (\`390x844\`) live checks show 0 console errors and 0 horizontal overflow in both light and dark modes.
`

const componentsSheet = `# Cove Design Guide: Components & Accessibility Sheet

Live JSON: ${COVE_SITE_URL}/components-catalog.json

## 1. Component Inventory (${COVE_COMPONENT_CATALOG.length} Primitives)

| Component | Engine | Category | File | Summary | Accessibility Rule |
| --- | --- | --- | --- | --- | --- |
${COVE_COMPONENT_CATALOG.map((c) => `| \`${c.name}\` | ${c.engine} | ${c.category} | \`${c.file}\` | ${c.summary} | ${c.a11yNote} |`).join("\n")}

## 2. Critical Implementation Patterns

### Zero Native Browser Widgets
- Never put \`title="..."\` on interactive icons or buttons; wrap with \`ActionTooltip\`.
- Replace native \`<select>\` with \`Select\` or \`SearchableCombobox\`.
- Replace native \`<input type="date">\` with \`DatePicker\`.
- Replace \`window.alert\` / \`window.confirm\` with \`AlertDialog\` or \`ConfirmAction\`.

### Base UI Combobox Empty-State Fix
\`@base-ui/react/combobox\` keeps \`ComboboxPrimitive.Empty\` (\`role="status"\`) mounted in the DOM when items exist and only omits its children. Never place padding directly on \`ComboboxPrimitive.Empty\` and never hide it with \`display: none\`. Place padding on an inner \`<span>\`:

\`\`\`tsx
<ComboboxPrimitive.Empty>
  <span className="block px-3 py-5 text-center text-sm text-muted-foreground">
    {emptyText}
  </span>
</ComboboxPrimitive.Empty>
\`\`\`

### Base UI OTP Input Label Binding
\`@base-ui/react/otp-field\` requires a real \`<label htmlFor={id}>\` paired with \`OTPField.Root id={id}\` instead of \`aria-label\` on slot 0.

### Comma-Formatted Currency Input
Format numeric currency strings live via \`formatAmountInput\` (stripping non-digits and formatting with \`Intl.NumberFormat("ko-KR")\`) and parse back to \`number\` on submit via \`parseAmountInput\`.

### Right Slide-Over Sheet Motion & Close Content Retention
In Tailwind CSS v4, \`translate-x-*\` and \`scale-*\` write to standalone CSS \`translate\` and \`scale\` properties rather than \`transform\`. Using \`transition-[opacity,transform]\` silently breaks slide and scale transitions.
- Animate \`DialogContent variant="sheet"\` with \`translate-x-0 transition-[translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[translate]\` and full off-screen edge travel \`data-starting-style:translate-x-[calc(100%+1.5rem)] data-ending-style:translate-x-[calc(100%+1.5rem)]\`, paired with a 300ms backdrop opacity fade.
- Animate centered dialogs, selects, comboboxes, popovers, dropdowns, and tooltips with \`scale-100 transition-[opacity,scale] ease-[cubic-bezier(0.22,1,0.36,1)]\`.
- Keep the last selected item rendered during the closing transition (\`const displayed = active ?? rendered\`) and clear \`rendered\` inside Base UI's \`onOpenChangeComplete={(open) => { if (!open) setRendered(null) }}\` so the sheet never collapses blank before sliding out.
`

const patternsSheet = `# Cove Design Guide: Page Pattern Blueprints

${COVE_PATTERN_BLUEPRINTS.map(
  (p, idx) => `## ${idx + 1}. ${p.title} (Tab: \`${p.routeTab}\`)
- **Summary:** ${p.summary}
- **Composed primitives:** ${p.components.map((c) => `\`${c}\``).join(", ")}`,
).join("\n\n")}

## Key Layout Decisions
- **Responsive Navigation:** Desktop (\`>= 768px\`) uses a sticky vertical sidebar (\`w-44\`); mobile uses a balanced \`grid-cols-3\` pill dock with shared \`layoutId\` spring indicator.
- **Global Quick Jump (\`Cmd/Ctrl + K\`):** Single modal dialog filtering navigation tabs and light/dark/system theme switches.
- **CRM Pipeline Pattern:** Combines search input, stage filter pills, sortable columns, bulk checkbox selection, pagination, comma-formatted creation modal (\`Dialog\`), and right slide-over detail drawer (\`Dialog variant="sheet"\`).
- **Admin Console Pattern:** Combines service health rows, interactive quota threshold \`Slider\` + \`Progress\`, policy \`Switch\` list, and anomaly-filterable audit log \`Table\`.
- **Landing Pricing Pattern:** Uses an asymmetric \`md:grid-cols-[1fr_1.12fr_1fr]\` grid highlighting the recommended plan with \`border-primary bg-card\` instead of drop shadows.
- **Code Splitting:** Lazy-load secondary panels with \`React.lazy\` + \`<Suspense fallback={<PanelFallback />}>\`.
`

const motionSheet = `# Cove Design Guide: Motion & Loading Sheet

## 1. Motion Primitives (\`src/presentation/lib/motion.ts\`)

\`\`\`ts
${motionSource}
\`\`\`

## 2. Choreography Rules
- **Root Wrapper:** Always wrap the app root with \`<MotionConfig reducedMotion="user">\`.
- **Shared Pill Transitions:** Use \`LayoutGroup\` + \`motion.span layoutId="..."\` with \`pillSpring\` for segmented tabs, theme switchers, billing toggles, and filter bars.
- **Panel Transitions:** Use \`AnimatePresence mode="wait" initial={false}\` with subtle \`y: 10 -> 0\` and \`panelEase\` (\`0.22s\`).
- **Right Slide-Over Sheet:** Slide from completely past the right viewport edge (\`translate-x-[calc(100%+1.5rem)]\` to \`translate-x-0\`) using \`transition-[translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]\` (\`sheetEase\`) with a synchronized 300ms backdrop fade, and keep sheet content mounted until \`onOpenChangeComplete(false)\`.
- **Animated Charts (6 Primitives):** \`BarChart\`, \`CurveChart\`, \`PolygonChart\`, \`DonutChart\`, \`HorizontalBarChart\`, and \`StackedBarChart\` share matte OKLCH \`--chart-1\`..\`--chart-4\` tokens, pure domain geometry (\`src/domain/charts.ts\`), \`requestAnimationFrame\` mount gates, and \`chartBarSpring\` (\`stiffness: 260, damping: 26, mass: 0.9\`) morphing across \`7d\`/\`30d\`/\`90d\` switches. Never add SVG \`<linearGradient>\` glows or drop shadows; dim inactive siblings cleanly on hover/focus.
- **Tailwind v4 Overlay Transitions:** Always transition standalone CSS \`translate\` / \`scale\` properties (\`transition-[translate]\`, \`transition-[opacity,scale]\` with \`translate-x-0\` / \`scale-100\` base) instead of \`transition-[opacity,transform]\`.
- **Hover Discipline:** Never animate hover scale or vertical lift; use crisp \`transition-colors duration-200\` on surface and border tokens only.
- **Feathered Skeleton Shimmer:** Use CSS \`.skeleton-shimmer\` linear-gradient sweep (\`1.45s ease-in-out infinite\`) rather than clipped sliding child elements so there is never a hard seam or \`overflow-hidden\` audit hit.
- **Active Loading Feedback:** Pair \`.skeleton-shimmer\` placeholders with a rotating \`LoaderCircleIcon\` (\`animate-spin\`) during active async fetches.
`

const architectureSheet = `# Cove Design Guide: 4-Layer Clean Architecture Sheet

## 1. Layer Boundaries

| Layer | Path | Allowed Imports | Responsibility |
| --- | --- | --- | --- |
| Domain | \`src/domain/\` | Only other \`domain/\` modules | Pure TypeScript entities, formatters, validators, catalog data, business rules |
| Application | \`src/application/\` | \`domain/\` and \`application/\` | Port interfaces (\`ports.ts\`) and framework-free use-case services |
| Infrastructure | \`src/infrastructure/\` | \`domain/\`, \`application/\`, browser APIs | Concrete adapters (\`localStorage\`, \`navigator.clipboard\`, \`crypto\`) and DI container |
| Presentation | \`src/presentation/\`, \`src/App.tsx\` | Any layer via hooks and container | React 19 UI components, Base UI wrappers, Motion transitions, feature panels |

## 2. Automated Enforcement
- \`src/application/architecture.test.ts\` statically parses imports across \`domain/\`, \`application/\`, and \`infrastructure/\` on every \`npm test\` run and fails the build if an inward layer imports an outward layer or React.
- Tests execute directly with Node native type stripping: \`node --experimental-strip-types --test src/**/*.test.ts\`.
- Keep explicit \`.ts\` extensions on relative imports inside \`src/domain/\` and \`src/application/\` so Node test execution works without a separate transpiler step.
`

const llmsTxt = `# ${COVE_BRAND_NAME}

> Shadowless flat matte OKLCH design system with configurable concentric radii (sharp/compact/balanced/soft/pill), 44px plump touch controls, Pretendard Variable typography, ${COVE_COMPONENT_CATALOG.length} Base UI and Motion primitives, Motion spring choreography, and 4-layer Clean Architecture.

Version: ${COVE_VERSION}
Live Site: ${COVE_SITE_URL}
Repository: ${COVE_REPO_URL}
Companion Audit Skill: ${DESIGN_PRO_REPO_URL}

## Agent Entry Points
- [Full Single-File Specification](${COVE_SITE_URL}/llms-full.txt): Complete self-contained Markdown spec covering tokens, ${COVE_DESIGN_RULES.length} rules, ${COVE_COMPONENT_CATALOG.length} components, ${COVE_PATTERN_BLUEPRINTS.length} page patterns, motion, and architecture.
- [Design Tokens JSON](${COVE_SITE_URL}/design-tokens.json): Machine-readable light/dark OKLCH tokens, radius scale, typography, and motion physics.
- [Design Rules JSON](${COVE_SITE_URL}/design-rules.json): Machine-readable 14 design-pro rules plus ${COVE_DESIGN_RULES.length - 14} Cove system rules with forbidden and preferred patterns.
- [Components Catalog JSON](${COVE_SITE_URL}/components-catalog.json): All ${COVE_COMPONENT_CATALOG.length} UI primitives and ${COVE_PATTERN_BLUEPRINTS.length} page templates with engine and accessibility requirements.

## Focused Reference Sheets
- [Tokens & Surfaces](${COVE_SITE_URL}/sheets/tokens.md): OKLCH ${COVE_SEMANTIC_TOKENS.length} semantic variables, Pretendard Variable, concentric radii, full CSS source.
- [Craft Rules & Finish Gate](${COVE_SITE_URL}/sheets/rules.md): Shadowless matte rules, tight proportional numerals, plain Korean copy, audit commands.
- [Components & Accessibility](${COVE_SITE_URL}/sheets/components.md): Base UI wrappers, zero native browser widgets, Combobox empty-height and OTP label fixes.
- [Page Pattern Blueprints](${COVE_SITE_URL}/sheets/patterns.md): CRM table/drawer, admin console, SaaS asymmetric pricing, auth/OTP/skeleton patterns.
- [Motion & Loading](${COVE_SITE_URL}/sheets/motion.md): Motion spring curves, shared pill transitions, CSS shimmer skeleton, reduced-motion hygiene.
- [Clean Architecture](${COVE_SITE_URL}/sheets/architecture.md): 4-layer dependency boundaries and automated test verification.

## Agent Skill Installation (Recommended: Install Together with design-pro)
- [cove-design SKILL.md](${COVE_SITE_URL}/skill/SKILL.md): Skill instructions for AI agents to apply and adapt Cove Design Guide.
- [One-Command Installer](${COVE_SITE_URL}/skill/install.sh): Installs \`cove-design\`, \`design-pro\`, \`gemini-frontend-design\`, and \`kill-ai-slop\` together.

\`\`\`bash
curl -fsSL ${COVE_SITE_URL}/skill/install.sh | bash
\`\`\`
`

const llmsFullTxt = `# ${COVE_BRAND_NAME} — Full Specification (v${COVE_VERSION})

Live Site: ${COVE_SITE_URL}
GitHub Repository: ${COVE_REPO_URL}
Companion Gate Skill (design-pro): ${DESIGN_PRO_REPO_URL}

---

${tokensSheet}

---

${rulesSheet}

---

${componentsSheet}

---

${patternsSheet}

---

${motionSheet}

---

${architectureSheet}

---

# Skill Execution Summary

${skillMdSource}
`

const designTokensJson = {
  $schema: `${COVE_SITE_URL}/design-tokens.json`,
  name: COVE_BRAND_NAME,
  version: COVE_VERSION,
  siteUrl: COVE_SITE_URL,
  repository: COVE_REPO_URL,
  colorSpace: "oklch",
  neutralHue: 260,
  typography: {
    fontFamily:
      '"Pretendard Variable", "Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif',
    wordBreak: "keep-all",
    numerals: {
      default: "proportional-nums",
      fontFeatureSettings: '"pnum" on, "kern" on',
      metricFigureLetterSpacing: "-0.035em",
      headingLetterSpacing: "-0.025em",
    },
    scale: [
      { role: "pageTitle", px: 30, rem: "1.875rem", weight: 600 },
      { role: "sectionTitle", px: 20, rem: "1.25rem", weight: 600 },
      { role: "qaQuestion", px: 16, rem: "1rem", weight: 600 },
      { role: "body", px: 15, rem: "0.9375rem", weight: 400 },
      { role: "metadata", px: 13, rem: "0.8125rem", weight: 400 },
    ],
  },
  touchTargetMinPx: 44,
  elevation: {
    shadowsAllowed: false,
    backdropBlurAllowed: false,
    borderWidthPx: 1,
  },
  colors: COVE_SEMANTIC_TOKENS,
  defaultRadiusPreset: DEFAULT_RADIUS_PRESET,
  radiusPresets: RADIUS_PRESETS,
  radii: COVE_RADIUS_SCALE,
  motion: {
    reducedMotionPolicy: "user",
    pillSpring: { type: "spring", stiffness: 460, damping: 34, mass: 0.85 },
    panelEase: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
    sheetSlide: {
      durationSeconds: 0.3,
      ease: [0.22, 1, 0.36, 1],
      offscreenTranslateX: "calc(100% + 1.5rem)",
      transitionProperty: "translate",
    },
    chartBarSpring: {
      type: "spring",
      stiffness: 260,
      damping: 26,
      mass: 0.9,
      staggerSeconds: 0.045,
    },
    stagger: { staggerChildren: 0.04, delayChildren: 0.02 },
    skeletonShimmer: { durationSeconds: 1.45, easing: "ease-in-out" },
  },
}

const designRulesJson = {
  name: COVE_BRAND_NAME,
  version: COVE_VERSION,
  companionSkill: {
    name: "design-pro",
    repository: DESIGN_PRO_REPO_URL,
    auditCommand: "node ~/.gemini/config/skills/design-pro/scripts/audit.mjs src",
  },
  ruleCount: COVE_DESIGN_RULES.length,
  rules: COVE_DESIGN_RULES.map((rule) => ({
    ...rule,
    ...RULE_AUTOMATION_DETAILS[rule.id],
  })),
}

const componentsCatalogJson = {
  name: COVE_BRAND_NAME,
  version: COVE_VERSION,
  repository: COVE_REPO_URL,
  componentCount: COVE_COMPONENT_CATALOG.length,
  patternCount: COVE_PATTERN_BLUEPRINTS.length,
  components: COVE_COMPONENT_CATALOG,
  patterns: COVE_PATTERN_BLUEPRINTS,
}

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${COVE_SITE_URL}/sitemap.xml
`

const sitemapUrls = [
  `${COVE_SITE_URL}/`,
  ...AGENT_ENDPOINTS.map((endpoint) => buildEndpointUrl(endpoint.path)),
  `${COVE_SITE_URL}/skill/install.sh`,
]

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`).join("\n")}
</urlset>
`

const headersFile = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  X-Frame-Options: SAMEORIGIN

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/index.html
  Cache-Control: no-cache, no-transform

/llms.txt
  Content-Type: text/markdown; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300

/llms-full.txt
  Content-Type: text/markdown; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300

/design-tokens.json
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300

/design-rules.json
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300

/components-catalog.json
  Content-Type: application/json; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300

/sheets/*
  Content-Type: text/markdown; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300

/skill/SKILL.md
  Content-Type: text/markdown; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300

/skill/install.sh
  Content-Type: text/plain; charset=utf-8
  Access-Control-Allow-Origin: *
  Cache-Control: public, max-age=300
`

const sheets = [
  ["tokens.md", tokensSheet],
  ["rules.md", rulesSheet],
  ["components.md", componentsSheet],
  ["patterns.md", patternsSheet],
  ["motion.md", motionSheet],
  ["architecture.md", architectureSheet],
]

writeFile(path.join(publicDir, "llms.txt"), llmsTxt)
writeFile(path.join(publicDir, "llms-full.txt"), llmsFullTxt)
writeFile(path.join(publicDir, "design-tokens.json"), JSON.stringify(designTokensJson, null, 2))
writeFile(path.join(publicDir, "design-rules.json"), JSON.stringify(designRulesJson, null, 2))
writeFile(
  path.join(publicDir, "components-catalog.json"),
  JSON.stringify(componentsCatalogJson, null, 2),
)
writeFile(path.join(publicDir, "robots.txt"), robotsTxt)
writeFile(path.join(publicDir, "sitemap.xml"), sitemapXml)
writeFile(path.join(publicDir, "_headers"), headersFile)
writeFile(path.join(skillPublicDir, "SKILL.md"), skillMdSource)
writeFile(path.join(skillPublicDir, "install.sh"), installShSource)

for (const [fileName, content] of sheets) {
  writeFile(path.join(sheetsPublicDir, fileName), content)
  writeFile(path.join(skillRefsDir, fileName), content)
}

console.log(`Generated ${sheets.length} synced sheets and agent specs under public/ and skills/cove-design/references/.`)
