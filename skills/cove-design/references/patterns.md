# Cove Design Guide: Page Pattern Blueprints

## 1. 토큰과 표면 (Tab: `tokens`)
- **Summary:** 핵심 5대 수치, OKLCH 6종 클릭 복사 스와치, 타이포와 동심원 곡률 견본을 제공합니다.
- **Composed primitives:** `Card`, `Separator`, `ActionTooltip`

## 2. 컨트롤과 오버레이 (Tab: `controls`)
- **Summary:** 네이티브 위젯 없이 Base UI와 Motion으로 구성한 모든 인터랙티브 컨트롤 패턴입니다.
- **Composed primitives:** `Button`, `Select`, `SearchableCombobox`, `DatePicker`, `Switch`, `Checkbox`, `RadioGroup`, `Slider`, `Progress`, `Popover`, `DropdownMenu`, `Dialog`

## 3. 확장 입력과 레이아웃 (Tab: `layout`)
- **Summary:** 기간 달력, 결합 입력, 바텀시트, 우클릭 메뉴, 호버 카드, 캐러셀, 분할 패널과 미리보기 코드 전환을 제공합니다.
- **Composed primitives:** `DateRangePicker`, `Calendar`, `InputGroup`, `NumberField`, `MultiSelect`, `ToggleGroup`, `ButtonGroup`, `Drawer`, `ContextMenu`, `HoverCard`, `Collapsible`, `ScrollArea`, `Carousel`, `AspectRatio`, `ResizableSplit`, `CodePreview`

## 4. 탐색, 흐름, 상태 블록 (Tab: `navigation`)
- **Summary:** 경로 탐색, 페이지 이동, 메가 메뉴, 앱 메뉴바, 커맨드 팔레트, 단계 진행, 타임라인, 빈 상태와 오류 화면 패턴입니다.
- **Composed primitives:** `Breadcrumb`, `Pagination`, `NavigationMenu`, `Menubar`, `CommandPalette`, `Kbd`, `Stepper`, `Timeline`, `EmptyState`, `Spinner`, `CodePreview`

## 5. 팝업과 알림 디자인 목록 (Tab: `notices`)
- **Summary:** 정보(기본), 경고(노란색 계열), 위험(빨간색 계열) 팝업 메시지와 인라인 알림 배너 시뮬레이터입니다.
- **Composed primitives:** `Toaster`, `Alert`, `Badge`, `Button`

## 6. 차트와 데이터 시각화 6종 (Tab: `charts`)
- **Summary:** 막대, 곡선, 다각형, 도넛, 가로 막대, 누적 막대 그래프를 7일, 30일, 90일 모션 전환과 무광 OKLCH 토큰으로 제공합니다.
- **Composed primitives:** `BarChart`, `CurveChart`, `PolygonChart`, `DonutChart`, `HorizontalBarChart`, `StackedBarChart`

## 7. 검증 폼과 파일 업로드 (Tab: `forms`)
- **Summary:** 네트워크 주소 검증, 비밀번호 확인 규칙, 드래그 앤 드롭 업로드를 실시간 피드백으로 처리합니다.
- **Composed primitives:** `Field`, `Input`, `Textarea`, `FileDropzone`, `Alert`

## 8. API 키 목록 관리 (Tab: `list`)
- **Summary:** 키 생성, 1회성 복사, 재발급, 폐기, 일괄 정리와 2단계 확인 흐름을 다룹니다.
- **Composed primitives:** `Table`, `AlertDialog`, `DropdownMenu`, `Badge`, `Button`

## 9. CRM 파이프라인 표와 상세 시트 (Tab: `crm`)
- **Summary:** 검색, 단계 필터, 정렬, 페이지 이동, 일괄 변경, 콤마 금액 등록 모달, 우측 상세 시트를 포함합니다.
- **Composed primitives:** `Table`, `Checkbox`, `Select`, `Dialog`, `DatePicker`, `Input`, `Avatar`

## 10. 어드민 콘솔과 감사 로그 (Tab: `admin`)
- **Summary:** 서비스 상태, 리소스 할당량 임계치 조절, 권한 정책 토글, 위험 이벤트 필터 로그를 보여 줍니다.
- **Composed primitives:** `Progress`, `Slider`, `Switch`, `Table`, `Badge`, `Popover`

## 11. 워크스페이스 설정 템플릿 (Tab: `settings`)
- **Summary:** 프로필, 팀원 초대와 권한, 결제 수단 변경과 청구 내역, 알림 웹훅과 위험 구역을 4개 하위 탭으로 묶은 SaaS 설정 화면입니다.
- **Composed primitives:** `Breadcrumb`, `InputGroup`, `MultiSelect`, `NumberField`, `HoverCard`, `ContextMenu`, `DateRangePicker`, `Drawer`, `Pagination`, `Collapsible`, `EmptyState`, `Spinner`

## 12. 홈페이지와 비대칭 요금표 (Tab: `landing`)
- **Summary:** 히어로, 파트너 로고 열, 기능 요약, 월간 연간 토글과 1:1.12:1 비대칭 요금표, 후기, FAQ, 구독 폼입니다.
- **Composed primitives:** `Button`, `Accordion`, `Avatar`, `Input`, `Separator`

## 13. 인증과 2단계 OTP와 스켈레톤 로딩 (Tab: `auth`)
- **Summary:** 로그인 비밀번호 토글, 6자리 OTP 입력, 초기 설정 링크, 1.8초 쉬머 스켈레톤 전환 패턴입니다.
- **Composed primitives:** `Tabs`, `Input`, `OtpInput`, `Alert`, `Skeleton`

## 14. 에이전트 스펙과 스킬 허브 (Tab: `agent`)
- **Summary:** llms.txt, JSON 토큰과 규칙, 시트 주소 복사, cove-design과 design-pro 동시 설치 가이드를 제공합니다.
- **Composed primitives:** `Card`, `Tabs`, `Input`, `Badge`, `Button`

## Key Layout Decisions
- **Responsive Navigation:** Desktop (`>= 768px`) uses a sticky vertical sidebar (`w-44`); mobile uses a balanced `grid-cols-3` pill dock with shared `layoutId` spring indicator.
- **Global Quick Jump (`Cmd/Ctrl + K`):** Single modal dialog filtering navigation tabs and light/dark/system theme switches.
- **CRM Pipeline Pattern:** Combines search input, stage filter pills, sortable columns, bulk checkbox selection, pagination, comma-formatted creation modal (`Dialog`), and right slide-over detail drawer (`Dialog variant="sheet"`).
- **Admin Console Pattern:** Combines service health rows, interactive quota threshold `Slider` + `Progress`, policy `Switch` list, and anomaly-filterable audit log `Table`.
- **Landing Pricing Pattern:** Uses an asymmetric `md:grid-cols-[1fr_1.12fr_1fr]` grid highlighting the recommended plan with `border-primary bg-card` instead of drop shadows.
- **Code Splitting:** Lazy-load secondary panels with `React.lazy` + `<Suspense fallback={<PanelFallback />}>`.
