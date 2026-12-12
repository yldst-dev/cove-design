export type RadiusPresetId = "sharp" | "compact" | "balanced" | "soft" | "pill"

export type RadiusScaleValues = {
  sm: string
  md: string
  lg: string
  xl: string
  "2xl": string
  "3xl": string
  "4xl": string
  control: string
  track: string
}

export type RadiusPresetSpec = {
  id: RadiusPresetId
  label: string
  shortMetric: string
  summary: string
  recommendedFor: string
  values: RadiusScaleValues
}

export const DEFAULT_RADIUS_PRESET: RadiusPresetId = "pill"

export const RADIUS_PRESETS: readonly RadiusPresetSpec[] = [
  {
    id: "sharp",
    label: "직각",
    shortMetric: "0px",
    summary: "모든 모서리를 0px로 정렬하는 건축적 직선 구조입니다.",
    recommendedFor: "금융 트레이딩, 개발자 도구, 에디토리얼 브랜드",
    values: {
      sm: "0px",
      md: "0px",
      lg: "0px",
      xl: "0px",
      "2xl": "0px",
      "3xl": "0px",
      "4xl": "0px",
      control: "0px",
      track: "0px",
    },
  },
  {
    id: "compact",
    label: "단정",
    shortMetric: "4px",
    summary: "고밀도 정보와 표가 많은 업무 화면에 맞는 절제된 곡률입니다.",
    recommendedFor: "B2B 어드민 콘솔, ERP, 개발자 대시보드, 문서 포털",
    values: {
      sm: "3px",
      md: "4px",
      lg: "5px",
      xl: "6px",
      "2xl": "8px",
      "3xl": "10px",
      "4xl": "12px",
      control: "6px",
      track: "9px",
    },
  },
  {
    id: "balanced",
    label: "표준",
    shortMetric: "8px",
    summary: "카드 14px와 버튼 8px로 균형을 맞춘 범용 제품 스케일입니다.",
    recommendedFor: "범용 SaaS, CRM, 커머스 관리, 팀 협업 대시보드",
    values: {
      sm: "4px",
      md: "6px",
      lg: "7px",
      xl: "8px",
      "2xl": "10px",
      "3xl": "14px",
      "4xl": "18px",
      control: "8px",
      track: "12px",
    },
  },
  {
    id: "soft",
    label: "부드러움",
    shortMetric: "12px",
    summary: "완전 알약형 대신 12px 스퀘어클 버튼과 20px 카드를 씁니다.",
    recommendedFor: "모던 웹앱, 생산성 도구, 친근한 비즈니스 제품",
    values: {
      sm: "5px",
      md: "8px",
      lg: "9px",
      xl: "10px",
      "2xl": "14px",
      "3xl": "20px",
      "4xl": "24px",
      control: "12px",
      track: "16px",
    },
  },
  {
    id: "pill",
    label: "알약",
    shortMetric: "24px",
    summary: "24px 카드와 9999px 알약형 컨트롤로 구성한 Cove 기본 시그니처입니다.",
    recommendedFor: "소비자 핀테크, 브랜드 쇼케이스, 온보딩 중심 서비스",
    values: {
      sm: "6px",
      md: "8px",
      lg: "10px",
      xl: "12px",
      "2xl": "16px",
      "3xl": "24px",
      "4xl": "32px",
      control: "9999px",
      track: "26px",
    },
  },
]

export const RADIUS_PRESET_IDS: readonly RadiusPresetId[] = RADIUS_PRESETS.map((item) => item.id)

export function parseRadiusPreset(value: string | null | undefined): RadiusPresetId {
  if (value && RADIUS_PRESET_IDS.includes(value as RadiusPresetId)) {
    return value as RadiusPresetId
  }
  return DEFAULT_RADIUS_PRESET
}

export function getRadiusPreset(id: RadiusPresetId): RadiusPresetSpec {
  return RADIUS_PRESETS.find((item) => item.id === id) ?? RADIUS_PRESETS[RADIUS_PRESETS.length - 1]
}

export function buildRadiusCssSnippet(id: RadiusPresetId): string {
  const preset = getRadiusPreset(id)
  const v = preset.values
  return [
    `:root {`,
    `  --cove-radius-sm: ${v.sm};`,
    `  --cove-radius-md: ${v.md};`,
    `  --cove-radius-lg: ${v.lg};`,
    `  --cove-radius-xl: ${v.xl};`,
    `  --cove-radius-2xl: ${v["2xl"]};`,
    `  --cove-radius-3xl: ${v["3xl"]};`,
    `  --cove-radius-4xl: ${v["4xl"]};`,
    `  --cove-radius-control: ${v.control};`,
    `  --cove-radius-track: ${v.track};`,
    `}`,
  ].join("\n")
}
