# AGENTS.md

Cove Design Guide (`cove-design`) 저장소의 관리 기준과 커밋, 푸시, 릴리스, 배포 절차를 정의합니다.

- 라이브 사이트: `https://cove.design.yldst.com`
- 저장소: `https://github.com/yldst-dev/cove-design`
- 연계 감사 스킬: `https://github.com/yldst-dev/design-pro`

## 1. 아키텍처와 디렉터리 관리

이 프로젝트는 4계층 클린 아키텍처를 따르며, 계층 의존 방향은 `src/application/architecture.test.ts`로 자동 검증합니다.

| 경로 | 역할 | 허용 임포트 및 제약 |
| --- | --- | --- |
| `src/domain/` | 순수 타입, 검증, 포맷, 카탈로그, 규칙 원본 | 같은 `domain/` 내부만 참조. React·브라우저 API·상위 계층 임포트 금지. 상대 경로에 `.ts` 확장자 유지 |
| `src/application/` | 포트(`ports.ts`), 유스케이스 서비스, 아키텍처 테스트 | `domain/`, `application/`만 참조. React·`infrastructure/`·`presentation/` 임포트 금지. 상대 경로에 `.ts` 확장자 유지 |
| `src/infrastructure/` | 브라우저 저장소, 클립보드, Web Crypto 어댑터, DI 컨테이너 | `presentation/` 임포트 금지 |
| `src/presentation/` | 62종 UI 프리미티브(`components/ui/`), 모션 프리셋(`lib/motion.ts`), 14개 가이드 패널(`features/guide/`) | `src/App.tsx`에서 `TokensPanel` 외 패널은 `React.lazy`로 코드 스플리팅 유지 |
| `scripts/generate-agent-specs.mjs` | 에이전트 스펙 및 스킬 시트 단일 생성기 | `src/domain/*`, `src/index.css`, `src/presentation/lib/motion.ts`, `skills/cove-design/SKILL.md`를 읽어 `public/*`와 `skills/cove-design/references/*` 생성 |
| `scripts/post-release.mjs` | 릴리스 후 자동 배포·검증·스킬 동기화 실행기 | `npm run release:sync`로 호출. Cloudflare Workers 배포, 라이브 엔드포인트 버전·CORS 검증(`--verify-only` 지원), 전역 `cove-design` 스킬 동기화를 일괄 실행 |
| `.github/workflows/deploy.yml` | GitHub 릴리스 자동 배포 워크플로 | GitHub Release 발행(`release.published`) 또는 수동 실행(`workflow_dispatch`) 시 린트·테스트·빌드·Cloudflare Workers 배포·라이브 검증 자동 실행 |
| `skills/cove-design/` | 배포용 `cove-design` Agent Skill | `SKILL.md`와 `scripts/install.sh`만 직접 편집. `references/*.md`는 생성 결과물이므로 수동 수정 금지 |
| `public/` | 정적 에이전트 엔드포인트(`llms.txt`, JSON 3종, `sheets/*.md`, `skill/*`, `_headers`) | 생성 결과물이므로 수동 수정 금지. 반드시 원본 수정 후 `npm run generate:specs` 실행 |

### 코드 작성 원칙
- 설명용 주석, 구역 주석, 주석 처리된 코드, UI 및 문서 내 이모지를 넣지 않습니다.
- 요청되지 않은 의존성 추가나 `package.json` 패키지 버전 임의 변경을 하지 않습니다.
- `tsconfig.app.json`은 `erasableSyntaxOnly`, `verbatimModuleSyntax`, `noUnusedLocals`, `noUnusedParameters`가 활성화되어 있습니다.
- 코드, 문서, 테스트, 예제 데이터에 개인 이름, 개인 이메일, 로컬 홈 절대 경로, API 키, OAuth 토큰, 클라우드 계정 ID 같은 민감 정보를 절대 포함하지 않습니다.

## 2. 디자인 시스템 및 UI 불변 규칙

UI를 추가하거나 수정할 때는 `cove-design` 시트와 `design-pro` 기준을 함께 따릅니다.

1. **100% 무그림자 무광 표면:** `shadow-*`, `drop-shadow`, `box-shadow`, `backdrop-blur`, 장식 그라데이션을 금지합니다. 명도 대비와 `1px` 실선 경계로만 계층을 나눕니다.
2. **OKLCH 라이트·다크 토큰:** 기본 중립 팔레트(Hue 260)와 시맨틱 알림 토큰(`--warning-surface/foreground/stroke`, `--danger-surface/foreground/stroke`)을 `src/index.css` 변수로만 참조합니다.
3. **선택형 동심원 곡률과 44px 터치 컨트롤:** 곡률은 5종 프리셋(`sharp` 0px, `compact` 4px, `balanced` 8px, `soft` 12px, `pill` 24px 기본)을 `data-radius`와 `--cove-radius-*` 변수로 조절합니다. 클릭 가능한 컨트롤(버튼·탭·토글·칩)은 `rounded-control`과 `min-h-11`(44px), 세그먼트 외곽 트랙은 `rounded-track`을 사용하고 카드 안에 테두리 카드를 중첩하지 않습니다.
4. **타이포그래피와 카피:** `Pretendard Variable`과 `word-break: keep-all`을 사용합니다. 코드 블록 외 고정폭 글꼴, JSX `tracking-*`, 중간점 구분자, 장식 영문 키커, 표 외 `tabular-nums`, 번역투·전문어를 배제하고 `.metric-figure` 비례 숫자와 일상 한국어를 사용합니다.
5. **브라우저 기본 위젯 금지:** HTML `title` 툴팁, 기본 `<select>`, `<input type="date">`, `window.alert`/`confirm`을 노출하지 않고 `src/presentation/components/ui/`의 `@base-ui/react` 래퍼를 사용합니다.
6. **주요 구현 함정 방지:**
   - `ComboboxPrimitive.Empty`: `role="status"` 요소는 DOM에 유지하고 여백은 내부 `<span>`에만 부여해 목록 상단 빈칸을 `0px`로 유지합니다.
   - `OTPField.Root`: `id`와 `<FieldLabel htmlFor={id}>`를 명시적으로 연결합니다.
   - Tailwind v4 오버레이·우측 시트: `transition-[translate]`와 `transition-[opacity,scale]`을 사용하고, 시트 닫힘 전환 중 마지막 콘텐츠를 유지한 뒤 `onOpenChangeComplete(false)`에서 비웁니다.
   - Sonner `richColors`: 커스텀 테두리 변수명을 Sonner 내부 변수(`--warning-border`)와 겹치지 않게(`--warning-stroke`, `--danger-stroke`) 유지하고, `toast` 클래스에 `border-border`를 강제하지 않습니다.
   - 막대 그래프 모션: 기간 전환 시 인덱스 안정 키(`key={index}`)와 고정 높이 트랙(`h-32`), `requestAnimationFrame` 진입 게이트, `chartBarSpring`을 사용해 둥근 모서리 왜곡 없이 상승·모핑합니다.

## 3. 기능 및 스펙 변경 시 동기화 절차

토큰, 컴포넌트, 규칙, 화면 패턴이 바뀌면 아래 순서로 원본을 함께 갱신합니다.

1. `src/index.css`, `src/presentation/lib/motion.ts`, `src/domain/*`, `src/presentation/*` 구현 및 수정
2. `src/domain/agent-spec.ts` 갱신 (`COVE_SEMANTIC_TOKENS`, `COVE_DESIGN_RULES`, `COVE_COMPONENT_CATALOG`, `COVE_PATTERN_BLUEPRINTS`, 엔드포인트 요약 건수)
3. `scripts/generate-agent-specs.mjs` 갱신 (`RULE_AUTOMATION_DETAILS`, `designTokensJson.motion`, 주제별 시트 설명)
4. `skills/cove-design/SKILL.md` 및 `README.md` 갱신 (버전, 규칙 수, 패턴 수, 핵심 지침)
5. `src/domain/domain.test.ts`에 신규 도메인 로직 및 카탈로그·규칙 개수 검증 테스트 추가
6. `npm run generate:specs` 또는 `npm run build` 실행으로 `public/*`와 `skills/cove-design/references/*` 자동 동기화

## 4. 커밋 전 필수 검증 게이트

모든 변경은 커밋 전에 아래 검사를 빠짐없이 통과해야 합니다.

```bash
node ~/.gemini/config/skills/design-pro/scripts/audit.mjs src
npm run lint
npm test
npm run build
```

- `design-pro` 감사: `PASS: 0 strict violations detected.` 확인
- `oxlint`: 경고 0건, 오류 0건 확인
- `npm test`: 모든 도메인·애플리케이션·클린 아키텍처 의존성 테스트 통과 확인
- `npm run build`: 스펙 생성, TypeScript 타입 검사(`tsc -b`), Vite 번들 빌드 오류 없음 확인
- UI·레이아웃·모션 변경 시: 로컬 개발 서버(`npm run dev`)에서 데스크톱(`1440x900`)과 모바일(`390x844`), 라이트·다크 모드로 콘솔 오류 0건과 가로 넘침 `0px` 확인
- 공개 저장소 유출 점검: `git diff`와 신규 파일에 개인 정보, 로컬 홈 절대 경로, 비밀키가 없는지 확인

## 5. 버전 상향, 커밋, 푸시, 릴리스 절차

**필수 자동 연계 규칙:** 사용자가 "커밋·푸시·릴리스"를 요청하면 "배포"나 "스킬 동기화"를 별도로 언급하지 않더라도 중단하거나 되묻지 말고, 커밋·태그·푸시·GitHub Release 생성 직후 반드시 `npm run release:sync`까지 연속 실행해 Cloudflare Workers 배포, 라이브 검증, 전역 `cove-design` 스킬 동기화를 한 번에 완료합니다.

### SemVer 기준
- `PATCH` (`v1.3.1`): 버그 수정, 오타·접근성·스타일 미세 보정
- `MINOR` (`v1.4.0`): 새 컴포넌트, 새 가이드 패널, 새 토큰·규칙·모션 패턴 추가
- `MAJOR` (`v2.0.0`): 기존 토큰명·아키텍처·컴포넌트 계약의 하위 호환 변경

### 버전 동기화 대상 (3곳 일치 필수)
1. `package.json`의 `"version"`
2. `src/domain/guide.ts`의 `COVE_VERSION`
3. `skills/cove-design/SKILL.md`의 `metadata.version`

버전을 올린 뒤 반드시 `npm run build`를 실행해 `public/*`와 `skills/cove-design/references/*`에 새 버전을 반영합니다.

### 커밋, GitHub 릴리스, 자동 배포 및 스킬 동기화 명령
- 커밋 메시지는 Conventional Commits(`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`) 영문 형식을 사용합니다.
- 커밋 메시지와 릴리스 노트에 생성 도구명, 모델명, `Co-Authored-By` 줄을 넣지 않습니다.
- 릴리스 노트에 백틱 코드가 포함되므로 `gh release create`에는 반드시 단일 따옴표 heredoc(`--notes-file - <<'EOF'`)을 사용해 셸 치환을 막습니다.
- 브랜치는 `main`을 기준으로 하며, 릴리스 시 annotated 태그(`vX.Y.Z`), GitHub Release, `npm run release:sync`(배포·라이브 검증·전역 스킬 동기화)를 순서대로 끝까지 실행합니다.

```bash
git status -sb
git add -A
git commit -m "feat: <concise change summary> for vX.Y.Z"
git tag -a vX.Y.Z -m "Release Cove Design Guide vX.Y.Z"
git push origin main
git push origin vX.Y.Z
gh release create vX.Y.Z --title "Cove Design Guide vX.Y.Z" --notes-file - <<'EOF'
<release highlights>
EOF
npm run release:sync
```

## 6. Cloudflare Workers 배포 및 라이브 검증

배포 설정 원본은 `wrangler.jsonc`이며, 정적 자산(`dist/`)을 SPA 모드와 커스텀 도메인 `cove.design.yldst.com`으로 호스팅합니다.

### 사전 점검 및 배포
- **원격 자동 배포 (GitHub Actions):** `.github/workflows/deploy.yml`이 GitHub Release 발행(`release.published`) 시 자동으로 린트·테스트·빌드·Cloudflare Workers 배포·라이브 검증(`node scripts/post-release.mjs --verify-only`)을 수행합니다. 저장소 시크릿에 `CLOUDFLARE_API_TOKEN`과 `CLOUDFLARE_ACCOUNT_ID`가 등록되어 있어야 합니다.
- **로컬 릴리스 연계:** 일반 로컬 릴리스에서는 `npm run release:sync`(`scripts/post-release.mjs`)가 배포, 라이브 엔드포인트 검증, 전역 `cove-design` 스킬 동기화를 자동으로 순서대로 수행합니다. 개별 진단이나 수동 배포가 필요할 때 아래 명령을 사용합니다.

```bash
npx wrangler whoami
npx wrangler deploy --dry-run
npm run deploy
```

- `npm run deploy`는 `npm run build && npx wrangler deploy`를 순서대로 실행합니다.
- `public/_headers`가 `dist/_headers`로 복사되어 `/llms.txt`, `/llms-full.txt`, `/*.json`, `/sheets/*`, `/skill/*`에 `Access-Control-Allow-Origin: *`과 UTF-8 `Content-Type`을 적용합니다.

### 배포 후 라이브 검증
```bash
node -e 'Promise.all(["/llms.txt", "/design-tokens.json", "/design-rules.json", "/components-catalog.json", "/skill/SKILL.md"].map(async p => {
  const r = await fetch("https://cove.design.yldst.com" + p, { cache: "no-store" });
  return { path: p, status: r.status, contentType: r.headers.get("content-type"), cors: r.headers.get("access-control-allow-origin") };
})).then(console.log)'
```

- 모든 경로가 `HTTP 200`과 `access-control-allow-origin: *`를 반환하는지 확인합니다.
- `/design-tokens.json`과 `/design-rules.json`의 `version`이 방금 릴리스한 버전(`X.Y.Z`)과 일치하는지 확인합니다.
- 만약 비브라우저 요청이 `HTTP 403` (`cf-mitigated: challenge`)을 반환하면 상위 도메인 영역의 Cloudflare 보안 규칙에서 `cove.design.yldst.com` 조회(`GET`, `HEAD`, `OPTIONS`) 건너뛰기 규칙이 유지되고 있는지 점검합니다.

## 7. 전역 `cove-design` 스킬 동기화

GitHub 릴리스와 배포가 끝나면 로컬 전역 스킬도 최신 버전으로 맞춥니다.

```bash
npx skills add yldst-dev/cove-design --skill cove-design -g -y
```

설치 후 `~/.agents/skills/cove-design/SKILL.md`의 `metadata.version`이 새 릴리스 버전과 일치하는지 확인합니다.
