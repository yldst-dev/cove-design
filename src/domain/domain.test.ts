import assert from "node:assert/strict"
import test from "node:test"

import { INITIAL_AUDIT_LOGS, evaluateQuotaStatus, filterAuditLogs } from "./admin.ts"
import {
  AGENT_ENDPOINTS,
  COVE_COMPONENT_CATALOG,
  COVE_DESIGN_RULES,
  COVE_PATTERN_BLUEPRINTS,
  DEFAULT_VISIBLE_TEXT_ITEMS,
  buildEndpointUrl,
  filterDesignRules,
  searchComponents,
  sliceVisibleItems,
} from "./agent-spec.ts"
import {
  INITIAL_API_KEYS,
  createApiKeyEntry,
  partitionApiKeys,
  purgeRevokedApiKeys,
  removeApiKeyEntry,
  revokeApiKeyEntry,
  rotateApiKeyEntry,
} from "./api-key.ts"
import {
  buildMonthGrid,
  buildPresetDateRange,
  formatKoreanDate,
  formatKoreanDateRange,
  isDateInRange,
  normalizeDateRange,
  parseIsoDate,
  selectRangeDate,
  shiftMonth,
} from "./calendar.ts"
import {
  CHART_SNAPSHOTS,
  buildClosedPolygonPath,
  buildRadarRingPaths,
  buildSmoothAreaPath,
  buildSmoothCurvePath,
  computeDonutSegments,
  computeRadarVertices,
  computeStackedColumns,
  mapSeriesToPoints,
} from "./charts.ts"
import { evaluatePasswordChange, validateLoginPassword } from "./credentials.ts"
import {
  INITIAL_CRM_ACCOUNTS,
  createCrmAccount,
  filterAndSortAccounts,
  formatAmountInput,
  formatKRW,
  paginateItems,
  parseAmountInput,
  removeAccountsByIds,
  updateAccountFollowUp,
  updateAccountsStage,
} from "./crm.ts"
import { formatDate } from "./date-format.ts"
import { formatFileSize } from "./files.ts"
import { parseGuideTabId } from "./guide.ts"
import { PRICING_TIERS, formatTierPrice, isValidEmail } from "./landing.ts"
import { NOTICE_PRESETS, NOTICE_SPECIMENS, filterNoticeSpecimens } from "./notices.ts"
import {
  apiBaseURL,
  isExternalListen,
  isLoopbackListen,
  isWildcardHost,
  parseListenAddress,
} from "./network-address.ts"
import {
  DEFAULT_RADIUS_PRESET,
  RADIUS_PRESETS,
  buildRadiusCssSnippet,
  getRadiusPreset,
  parseRadiusPreset,
} from "./radius.ts"
import { nextColorSchemeMode, parseColorSchemeMode, resolveColorScheme } from "./theme.ts"
import {
  buildPaginationRange,
  clampSplitRatio,
  filterCommandGroups,
  stepCarouselIndex,
  toggleSelection,
} from "./ui-kit.ts"

test("network address parsing handles IPv4, IPv6, bracketed IPv6, and hostnames", () => {
  assert.deepEqual(parseListenAddress("127.0.0.1:8080"), { host: "127.0.0.1", port: "8080" })
  assert.deepEqual(parseListenAddress("[::1]:8080"), { host: "::1", port: "8080" })
  assert.deepEqual(parseListenAddress("::1"), { host: "::1", port: "" })
  assert.deepEqual(parseListenAddress("::"), { host: "::", port: "" })

  assert.equal(isLoopbackListen("127.0.0.1:8080"), true)
  assert.equal(isLoopbackListen("localhost:8080"), true)
  assert.equal(isLoopbackListen("[::1]:8080"), true)
  assert.equal(isLoopbackListen("::1"), true)
  assert.equal(isLoopbackListen("0.0.0.0:8080"), false)
  assert.equal(isLoopbackListen("[::]:8080"), false)
  assert.equal(isLoopbackListen("::"), false)

  assert.equal(isWildcardHost("0.0.0.0:8080"), true)
  assert.equal(isWildcardHost("[::]:8080"), true)
  assert.equal(isWildcardHost("::"), true)
  assert.equal(isWildcardHost("127.0.0.1:8080"), false)

  assert.equal(isExternalListen("0.0.0.0:8080"), true)
  assert.equal(isExternalListen("127.0.0.1:8080"), false)
  assert.equal(isExternalListen("   "), false)
})

test("apiBaseURL normalizes wildcard and IPv6 addresses", () => {
  assert.equal(apiBaseURL("127.0.0.1:8080"), "http://127.0.0.1:8080/v1")
  assert.equal(apiBaseURL("0.0.0.0:8080"), "http://서버-주소:8080/v1")
  assert.equal(apiBaseURL("[::1]:8080"), "http://[::1]:8080/v1")
  assert.equal(apiBaseURL("::1"), "http://[::1]/v1")
  assert.equal(apiBaseURL("localhost"), "http://localhost/v1")
})

test("formatDate returns fallback for empty or invalid values", () => {
  assert.equal(formatDate(undefined), "없음")
  assert.equal(formatDate("not-a-date"), "not-a-date")
  assert.notEqual(formatDate("2026-12-12T01:50:00+09:00"), "없음")
})

test("color scheme parsing, resolution, and cycling work deterministically", () => {
  assert.equal(parseColorSchemeMode("light"), "light")
  assert.equal(parseColorSchemeMode("dark"), "dark")
  assert.equal(parseColorSchemeMode("invalid"), "system")
  assert.equal(parseColorSchemeMode(null), "system")

  assert.equal(resolveColorScheme("system", true), "dark")
  assert.equal(resolveColorScheme("system", false), "light")
  assert.equal(resolveColorScheme("light", true), "light")
  assert.equal(resolveColorScheme("dark", false), "dark")

  assert.equal(nextColorSchemeMode("system"), "light")
  assert.equal(nextColorSchemeMode("light"), "dark")
  assert.equal(nextColorSchemeMode("dark"), "system")
})

test("guide tab parser falls back to tokens on unknown values", () => {
  assert.equal(parseGuideTabId("list"), "list")
  assert.equal(parseGuideTabId("crm"), "crm")
  assert.equal(parseGuideTabId("admin"), "admin")
  assert.equal(parseGuideTabId("landing"), "landing")
  assert.equal(parseGuideTabId("notices"), "notices")
  assert.equal(parseGuideTabId("charts"), "charts")
  assert.equal(parseGuideTabId("layout"), "layout")
  assert.equal(parseGuideTabId("navigation"), "navigation")
  assert.equal(parseGuideTabId("settings"), "settings")
  assert.equal(parseGuideTabId("agent"), "agent")
  assert.equal(parseGuideTabId("unknown"), "tokens")
  assert.equal(parseGuideTabId(null), "tokens")
})

test("crm filtering, sorting, pagination, and bulk updates work cleanly", () => {
  const won = filterAndSortAccounts(INITIAL_CRM_ACCOUNTS, {
    query: "",
    stage: "won",
    sortBy: "amount",
    sortDir: "desc",
  })
  assert.equal(won.length, 2)
  assert.equal(won[0].amount >= won[1].amount, true)

  const searched = filterAndSortAccounts(INITIAL_CRM_ACCOUNTS, {
    query: "노바",
    stage: "all",
    sortBy: "amount",
    sortDir: "desc",
  })
  assert.equal(searched.length, 1)
  assert.equal(searched[0].company, "노바 물류")

  const page1 = paginateItems(INITIAL_CRM_ACCOUNTS, 1, 4)
  assert.equal(page1.items.length, 4)
  assert.equal(page1.totalPages, 2)
  assert.equal(paginateItems(INITIAL_CRM_ACCOUNTS, 99, 4).page, 2)

  const updated = updateAccountsStage(INITIAL_CRM_ACCOUNTS, ["crm-4"], "won")
  assert.equal(updated.find((a) => a.id === "crm-4")?.probability, 100)

  const removed = removeAccountsByIds(INITIAL_CRM_ACCOUNTS, ["crm-6"])
  assert.equal(removed.length, INITIAL_CRM_ACCOUNTS.length - 1)
  assert.equal(formatKRW(14800000), "₩14,800,000")
  assert.equal(formatAmountInput("12000000"), "12,000,000")
  assert.equal(formatAmountInput("12,340원"), "12,340")
  assert.equal(formatAmountInput(""), "")
  assert.equal(parseAmountInput("12,000,000"), 12000000)
})

test("admin quota thresholds and landing pricing helpers compute accurate outputs", () => {
  assert.equal(evaluateQuotaStatus(82, 80), "warning")
  assert.equal(evaluateQuotaStatus(54, 80), "normal")
  assert.equal(filterAuditLogs(INITIAL_AUDIT_LOGS, true).length, 1)
  assert.equal(formatTierPrice(PRICING_TIERS[1], "monthly"), "₩29,000")
  assert.equal(formatTierPrice(PRICING_TIERS[1], "yearly"), "₩23,000")
  assert.equal(isValidEmail("ops@studio.example"), true)
  assert.equal(isValidEmail("invalid-email"), false)
})

test("calendar grid, file sizing, and crm creation rules behave accurately", () => {
  const grid = buildMonthGrid(2026, 11)
  assert.equal(grid.length, 42)
  assert.equal(grid.filter((d) => d.inCurrentMonth).length, 31)
  assert.deepEqual(shiftMonth(2026, 11, 1), { year: 2027, monthIndex: 0 })
  assert.deepEqual(parseIsoDate("2026-12-12"), { year: 2026, monthIndex: 11, day: 12 })
  assert.equal(parseIsoDate("2026-02-31"), null)
  assert.equal(formatKoreanDate("2026-12-12"), "2026. 12. 12.")

  assert.equal(formatFileSize(512), "512B")
  assert.equal(formatFileSize(2048), "2.0KB")
  assert.equal(formatFileSize(1572864), "1.5MB")

  const created = createCrmAccount(INITIAL_CRM_ACCOUNTS, {
    id: "crm-new",
    company: "루멘 웍스",
    owner: "송하준",
    email: "ops@lumen.example",
    stage: "lead",
    amount: 8500000,
    followUpDate: "2026-12-24",
    nowIso: "2026-12-12T04:50:00.000Z",
  })
  assert.equal(created[0].initials, "하준")
  const rescheduled = updateAccountFollowUp(created, "crm-new", "2026-12-30")
  assert.equal(rescheduled[0].followUpDate, "2026-12-30")
})

test("password validation requires minimum length and matching confirmation", () => {
  assert.deepEqual(evaluatePasswordChange("12345678", ""), {
    tooShort: false,
    mismatch: false,
    canSubmit: false,
  })
  assert.deepEqual(evaluatePasswordChange("1234", "1234"), {
    tooShort: true,
    mismatch: false,
    canSubmit: false,
  })
  assert.deepEqual(evaluatePasswordChange("12345678", "12345679"), {
    tooShort: false,
    mismatch: true,
    canSubmit: false,
  })
  assert.deepEqual(evaluatePasswordChange("12345678", "12345678"), {
    tooShort: false,
    mismatch: false,
    canSubmit: true,
  })

  assert.notEqual(validateLoginPassword("short"), null)
  assert.equal(validateLoginPassword("12345678"), null)
})

test("api key domain operations create, rotate, revoke, remove, and purge immutably", () => {
  const created = createApiKeyEntry(INITIAL_API_KEYS, {
    id: "key-new",
    name: "  deploy-bot  ",
    tokenHex: "abcdef0123456789abcdef01",
    createdAt: "2026-12-12T02:00:00.000Z",
  })
  assert.equal(created.keys.length, INITIAL_API_KEYS.length + 1)
  assert.equal(created.keys[0].name, "deploy-bot")
  assert.equal(created.revealed.prefix, "cove_live_abcd")
  assert.equal(created.revealed.secret, "cove_live_abcdef0123456789abcdef01")

  const rotated = rotateApiKeyEntry(created.keys, "key-new", "999988887777666655554444")
  assert.ok(rotated)
  assert.equal(rotated.keys[0].prefix, "cove_live_9999")
  assert.equal(rotated.revealed.secret, "cove_live_999988887777666655554444")

  assert.equal(rotateApiKeyEntry(created.keys, "key-3", "11112222"), null)

  const revoked = revokeApiKeyEntry(rotated.keys, "key-new", "2026-12-12T03:00:00.000Z")
  const groups = partitionApiKeys(revoked)
  assert.equal(groups.active.length, 2)
  assert.equal(groups.revoked.length, 2)

  const removed = removeApiKeyEntry(revoked, "key-new")
  assert.equal(removed.length, 3)

  const purged = purgeRevokedApiKeys(revoked)
  assert.equal(purged.removedCount, 2)
  assert.equal(purged.keys.length, 2)
})

test("agent spec catalog, rule filtering, and component search return accurate results", () => {
  assert.equal(AGENT_ENDPOINTS.length, 12)
  assert.equal(buildEndpointUrl("/llms.txt"), "https://cove.design.yldst.com/llms.txt")
  assert.equal(COVE_DESIGN_RULES.length, 24)
  assert.ok(COVE_DESIGN_RULES.some((r) => r.id === "sheet-slide-transition"))
  assert.ok(COVE_DESIGN_RULES.some((r) => r.id === "chart-bar-motion"))
  assert.ok(COVE_DESIGN_RULES.some((r) => r.id === "semantic-notice-tones"))
  assert.ok(COVE_DESIGN_RULES.some((r) => r.id === "readable-prose-density"))
  assert.equal(COVE_COMPONENT_CATALOG.length, 62)
  assert.equal(COVE_PATTERN_BLUEPRINTS.length, 14)
  assert.ok(COVE_COMPONENT_CATALOG.some((c) => c.name === "CurveChart"))
  assert.ok(COVE_COMPONENT_CATALOG.some((c) => c.name === "PolygonChart"))
  assert.ok(COVE_COMPONENT_CATALOG.some((c) => c.name === "DonutChart"))
  assert.ok(COVE_COMPONENT_CATALOG.some((c) => c.name === "DateRangePicker"))
  assert.ok(COVE_COMPONENT_CATALOG.some((c) => c.name === "Drawer"))
  assert.ok(COVE_COMPONENT_CATALOG.some((c) => c.name === "CommandPalette"))

  assert.equal(DEFAULT_VISIBLE_TEXT_ITEMS, 3)
  assert.equal(sliceVisibleItems(AGENT_ENDPOINTS, false).length, 3)
  assert.equal(sliceVisibleItems(AGENT_ENDPOINTS, true).length, AGENT_ENDPOINTS.length)
  assert.deepEqual(sliceVisibleItems(["a", "b"], false), ["a", "b"])

  assert.equal(filterDesignRules(COVE_DESIGN_RULES, "all").length, COVE_DESIGN_RULES.length)
  assert.ok(filterDesignRules(COVE_DESIGN_RULES, "surface").every((r) => r.category === "surface"))

  const comboboxHits = searchComponents(COVE_COMPONENT_CATALOG, "combobox")
  assert.equal(comboboxHits.length, 1)
  assert.equal(comboboxHits[0].name, "SearchableCombobox")
  assert.equal(searchComponents(COVE_COMPONENT_CATALOG, "존재하지않는컴포넌트").length, 0)
})

test("notice specimens and presets cover info, warning, and danger tones accurately", () => {
  assert.equal(NOTICE_SPECIMENS.length, 3)
  assert.equal(filterNoticeSpecimens(NOTICE_SPECIMENS, "all").length, 3)
  assert.equal(filterNoticeSpecimens(NOTICE_SPECIMENS, "warning")[0].tokens.surface, "--warning-surface")
  assert.equal(filterNoticeSpecimens(NOTICE_SPECIMENS, "danger")[0].tokens.surface, "--danger-surface")
  assert.equal(filterNoticeSpecimens(NOTICE_SPECIMENS, "info")[0].tokens.surface, "--popover")
  assert.equal(NOTICE_PRESETS.filter((p) => p.tone === "warning").length, 2)
  assert.equal(NOTICE_PRESETS.filter((p) => p.tone === "danger").length, 2)
})

test("chart geometry helpers compute monotone curves, radar polygons, donuts, and stacked bars", () => {
  const points = mapSeriesToPoints([0, 50, 100, 120], 100, {
    left: 0,
    right: 300,
    top: 10,
    bottom: 110,
  })
  assert.deepEqual(points, [
    { x: 0, y: 110 },
    { x: 100, y: 60 },
    { x: 200, y: 10 },
    { x: 300, y: 10 },
  ])

  const curvePath = buildSmoothCurvePath(points)
  assert.ok(curvePath.startsWith("M 0 110 C "))
  assert.equal(curvePath.split(" C ").length, 4)
  assert.equal(curvePath.includes("NaN"), false)

  const areaPath = buildSmoothAreaPath(points, 110)
  assert.ok(areaPath.endsWith("L 300 110 L 0 110 Z"))

  const radarVertices = computeRadarVertices([100, 50, 50, 100, 50, 50], 100, {
    cx: 160,
    cy: 130,
    radius: 80,
  })
  assert.equal(radarVertices.length, 6)
  assert.equal(radarVertices[0].x, 160)
  assert.equal(radarVertices[0].y, 50)
  assert.equal(radarVertices[3].x, 160)
  assert.equal(radarVertices[3].y, 210)
  assert.ok(buildClosedPolygonPath(radarVertices).endsWith(" Z"))
  assert.equal(buildRadarRingPaths(6, [25, 50, 75, 100], { cx: 160, cy: 130, radius: 80 }).length, 4)

  const donut = computeDonutSegments(CHART_SNAPSHOTS["7d"].donut.items, 64)
  assert.equal(donut.total, 100)
  assert.equal(donut.segments.length, 4)
  assert.equal(donut.segments.reduce((sum, s) => sum + s.percent, 0), 100)
  assert.ok(donut.segments.every((s) => s.dashLength > 0))

  const stacked = computeStackedColumns(CHART_SNAPSHOTS["7d"].stacked.columns)
  assert.equal(stacked.columns.length, 6)
  assert.equal(stacked.maxTotal, 96)
  const friday = stacked.columns[4]
  assert.equal(friday.total, 96)
  const fridayHeightSum = friday.segments.reduce((sum, seg) => sum + seg.heightPercent, 0)
  assert.ok(Math.abs(fridayHeightSum - 100) < 0.05)

  assert.equal(CHART_SNAPSHOTS["30d"].curve.series[0].values.length, 7)
  assert.equal(CHART_SNAPSHOTS["90d"].polygon.axes.length, 6)
})

test("date range, pagination, split ratio, multi-select, carousel, and command helpers work cleanly", () => {
  assert.deepEqual(normalizeDateRange({ from: "2026-12-20", to: "2026-12-10" }), {
    from: "2026-12-10",
    to: "2026-12-20",
  })
  const firstClick = selectRangeDate({ from: "", to: "" }, "2026-12-10")
  assert.deepEqual(firstClick, { from: "2026-12-10", to: "" })
  const secondClick = selectRangeDate(firstClick, "2026-12-05")
  assert.deepEqual(secondClick, { from: "2026-12-05", to: "2026-12-10" })
  assert.equal(isDateInRange("2026-12-07", secondClick), true)
  assert.equal(isDateInRange("2026-12-12", secondClick), false)
  assert.equal(formatKoreanDateRange(secondClick), "2026. 12. 5. ~ 2026. 12. 10.")
  assert.deepEqual(buildPresetDateRange("2026-12-12", "7d"), {
    from: "2026-12-06",
    to: "2026-12-12",
  })
  assert.deepEqual(buildPresetDateRange("2026-12-12", "month"), {
    from: "2026-12-01",
    to: "2026-12-12",
  })

  assert.deepEqual(buildPaginationRange(1, 5), [1, 2, 3, 4, 5])
  assert.deepEqual(buildPaginationRange(6, 12), [1, "ellipsis", 5, 6, 7, "ellipsis", 12])
  assert.deepEqual(buildPaginationRange(1, 12), [1, 2, "ellipsis", 12])

  assert.equal(clampSplitRatio(10), 25)
  assert.equal(clampSplitRatio(90), 75)
  assert.equal(clampSplitRatio(48.24), 48.2)

  assert.deepEqual(toggleSelection(["a", "b"], "c"), ["a", "b", "c"])
  assert.deepEqual(toggleSelection(["a", "b"], "a"), ["b"])

  assert.equal(stepCarouselIndex(0, -1, 3), 2)
  assert.equal(stepCarouselIndex(2, 1, 3), 0)

  const groups = [
    {
      heading: "작업",
      items: [
        { id: "1", label: "새 API 키 발급", hint: "프로덕션" },
        { id: "2", label: "다크 모드 전환" },
      ],
    },
  ]
  const filtered = filterCommandGroups(groups, "프로덕션")
  assert.equal(filtered.length, 1)
  assert.equal(filtered[0].items.length, 1)
  assert.equal(filtered[0].items[0].id, "1")
  assert.equal(filterCommandGroups(groups, "없는검색어").length, 0)
})

test("radius presets parse safely and generate concentric CSS snippets", () => {
  assert.equal(DEFAULT_RADIUS_PRESET, "pill")
  assert.equal(RADIUS_PRESETS.length, 5)
  assert.equal(parseRadiusPreset("sharp"), "sharp")
  assert.equal(parseRadiusPreset("compact"), "compact")
  assert.equal(parseRadiusPreset("balanced"), "balanced")
  assert.equal(parseRadiusPreset("soft"), "soft")
  assert.equal(parseRadiusPreset("pill"), "pill")
  assert.equal(parseRadiusPreset("invalid"), "pill")
  assert.equal(parseRadiusPreset(null), "pill")

  assert.equal(getRadiusPreset("sharp").values["3xl"], "0px")
  assert.equal(getRadiusPreset("balanced").values.control, "8px")
  assert.equal(getRadiusPreset("soft").values.control, "12px")
  assert.equal(getRadiusPreset("pill").values.control, "9999px")
  assert.equal(getRadiusPreset("pill").values.track, "26px")

  const balancedCss = buildRadiusCssSnippet("balanced")
  assert.ok(balancedCss.includes("--cove-radius-3xl: 14px;"))
  assert.ok(balancedCss.includes("--cove-radius-control: 8px;"))
  assert.ok(balancedCss.includes("--cove-radius-track: 12px;"))
})
