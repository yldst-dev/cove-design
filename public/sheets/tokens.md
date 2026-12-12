# Cove Design Guide: Tokens & Surface Sheet

Live JSON: https://cove.design.yldst.com/design-tokens.json

## 1. Visual Philosophy
- **100% Shadowless Flat Matte:** Separate layers exclusively with OKLCH surface lightness contrast and 1px `--border` hairlines. Never add drop shadows or `backdrop-blur`.
- **Single Neutral Hue (260):** Both light and dark themes share cool neutral hue `260` with one restrained blue focus ring (`--ring`) and one red danger token (`--destructive`).
- **Typography:** Single sans family `Pretendard Variable` with `word-break: keep-all`, proportional numerals globally, and optical kerning strictly inside CSS (`h1, h2, h3` and `.metric-figure`).

## 2. OKLCH Semantic Palette (28 Variables)

| Token | Role | Light | Dark |
| --- | --- | --- | --- |
| `--background` | 전체 페이지 바탕 | `oklch(0.976 0.004 260)` | `oklch(0.155 0.008 260)` |
| `--foreground` | 기본 본문과 제목 글자 | `oklch(0.165 0.012 260)` | `oklch(0.965 0.004 260)` |
| `--card` | 기본 카드와 주요 패널 표면 | `oklch(1 0 0)` | `oklch(0.205 0.009 260)` |
| `--card-foreground` | 카드 내부 글자 | `oklch(0.165 0.012 260)` | `oklch(0.965 0.004 260)` |
| `--popover` | 드롭다운과 팝오버와 다이얼로그 표면 | `oklch(1 0 0)` | `oklch(0.205 0.009 260)` |
| `--popover-foreground` | 오버레이 내부 글자 | `oklch(0.165 0.012 260)` | `oklch(0.965 0.004 260)` |
| `--primary` | 핵심 실행 버튼과 활성 강조 | `oklch(0.195 0.014 260)` | `oklch(0.945 0.005 260)` |
| `--primary-foreground` | 핵심 버튼 위 글자 | `oklch(0.985 0.002 260)` | `oklch(0.165 0.012 260)` |
| `--secondary` | 보조 영역과 탭 트랙 배경 | `oklch(0.946 0.006 260)` | `oklch(0.26 0.01 260)` |
| `--secondary-foreground` | 보조 영역 위 글자 | `oklch(0.205 0.012 260)` | `oklch(0.965 0.004 260)` |
| `--muted` | 비활성 상태와 완충 배경 | `oklch(0.946 0.006 260)` | `oklch(0.26 0.01 260)` |
| `--muted-foreground` | 보조 설명과 아이콘 글자 | `oklch(0.49 0.014 260)` | `oklch(0.735 0.01 260)` |
| `--accent` | 호버와 선택 강조 배경 | `oklch(0.946 0.006 260)` | `oklch(0.26 0.01 260)` |
| `--accent-foreground` | 선택 강조 글자 | `oklch(0.195 0.014 260)` | `oklch(0.965 0.004 260)` |
| `--destructive` | 삭제와 폐기 같은 위험 동작 | `oklch(0.555 0.22 27)` | `oklch(0.704 0.191 22)` |
| `--warning-surface` | 경고성 팝업과 알림 배너 배경 (노란색 계열) | `oklch(0.968 0.042 90)` | `oklch(0.255 0.042 78)` |
| `--warning-foreground` | 경고성 팝업과 알림 배너 글자 및 아이콘 | `oklch(0.41 0.115 72)` | `oklch(0.875 0.125 86)` |
| `--warning-stroke` | 경고성 팝업과 알림 배너 1px 경계선 | `oklch(0.865 0.088 86)` | `oklch(0.42 0.085 80)` |
| `--danger-surface` | 위험성 팝업과 알림 배너 배경 (빨간색 계열) | `oklch(0.962 0.028 22)` | `oklch(0.245 0.055 24)` |
| `--danger-foreground` | 위험성 팝업과 알림 배너 글자 및 아이콘 | `oklch(0.465 0.185 25)` | `oklch(0.82 0.135 22)` |
| `--danger-stroke` | 위험성 팝업과 알림 배너 1px 경계선 | `oklch(0.855 0.075 23)` | `oklch(0.41 0.105 24)` |
| `--chart-1` | 그래프 주 지표 시리즈 (무광 슬레이트) | `oklch(0.24 0.018 260)` | `oklch(0.92 0.008 260)` |
| `--chart-2` | 그래프 비교 지표 시리즈 (절제된 블루) | `oklch(0.54 0.14 252)` | `oklch(0.68 0.14 250)` |
| `--chart-3` | 그래프 보조 구성 시리즈 (무광 틸) | `oklch(0.56 0.095 178)` | `oklch(0.71 0.105 175)` |
| `--chart-4` | 그래프 강조 항목 시리즈 (무광 앰버) | `oklch(0.66 0.125 76)` | `oklch(0.78 0.12 82)` |
| `--border` | 1px 표면 경계선과 구분선 | `oklch(0.898 0.007 260)` | `oklch(0.305 0.01 260)` |
| `--input` | 입력 필드 외곽선 | `oklch(0.875 0.008 260)` | `oklch(0.34 0.012 260)` |
| `--ring` | 키보드 포커스 링 강조색 | `oklch(0.54 0.16 258)` | `oklch(0.66 0.15 258)` |

## 3. Configurable Concentric Radius Scale (5 Presets)

Select one preset on `<html data-radius="...">` (default: `pill`) or override `--cove-radius-*` variables in `:root`. Use `rounded-control` on clickable buttons/tabs/toggles and `rounded-track` on segmented pill tracks so switching presets updates containers and controls concentrically.

| Preset | Label | Card (`3xl`) | Inner (`2xl`) | Input (`xl`) | Control (`control`) | Track (`track`) | Badge (`md`) | Recommended For |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `sharp` | 직각 (0px) | `0px` | `0px` | `0px` | `0px` | `0px` | `0px` | 금융 트레이딩, 개발자 도구, 에디토리얼 브랜드 |
| `compact` | 단정 (4px) | `10px` | `8px` | `6px` | `6px` | `9px` | `4px` | B2B 어드민 콘솔, ERP, 개발자 대시보드, 문서 포털 |
| `balanced` | 표준 (8px) | `14px` | `10px` | `8px` | `8px` | `12px` | `6px` | 범용 SaaS, CRM, 커머스 관리, 팀 협업 대시보드 |
| `soft` | 부드러움 (12px) | `20px` | `14px` | `10px` | `12px` | `16px` | `8px` | 모던 웹앱, 생산성 도구, 친근한 비즈니스 제품 |
| `pill` | 알약 (24px) | `24px` | `16px` | `12px` | `9999px` | `26px` | `8px` | 소비자 핀테크, 브랜드 쇼케이스, 온보딩 중심 서비스 |

### Semantic Radius Roles

| Token | Range | CSS Variable | Usage |
| --- | --- | --- | --- |
| `--radius-sm` | 0px~6px | `var(--cove-radius-sm)` | 체크박스와 작은 내부 칩 |
| `--radius-md` | 0px~8px | `var(--cove-radius-md)` | 배지와 인라인 코드 조각 |
| `--radius-lg` | 0px~10px | `var(--cove-radius-lg)` | 소형 항목과 보조 박스 |
| `--radius-xl` | 0px~12px | `var(--cove-radius-xl)` | 입력창, 셀렉트, 드롭다운 메뉴 항목 |
| `--radius-2xl` | 0px~16px | `var(--cove-radius-2xl)` | 카드 내부 블록, 팝오버, 툴팁 |
| `--radius-3xl` | 0px~24px | `var(--cove-radius-3xl)` | 최상위 카드, 다이얼로그, 모달 |
| `--radius-4xl` | 0px~32px | `var(--cove-radius-4xl)` | 대형 랜딩 쇼케이스 스테이지 |
| `rounded-control` | 0px~9999px | `var(--cove-radius-control)` | 버튼, 탭, 토글 등 클릭 가능한 컨트롤 (5종 프리셋 연동) |
| `rounded-track` | 0px~26px | `var(--cove-radius-track)` | 세그먼트 탭, 메뉴바, 필터 바 외곽 트랙 (5종 프리셋 연동) |

## 4. Typography & Touch Targets
- Page title (`h1`): `30px` (`text-3xl`), `font-semibold`, `letter-spacing: -0.025em`
- Section title (`h2` / `CardTitle`): `20px` (`text-xl`), `font-semibold`, `letter-spacing: -0.025em`
- Q&A question & card item heading (`AccordionTrigger`): `16px` (`text-base`), `font-semibold`
- Body & explanatory prose (`AccordionContent`, `Alert`, `CardDescription`, `DialogDescription`, `AlertDialogDescription`, `FieldDescription`, `Toaster`): `15px` (`text-[15px]`), `leading-relaxed` / `leading-7`
- Secondary metadata & compact table cells: `13px` (`text-[13px]`), `text-muted-foreground`
- Display figures (`.metric-figure`): `proportional-nums`, `"pnum" on, "kern" on`, `letter-spacing: -0.035em`
- Minimum interactive target height: `44px` (`min-h-11` / `h-11`)
- Text-heavy list density cap: default `2~3` visible items (`DEFAULT_VISIBLE_TEXT_ITEMS = 3`) with an expand/collapse button and auto-expansion during search

## 5. Production CSS Source (`src/index.css`)

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --font-heading: var(--font-sans);
  --font-sans: "Pretendard Variable", "Pretendard", "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif;
  --color-ring: var(--ring);
  --color-input: var(--input);
  --color-border: var(--border);
  --color-destructive: var(--destructive);
  --color-warning-surface: var(--warning-surface);
  --color-warning-foreground: var(--warning-foreground);
  --color-warning-stroke: var(--warning-stroke);
  --color-danger-surface: var(--danger-surface);
  --color-danger-foreground: var(--danger-foreground);
  --color-danger-stroke: var(--danger-stroke);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-accent-foreground: var(--accent-foreground);
  --color-accent: var(--accent);
  --color-muted-foreground: var(--muted-foreground);
  --color-muted: var(--muted);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-secondary: var(--secondary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary: var(--primary);
  --color-popover-foreground: var(--popover-foreground);
  --color-popover: var(--popover);
  --color-card-foreground: var(--card-foreground);
  --color-card: var(--card);
  --color-foreground: var(--foreground);
  --color-background: var(--background);
  --radius-sm: var(--cove-radius-sm);
  --radius-md: var(--cove-radius-md);
  --radius-lg: var(--cove-radius-lg);
  --radius-xl: var(--cove-radius-xl);
  --radius-2xl: var(--cove-radius-2xl);
  --radius-3xl: var(--cove-radius-3xl);
  --radius-4xl: var(--cove-radius-4xl);
  --radius-control: var(--cove-radius-control);
  --radius-track: var(--cove-radius-track);
}

:root {
  --background: oklch(0.976 0.004 260);
  --foreground: oklch(0.165 0.012 260);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.165 0.012 260);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.165 0.012 260);
  --primary: oklch(0.195 0.014 260);
  --primary-foreground: oklch(0.985 0.002 260);
  --secondary: oklch(0.946 0.006 260);
  --secondary-foreground: oklch(0.205 0.012 260);
  --muted: oklch(0.946 0.006 260);
  --muted-foreground: oklch(0.49 0.014 260);
  --accent: oklch(0.946 0.006 260);
  --accent-foreground: oklch(0.195 0.014 260);
  --destructive: oklch(0.555 0.22 27);
  --warning-surface: oklch(0.968 0.042 90);
  --warning-foreground: oklch(0.41 0.115 72);
  --warning-stroke: oklch(0.865 0.088 86);
  --danger-surface: oklch(0.962 0.028 22);
  --danger-foreground: oklch(0.465 0.185 25);
  --danger-stroke: oklch(0.855 0.075 23);
  --chart-1: oklch(0.24 0.018 260);
  --chart-2: oklch(0.54 0.14 252);
  --chart-3: oklch(0.56 0.095 178);
  --chart-4: oklch(0.66 0.125 76);
  --border: oklch(0.898 0.007 260);
  --input: oklch(0.875 0.008 260);
  --ring: oklch(0.54 0.16 258);
  --cove-radius-sm: 6px;
  --cove-radius-md: 8px;
  --cove-radius-lg: 10px;
  --cove-radius-xl: 12px;
  --cove-radius-2xl: 16px;
  --cove-radius-3xl: 24px;
  --cove-radius-4xl: 32px;
  --cove-radius-control: 9999px;
  --cove-radius-track: 26px;
  --radius: var(--cove-radius-xl);
}

.dark {
  --background: oklch(0.155 0.008 260);
  --foreground: oklch(0.965 0.004 260);
  --card: oklch(0.205 0.009 260);
  --card-foreground: oklch(0.965 0.004 260);
  --popover: oklch(0.205 0.009 260);
  --popover-foreground: oklch(0.965 0.004 260);
  --primary: oklch(0.945 0.005 260);
  --primary-foreground: oklch(0.165 0.012 260);
  --secondary: oklch(0.26 0.01 260);
  --secondary-foreground: oklch(0.965 0.004 260);
  --muted: oklch(0.26 0.01 260);
  --muted-foreground: oklch(0.735 0.01 260);
  --accent: oklch(0.26 0.01 260);
  --accent-foreground: oklch(0.965 0.004 260);
  --destructive: oklch(0.704 0.191 22);
  --warning-surface: oklch(0.255 0.042 78);
  --warning-foreground: oklch(0.875 0.125 86);
  --warning-stroke: oklch(0.42 0.085 80);
  --danger-surface: oklch(0.245 0.055 24);
  --danger-foreground: oklch(0.82 0.135 22);
  --danger-stroke: oklch(0.41 0.105 24);
  --chart-1: oklch(0.92 0.008 260);
  --chart-2: oklch(0.68 0.14 250);
  --chart-3: oklch(0.71 0.105 175);
  --chart-4: oklch(0.78 0.12 82);
  --border: oklch(0.305 0.01 260);
  --input: oklch(0.34 0.012 260);
  --ring: oklch(0.66 0.15 258);
}

:root[data-radius="sharp"] {
  --cove-radius-sm: 0px;
  --cove-radius-md: 0px;
  --cove-radius-lg: 0px;
  --cove-radius-xl: 0px;
  --cove-radius-2xl: 0px;
  --cove-radius-3xl: 0px;
  --cove-radius-4xl: 0px;
  --cove-radius-control: 0px;
  --cove-radius-track: 0px;
}

:root[data-radius="compact"] {
  --cove-radius-sm: 3px;
  --cove-radius-md: 4px;
  --cove-radius-lg: 5px;
  --cove-radius-xl: 6px;
  --cove-radius-2xl: 8px;
  --cove-radius-3xl: 10px;
  --cove-radius-4xl: 12px;
  --cove-radius-control: 6px;
  --cove-radius-track: 9px;
}

:root[data-radius="balanced"] {
  --cove-radius-sm: 4px;
  --cove-radius-md: 6px;
  --cove-radius-lg: 7px;
  --cove-radius-xl: 8px;
  --cove-radius-2xl: 10px;
  --cove-radius-3xl: 14px;
  --cove-radius-4xl: 18px;
  --cove-radius-control: 8px;
  --cove-radius-track: 12px;
}

:root[data-radius="soft"] {
  --cove-radius-sm: 5px;
  --cove-radius-md: 8px;
  --cove-radius-lg: 9px;
  --cove-radius-xl: 10px;
  --cove-radius-2xl: 14px;
  --cove-radius-3xl: 20px;
  --cove-radius-4xl: 24px;
  --cove-radius-control: 12px;
  --cove-radius-track: 16px;
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground antialiased;
    font-variant-numeric: proportional-nums;
    font-feature-settings: "pnum" on, "kern" on;
    word-break: keep-all;
  }
  h1,
  h2,
  h3 {
    letter-spacing: -0.025em;
  }
  html {
    @apply font-sans;
  }
}

.metric-figure {
  font-variant-numeric: proportional-nums;
  font-feature-settings: "pnum" on, "kern" on;
  letter-spacing: -0.035em;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.skeleton-shimmer {
  background-color: color-mix(in oklch, var(--foreground) 9%, transparent);
  background-image: linear-gradient(
    90deg,
    transparent 0%,
    color-mix(in oklch, var(--foreground) 14%, transparent) 50%,
    transparent 100%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.45s ease-in-out infinite;
}

.dark .skeleton-shimmer {
  background-color: color-mix(in oklch, var(--foreground) 11%, transparent);
  background-image: linear-gradient(
    90deg,
    transparent 0%,
    color-mix(in oklch, var(--foreground) 18%, transparent) 50%,
    transparent 100%
  );
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
