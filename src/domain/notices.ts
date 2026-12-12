export type NoticeTone = "info" | "warning" | "danger"

export type NoticeSpecimen = {
  tone: NoticeTone
  label: string
  paletteLabel: string
  methodLabel: string
  title: string
  description: string
  alertTitle: string
  alertDescription: string
  whenToUse: string
  tokens: {
    surface: string
    foreground: string
    border: string
  }
}

export type NoticePreset = {
  id: string
  tone: NoticeTone
  title: string
  description?: string
}

export const NOTICE_SPECIMENS: readonly NoticeSpecimen[] = [
  {
    tone: "info",
    label: "정보성 메시지",
    paletteLabel: "기본 스타일 계열",
    methodLabel: "toast.info",
    title: "설정이 저장되었습니다",
    description: "변경된 환경 값이 현재 세션에 바로 반영되었습니다.",
    alertTitle: "안내 사항",
    alertDescription: "일반 상태 변경이나 작업 완료 소식은 기본 무광 표면으로 차분하게 전달합니다.",
    whenToUse: "일반 안내, 복사 완료, 저장 완료, 백그라운드 동기화처럼 추가 개입이 필요 없는 상태에 씁니다.",
    tokens: {
      surface: "--popover",
      foreground: "--popover-foreground",
      border: "--border",
    },
  },
  {
    tone: "warning",
    label: "경고성 메시지",
    paletteLabel: "노란색 계열",
    methodLabel: "toast.warning",
    title: "월간 API 한도 80% 도달",
    description: "트래픽이 계속 늘어나면 요청 제한이 걸릴 수 있습니다.",
    alertTitle: "주의가 필요한 상태",
    alertDescription: "한도 임박, 만료 예정, 미저장 변경처럼 사용자가 미리 확인해야 할 경고를 노란색 무광 톤으로 구분합니다.",
    whenToUse: "할당량 임박, 인증서 만료 임박, 저장하지 않은 변경 이탈처럼 주의가 필요한 상황에 씁니다.",
    tokens: {
      surface: "--warning-surface",
      foreground: "--warning-foreground",
      border: "--warning-stroke",
    },
  },
  {
    tone: "danger",
    label: "위험성 메시지",
    paletteLabel: "빨간색 계열",
    methodLabel: "toast.error",
    title: "위험 동작",
    description: "권한 확인에 실패했거나 되돌릴 수 없는 삭제 작업이 실행되었습니다.",
    alertTitle: "오류 또는 파괴적 작업",
    alertDescription: "요청 실패, 보안 차단, 영구 삭제처럼 즉시 조치가 필요한 위험 알림을 빨간색 무광 톤으로 강조합니다.",
    whenToUse: "요청 실패, 권한 거부, 키 폐기, 영구 삭제처럼 즉각 인지가 필요한 위험 상황에 씁니다.",
    tokens: {
      surface: "--danger-surface",
      foreground: "--danger-foreground",
      border: "--danger-stroke",
    },
  },
]

export const NOTICE_PRESETS: readonly NoticePreset[] = [
  {
    id: "info-saved",
    tone: "info",
    title: "설정이 저장되었습니다",
    description: "다음 요청부터 새 환경 값이 적용됩니다.",
  },
  {
    id: "warning-quota",
    tone: "warning",
    title: "API 월간 한도 80%에 도달했습니다",
    description: "임계값을 넘기 전에 요금제나 속도 제한을 점검해 주세요.",
  },
  {
    id: "danger-action",
    tone: "danger",
    title: "위험 동작",
    description: "되돌릴 수 없는 삭제나 권한 변경 작업이 실행되었습니다.",
  },
  {
    id: "info-sync",
    tone: "info",
    title: "최신 디자인 토큰을 불러왔습니다",
  },
  {
    id: "warning-unsaved",
    tone: "warning",
    title: "저장하지 않은 변경 사항이 남아 있습니다",
  },
  {
    id: "danger-auth",
    tone: "danger",
    title: "인증 토큰 검증에 실패했습니다",
    description: "만료된 키를 재발급한 뒤 다시 시도해 주세요.",
  },
]

export function filterNoticeSpecimens(
  specimens: readonly NoticeSpecimen[],
  tone: NoticeTone | "all",
): NoticeSpecimen[] {
  if (tone === "all") return [...specimens]
  return specimens.filter((item) => item.tone === tone)
}
