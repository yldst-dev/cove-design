# Cove Design Guide: Components & Accessibility Sheet

Live JSON: https://cove.design.yldst.com/components-catalog.json

## 1. Component Inventory (30 Primitives)

| Component | Engine | Category | File | Summary | Accessibility Rule |
| --- | --- | --- | --- | --- | --- |
| `Accordion` | Base UI | layout | `src/presentation/components/ui/accordion.tsx` | 자주 묻는 질문과 접이식 상세 영역 | 키보드 화살표 이동과 aria-expanded 자동 관리 |
| `Alert` | Cove | feedback | `src/presentation/components/ui/alert.tsx` | 정보(기본), 경고(노란색), 위험(빨간색) 3종 인라인 알림 배너 | role alert로 중요 경고 즉시 전달 |
| `AlertDialog` | Base UI | overlay | `src/presentation/components/ui/alert-dialog.tsx` | 삭제와 폐기 전 2단계 확인 모달 | 포커스 트랩과 ESC 닫기, 그림자 없는 1px 경계 |
| `Avatar` | Base UI | data | `src/presentation/components/ui/avatar.tsx` | 사용자 이니셜과 프로필 원형 배지 | 이미지 로드 실패 시 이니셜 폴백 유지 |
| `Badge` | Cove | data | `src/presentation/components/ui/badge.tsx` | 둥근 사각 8px 상태 라벨 | 비클릭 상태에 알약형 대신 rounded-md 적용 |
| `Button` | Base UI | input | `src/presentation/components/ui/button.tsx` | 44px 알약형 기본, 외곽선, 보조, 고스트, 위험 버튼 | focus-visible 단일 포커스 링 유지 |
| `Card` | Cove | layout | `src/presentation/components/ui/card.tsx` | 24px 곡률과 1px 테두리의 최상위 무광 컨테이너 | 카드 중첩 금지, CardTitle text-xl 기준 |
| `Checkbox` | Base UI | input | `src/presentation/components/ui/checkbox.tsx` | 일괄 선택과 동의용 커스텀 체크박스 | indeterminate 부분 선택 상태 지원 |
| `SearchableCombobox` | Base UI | input | `src/presentation/components/ui/combobox.tsx` | 실시간 검색과 필터가 가능한 커스텀 드롭다운 | Empty 패딩을 내부 span에 배치해 상단 빈칸 0px 유지 |
| `DatePicker` | Base UI | input | `src/presentation/components/ui/date-picker.tsx` | 한국어 월 달력 팝오버 날짜 선택기 | 브라우저 기본 date input 대체, 42일 고정 그리드 |
| `Dialog` | Base UI | overlay | `src/presentation/components/ui/dialog.tsx` | 중앙 모달과 우측 전체 슬라이드 시트 공용 대화상자 | variant center와 300ms 우측 슬라이드 sheet 지원, 닫힘 전환 동안 콘텐츠 유지 |
| `DropdownMenu` | Base UI | overlay | `src/presentation/components/ui/dropdown-menu.tsx` | 행별 작업과 컨텍스트 메뉴 | 키보드 상하 탐색과 위험 항목 구분선 제공 |
| `Field` | Cove | input | `src/presentation/components/ui/field.tsx` | 라벨, 입력창, 도움말, 오류 문구 조합 레이아웃 | data-invalid 상태와 FieldError 연계 |
| `FileDropzone` | Cove | input | `src/presentation/components/ui/file-dropzone.tsx` | 드래그 앤 드롭과 파일 크기 검증 업로더 | 키보드 Enter/Space 파일 선택 지원 |
| `Input` | Cove | input | `src/presentation/components/ui/input.tsx` | 44px 높이와 12px 곡률의 표준 텍스트 입력창 | aria-invalid 시 위험 경계색 자동 전환 |
| `Label` | Cove | input | `src/presentation/components/ui/label.tsx` | 폼 입력 연결용 접근성 라벨 | htmlFor로 입력 컨트롤과 1대1 연결 |
| `OtpInput` | Base UI | input | `src/presentation/components/ui/otp-input.tsx` | 6자리 2단계 인증 숫자 코드 입력기 | 루트 id와 FieldLabel htmlFor 연결 필수 |
| `Popover` | Base UI | overlay | `src/presentation/components/ui/popover.tsx` | 클릭으로 열리는 경량 부가 정보 패널 | 무그림자 1px 경계와 외부 클릭 닫기 |
| `Progress` | Base UI | feedback | `src/presentation/components/ui/progress.tsx` | 할당량과 진행률 막대 표시기 | aria-valuenow와 최대값 자동 노출 |
| `RadioGroup` | Base UI | input | `src/presentation/components/ui/radio-group.tsx` | 단일 선택 라디오 옵션 그룹 | 화살표 키로 옵션 간 즉시 이동 |
| `Select` | Base UI | input | `src/presentation/components/ui/select.tsx` | 네이티브 select를 대체하는 커스텀 선택 박스 | 키보드 탐색과 선택 체크 표시 포함 |
| `Separator` | Base UI | layout | `src/presentation/components/ui/separator.tsx` | 섹션 구분용 1px 가로 세로 실선 | 장식용 구분선 역할 분리 |
| `Skeleton` | Cove | feedback | `src/presentation/components/ui/skeleton.tsx` | 부드러운 CSS 그라데이션 쉬머 로딩 블록 | prefers-reduced-motion 시 애니메이션 자동 정지 |
| `Slider` | Base UI | input | `src/presentation/components/ui/slider.tsx` | 임계치와 비율 조절 범위 슬라이더 | 키보드 좌우 증감과 포커스 링 대응 |
| `Toaster` | Sonner | feedback | `src/presentation/components/ui/sonner.tsx` | 정보(기본), 경고(노란색), 위험(빨간색) 의미 색상 토스트 알림 | richColors와 OKLCH 시맨틱 토큰 연동, 그림자 없는 1px 경계 |
| `Switch` | Base UI | input | `src/presentation/components/ui/switch.tsx` | 즉시 적용 설정용 토글 스위치 | aria-checked와 키보드 Space 전환 |
| `Table` | Cove | data | `src/presentation/components/ui/table.tsx` | CRM과 감사 로그용 반응형 데이터 표 | 수평 스크롤 래퍼와 정렬 버튼 지원 |
| `Tabs` | Base UI | layout | `src/presentation/components/ui/tabs.tsx` | 가로 세로 전환과 Motion 공유 알약 탭 | 높이 고정 없이 min-h-11 이상 유지 |
| `Textarea` | Cove | input | `src/presentation/components/ui/textarea.tsx` | 여러 줄 메모와 설명 입력창 | 12px 곡률과 포커스 링 일관 적용 |
| `ActionTooltip` | Base UI | overlay | `src/presentation/components/ui/tooltip.tsx` | 브라우저 기본 title을 대체하는 React 툴팁 | 호버와 키보드 포커스 모두에서 표시 |

## 2. Critical Implementation Patterns

### Zero Native Browser Widgets
- Never put `title="..."` on interactive icons or buttons; wrap with `ActionTooltip`.
- Replace native `<select>` with `Select` or `SearchableCombobox`.
- Replace native `<input type="date">` with `DatePicker`.
- Replace `window.alert` / `window.confirm` with `AlertDialog` or `ConfirmAction`.

### Base UI Combobox Empty-State Fix
`@base-ui/react/combobox` keeps `ComboboxPrimitive.Empty` (`role="status"`) mounted in the DOM when items exist and only omits its children. Never place padding directly on `ComboboxPrimitive.Empty` and never hide it with `display: none`. Place padding on an inner `<span>`:

```tsx
<ComboboxPrimitive.Empty>
  <span className="block px-3 py-5 text-center text-sm text-muted-foreground">
    {emptyText}
  </span>
</ComboboxPrimitive.Empty>
```

### Base UI OTP Input Label Binding
`@base-ui/react/otp-field` requires a real `<label htmlFor={id}>` paired with `OTPField.Root id={id}` instead of `aria-label` on slot 0.

### Comma-Formatted Currency Input
Format numeric currency strings live via `formatAmountInput` (stripping non-digits and formatting with `Intl.NumberFormat("ko-KR")`) and parse back to `number` on submit via `parseAmountInput`.

### Right Slide-Over Sheet Motion & Close Content Retention
In Tailwind CSS v4, `translate-x-*` and `scale-*` write to standalone CSS `translate` and `scale` properties rather than `transform`. Using `transition-[opacity,transform]` silently breaks slide and scale transitions.
- Animate `DialogContent variant="sheet"` with `translate-x-0 transition-[translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[translate]` and full off-screen edge travel `data-starting-style:translate-x-[calc(100%+1.5rem)] data-ending-style:translate-x-[calc(100%+1.5rem)]`, paired with a 300ms backdrop opacity fade.
- Animate centered dialogs, selects, comboboxes, popovers, dropdowns, and tooltips with `scale-100 transition-[opacity,scale] ease-[cubic-bezier(0.22,1,0.36,1)]`.
- Keep the last selected item rendered during the closing transition (`const displayed = active ?? rendered`) and clear `rendered` inside Base UI's `onOpenChangeComplete={(open) => { if (!open) setRendered(null) }}` so the sheet never collapses blank before sliding out.
