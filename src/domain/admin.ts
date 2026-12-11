export type AdminPeriod = "7d" | "30d" | "90d"

export type AdminMetricKey = "users" | "latency" | "uptime" | "revenue"

export type AdminMetric = {
  key: AdminMetricKey
  label: string
  value: string
  delta: string
  positive: boolean
}

export type AdminChartPoint = {
  label: string
  value: number
}

export type AdminQuota = {
  id: string
  label: string
  used: string
  limit: string
  percent: number
}

export type AdminAuditEntry = {
  id: string
  actor: string
  initials: string
  action: string
  target: string
  time: string
  danger?: boolean
}

export type AdminSnapshot = {
  metrics: readonly AdminMetric[]
  series: readonly AdminChartPoint[]
  quotas: readonly AdminQuota[]
}

export const ADMIN_SNAPSHOTS: Record<AdminPeriod, AdminSnapshot> = {
  "7d": {
    metrics: [
      { key: "users", label: "활성 세션", value: "1,284", delta: "+12.4%", positive: true },
      { key: "latency", label: "평균 응답", value: "42ms", delta: "-6ms", positive: true },
      { key: "uptime", label: "성공률", value: "99.94%", delta: "+0.03%", positive: true },
      { key: "revenue", label: "주간 청구", value: "₩8.4M", delta: "+9.1%", positive: true },
    ],
    series: [
      { label: "월", value: 64 },
      { label: "화", value: 78 },
      { label: "수", value: 72 },
      { label: "목", value: 91 },
      { label: "금", value: 86 },
      { label: "토", value: 52 },
      { label: "일", value: 68 },
    ],
    quotas: [
      { id: "cpu", label: "연산 사용량", used: "54%", limit: "100%", percent: 54 },
      { id: "storage", label: "스토리지", used: "168GB", limit: "250GB", percent: 67 },
      { id: "api", label: "API 한도", used: "820K", limit: "1M", percent: 82 },
    ],
  },
  "30d": {
    metrics: [
      { key: "users", label: "활성 세션", value: "4,920", delta: "+18.2%", positive: true },
      { key: "latency", label: "평균 응답", value: "47ms", delta: "-3ms", positive: true },
      { key: "uptime", label: "성공률", value: "99.91%", delta: "-0.02%", positive: false },
      { key: "revenue", label: "월간 청구", value: "₩34.2M", delta: "+14.8%", positive: true },
    ],
    series: [
      { label: "1주", value: 58 },
      { label: "2주", value: 69 },
      { label: "3주", value: 82 },
      { label: "4주", value: 94 },
      { label: "5주", value: 88 },
      { label: "6주", value: 76 },
      { label: "7주", value: 91 },
    ],
    quotas: [
      { id: "cpu", label: "연산 사용량", used: "61%", limit: "100%", percent: 61 },
      { id: "storage", label: "스토리지", used: "184GB", limit: "250GB", percent: 74 },
      { id: "api", label: "API 한도", used: "880K", limit: "1M", percent: 88 },
    ],
  },
  "90d": {
    metrics: [
      { key: "users", label: "활성 세션", value: "12,640", delta: "+31.5%", positive: true },
      { key: "latency", label: "평균 응답", value: "51ms", delta: "+2ms", positive: false },
      { key: "uptime", label: "성공률", value: "99.89%", delta: "+0.05%", positive: true },
      { key: "revenue", label: "분기 청구", value: "₩98.6M", delta: "+22.0%", positive: true },
    ],
    series: [
      { label: "10월 초", value: 46 },
      { label: "10월 말", value: 59 },
      { label: "11월 초", value: 67 },
      { label: "11월 중", value: 74 },
      { label: "11월 말", value: 83 },
      { label: "12월 초", value: 89 },
      { label: "12월 중", value: 96 },
    ],
    quotas: [
      { id: "cpu", label: "연산 사용량", used: "68%", limit: "100%", percent: 68 },
      { id: "storage", label: "스토리지", used: "205GB", limit: "250GB", percent: 82 },
      { id: "api", label: "API 한도", used: "910K", limit: "1M", percent: 91 },
    ],
  },
}

export const INITIAL_AUDIT_LOGS: readonly AdminAuditEntry[] = [
  {
    id: "log-1",
    actor: "김서연",
    initials: "서연",
    action: "역할 권한 변경",
    target: "billing-admin",
    time: "4분 전",
  },
  {
    id: "log-2",
    actor: "박도윤",
    initials: "도윤",
    action: "외부 웹훅 비활성화",
    target: "staging-hook",
    time: "22분 전",
    danger: true,
  },
  {
    id: "log-3",
    actor: "이하은",
    initials: "하은",
    action: "IP 허용 목록 갱신",
    target: "10.0.4.0/24",
    time: "1시간 전",
  },
]

export type AdminNotification = {
  id: string
  title: string
  time: string
  read: boolean
  danger?: boolean
}

export const INITIAL_NOTIFICATIONS: readonly AdminNotification[] = [
  {
    id: "noti-1",
    title: "API 월간 한도 80% 도달",
    time: "3분 전",
    read: false,
    danger: true,
  },
  {
    id: "noti-2",
    title: "아크 스튜디오 연간 정산 승인",
    time: "18분 전",
    read: false,
  },
  {
    id: "noti-3",
    title: "서울 리전 자동 백업 완료",
    time: "1시간 전",
    read: true,
  },
]

export function evaluateQuotaStatus(
  percent: number,
  threshold: number,
): "normal" | "warning" {
  return percent >= threshold ? "warning" : "normal"
}

export function filterAuditLogs(
  logs: readonly AdminAuditEntry[],
  onlyDanger: boolean,
): AdminAuditEntry[] {
  return onlyDanger ? logs.filter((entry) => entry.danger) : [...logs]
}
