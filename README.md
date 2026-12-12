# Cove Design Guide

**Cove Design Guide**는 그림자 없는 OKLCH 무광 표면, 선택형 동심원 곡률 5종(`sharp` 0px / `compact` 4px / `balanced` 8px / `soft` 12px / `pill` 24px), 44px 이상 도톰한 터치 컨트롤, `Pretendard Variable` 비례 숫자 타이포그래피, `@base-ui/react` 프리미티브, `motion/react` 스프링 전환, 4계층 클린 아키텍처를 하나의 라이브 가이드와 AI 에이전트용 스펙으로 통합한 웹 디자인 시스템입니다.

- 라이브 사이트: [https://cove.design.yldst.com](https://cove.design.yldst.com)
- 에이전트 진입 인덱스: [https://cove.design.yldst.com/llms.txt](https://cove.design.yldst.com/llms.txt)
- 단일 파일 전체 스펙: [https://cove.design.yldst.com/llms-full.txt](https://cove.design.yldst.com/llms-full.txt)
- 연계 자동 검수 스킬: [https://github.com/yldst-dev/design-pro](https://github.com/yldst-dev/design-pro)

## AI 에이전트용 엔드포인트

모든 스펙 문서는 CORS가 열린 정적 자산으로 제공되며 에이전트가 직접 내려받아 활용할 수 있습니다.

| 경로 | 형식 | 용도 |
| --- | --- | --- |
| `/llms.txt` | Markdown | 전체 인덱스, 설치 명령, 빠른 실행 순서 |
| `/llms-full.txt` | Markdown | 토큰·규칙·컴포넌트·패턴·아키텍처 단일 통합 문서 |
| `/design-tokens.json` | JSON | 라이트·다크 OKLCH 28개 변수, 선택형 곡률 5종 프리셋, 타이포, 모션 수치 |
| `/design-rules.json` | JSON | `design-pro` 14개 엄격 규칙과 Cove 시스템 기준 10개 |
| `/components-catalog.json` | JSON | 62종 UI 프리미티브와 14개 페이지 패턴 카탈로그 |
| `/sheets/tokens.md` | Markdown | OKLCH 팔레트와 CSS 변수 시트 |
| `/sheets/rules.md` | Markdown | 크래프트 규칙과 완료 게이트 시트 |
| `/sheets/components.md` | Markdown | Base UI 래퍼와 접근성 주의사항 시트 |
| `/sheets/patterns.md` | Markdown | CRM·어드민·홈페이지·인증 화면 패턴 시트 |
| `/sheets/motion.md` | Markdown | Motion 스프링과 CSS 쉬머 로딩 시트 |
| `/sheets/architecture.md` | Markdown | 4계층 클린 아키텍처와 의존성 검증 시트 |
| `/skill/SKILL.md` | Markdown | `cove-design` 스킬 본문 |

## Agent Skill 설치 (`cove-design` + `design-pro`)

`cove-design` 스킬은 자동 검수 게이트를 제공하는 [`design-pro`](https://github.com/yldst-dev/design-pro) 스킬과 함께 설치해 사용하는 것을 권장합니다.

### 1. 한 줄 설치 (권장)

`cove-design`, `design-pro`, `gemini-frontend-design`, `kill-ai-slop` 4개 스킬을 한 번에 설치합니다.

```bash
curl -fsSL https://cove.design.yldst.com/skill/install.sh | bash
```

다른 경로에 설치하려면 첫 번째 인자로 디렉터리를 넘깁니다.

```bash
curl -fsSL https://cove.design.yldst.com/skill/install.sh | bash -s -- ~/.agents/skills
```

### 2. 에이전트에 바로 요청

```text
https://github.com/yldst-dev/cove-design 저장소의 skills/cove-design 폴더를 cove-design 스킬로 설치해 줘.
함께 사용하는 필수 검수 스킬인 design-pro와 의존 스킬도 없다면 같이 설치해 줘.
1) https://github.com/yldst-dev/design-pro (이름: design-pro)
2) https://github.com/google-gemini/demolab/tree/main/skills/gemini-frontend-design (이름: gemini-frontend-design)
3) https://github.com/yetone/kill-ai-slop/tree/main/skill (이름: kill-ai-slop)
```

## 프로젝트 구조

```text
src/
  domain/          순수 타입·검증·포맷·에이전트 스펙 정의
  application/     포트 인터페이스, 유스케이스 서비스, 아키텍처 의존성 테스트
  infrastructure/  브라우저 저장소·클립보드·Web Crypto 어댑터
  presentation/    62종 Base UI·Motion 프리미티브, Motion 유틸, 14개 가이드 패널
scripts/
  generate-agent-specs.mjs   단일 소스에서 public/ 스펙과 스킬 시트 생성
skills/
  cove-design/     배포용 Agent Skill과 시트 모음 및 설치 스크립트
```

## 개발 및 배포 명령

```bash
npm install
npm run dev
npm run generate:specs
npm run lint
npm test
npm run build
npm run deploy
npm run release:sync
```

## 라이선스

MIT License. 자세한 내용은 [LICENSE](./LICENSE)를 참고하십시오.
