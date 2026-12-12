# Cove Design Guide: Craft Rules & Verification Sheet

Live JSON: https://cove.design.yldst.com/design-rules.json
Companion Gate: https://github.com/yldst-dev/design-pro

## 1. Automated & Structural Rules (24 Rules)

### 1. 100% 무그림자 무광 표면 (`shadowless`)
- **Source:** `design-pro` | **Severity:** `error` | **Category:** `surface`
- **Require:** 표면 명도 대비와 1px 실선 경계로 계층을 구분합니다.
- **Avoid:** 카드, 모달, 드롭다운, 버튼 어디에도 그림자 효과를 넣지 않습니다.
- **Forbid patterns:** `shadow`, `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`, `drop-shadow`, `box-shadow`
- **Preferred patterns:** `border border-border`, `bg-card`, `bg-secondary`

### 2. 불투명 단색 표면 유지 (`no-glassmorphism`)
- **Source:** `design-pro` | **Severity:** `error` | **Category:** `surface`
- **Require:** 단색 배경과 반투명 어두운 차단막으로 레이어를 명확히 분리합니다.
- **Avoid:** 유리 블러 효과와 무지개 그라데이션 광택을 쓰지 않습니다.
- **Forbid patterns:** `backdrop-blur`, `backdrop-blur-sm`, `backdrop-blur-md`, `backdrop-blur-lg`
- **Preferred patterns:** `bg-card`, `bg-popover`, `bg-foreground/45`

### 3. 선택형 동심원 곡률 스케일과 카드 중첩 금지 (`concentric-radii`)
- **Source:** `cove` | **Severity:** `recommended` | **Category:** `surface`
- **Require:** 제품 성격에 맞춰 sharp(0px), compact(4px), balanced(8px), soft(12px), pill(24px) 5종 프리셋 중 하나를 --cove-radius-* 변수로 선택하고 바깥 카드와 내부 블록과 입력창의 동심원 비례를 유지합니다.
- **Avoid:** 테두리가 있는 카드 안에 또 다른 카드를 중첩하거나, 한 화면에 서로 다른 임의 곡률 픽셀을 뒤섞지 않습니다.
- **Forbid patterns:** `nested Card inside Card`, `ad-hoc mixed border-radius pixels outside --cove-radius-*`
- **Preferred patterns:** `data-radius="sharp|compact|balanced|soft|pill"`, `--cove-radius-3xl / --cove-radius-2xl / --cove-radius-xl / --cove-radius-control / --cove-radius-track`

### 4. OKLCH 라이트 다크 단일 팔레트 (`oklch-dual-theme`)
- **Source:** `cove` | **Severity:** `recommended` | **Category:** `surface`
- **Require:** 색상 각도 260 기준의 중립 쿨 그레이 무광 표면과 1개 포커스 강조색을 변수로만 참조합니다.
- **Avoid:** 컴포넌트 안에 하드코딩된 임의 색상이나 다채로운 장식 색상을 섞지 않습니다.
- **Forbid patterns:** `hardcoded hex colors`, `rainbow gradients`
- **Preferred patterns:** `oklch(... 260)`, `CSS semantic variables`

### 5. 상태별 팝업과 알림 의미 색상 (`semantic-notice-tones`)
- **Source:** `cove` | **Severity:** `recommended` | **Category:** `surface`
- **Require:** 정보성 팝업과 알림은 기본 무광 스타일(--popover), 경고성은 노란색 계열(--warning-surface, --warning-foreground, --warning-stroke), 위험성은 빨간색 계열(--danger-surface, --danger-foreground, --danger-stroke)로 구분하고 Sonner richColors와 무그림자 1px 경계를 유지합니다.
- **Avoid:** 경고나 위험 팝업을 기본 회색 표면 하나로 뭉개거나 Sonner 내부 변수명(--warning-border)과 자기 참조 충돌이 나는 토큰 이름을 쓰지 않습니다.
- **Forbid patterns:** `rendering warning/error toasts in neutral popover gray`, `--warning-border: var(--warning-border) CSS custom property self-cycle`, `border-border overriding Sonner richColors border-color`
- **Preferred patterns:** `Sonner richColors mapped to --popover (info), --warning-surface/--warning-foreground/--warning-stroke (warning), --danger-surface/--danger-foreground/--danger-stroke (error)`, `Alert variants default, warning, and destructive sharing the same OKLCH tokens`

### 6. 고정폭 글꼴 전면 배제 (`no-mono-font`)
- **Source:** `design-pro` | **Severity:** `error` | **Category:** `typography`
- **Require:** 코드 블록 외 모든 라벨, 번호, 지표에 단일 산세리프 Pretendard Variable을 사용합니다.
- **Avoid:** 배지나 수치나 ID 표기에 고정폭 글꼴을 섞지 않습니다.
- **Forbid patterns:** `font-mono`, `JetBrains_Mono`, `Geist_Mono`, `--font-mono`, `monospace`
- **Preferred patterns:** `Pretendard Variable`, `font-sans`

### 7. 한국어 최적화 단일 산세리프 (`no-default-ai-font`)
- **Source:** `design-pro` | **Severity:** `error` | **Category:** `typography`
- **Require:** Pretendard Variable과 word-break keep-all을 전역 기본값으로 유지합니다.
- **Avoid:** 기본 영문 템플릿 글꼴을 한국어 UI 기본값으로 방치하지 않습니다.
- **Forbid patterns:** `Inter`, `Geist`, `Space_Grotesk`
- **Preferred patterns:** `Pretendard Variable`, `word-break: keep-all`

### 8. JSX 자간 유틸리티 금지 (`no-tracking-class`)
- **Source:** `design-pro` | **Severity:** `error` | **Category:** `typography`
- **Require:** 제목과 수치의 미세 자간은 전역 CSS 선택자 h1, h2, h3와 .metric-figure에서만 관리합니다.
- **Avoid:** JSX 요소나 span 태그에 자간 유틸리티 클래스를 흩뿌리지 않습니다.
- **Forbid patterns:** `tracking-tight`, `tracking-wide`, `tracking-wider`, `tracking-widest`, `tracking-[...]`
- **Preferred patterns:** `h1, h2, h3 { letter-spacing: -0.025em }`, `.metric-figure { letter-spacing: -0.035em }`

### 9. 촘촘한 비례 숫자와 간결한 비율 (`proportional-numerals`)
- **Source:** `design-pro` | **Severity:** `error` | **Category:** `typography`
- **Require:** 표 밖의 금액, 날짜, 통계에는 비례 숫자와 .metric-figure 클래스를 쓰고 비율은 1/4처럼 붙여 적습니다.
- **Avoid:** 카드 지표에 고정폭 숫자를 쓰거나 슬래시 양옆을 넓게 띄우지 않습니다.
- **Forbid patterns:** `tabular-nums outside <td>`, `1 / 4 spaced ratios`
- **Preferred patterns:** `font-variant-numeric: proportional-nums`, `.metric-figure`, `1/4`

### 10. 중간점 구분자 금지 (`no-interpunct-separator`)
- **Source:** `design-pro` | **Severity:** `error` | **Category:** `typography`
- **Require:** 자연스러운 한국어 한 문장으로 쓰거나 flex gap과 글자 명도 대비로 정보를 나눕니다.
- **Avoid:** 제목이나 메타 정보 사이에 중간점 특수기호를 끼워 넣지 않습니다.
- **Forbid patterns:** `·`, `•`, `・`, `∙`, `‧`
- **Preferred patterns:** `flex gap-2`, `plain Korean phrasing`

### 11. 장식 키커와 번호 라벨 제거 (`no-kicker-ordinal`)
- **Source:** `design-pro` | **Severity:** `error` | **Category:** `typography`
- **Require:** 섹션은 바로 한국어 제목으로 시작하고 진짜 순서가 있는 단계에만 번호를 붙입니다.
- **Avoid:** 제목 위 영문 대문자 키커나 01, 02 장식 번호를 달지 않습니다.
- **Forbid patterns:** `01 · ORIGIN`, `ALL-CAPS eyebrow kickers`
- **Preferred patterns:** `direct Korean h1/h2 headings`

### 12. 한 번에 읽히는 일상 한국어 (`plain-korean-copy`)
- **Source:** `design-pro` | **Severity:** `error` | **Category:** `typography`
- **Require:** 처음 방문한 사용자도 바로 이해하는 짧고 명확한 일상 한국어 라벨을 씁니다.
- **Avoid:** 딱딱한 전문 용어, 번역투, 불필요한 영문 음차, UI 이모지를 넣지 않습니다.
- **Forbid patterns:** `translationese`, `stiff jargon`, `UI emojis`
- **Preferred patterns:** `concise everyday Korean labels`

### 13. 설명 문장 15px 이상과 한눈에 2~3개 항목 제한 (`readable-prose-density`)
- **Source:** `cove` | **Severity:** `recommended` | **Category:** `typography`
- **Require:** Q&A 질문은 16px, 답변과 설명 문장은 15px 이상으로 키우고, 텍스트 비중이 큰 목록은 첫 화면에 2~3개만 보여 준 뒤 펼치기 버튼으로 확장합니다.
- **Avoid:** 설명 문장을 13px 이하로 작게 나열하거나 긴 규칙과 Q&A 항목을 한 화면에 6개 이상 한꺼번에 펼치지 않습니다.
- **Forbid patterns:** `13px prose paragraphs in Q&A, Alert, Dialog, or Card descriptions`, `rendering 6+ text-heavy rule, endpoint, or preset cards expanded at once without a toggle`
- **Preferred patterns:** `16px (text-base) AccordionTrigger Q&A questions and 15px (text-[15px] leading-7/leading-relaxed) explanatory prose`, `DEFAULT_VISIBLE_TEXT_ITEMS = 3 via sliceVisibleItems with expand/collapse button and auto-expand during search`

### 14. 44px 이상 도톰한 인터랙티브 컨트롤 (`plump-touch-controls`)
- **Source:** `design-pro` | **Severity:** `error` | **Category:** `control`
- **Require:** 버튼, 입력창, 탭, 토글 높이를 최소 44px로 맞추고 클릭 가능한 컨트롤에는 선택한 프리셋과 연동되는 rounded-control과 rounded-track을 씁니다.
- **Avoid:** 높이가 눌린 얇은 탭이나 클릭되지 않는 상태 문구에 버튼 곡률 테두리를 두르지 않습니다.
- **Forbid patterns:** `group-data-horizontal/tabs:h-8`, `h-[calc(100%-1px)]`, `rounded-control on static badges`
- **Preferred patterns:** `min-h-11`, `rounded-control on buttons/tabs/toggles`, `rounded-track on segmented tracks`

### 15. 브라우저 기본 위젯 전면 대체 (`zero-native-browser-ui`)
- **Source:** `cove` | **Severity:** `error` | **Category:** `control`
- **Require:** 툴팁, 셀렉트, 콤보박스, 날짜 선택기, 확인 모달, 체크박스를 모두 Base UI 기반 React 컴포넌트로 구현합니다.
- **Avoid:** HTML 기본 title 속성 툴팁이나 브라우저 기본 select, alert, confirm을 노출하지 않습니다.
- **Forbid patterns:** `HTML title attribute tooltips`, `native <select>`, `native <input type="date">`, `window.confirm`
- **Preferred patterns:** `ActionTooltip`, `Select`, `SearchableCombobox`, `DatePicker`, `AlertDialog`

### 16. 금액 입력과 표시 콤마 포맷 (`comma-formatted-currency`)
- **Source:** `cove` | **Severity:** `recommended` | **Category:** `control`
- **Require:** 금액 입력칸은 입력 중 실시간으로 천 단위 콤마를 보여 주고 제출 시 숫자로 안전하게 파싱합니다.
- **Avoid:** 12000000처럼 자릿수 구분 없는 긴 숫자를 그대로 노출하지 않습니다.
- **Forbid patterns:** `unformatted 12000000 input strings`
- **Preferred patterns:** `formatAmountInput`, `parseAmountInput`, `Intl.NumberFormat("ko-KR")`

### 17. 차분한 호버와 스프링 레이아웃 전환 (`no-springy-hover`)
- **Source:** `design-pro` | **Severity:** `error` | **Category:** `motion`
- **Require:** 호버는 배경과 테두리 색 변화로만 처리하고, 탭과 토글 전환은 Motion layoutId 스프링과 AnimatePresence를 사용합니다.
- **Avoid:** 호버 시 카드가 튀어 오르거나 커지는 효과와 포괄적 전체 전환 속성을 쓰지 않습니다.
- **Forbid patterns:** `hover:-translate-y-*`, `hover:scale-*`, `transition-all`
- **Preferred patterns:** `transition-colors duration-200`, `pillSpring`, `panelEase`

### 18. 장식 펄스 금지와 부드러운 쉬머 로딩 (`no-pulsing-dot`)
- **Source:** `design-pro` | **Severity:** `error` | **Category:** `motion`
- **Require:** 로딩 중에는 .skeleton-shimmer 부드러운 그라데이션 파동과 회전 스피너를 쓰고 저모션 설정을 존중합니다.
- **Avoid:** 정적 상태 문구 옆에 깜빡이는 장식 점을 두지 않습니다.
- **Forbid patterns:** `animate-pulse`
- **Preferred patterns:** `.skeleton-shimmer`, `LoaderCircleIcon animate-spin`

### 19. 우측 시트 부드러운 슬라이드 개폐 (`sheet-slide-transition`)
- **Source:** `cove` | **Severity:** `error` | **Category:** `motion`
- **Require:** 우측 시트 Dialog는 translate-x-0 기준에서 translate-x-[calc(100%+1.5rem)]로 transition-[translate] 300ms 슬라이드하고, 닫힘 전환 중에도 마지막 콘텐츠를 유지한 뒤 onOpenChangeComplete에서 비웁니다.
- **Avoid:** Tailwind v4에서 translate나 scale을 transition-[opacity,transform]으로 묶어 슬라이드가 끊기게 두거나 닫힘 즉시 내용을 비워 빈 패널이 사라지게 하지 않습니다.
- **Forbid patterns:** `transition-[opacity,transform] with Tailwind v4 translate-x-* or scale-*`, `clearing sheet children immediately on close before transitionend`
- **Preferred patterns:** `translate-x-0 transition-[translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]`, `data-starting-style:translate-x-[calc(100%+1.5rem)] data-ending-style:translate-x-[calc(100%+1.5rem)]`, `retain rendered content until Dialog onOpenChangeComplete(false)`

### 20. 그래프 스프링 진입과 기간 전환 모핑 (`chart-bar-motion`)
- **Source:** `cove` | **Severity:** `recommended` | **Category:** `motion`
- **Require:** 막대, 곡선, 다각형, 도넛, 가로 막대, 누적 막대 그래프는 무광 OKLCH --chart-1~4 토큰과 requestAnimationFrame 진입 게이트, chartBarSpring 모핑을 사용해 기간 전환 시 부드럽게 변하고 호버와 포커스 시 수치를 즉시 표시합니다.
- **Avoid:** 기간마다 키를 바꿔 요소를 재마운트하거나 그라데이션 광택과 그림자를 넣고, 곡선 그래프에서 데이터 범위를 벗어나는 과도한 보간을 허용하지 않습니다.
- **Forbid patterns:** `key={point.label} remounting chart bars on period change`, `initial={false} skipping mount rise on charts`, `SVG linearGradient glow or drop-shadow filters on charts`, `overshooting Catmull-Rom curves outside 0..max bounds`
- **Preferred patterns:** `OKLCH matte --chart-1 through --chart-4 tokens with flat fillOpacity`, `Fritsch-Carlson monotone cubic spline (buildSmoothCurvePath), polar polygon vertices (computeRadarVertices), and donut arc geometry (computeDonutSegments)`, `requestAnimationFrame mount gate + chartBarSpring morphing across period switches`, `keyboard-focusable buttons with ActionTooltip and live header readout`

### 21. Combobox 빈 상태 0px 유지 (`combobox-empty-zero-height`)
- **Source:** `cove` | **Severity:** `error` | **Category:** `accessibility`
- **Require:** ComboboxPrimitive.Empty의 role status 요소는 DOM에 유지하되 여백은 안쪽 span에만 주어 항목이 있을 때 상단 빈칸을 없앱니다.
- **Avoid:** Empty 루트에 직접 패딩을 주거나 display none으로 스크린 리더 알림 영역을 숨기지 않습니다.
- **Forbid patterns:** `padding directly on ComboboxPrimitive.Empty`, `display: none on role=status`
- **Preferred patterns:** `inner <span className="block px-3 py-5 ..."> inside ComboboxPrimitive.Empty`

### 22. OTP와 폼 라벨 명시적 연결 (`otp-label-binding`)
- **Source:** `cove` | **Severity:** `error` | **Category:** `accessibility`
- **Require:** OTPField.Root와 모든 입력 필드에 id와 label htmlFor를 연결해 키보드와 스크린 리더 접근성을 보장합니다.
- **Avoid:** 첫 번째 OTP 슬롯에 aria-label만 붙이거나 라벨 없는 입력칸을 두지 않습니다.
- **Forbid patterns:** `aria-label on OTPFieldInput slot 0 without htmlFor`
- **Preferred patterns:** `FieldLabel htmlFor={id} + OTPField.Root id={id}`

### 23. 4계층 클린 아키텍처 준수 (`clean-architecture-layers`)
- **Source:** `cove` | **Severity:** `error` | **Category:** `architecture`
- **Require:** domain은 프레임워크 독립 순수 로직, application은 포트와 유스케이스, infrastructure는 브라우저 어댑터, presentation은 React UI로 분리합니다.
- **Avoid:** domain이나 application 계층에서 React나 브라우저 API를 직접 참조하지 않습니다.
- **Forbid patterns:** `domain importing react/application/infrastructure/presentation`
- **Preferred patterns:** `domain -> application -> infrastructure -> presentation`

### 24. 자동 감사와 빌드 및 시각 검수 게이트 (`mandatory-finish-gate`)
- **Source:** `design-pro` | **Severity:** `error` | **Category:** `architecture`
- **Require:** 작업 완료 전 design-pro audit.mjs 위반 0건, 린트, 단위 테스트, 프로덕션 빌드, 데스크톱과 모바일 화면 점검을 모두 통과합니다.
- **Avoid:** 검증 없이 완료로 마감하거나 콘솔 오류와 가로 스크롤을 방치하지 않습니다.
- **Forbid patterns:** `shipping with strict audit hits or console errors`
- **Preferred patterns:** `audit.mjs PASS 0`, `oxlint 0`, `npm test pass`, `npm run build pass`

## 2. Mandatory Verification Gate

Run these checks before marking any UI task complete:

```bash
node ~/.gemini/config/skills/design-pro/scripts/audit.mjs src
npm run lint
npm test
npm run build
```

Confirm:
1. `design-pro` reports `PASS: 0 strict violations detected.`
2. `oxlint` reports 0 errors and 0 warnings.
3. Unit and architecture tests pass with 0 failures.
4. Desktop (`1440x900`) and mobile (`390x844`) live checks show 0 console errors and 0 horizontal overflow in both light and dark modes.
