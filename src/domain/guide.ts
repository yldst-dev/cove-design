export const COVE_BRAND_NAME = "Cove Design Guide"
export const COVE_SITE_URL = "https://cove.design.yldst.com"
export const COVE_REPO_URL = "https://github.com/yldst-dev/cove-design"
export const DESIGN_PRO_REPO_URL = "https://github.com/yldst-dev/design-pro"
export const COVE_VERSION = "1.5.0"

export type GuideTabId =
  | "tokens"
  | "controls"
  | "layout"
  | "navigation"
  | "notices"
  | "charts"
  | "forms"
  | "list"
  | "crm"
  | "admin"
  | "settings"
  | "landing"
  | "auth"
  | "agent"

export const GUIDE_TAB_IDS: readonly GuideTabId[] = [
  "tokens",
  "controls",
  "layout",
  "navigation",
  "notices",
  "charts",
  "forms",
  "list",
  "crm",
  "admin",
  "settings",
  "landing",
  "auth",
  "agent",
]

export function parseGuideTabId(value: string | null | undefined): GuideTabId {
  if (value && GUIDE_TAB_IDS.includes(value as GuideTabId)) {
    return value as GuideTabId
  }
  return "tokens"
}

export type TokenSwatch = {
  name: string
  token: string
  light: string
  dark: string
  previewClass: string
}

export type DesignSpecKey = "radius" | "border" | "touch" | "font" | "motion"

export type DesignSpecFact = {
  key: DesignSpecKey
  term: string
  metric: string
  detail: string
}

export const TOKEN_SWATCHES: readonly TokenSwatch[] = [
  {
    name: "바탕",
    token: "--background",
    light: "0.976 0.004 260",
    dark: "0.155 0.008 260",
    previewClass: "bg-background",
  },
  {
    name: "카드",
    token: "--card",
    light: "1 0 0",
    dark: "0.205 0.009 260",
    previewClass: "bg-card",
  },
  {
    name: "보조",
    token: "--secondary",
    light: "0.946 0.006 260",
    dark: "0.26 0.01 260",
    previewClass: "bg-secondary",
  },
  {
    name: "글자",
    token: "--muted-foreground",
    light: "0.49 0.014 260",
    dark: "0.735 0.01 260",
    previewClass: "bg-muted-foreground",
  },
  {
    name: "강조",
    token: "--primary",
    light: "0.195 0.014 260",
    dark: "0.945 0.005 260",
    previewClass: "bg-primary",
  },
  {
    name: "위험",
    token: "--destructive",
    light: "0.555 0.22 27",
    dark: "0.704 0.191 22",
    previewClass: "bg-destructive",
  },
]

export const DESIGN_SPEC_FACTS: readonly DesignSpecFact[] = [
  { key: "radius", term: "곡률", metric: "24/16/12", detail: "카드 내부 입력" },
  { key: "border", term: "경계", metric: "1px", detail: "그림자 없음" },
  { key: "touch", term: "터치", metric: "44px", detail: "버튼 입력 탭" },
  { key: "font", term: "글꼴", metric: "Pretendard", detail: "비례 숫자" },
  { key: "motion", term: "모션", metric: "0.18s", detail: "스프링 전환" },
]

export const INSTALL_SNIPPET = "npx shadcn@latest add button card tabs alert-dialog"
