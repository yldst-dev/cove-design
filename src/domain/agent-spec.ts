import { COVE_REPO_URL, COVE_SITE_URL, DESIGN_PRO_REPO_URL } from "./guide.ts"

export type AgentEndpointFormat = "Markdown" | "JSON"

export type AgentEndpoint = {
  id: string
  path: string
  title: string
  format: AgentEndpointFormat
  summary: string
}

export type DesignRuleCategory =
  | "surface"
  | "typography"
  | "control"
  | "motion"
  | "accessibility"
  | "architecture"

export type CoveDesignRule = {
  id: string
  category: DesignRuleCategory
  source: "design-pro" | "cove"
  severity: "error" | "recommended"
  title: string
  require: string
  avoid: string
}

export type CoveComponentSpec = {
  name: string
  file: string
  engine: "Base UI" | "Motion" | "Sonner" | "Cove"
  category: "layout" | "input" | "overlay" | "feedback" | "data"
  summary: string
  a11yNote: string
}

export type CovePatternSpec = {
  id: string
  title: string
  routeTab: string
  components: readonly string[]
  summary: string
}

export type SemanticTokenSpec = {
  token: string
  role: string
  light: string
  dark: string
}

export const COVE_SEMANTIC_TOKENS: readonly SemanticTokenSpec[] = [
  { token: "--background", role: "전체 페이지 바탕", light: "oklch(0.976 0.004 260)", dark: "oklch(0.155 0.008 260)" },
  { token: "--foreground", role: "기본 본문과 제목 글자", light: "oklch(0.165 0.012 260)", dark: "oklch(0.965 0.004 260)" },
  { token: "--card", role: "기본 카드와 주요 패널 표면", light: "oklch(1 0 0)", dark: "oklch(0.205 0.009 260)" },
  { token: "--card-foreground", role: "카드 내부 글자", light: "oklch(0.165 0.012 260)", dark: "oklch(0.965 0.004 260)" },
  { token: "--popover", role: "드롭다운과 팝오버와 다이얼로그 표면", light: "oklch(1 0 0)", dark: "oklch(0.205 0.009 260)" },
  { token: "--popover-foreground", role: "오버레이 내부 글자", light: "oklch(0.165 0.012 260)", dark: "oklch(0.965 0.004 260)" },
  { token: "--primary", role: "핵심 실행 버튼과 활성 강조", light: "oklch(0.195 0.014 260)", dark: "oklch(0.945 0.005 260)" },
  { token: "--primary-foreground", role: "핵심 버튼 위 글자", light: "oklch(0.985 0.002 260)", dark: "oklch(0.165 0.012 260)" },
  { token: "--secondary", role: "보조 영역과 탭 트랙 배경", light: "oklch(0.946 0.006 260)", dark: "oklch(0.26 0.01 260)" },
  { token: "--secondary-foreground", role: "보조 영역 위 글자", light: "oklch(0.205 0.012 260)", dark: "oklch(0.965 0.004 260)" },
  { token: "--muted", role: "비활성 상태와 완충 배경", light: "oklch(0.946 0.006 260)", dark: "oklch(0.26 0.01 260)" },
  { token: "--muted-foreground", role: "보조 설명과 아이콘 글자", light: "oklch(0.49 0.014 260)", dark: "oklch(0.735 0.01 260)" },
  { token: "--accent", role: "호버와 선택 강조 배경", light: "oklch(0.946 0.006 260)", dark: "oklch(0.26 0.01 260)" },
  { token: "--accent-foreground", role: "선택 강조 글자", light: "oklch(0.195 0.014 260)", dark: "oklch(0.965 0.004 260)" },
  { token: "--destructive", role: "삭제와 폐기 같은 위험 동작", light: "oklch(0.555 0.22 27)", dark: "oklch(0.704 0.191 22)" },
  { token: "--warning-surface", role: "경고성 팝업과 알림 배너 배경 (노란색 계열)", light: "oklch(0.968 0.042 90)", dark: "oklch(0.255 0.042 78)" },
  { token: "--warning-foreground", role: "경고성 팝업과 알림 배너 글자 및 아이콘", light: "oklch(0.41 0.115 72)", dark: "oklch(0.875 0.125 86)" },
  { token: "--warning-stroke", role: "경고성 팝업과 알림 배너 1px 경계선", light: "oklch(0.865 0.088 86)", dark: "oklch(0.42 0.085 80)" },
  { token: "--danger-surface", role: "위험성 팝업과 알림 배너 배경 (빨간색 계열)", light: "oklch(0.962 0.028 22)", dark: "oklch(0.245 0.055 24)" },
  { token: "--danger-foreground", role: "위험성 팝업과 알림 배너 글자 및 아이콘", light: "oklch(0.465 0.185 25)", dark: "oklch(0.82 0.135 22)" },
  { token: "--danger-stroke", role: "위험성 팝업과 알림 배너 1px 경계선", light: "oklch(0.855 0.075 23)", dark: "oklch(0.41 0.105 24)" },
  { token: "--chart-1", role: "그래프 주 지표 시리즈 (무광 슬레이트)", light: "oklch(0.24 0.018 260)", dark: "oklch(0.92 0.008 260)" },
  { token: "--chart-2", role: "그래프 비교 지표 시리즈 (절제된 블루)", light: "oklch(0.54 0.14 252)", dark: "oklch(0.68 0.14 250)" },
  { token: "--chart-3", role: "그래프 보조 구성 시리즈 (무광 틸)", light: "oklch(0.56 0.095 178)", dark: "oklch(0.71 0.105 175)" },
  { token: "--chart-4", role: "그래프 강조 항목 시리즈 (무광 앰버)", light: "oklch(0.66 0.125 76)", dark: "oklch(0.78 0.12 82)" },
  { token: "--border", role: "1px 표면 경계선과 구분선", light: "oklch(0.898 0.007 260)", dark: "oklch(0.305 0.01 260)" },
  { token: "--input", role: "입력 필드 외곽선", light: "oklch(0.875 0.008 260)", dark: "oklch(0.34 0.012 260)" },
  { token: "--ring", role: "키보드 포커스 링 강조색", light: "oklch(0.54 0.16 258)", dark: "oklch(0.66 0.15 258)" },
]

export const COVE_RADIUS_SCALE = [
  { token: "--radius-sm", px: "0px~6px", rem: "var(--cove-radius-sm)", usage: "체크박스와 작은 내부 칩" },
  { token: "--radius-md", px: "0px~8px", rem: "var(--cove-radius-md)", usage: "배지와 인라인 코드 조각" },
  { token: "--radius-lg", px: "0px~10px", rem: "var(--cove-radius-lg)", usage: "소형 항목과 보조 박스" },
  { token: "--radius-xl", px: "0px~12px", rem: "var(--cove-radius-xl)", usage: "입력창, 셀렉트, 드롭다운 메뉴 항목" },
  { token: "--radius-2xl", px: "0px~16px", rem: "var(--cove-radius-2xl)", usage: "카드 내부 블록, 팝오버, 툴팁" },
  { token: "--radius-3xl", px: "0px~24px", rem: "var(--cove-radius-3xl)", usage: "최상위 카드, 다이얼로그, 모달" },
  { token: "--radius-4xl", px: "0px~32px", rem: "var(--cove-radius-4xl)", usage: "대형 랜딩 쇼케이스 스테이지" },
  { token: "rounded-control", px: "0px~9999px", rem: "var(--cove-radius-control)", usage: "버튼, 탭, 토글 등 클릭 가능한 컨트롤 (5종 프리셋 연동)" },
  { token: "rounded-track", px: "0px~26px", rem: "var(--cove-radius-track)", usage: "세그먼트 탭, 메뉴바, 필터 바 외곽 트랙 (5종 프리셋 연동)" },
] as const

export const AGENT_ENDPOINTS: readonly AgentEndpoint[] = [
  {
    id: "llms",
    path: "/llms.txt",
    title: "에이전트 진입 인덱스",
    format: "Markdown",
    summary: "전체 엔드포인트 목록, 스킬 설치 명령, 작업 순서를 1페이지로 요약합니다.",
  },
  {
    id: "llms-full",
    path: "/llms-full.txt",
    title: "단일 파일 전체 스펙",
    format: "Markdown",
    summary: "토큰, 24개 규칙, 62개 컴포넌트, 14개 페이지 패턴, 클린 아키텍처를 한 번에 읽습니다.",
  },
  {
    id: "tokens-json",
    path: "/design-tokens.json",
    title: "디자인 토큰 JSON",
    format: "JSON",
    summary: "라이트와 다크 OKLCH 28개 변수, 선택형 곡률 5종 프리셋, 타이포, 모션 수치를 구조화했습니다.",
  },
  {
    id: "rules-json",
    path: "/design-rules.json",
    title: "디자인 규칙 JSON",
    format: "JSON",
    summary: "design-pro 14개 엄격 규칙과 Cove 시스템 기준 10개를 자동 검사 항목과 함께 제공합니다.",
  },
  {
    id: "components-json",
    path: "/components-catalog.json",
    title: "컴포넌트 카탈로그 JSON",
    format: "JSON",
    summary: "62개 UI 프리미티브와 14개 화면 패턴의 파일 위치와 접근성 주의사항을 담았습니다.",
  },
  {
    id: "sheet-tokens",
    path: "/sheets/tokens.md",
    title: "토큰과 표면 시트",
    format: "Markdown",
    summary: "OKLCH 팔레트, CSS 변수 블록, Pretendard 글꼴, 동심원 곡률 적용 기준입니다.",
  },
  {
    id: "sheet-rules",
    path: "/sheets/rules.md",
    title: "크래프트 규칙 시트",
    format: "Markdown",
    summary: "그림자 금지, 비례 숫자, 일상 한국어 카피, design-pro 완료 게이트 절차입니다.",
  },
  {
    id: "sheet-components",
    path: "/sheets/components.md",
    title: "컴포넌트와 접근성 시트",
    format: "Markdown",
    summary: "Base UI 래퍼 패턴, 네이티브 브라우저 위젯 대체 방법, Combobox와 OTP 주의점입니다.",
  },
  {
    id: "sheet-patterns",
    path: "/sheets/patterns.md",
    title: "화면 패턴 시트",
    format: "Markdown",
    summary: "CRM 표, 어드민 콘솔, 홈페이지 요금표, 인증과 2차 인증, 스켈레톤 로딩 구조입니다.",
  },
  {
    id: "sheet-motion",
    path: "/sheets/motion.md",
    title: "모션과 로딩 시트",
    format: "Markdown",
    summary: "Motion 스프링 값, 공유 알약 전환, CSS 쉬머 스켈레톤, 저모션 대응 규칙입니다.",
  },
  {
    id: "sheet-arch",
    path: "/sheets/architecture.md",
    title: "클린 아키텍처 시트",
    format: "Markdown",
    summary: "4계층 의존 방향, 순수 도메인 테스트, 아키텍처 자동 검증 규칙입니다.",
  },
  {
    id: "skill-md",
    path: "/skill/SKILL.md",
    title: "cove-design 스킬 본문",
    format: "Markdown",
    summary: "에이전트가 Cove Design Guide와 design-pro를 함께 적용할 때 따르는 실행 지침입니다.",
  },
]

export const COVE_DESIGN_RULES: readonly CoveDesignRule[] = [
  {
    id: "shadowless",
    category: "surface",
    source: "design-pro",
    severity: "error",
    title: "100% 무그림자 무광 표면",
    require: "표면 명도 대비와 1px 실선 경계로 계층을 구분합니다.",
    avoid: "카드, 모달, 드롭다운, 버튼 어디에도 그림자 효과를 넣지 않습니다.",
  },
  {
    id: "no-glassmorphism",
    category: "surface",
    source: "design-pro",
    severity: "error",
    title: "불투명 단색 표면 유지",
    require: "단색 배경과 반투명 어두운 차단막으로 레이어를 명확히 분리합니다.",
    avoid: "유리 블러 효과와 무지개 그라데이션 광택을 쓰지 않습니다.",
  },
  {
    id: "concentric-radii",
    category: "surface",
    source: "cove",
    severity: "recommended",
    title: "선택형 동심원 곡률 스케일과 카드 중첩 금지",
    require: "제품 성격에 맞춰 sharp(0px), compact(4px), balanced(8px), soft(12px), pill(24px) 5종 프리셋 중 하나를 --cove-radius-* 변수로 선택하고 바깥 카드와 내부 블록과 입력창의 동심원 비례를 유지합니다.",
    avoid: "테두리가 있는 카드 안에 또 다른 카드를 중첩하거나, 한 화면에 서로 다른 임의 곡률 픽셀을 뒤섞지 않습니다.",
  },
  {
    id: "oklch-dual-theme",
    category: "surface",
    source: "cove",
    severity: "recommended",
    title: "OKLCH 라이트 다크 단일 팔레트",
    require: "색상 각도 260 기준의 중립 쿨 그레이 무광 표면과 1개 포커스 강조색을 변수로만 참조합니다.",
    avoid: "컴포넌트 안에 하드코딩된 임의 색상이나 다채로운 장식 색상을 섞지 않습니다.",
  },
  {
    id: "semantic-notice-tones",
    category: "surface",
    source: "cove",
    severity: "recommended",
    title: "상태별 팝업과 알림 의미 색상",
    require: "정보성 팝업과 알림은 기본 무광 스타일(--popover), 경고성은 노란색 계열(--warning-surface, --warning-foreground, --warning-stroke), 위험성은 빨간색 계열(--danger-surface, --danger-foreground, --danger-stroke)로 구분하고 Sonner richColors와 무그림자 1px 경계를 유지합니다.",
    avoid: "경고나 위험 팝업을 기본 회색 표면 하나로 뭉개거나 Sonner 내부 변수명(--warning-border)과 자기 참조 충돌이 나는 토큰 이름을 쓰지 않습니다.",
  },
  {
    id: "no-mono-font",
    category: "typography",
    source: "design-pro",
    severity: "error",
    title: "고정폭 글꼴 전면 배제",
    require: "코드 블록 외 모든 라벨, 번호, 지표에 단일 산세리프 Pretendard Variable을 사용합니다.",
    avoid: "배지나 수치나 ID 표기에 고정폭 글꼴을 섞지 않습니다.",
  },
  {
    id: "no-default-ai-font",
    category: "typography",
    source: "design-pro",
    severity: "error",
    title: "한국어 최적화 단일 산세리프",
    require: "Pretendard Variable과 word-break keep-all을 전역 기본값으로 유지합니다.",
    avoid: "기본 영문 템플릿 글꼴을 한국어 UI 기본값으로 방치하지 않습니다.",
  },
  {
    id: "no-tracking-class",
    category: "typography",
    source: "design-pro",
    severity: "error",
    title: "JSX 자간 유틸리티 금지",
    require: "제목과 수치의 미세 자간은 전역 CSS 선택자 h1, h2, h3와 .metric-figure에서만 관리합니다.",
    avoid: "JSX 요소나 span 태그에 자간 유틸리티 클래스를 흩뿌리지 않습니다.",
  },
  {
    id: "proportional-numerals",
    category: "typography",
    source: "design-pro",
    severity: "error",
    title: "촘촘한 비례 숫자와 간결한 비율",
    require: "표 밖의 금액, 날짜, 통계에는 비례 숫자와 .metric-figure 클래스를 쓰고 비율은 1/4처럼 붙여 적습니다.",
    avoid: "카드 지표에 고정폭 숫자를 쓰거나 슬래시 양옆을 넓게 띄우지 않습니다.",
  },
  {
    id: "no-interpunct-separator",
    category: "typography",
    source: "design-pro",
    severity: "error",
    title: "중간점 구분자 금지",
    require: "자연스러운 한국어 한 문장으로 쓰거나 flex gap과 글자 명도 대비로 정보를 나눕니다.",
    avoid: "제목이나 메타 정보 사이에 중간점 특수기호를 끼워 넣지 않습니다.",
  },
  {
    id: "no-kicker-ordinal",
    category: "typography",
    source: "design-pro",
    severity: "error",
    title: "장식 키커와 번호 라벨 제거",
    require: "섹션은 바로 한국어 제목으로 시작하고 진짜 순서가 있는 단계에만 번호를 붙입니다.",
    avoid: "제목 위 영문 대문자 키커나 01, 02 장식 번호를 달지 않습니다.",
  },
  {
    id: "plain-korean-copy",
    category: "typography",
    source: "design-pro",
    severity: "error",
    title: "한 번에 읽히는 일상 한국어",
    require: "처음 방문한 사용자도 바로 이해하는 짧고 명확한 일상 한국어 라벨을 씁니다.",
    avoid: "딱딱한 전문 용어, 번역투, 불필요한 영문 음차, UI 이모지를 넣지 않습니다.",
  },
  {
    id: "readable-prose-density",
    category: "typography",
    source: "cove",
    severity: "recommended",
    title: "설명 문장 15px 이상과 한눈에 2~3개 항목 제한",
    require: "Q&A 질문은 16px, 답변과 설명 문장은 15px 이상으로 키우고, 텍스트 비중이 큰 목록은 첫 화면에 2~3개만 보여 준 뒤 펼치기 버튼으로 확장합니다.",
    avoid: "설명 문장을 13px 이하로 작게 나열하거나 긴 규칙과 Q&A 항목을 한 화면에 6개 이상 한꺼번에 펼치지 않습니다.",
  },
  {
    id: "plump-touch-controls",
    category: "control",
    source: "design-pro",
    severity: "error",
    title: "44px 이상 도톰한 인터랙티브 컨트롤",
    require: "버튼, 입력창, 탭, 토글 높이를 최소 44px로 맞추고 클릭 가능한 컨트롤에는 선택한 프리셋과 연동되는 rounded-control과 rounded-track을 씁니다.",
    avoid: "높이가 눌린 얇은 탭이나 클릭되지 않는 상태 문구에 버튼 곡률 테두리를 두르지 않습니다.",
  },
  {
    id: "zero-native-browser-ui",
    category: "control",
    source: "cove",
    severity: "error",
    title: "브라우저 기본 위젯 전면 대체",
    require: "툴팁, 셀렉트, 콤보박스, 날짜 선택기, 확인 모달, 체크박스를 모두 Base UI 기반 React 컴포넌트로 구현합니다.",
    avoid: "HTML 기본 title 속성 툴팁이나 브라우저 기본 select, alert, confirm을 노출하지 않습니다.",
  },
  {
    id: "comma-formatted-currency",
    category: "control",
    source: "cove",
    severity: "recommended",
    title: "금액 입력과 표시 콤마 포맷",
    require: "금액 입력칸은 입력 중 실시간으로 천 단위 콤마를 보여 주고 제출 시 숫자로 안전하게 파싱합니다.",
    avoid: "12000000처럼 자릿수 구분 없는 긴 숫자를 그대로 노출하지 않습니다.",
  },
  {
    id: "no-springy-hover",
    category: "motion",
    source: "design-pro",
    severity: "error",
    title: "차분한 호버와 스프링 레이아웃 전환",
    require: "호버는 배경과 테두리 색 변화로만 처리하고, 탭과 토글 전환은 Motion layoutId 스프링과 AnimatePresence를 사용합니다.",
    avoid: "호버 시 카드가 튀어 오르거나 커지는 효과와 포괄적 전체 전환 속성을 쓰지 않습니다.",
  },
  {
    id: "no-pulsing-dot",
    category: "motion",
    source: "design-pro",
    severity: "error",
    title: "장식 펄스 금지와 부드러운 쉬머 로딩",
    require: "로딩 중에는 .skeleton-shimmer 부드러운 그라데이션 파동과 회전 스피너를 쓰고 저모션 설정을 존중합니다.",
    avoid: "정적 상태 문구 옆에 깜빡이는 장식 점을 두지 않습니다.",
  },
  {
    id: "sheet-slide-transition",
    category: "motion",
    source: "cove",
    severity: "error",
    title: "우측 시트 부드러운 슬라이드 개폐",
    require: "우측 시트 Dialog는 translate-x-0 기준에서 translate-x-[calc(100%+1.5rem)]로 transition-[translate] 300ms 슬라이드하고, 닫힘 전환 중에도 마지막 콘텐츠를 유지한 뒤 onOpenChangeComplete에서 비웁니다.",
    avoid: "Tailwind v4에서 translate나 scale을 transition-[opacity,transform]으로 묶어 슬라이드가 끊기게 두거나 닫힘 즉시 내용을 비워 빈 패널이 사라지게 하지 않습니다.",
  },
  {
    id: "chart-bar-motion",
    category: "motion",
    source: "cove",
    severity: "recommended",
    title: "그래프 스프링 진입과 기간 전환 모핑",
    require: "막대, 곡선, 다각형, 도넛, 가로 막대, 누적 막대 그래프는 무광 OKLCH --chart-1~4 토큰과 requestAnimationFrame 진입 게이트, chartBarSpring 모핑을 사용해 기간 전환 시 부드럽게 변하고 호버와 포커스 시 수치를 즉시 표시합니다.",
    avoid: "기간마다 키를 바꿔 요소를 재마운트하거나 그라데이션 광택과 그림자를 넣고, 곡선 그래프에서 데이터 범위를 벗어나는 과도한 보간을 허용하지 않습니다.",
  },
  {
    id: "combobox-empty-zero-height",
    category: "accessibility",
    source: "cove",
    severity: "error",
    title: "Combobox 빈 상태 0px 유지",
    require: "ComboboxPrimitive.Empty의 role status 요소는 DOM에 유지하되 여백은 안쪽 span에만 주어 항목이 있을 때 상단 빈칸을 없앱니다.",
    avoid: "Empty 루트에 직접 패딩을 주거나 display none으로 스크린 리더 알림 영역을 숨기지 않습니다.",
  },
  {
    id: "otp-label-binding",
    category: "accessibility",
    source: "cove",
    severity: "error",
    title: "OTP와 폼 라벨 명시적 연결",
    require: "OTPField.Root와 모든 입력 필드에 id와 label htmlFor를 연결해 키보드와 스크린 리더 접근성을 보장합니다.",
    avoid: "첫 번째 OTP 슬롯에 aria-label만 붙이거나 라벨 없는 입력칸을 두지 않습니다.",
  },
  {
    id: "clean-architecture-layers",
    category: "architecture",
    source: "cove",
    severity: "error",
    title: "4계층 클린 아키텍처 준수",
    require: "domain은 프레임워크 독립 순수 로직, application은 포트와 유스케이스, infrastructure는 브라우저 어댑터, presentation은 React UI로 분리합니다.",
    avoid: "domain이나 application 계층에서 React나 브라우저 API를 직접 참조하지 않습니다.",
  },
  {
    id: "mandatory-finish-gate",
    category: "architecture",
    source: "design-pro",
    severity: "error",
    title: "자동 감사와 빌드 및 시각 검수 게이트",
    require: "작업 완료 전 design-pro audit.mjs 위반 0건, 린트, 단위 테스트, 프로덕션 빌드, 데스크톱과 모바일 화면 점검을 모두 통과합니다.",
    avoid: "검증 없이 완료로 마감하거나 콘솔 오류와 가로 스크롤을 방치하지 않습니다.",
  },
]

export const COVE_COMPONENT_CATALOG: readonly CoveComponentSpec[] = [
  { name: "Accordion", file: "src/presentation/components/ui/accordion.tsx", engine: "Base UI", category: "layout", summary: "자주 묻는 질문과 접이식 상세 영역", a11yNote: "키보드 화살표 이동과 aria-expanded 자동 관리" },
  { name: "Alert", file: "src/presentation/components/ui/alert.tsx", engine: "Cove", category: "feedback", summary: "정보(기본), 경고(노란색), 위험(빨간색) 3종 인라인 알림 배너", a11yNote: "role alert로 중요 경고 즉시 전달" },
  { name: "AlertDialog", file: "src/presentation/components/ui/alert-dialog.tsx", engine: "Base UI", category: "overlay", summary: "삭제와 폐기 전 2단계 확인 모달", a11yNote: "포커스 트랩과 ESC 닫기, 그림자 없는 1px 경계" },
  { name: "Avatar", file: "src/presentation/components/ui/avatar.tsx", engine: "Base UI", category: "data", summary: "사용자 이니셜과 프로필 원형 배지", a11yNote: "이미지 로드 실패 시 이니셜 폴백 유지" },
  { name: "Badge", file: "src/presentation/components/ui/badge.tsx", engine: "Cove", category: "data", summary: "둥근 사각 8px 상태 라벨", a11yNote: "비클릭 상태에 알약형 대신 rounded-md 적용" },
  { name: "Button", file: "src/presentation/components/ui/button.tsx", engine: "Base UI", category: "input", summary: "44px 알약형 기본, 외곽선, 보조, 고스트, 위험 버튼", a11yNote: "focus-visible 단일 포커스 링 유지" },
  { name: "Card", file: "src/presentation/components/ui/card.tsx", engine: "Cove", category: "layout", summary: "24px 곡률과 1px 테두리의 최상위 무광 컨테이너", a11yNote: "카드 중첩 금지, CardTitle text-xl 기준" },
  { name: "Checkbox", file: "src/presentation/components/ui/checkbox.tsx", engine: "Base UI", category: "input", summary: "일괄 선택과 동의용 커스텀 체크박스", a11yNote: "indeterminate 부분 선택 상태 지원" },
  { name: "SearchableCombobox", file: "src/presentation/components/ui/combobox.tsx", engine: "Base UI", category: "input", summary: "실시간 검색과 필터가 가능한 커스텀 드롭다운", a11yNote: "Empty 패딩을 내부 span에 배치해 상단 빈칸 0px 유지" },
  { name: "DatePicker", file: "src/presentation/components/ui/date-picker.tsx", engine: "Base UI", category: "input", summary: "한국어 월 달력 팝오버 날짜 선택기", a11yNote: "브라우저 기본 date input 대체, 42일 고정 그리드" },
  { name: "Dialog", file: "src/presentation/components/ui/dialog.tsx", engine: "Base UI", category: "overlay", summary: "중앙 모달과 우측 전체 슬라이드 시트 공용 대화상자", a11yNote: "variant center와 300ms 우측 슬라이드 sheet 지원, 닫힘 전환 동안 콘텐츠 유지" },
  { name: "DropdownMenu", file: "src/presentation/components/ui/dropdown-menu.tsx", engine: "Base UI", category: "overlay", summary: "행별 작업과 컨텍스트 메뉴", a11yNote: "키보드 상하 탐색과 위험 항목 구분선 제공" },
  { name: "Field", file: "src/presentation/components/ui/field.tsx", engine: "Cove", category: "input", summary: "라벨, 입력창, 도움말, 오류 문구 조합 레이아웃", a11yNote: "data-invalid 상태와 FieldError 연계" },
  { name: "FileDropzone", file: "src/presentation/components/ui/file-dropzone.tsx", engine: "Cove", category: "input", summary: "드래그 앤 드롭과 파일 크기 검증 업로더", a11yNote: "키보드 Enter/Space 파일 선택 지원" },
  { name: "Input", file: "src/presentation/components/ui/input.tsx", engine: "Cove", category: "input", summary: "44px 높이와 12px 곡률의 표준 텍스트 입력창", a11yNote: "aria-invalid 시 위험 경계색 자동 전환" },
  { name: "Label", file: "src/presentation/components/ui/label.tsx", engine: "Cove", category: "input", summary: "폼 입력 연결용 접근성 라벨", a11yNote: "htmlFor로 입력 컨트롤과 1대1 연결" },
  { name: "OtpInput", file: "src/presentation/components/ui/otp-input.tsx", engine: "Base UI", category: "input", summary: "6자리 2단계 인증 숫자 코드 입력기", a11yNote: "루트 id와 FieldLabel htmlFor 연결 필수" },
  { name: "Popover", file: "src/presentation/components/ui/popover.tsx", engine: "Base UI", category: "overlay", summary: "클릭으로 열리는 경량 부가 정보 패널", a11yNote: "무그림자 1px 경계와 외부 클릭 닫기" },
  { name: "Progress", file: "src/presentation/components/ui/progress.tsx", engine: "Base UI", category: "feedback", summary: "할당량과 진행률 막대 표시기", a11yNote: "aria-valuenow와 최대값 자동 노출" },
  { name: "RadioGroup", file: "src/presentation/components/ui/radio-group.tsx", engine: "Base UI", category: "input", summary: "단일 선택 라디오 옵션 그룹", a11yNote: "화살표 키로 옵션 간 즉시 이동" },
  { name: "Select", file: "src/presentation/components/ui/select.tsx", engine: "Base UI", category: "input", summary: "네이티브 select를 대체하는 커스텀 선택 박스", a11yNote: "키보드 탐색과 선택 체크 표시 포함" },
  { name: "Separator", file: "src/presentation/components/ui/separator.tsx", engine: "Base UI", category: "layout", summary: "섹션 구분용 1px 가로 세로 실선", a11yNote: "장식용 구분선 역할 분리" },
  { name: "Skeleton", file: "src/presentation/components/ui/skeleton.tsx", engine: "Cove", category: "feedback", summary: "부드러운 CSS 그라데이션 쉬머 로딩 블록", a11yNote: "prefers-reduced-motion 시 애니메이션 자동 정지" },
  { name: "Slider", file: "src/presentation/components/ui/slider.tsx", engine: "Base UI", category: "input", summary: "임계치와 비율 조절 범위 슬라이더", a11yNote: "키보드 좌우 증감과 포커스 링 대응" },
  { name: "Toaster", file: "src/presentation/components/ui/sonner.tsx", engine: "Sonner", category: "feedback", summary: "정보(기본), 경고(노란색), 위험(빨간색) 의미 색상 토스트 알림", a11yNote: "richColors와 OKLCH 시맨틱 토큰 연동, 그림자 없는 1px 경계" },
  { name: "Switch", file: "src/presentation/components/ui/switch.tsx", engine: "Base UI", category: "input", summary: "즉시 적용 설정용 토글 스위치", a11yNote: "aria-checked와 키보드 Space 전환" },
  { name: "Table", file: "src/presentation/components/ui/table.tsx", engine: "Cove", category: "data", summary: "CRM과 감사 로그용 반응형 데이터 표", a11yNote: "수평 스크롤 래퍼와 정렬 버튼 지원" },
  { name: "Tabs", file: "src/presentation/components/ui/tabs.tsx", engine: "Base UI", category: "layout", summary: "가로 세로 전환과 Motion 공유 알약 탭", a11yNote: "높이 고정 없이 min-h-11 이상 유지" },
  { name: "Textarea", file: "src/presentation/components/ui/textarea.tsx", engine: "Cove", category: "input", summary: "여러 줄 메모와 설명 입력창", a11yNote: "12px 곡률과 포커스 링 일관 적용" },
  { name: "ActionTooltip", file: "src/presentation/components/ui/tooltip.tsx", engine: "Base UI", category: "overlay", summary: "브라우저 기본 title을 대체하는 React 툴팁", a11yNote: "호버와 키보드 포커스 모두에서 표시" },
  { name: "BarChart", file: "src/presentation/components/ui/charts.tsx", engine: "Motion", category: "data", summary: "기간별 수치 증감을 비교하는 무광 세로 막대 그래프", a11yNote: "막대별 버튼 포커스 링과 ActionTooltip 수치 안내 제공" },
  { name: "CurveChart", file: "src/presentation/components/ui/charts.tsx", engine: "Motion", category: "data", summary: "단조 큐빅 베지어 곡선과 단색 면 채움 추이 그래프", a11yNote: "세로 기준선, 열별 키보드 탐색 버튼, 범례 포함" },
  { name: "PolygonChart", file: "src/presentation/components/ui/charts.tsx", engine: "Motion", category: "data", summary: "6축 방사형 동심 다각형 비교 그래프", a11yNote: "SVG role img와 축별 점수 선택 버튼 제공" },
  { name: "DonutChart", file: "src/presentation/components/ui/charts.tsx", engine: "Motion", category: "data", summary: "원형 고리 스윕과 중앙 비율 요약 도넛 그래프", a11yNote: "항목별 44px 범례 버튼 포커스 시 해당 조각 강조" },
  { name: "HorizontalBarChart", file: "src/presentation/components/ui/charts.tsx", engine: "Motion", category: "data", summary: "긴 한국어 라벨 순위와 점유율용 가로 막대 그래프", a11yNote: "행 전체 44px 포커스 버튼과 비례 숫자 표시" },
  { name: "StackedBarChart", file: "src/presentation/components/ui/charts.tsx", engine: "Motion", category: "data", summary: "총량과 세부 구성 비율을 동시에 비교하는 누적 막대 그래프", a11yNote: "열별 총합 및 세부 구성 ActionTooltip과 범례 제공" },
  { name: "AspectRatio", file: "src/presentation/components/ui/aspect-ratio.tsx", engine: "Cove", category: "layout", summary: "16:9, 4:3, 1:1 고정 비율 미디어 및 카드 프레임", a11yNote: "CSS aspect-ratio 기반으로 레이아웃 밀림 방지" },
  { name: "Breadcrumb", file: "src/presentation/components/ui/breadcrumb.tsx", engine: "Cove", category: "layout", summary: "계층 경로 표시와 중간 축약 드롭다운 탐색", a11yNote: "nav aria-label과 현재 페이지 aria-current page 지원" },
  { name: "ButtonGroup", file: "src/presentation/components/ui/button-group.tsx", engine: "Cove", category: "input", summary: "연관 작업을 1px 구분선으로 묶는 분할 버튼 그룹", a11yNote: "role group과 버튼별 44px 터치 높이 유지" },
  { name: "Calendar", file: "src/presentation/components/ui/calendar.tsx", engine: "Cove", category: "input", summary: "단일 날짜와 기간 범위를 선택하는 인라인 한국어 달력", a11yNote: "42일 고정 그리드와 aria-pressed 선택 표시" },
  { name: "DateRangePicker", file: "src/presentation/components/ui/calendar.tsx", engine: "Base UI", category: "input", summary: "최근 7일, 30일, 이번 달 프리셋을 포함한 기간 선택기", a11yNote: "Popover 기반 키보드 포커스와 범위 자동 정규화" },
  { name: "Carousel", file: "src/presentation/components/ui/carousel.tsx", engine: "Motion", category: "layout", summary: "좌우 슬라이드 전환과 진행 인디케이터 캐러셀", a11yNote: "aria-roledescription carousel과 44px 이전 다음 버튼" },
  { name: "CodePreview", file: "src/presentation/components/code-preview.tsx", engine: "Motion", category: "layout", summary: "미리보기와 복붙용 코드를 전환하는 가이드 블록", a11yNote: "공유 알약 전환과 원클릭 코드 복사 버튼 제공" },
  { name: "Collapsible", file: "src/presentation/components/ui/collapsible.tsx", engine: "Base UI", category: "layout", summary: "고급 옵션과 부가 설명을 단독으로 접고 펼치는 패널", a11yNote: "aria-expanded 자동 관리와 부드러운 높이 전환" },
  { name: "CommandPalette", file: "src/presentation/components/ui/command.tsx", engine: "Base UI", category: "overlay", summary: "그룹 검색과 화살표 키 실행을 지원하는 커맨드 팔레트", a11yNote: "ArrowUp, ArrowDown, Enter 탐색과 Kbd 단축키 표기" },
  { name: "ContextMenu", file: "src/presentation/components/ui/context-menu.tsx", engine: "Base UI", category: "overlay", summary: "표 행과 카드에서 마우스 오른쪽 클릭으로 여는 메뉴", a11yNote: "무그림자 1px 경계와 위험 항목 전용 색상 분리" },
  { name: "Drawer", file: "src/presentation/components/ui/drawer.tsx", engine: "Base UI", category: "overlay", summary: "모바일과 데스크톱 친화 하단 바텀시트 오버레이", a11yNote: "translate-y 300ms 슬라이드와 포커스 트랩, 드래그 핸들" },
  { name: "EmptyState", file: "src/presentation/components/ui/empty.tsx", engine: "Cove", category: "feedback", summary: "데이터 없음, 권한 없음 403, 404, 연결 오류 표준 블록", a11yNote: "15px 안내 문장과 복구 행동 버튼 1~2개 제공" },
  { name: "HoverCard", file: "src/presentation/components/ui/hover-card.tsx", engine: "Base UI", category: "overlay", summary: "호버와 포커스 시 사용자와 항목 요약을 띄우는 미리보기", a11yNote: "PreviewCard 기반으로 키보드 포커스에서도 동일 표시" },
  { name: "InputGroup", file: "src/presentation/components/ui/input-group.tsx", engine: "Cove", category: "input", summary: "접두 기호와 접미 단위를 결합하는 44px 입력 그룹", a11yNote: "focus-within 단일 포커스 링으로 일체감 유지" },
  { name: "Kbd", file: "src/presentation/components/ui/kbd.tsx", engine: "Cove", category: "data", summary: "Pretendard 비례 숫자로 표기하는 단축키 키캡", a11yNote: "고정폭 글꼴 없이 시맨틱 kbd 요소 사용" },
  { name: "Menubar", file: "src/presentation/components/ui/menubar.tsx", engine: "Base UI", category: "overlay", summary: "파일, 편집, 보기 같은 데스크톱 상단 앱 메뉴바", a11yNote: "화살표 좌우 이동과 단축키 Kbd 조합 지원" },
  { name: "MultiSelect", file: "src/presentation/components/ui/multi-select.tsx", engine: "Base UI", category: "input", summary: "실시간 검색과 선택 칩 삭제가 가능한 복수 선택기", a11yNote: "role option aria-selected와 칩별 해제 라벨 제공" },
  { name: "NavigationMenu", file: "src/presentation/components/ui/navigation-menu.tsx", engine: "Base UI", category: "overlay", summary: "사이트 상단 메가 메뉴와 설명 링크 드롭다운", a11yNote: "Base UI NavigationMenu 포지셔너와 키보드 이동" },
  { name: "NumberField", file: "src/presentation/components/ui/number-field.tsx", engine: "Base UI", category: "input", summary: "좌석 수와 수량을 증감하는 버튼 결합 숫자 입력기", a11yNote: "최소 최대 범위 제어와 증감 버튼 개별 aria-label" },
  { name: "Pagination", file: "src/presentation/components/ui/pagination.tsx", engine: "Cove", category: "layout", summary: "생략 기호 자동 계산을 지원하는 표준 페이지 이동 바", a11yNote: "aria-current page와 44px 원형 페이지 버튼" },
  { name: "ResizableSplit", file: "src/presentation/components/ui/resizable.tsx", engine: "Cove", category: "layout", summary: "드래그와 키보드 방향키로 비율을 조절하는 2단 분할", a11yNote: "role separator와 aria-valuenow 및 좌우 화살표 조절" },
  { name: "ScrollArea", file: "src/presentation/components/ui/scroll-area.tsx", engine: "Base UI", category: "layout", summary: "OS 기본 스크롤바를 대체하는 무광 커스텀 스크롤 영역", a11yNote: "키보드 포커스 스크롤과 overscroll-contain 유지" },
  { name: "Spinner", file: "src/presentation/components/ui/spinner.tsx", engine: "Cove", category: "feedback", summary: "소형, 기본, 대형 크기와 버튼 내장용 회전 스피너", a11yNote: "role status와 sr-only 불러오는 중 안내 제공" },
  { name: "Stepper", file: "src/presentation/components/ui/stepper.tsx", engine: "Cove", category: "layout", summary: "온보딩과 결제 절차를 안내하는 다단계 진행 표시기", a11yNote: "aria-current step과 완료 단계 체크 아이콘 제공" },
  { name: "Timeline", file: "src/presentation/components/ui/timeline.tsx", engine: "Cove", category: "data", summary: "배포와 보안 이벤트를 시간순으로 쌓는 활동 타임라인", a11yNote: "정보, 경고, 위험 의미 색상 노드와 15px 설명 문장" },
  { name: "ToggleGroup", file: "src/presentation/components/ui/toggle-group.tsx", engine: "Base UI", category: "input", summary: "단일 보기 전환과 다중 서식 선택용 토글 버튼 그룹", a11yNote: "data-pressed 상태와 단일 다중 모드 모두 지원" },
]

export const COVE_PATTERN_BLUEPRINTS: readonly CovePatternSpec[] = [
  {
    id: "tokens",
    title: "토큰과 표면",
    routeTab: "tokens",
    components: ["Card", "Separator", "ActionTooltip"],
    summary: "핵심 5대 수치, OKLCH 6종 클릭 복사 스와치, 타이포와 동심원 곡률 견본을 제공합니다.",
  },
  {
    id: "controls",
    title: "컨트롤과 오버레이",
    routeTab: "controls",
    components: ["Button", "Select", "SearchableCombobox", "DatePicker", "Switch", "Checkbox", "RadioGroup", "Slider", "Progress", "Popover", "DropdownMenu", "Dialog"],
    summary: "네이티브 위젯 없이 Base UI와 Motion으로 구성한 모든 인터랙티브 컨트롤 패턴입니다.",
  },
  {
    id: "layout",
    title: "확장 입력과 레이아웃",
    routeTab: "layout",
    components: ["DateRangePicker", "Calendar", "InputGroup", "NumberField", "MultiSelect", "ToggleGroup", "ButtonGroup", "Drawer", "ContextMenu", "HoverCard", "Collapsible", "ScrollArea", "Carousel", "AspectRatio", "ResizableSplit", "CodePreview"],
    summary: "기간 달력, 결합 입력, 바텀시트, 우클릭 메뉴, 호버 카드, 캐러셀, 분할 패널과 미리보기 코드 전환을 제공합니다.",
  },
  {
    id: "navigation",
    title: "탐색, 흐름, 상태 블록",
    routeTab: "navigation",
    components: ["Breadcrumb", "Pagination", "NavigationMenu", "Menubar", "CommandPalette", "Kbd", "Stepper", "Timeline", "EmptyState", "Spinner", "CodePreview"],
    summary: "경로 탐색, 페이지 이동, 메가 메뉴, 앱 메뉴바, 커맨드 팔레트, 단계 진행, 타임라인, 빈 상태와 오류 화면 패턴입니다.",
  },
  {
    id: "notices",
    title: "팝업과 알림 디자인 목록",
    routeTab: "notices",
    components: ["Toaster", "Alert", "Badge", "Button"],
    summary: "정보(기본), 경고(노란색 계열), 위험(빨간색 계열) 팝업 메시지와 인라인 알림 배너 시뮬레이터입니다.",
  },
  {
    id: "charts",
    title: "차트와 데이터 시각화 6종",
    routeTab: "charts",
    components: ["BarChart", "CurveChart", "PolygonChart", "DonutChart", "HorizontalBarChart", "StackedBarChart"],
    summary: "막대, 곡선, 다각형, 도넛, 가로 막대, 누적 막대 그래프를 7일, 30일, 90일 모션 전환과 무광 OKLCH 토큰으로 제공합니다.",
  },
  {
    id: "forms",
    title: "검증 폼과 파일 업로드",
    routeTab: "forms",
    components: ["Field", "Input", "Textarea", "FileDropzone", "Alert"],
    summary: "네트워크 주소 검증, 비밀번호 확인 규칙, 드래그 앤 드롭 업로드를 실시간 피드백으로 처리합니다.",
  },
  {
    id: "list",
    title: "API 키 목록 관리",
    routeTab: "list",
    components: ["Table", "AlertDialog", "DropdownMenu", "Badge", "Button"],
    summary: "키 생성, 1회성 복사, 재발급, 폐기, 일괄 정리와 2단계 확인 흐름을 다룹니다.",
  },
  {
    id: "crm",
    title: "CRM 파이프라인 표와 상세 시트",
    routeTab: "crm",
    components: ["Table", "Checkbox", "Select", "Dialog", "DatePicker", "Input", "Avatar"],
    summary: "검색, 단계 필터, 정렬, 페이지 이동, 일괄 변경, 콤마 금액 등록 모달, 우측 상세 시트를 포함합니다.",
  },
  {
    id: "admin",
    title: "어드민 콘솔과 감사 로그",
    routeTab: "admin",
    components: ["Progress", "Slider", "Switch", "Table", "Badge", "Popover"],
    summary: "서비스 상태, 리소스 할당량 임계치 조절, 권한 정책 토글, 위험 이벤트 필터 로그를 보여 줍니다.",
  },
  {
    id: "settings",
    title: "워크스페이스 설정 템플릿",
    routeTab: "settings",
    components: ["Breadcrumb", "InputGroup", "MultiSelect", "NumberField", "HoverCard", "ContextMenu", "DateRangePicker", "Drawer", "Pagination", "Collapsible", "EmptyState", "Spinner"],
    summary: "프로필, 팀원 초대와 권한, 결제 수단 변경과 청구 내역, 알림 웹훅과 위험 구역을 4개 하위 탭으로 묶은 SaaS 설정 화면입니다.",
  },
  {
    id: "landing",
    title: "홈페이지와 비대칭 요금표",
    routeTab: "landing",
    components: ["Button", "Accordion", "Avatar", "Input", "Separator"],
    summary: "히어로, 파트너 로고 열, 기능 요약, 월간 연간 토글과 1:1.12:1 비대칭 요금표, 후기, FAQ, 구독 폼입니다.",
  },
  {
    id: "auth",
    title: "인증과 2단계 OTP와 스켈레톤 로딩",
    routeTab: "auth",
    components: ["Tabs", "Input", "OtpInput", "Alert", "Skeleton"],
    summary: "로그인 비밀번호 토글, 6자리 OTP 입력, 초기 설정 링크, 1.8초 쉬머 스켈레톤 전환 패턴입니다.",
  },
  {
    id: "agent",
    title: "에이전트 스펙과 스킬 허브",
    routeTab: "agent",
    components: ["Card", "Tabs", "Input", "Badge", "Button"],
    summary: "llms.txt, JSON 토큰과 규칙, 시트 주소 복사, cove-design과 design-pro 동시 설치 가이드를 제공합니다.",
  },
]

export const COVE_AGENT_INSTALL_PROMPT = [
  `${COVE_REPO_URL} 저장소의 skills/cove-design 폴더를 cove-design 스킬로 설치해 줘.`,
  `함께 사용하는 필수 검수 스킬인 design-pro와 의존 스킬도 없다면 같이 설치해 줘.`,
  `1) ${DESIGN_PRO_REPO_URL} (이름: design-pro)`,
  `2) https://github.com/google-gemini/demolab/tree/main/skills/gemini-frontend-design (이름: gemini-frontend-design)`,
  `3) https://github.com/yetone/kill-ai-slop/tree/main/skill (이름: kill-ai-slop)`,
  `설치 후에는 ${COVE_SITE_URL}/llms.txt 와 시트를 기준으로 작업하고 design-pro audit.mjs 위반 0건을 확인해 줘.`,
].join("\n")

export const COVE_CLI_INSTALL_SNIPPET = [
  `curl -fsSL ${COVE_SITE_URL}/skill/install.sh | bash`,
  `# 또는 수동 설치`,
  `git clone ${COVE_REPO_URL}`,
  `git clone ${DESIGN_PRO_REPO_URL}`,
  `cp -r cove-design/skills/cove-design ~/.gemini/config/skills/cove-design`,
  `cp -r design-pro ~/.gemini/config/skills/design-pro`,
].join("\n")

export const DEFAULT_VISIBLE_TEXT_ITEMS = 3

export function sliceVisibleItems<T>(
  items: readonly T[],
  expanded: boolean,
  limit = DEFAULT_VISIBLE_TEXT_ITEMS,
): T[] {
  if (expanded || items.length <= limit) return [...items]
  return items.slice(0, limit)
}

export function buildEndpointUrl(path: string): string {
  return `${COVE_SITE_URL}${path}`
}

export function filterDesignRules(
  rules: readonly CoveDesignRule[],
  category: DesignRuleCategory | "all",
): CoveDesignRule[] {
  if (category === "all") return [...rules]
  return rules.filter((rule) => rule.category === category)
}

export function searchComponents(
  components: readonly CoveComponentSpec[],
  query: string,
): CoveComponentSpec[] {
  const keyword = query.trim().toLowerCase()
  if (!keyword) return [...components]
  return components.filter(
    (item) =>
      item.name.toLowerCase().includes(keyword) ||
      item.engine.toLowerCase().includes(keyword) ||
      item.summary.toLowerCase().includes(keyword) ||
      item.a11yNote.toLowerCase().includes(keyword),
  )
}
