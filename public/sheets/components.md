# Cove Design Guide: Components & Accessibility Sheet

Live JSON: https://cove.design.yldst.com/components-catalog.json

## 1. Component Inventory (62 Primitives)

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
| `BarChart` | Motion | data | `src/presentation/components/ui/charts.tsx` | 기간별 수치 증감을 비교하는 무광 세로 막대 그래프 | 막대별 버튼 포커스 링과 ActionTooltip 수치 안내 제공 |
| `CurveChart` | Motion | data | `src/presentation/components/ui/charts.tsx` | 단조 큐빅 베지어 곡선과 단색 면 채움 추이 그래프 | 세로 기준선, 열별 키보드 탐색 버튼, 범례 포함 |
| `PolygonChart` | Motion | data | `src/presentation/components/ui/charts.tsx` | 6축 방사형 동심 다각형 비교 그래프 | SVG role img와 축별 점수 선택 버튼 제공 |
| `DonutChart` | Motion | data | `src/presentation/components/ui/charts.tsx` | 원형 고리 스윕과 중앙 비율 요약 도넛 그래프 | 항목별 44px 범례 버튼 포커스 시 해당 조각 강조 |
| `HorizontalBarChart` | Motion | data | `src/presentation/components/ui/charts.tsx` | 긴 한국어 라벨 순위와 점유율용 가로 막대 그래프 | 행 전체 44px 포커스 버튼과 비례 숫자 표시 |
| `StackedBarChart` | Motion | data | `src/presentation/components/ui/charts.tsx` | 총량과 세부 구성 비율을 동시에 비교하는 누적 막대 그래프 | 열별 총합 및 세부 구성 ActionTooltip과 범례 제공 |
| `AspectRatio` | Cove | layout | `src/presentation/components/ui/aspect-ratio.tsx` | 16:9, 4:3, 1:1 고정 비율 미디어 및 카드 프레임 | CSS aspect-ratio 기반으로 레이아웃 밀림 방지 |
| `Breadcrumb` | Cove | layout | `src/presentation/components/ui/breadcrumb.tsx` | 계층 경로 표시와 중간 축약 드롭다운 탐색 | nav aria-label과 현재 페이지 aria-current page 지원 |
| `ButtonGroup` | Cove | input | `src/presentation/components/ui/button-group.tsx` | 연관 작업을 1px 구분선으로 묶는 분할 버튼 그룹 | role group과 버튼별 44px 터치 높이 유지 |
| `Calendar` | Cove | input | `src/presentation/components/ui/calendar.tsx` | 단일 날짜와 기간 범위를 선택하는 인라인 한국어 달력 | 42일 고정 그리드와 aria-pressed 선택 표시 |
| `DateRangePicker` | Base UI | input | `src/presentation/components/ui/calendar.tsx` | 최근 7일, 30일, 이번 달 프리셋을 포함한 기간 선택기 | Popover 기반 키보드 포커스와 범위 자동 정규화 |
| `Carousel` | Motion | layout | `src/presentation/components/ui/carousel.tsx` | 좌우 슬라이드 전환과 진행 인디케이터 캐러셀 | aria-roledescription carousel과 44px 이전 다음 버튼 |
| `CodePreview` | Motion | layout | `src/presentation/components/code-preview.tsx` | 미리보기와 복붙용 코드를 전환하는 가이드 블록 | 공유 알약 전환과 원클릭 코드 복사 버튼 제공 |
| `Collapsible` | Base UI | layout | `src/presentation/components/ui/collapsible.tsx` | 고급 옵션과 부가 설명을 단독으로 접고 펼치는 패널 | aria-expanded 자동 관리와 부드러운 높이 전환 |
| `CommandPalette` | Base UI | overlay | `src/presentation/components/ui/command.tsx` | 그룹 검색과 화살표 키 실행을 지원하는 커맨드 팔레트 | ArrowUp, ArrowDown, Enter 탐색과 Kbd 단축키 표기 |
| `ContextMenu` | Base UI | overlay | `src/presentation/components/ui/context-menu.tsx` | 표 행과 카드에서 마우스 오른쪽 클릭으로 여는 메뉴 | 무그림자 1px 경계와 위험 항목 전용 색상 분리 |
| `Drawer` | Base UI | overlay | `src/presentation/components/ui/drawer.tsx` | 모바일과 데스크톱 친화 하단 바텀시트 오버레이 | translate-y 300ms 슬라이드와 포커스 트랩, 드래그 핸들 |
| `EmptyState` | Cove | feedback | `src/presentation/components/ui/empty.tsx` | 데이터 없음, 권한 없음 403, 404, 연결 오류 표준 블록 | 15px 안내 문장과 복구 행동 버튼 1~2개 제공 |
| `HoverCard` | Base UI | overlay | `src/presentation/components/ui/hover-card.tsx` | 호버와 포커스 시 사용자와 항목 요약을 띄우는 미리보기 | PreviewCard 기반으로 키보드 포커스에서도 동일 표시 |
| `InputGroup` | Cove | input | `src/presentation/components/ui/input-group.tsx` | 접두 기호와 접미 단위를 결합하는 44px 입력 그룹 | focus-within 단일 포커스 링으로 일체감 유지 |
| `Kbd` | Cove | data | `src/presentation/components/ui/kbd.tsx` | Pretendard 비례 숫자로 표기하는 단축키 키캡 | 고정폭 글꼴 없이 시맨틱 kbd 요소 사용 |
| `Menubar` | Base UI | overlay | `src/presentation/components/ui/menubar.tsx` | 파일, 편집, 보기 같은 데스크톱 상단 앱 메뉴바 | 화살표 좌우 이동과 단축키 Kbd 조합 지원 |
| `MultiSelect` | Base UI | input | `src/presentation/components/ui/multi-select.tsx` | 실시간 검색과 선택 칩 삭제가 가능한 복수 선택기 | role option aria-selected와 칩별 해제 라벨 제공 |
| `NavigationMenu` | Base UI | overlay | `src/presentation/components/ui/navigation-menu.tsx` | 사이트 상단 메가 메뉴와 설명 링크 드롭다운 | Base UI NavigationMenu 포지셔너와 키보드 이동 |
| `NumberField` | Base UI | input | `src/presentation/components/ui/number-field.tsx` | 좌석 수와 수량을 증감하는 버튼 결합 숫자 입력기 | 최소 최대 범위 제어와 증감 버튼 개별 aria-label |
| `Pagination` | Cove | layout | `src/presentation/components/ui/pagination.tsx` | 생략 기호 자동 계산을 지원하는 표준 페이지 이동 바 | aria-current page와 44px 원형 페이지 버튼 |
| `ResizableSplit` | Cove | layout | `src/presentation/components/ui/resizable.tsx` | 드래그와 키보드 방향키로 비율을 조절하는 2단 분할 | role separator와 aria-valuenow 및 좌우 화살표 조절 |
| `ScrollArea` | Base UI | layout | `src/presentation/components/ui/scroll-area.tsx` | OS 기본 스크롤바를 대체하는 무광 커스텀 스크롤 영역 | 키보드 포커스 스크롤과 overscroll-contain 유지 |
| `Spinner` | Cove | feedback | `src/presentation/components/ui/spinner.tsx` | 소형, 기본, 대형 크기와 버튼 내장용 회전 스피너 | role status와 sr-only 불러오는 중 안내 제공 |
| `Stepper` | Cove | layout | `src/presentation/components/ui/stepper.tsx` | 온보딩과 결제 절차를 안내하는 다단계 진행 표시기 | aria-current step과 완료 단계 체크 아이콘 제공 |
| `Timeline` | Cove | data | `src/presentation/components/ui/timeline.tsx` | 배포와 보안 이벤트를 시간순으로 쌓는 활동 타임라인 | 정보, 경고, 위험 의미 색상 노드와 15px 설명 문장 |
| `ToggleGroup` | Base UI | input | `src/presentation/components/ui/toggle-group.tsx` | 단일 보기 전환과 다중 서식 선택용 토글 버튼 그룹 | data-pressed 상태와 단일 다중 모드 모두 지원 |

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
