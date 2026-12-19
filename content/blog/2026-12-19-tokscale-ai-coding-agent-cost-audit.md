---
title: 'tokscale: AI 코딩 에이전트 비용을 터미널 한 줄로 감사하기'
slug: tokscale-ai-coding-agent-cost-audit
date: '2026-12-19'
category: AI Tools
tags:
  - tokscale
  - AI 코딩 에이전트
  - Claude Code
  - Codex
  - OpenCode
  - 비용 추적
  - CLI
  - 오픈소스
  - Rust
  - CI
description: >-
  Claude Code, Codex, OpenCode 등 여러 AI 코딩 에이전트를 함께 쓸 때 월 비용을 통합 파악하기 어렵다는 문제를
  해결하는 오픈소스 CLI 도구 tokscale의 설치 방법, 핵심 기능, 도입 조건을 정리합니다.
cover: /images/posts/daily-2026-12-19/commons-159311380.webp
published: true
automated: true
sources:
  - 'https://github.com/harryzhanghk123/daily-open-source-2026-12-02'
  - 'https://en.wikipedia.org/wiki/OpenH264'
  - 'https://en.wikipedia.org/wiki/OpenSUSE'
  - 'https://github.com/harryzhanghk123/daily-open-source-2026-12-07'
  - 'https://github.com/harryzhanghk123/daily-open-source-2026-12-03'
  - 'https://en.wikipedia.org/wiki/Gitea'
  - 'https://github.com/harryzhanghk123/daily-open-source-2026-12-01'
  - 'https://github.com/harryzhanghk123/daily-open-source-2026-12-09'
  - 'https://github.com/harryzhanghk123/daily-open-source-2026-12-18'
  - 'https://github.com/harryzhanghk123/daily-open-source-2026-12-08'
  - 'https://ai.miraheze.org/wiki/DataFlow'
  - 'https://en.wikipedia.org/wiki/Apertus_(LLM)'
  - 'https://aclanthology.org/2025.naacl-demo.1.pdf'
  - >-
    https://resources.rework.com/tools/ai-data-infra/best-ai-data-pipeline-tools-2026
  - >-
    https://www.context.dev/blog/best-ai-data-pipeline-tools-for-llm-pipelines-2026
  - 'https://en.wikipedia.org/wiki/LangChain'
  - 'https://en.wikipedia.org/wiki/Ollama'
  - 'https://www.ayautomate.com/blog/best-llm-tools'
  - >-
    https://dzone.com/articles/dataflow-an-open-source-dcai-system-for-llm-data-p
  - 'https://github.com/topics/local-first-ai'
  - 'https://github.com/av/awesome-llm-services'
  - 'https://github.com/topics/ai-coding'
  - 'https://en.wikipedia.org/wiki/CrewAI'
  - 'https://github.com/ARUNAGIRINATHAN-K/awesome-ai-agents-2026'
  - 'https://amux.io/guides/best-self-hosted-ai-coding-tools-2026/'
  - 'https://github.com/danielrosehill/Local-AI-Agent-Resources'
  - >-
    https://www.promptquorum.com/power-local-llm/local-llm-code-development-compared
  - 'https://github.com/andyrewlee/awesome-agent-orchestrators'
  - 'https://github.com/luoyuctl/agenttrace/discussions/2'
  - 'https://github.com/luoyuctl/agenttrace'
  - 'https://github.com/codeo1io/agenttrace'
  - 'https://en.wikipedia.org/wiki/OpenAI_Codex_(AI_agent)'
  - 'https://en.wikipedia.org/wiki/Codex_(AI_agent)'
  - 'https://github.com/Rayfts/AgentTrace'
  - 'https://github.com/minmax/agenttrace'
  - 'https://github.com/VeloraTech/AgentTrace'
  - 'https://github.com/RudrenduPaul/agent-observability'
  - 'https://github.com/junhoyeo/tokscale'
  - 'https://github.com/jannemecekAI/tokscale'
  - 'https://github.com/tokscale/tokscale'
  - 'https://github.com/tris/tokscale'
  - 'https://github.com/Atothendrew/tokscale'
  - 'https://github.com/ump45nose/tokscale'
  - 'https://github.com/yermakoffivan/tokscale'
  - 'https://github.com/Archiloss/tokscale'
  - 'https://github.com/zhi1ong/tokscale'
  - 'https://github.com/ShryukGrandhi/tokscale'
  - 'https://github.com/junhoyeo/tokscale?tab=readme-ov-file'
  - 'https://tomrochette.com/agents/session-analytics/tokscale/'
  - 'https://en.wikipedia.org/wiki/Traefik_Proxy'
  - 'https://hermesatlas.com/projects/junhoyeo/tokscale'
  - 'https://en.wikipedia.org/wiki/Homebrew_(package_manager)'
  - 'https://en.wikipedia.org/wiki/ToaruOS'
  - 'https://en.wikipedia.org/wiki/Tokio_(software)'
  - 'https://github.com/junhoyeo'
  - 'https://en.wikipedia.org/wiki/Google_Authenticator'
editorialLane: practical
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: 'Department for Science, Innovation and Technology'
  title: >-
    Secretary of State Peter Kyle attends a reception with representatives from
    the artificial intelligence industry in 10 Downing Street. (54309229538)
  source: 'https://commons.wikimedia.org/w/index.php?curid=159311380'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: a7a58f57-fd2c-452a-986d-2abd86a685f1
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/b/b4/Secretary_of_State_Peter_Kyle_attends_a_reception_with_representatives_from_the_artificial_intelligence_industry_in_10_Downing_Street._%2854309229538%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: f6369ce7adaa3f5427794776edf3efcbd2aac83abe004fac660fbd97753831c0
  verifiedAt: '2026-12-19T03:50:12.753Z'
  originalArtist: >-
    <a rel="nofollow" class="external text"
    href="https://www.flickr.com/people/200717224@N03">Department for Science,
    Innovation and Technology</a>
  changes: Resized and converted to WebP
---
> 문서 조사 기반 글입니다. 제품 설치·실행 결과가 아니며, 예제와 검증 절차는 별도 확인이 필요합니다. 조사일: 2026-12-19.


> **확인 날짜:** 2026-12-19 KST  
> **조사 범위:** [junhoyeo/tokscale GitHub README](https://github.com/junhoyeo/tokscale), [hermesatlas.com 프로젝트 페이지](https://hermesatlas.com/projects/junhoyeo/tokscale), [tomrochette.com 분석 페이지](https://tomrochette.com/agents/session-analytics/tokscale/).  
> 본 파이프라인은 제품을 직접 설치하거나 실행하지 않았습니다. 아래 명령·수치는 1차 문서에서 인용한 것이며 실제 실행 결과가 아닙니다.

## TL;DR

Claude Code, Codex, Cursor, OpenCode 등 AI 코딩 에이전트를 2개 이상 쓰고 있다면, 월말 청구서가 어느 도구에서 나온 건지 파악하기 어렵다. `tokscale`은 각 에이전트가 남긴 로컬 로그를 직접 읽어 비용·토큰·세션을 하나의 TUI/JSON 보고서로 합산하는 오픈소스 CLI다. `npx tokscale@latest` 한 줄로 시작할 수 있으며, CI 헤드리스 모드와 가격 재정의도 지원한다.

---

## 문제: 에이전트가 많아질수록 비용은 흩어진다

Claude Code 구독을 쓰면서 Codex CLI로 단발 작업을 처리하고, OpenCode로 오픈소스 모델을 테스트한다면, 각 도구의 사용 내역은 서로 다른 웹 콘솔에 분산된다. 로그 형식도, 저장 경로도 제각각이고 대부분의 도구는 사용량을 외부 대시보드에서만 조회할 수 있다. 세션 단위로 비용을 귀속하거나, 같은 모델 호출이 여러 경로로 중복 집계되는 문제도 발생한다.

`tokscale`은 이 문제를 "각 에이전트의 로컬 파일을 직접 파싱해 단일 보고서로 합산"하는 방식으로 해결한다.

---

## 프로젝트 개요

[junhoyeo/tokscale](https://github.com/junhoyeo/tokscale)은 여러 AI 코딩 에이전트의 토큰 사용량과 비용을 추적하는 CLI 도구로, MIT 라이선스 오픈소스다. 코어는 Rust로 작성되어 있고, npm/npx 또는 Bun 경유로 실행할 수 있다. [hermesatlas.com 기준 2026-12-08 확인 시점에 GitHub 스타 6.0k, 릴리스 52개](https://hermesatlas.com/projects/junhoyeo/tokscale)가 기록되어 있다. (비교 가능한 시점별 증가 데이터가 없어 증가 추세는 별도로 서술하지 않는다.)

---

## 지원 에이전트와 로그 경로

[공식 README의 클라이언트별 데이터 경로 표](https://github.com/junhoyeo/tokscale)에는 다음이 명시되어 있다.

| 에이전트 | 로컬 로그 경로 |
|---|---|
| Claude Code | `~/.claude/projects/` |
| Codex CLI | `~/.codex/sessions/` |
| OpenCode | `~/.local/share/opencode/opencode.db` |
| Amp | `~/.local/share/amp/threads/` |
| GitHub Copilot CLI | `~/.copilot/otel/*.jsonl` |

이 외에도 README는 Gemini CLI, Qwen Code, Cline, Aider, Cursor, Kimi CLI, Trae, Warp, LM Studio, Unsloth Studio 등을 지원 대상으로 명시한다. 단, **Cursor는 로컬 파일을 직접 파싱하지 않고 API 캐시 싱크(`tokscale cursor sync`)가 별도로 필요**하다는 점을 README가 밝히고 있다.

---

## 준비물과 설치

**최소 요구 사항:**
- Node.js 환경(npx) 또는 Bun
- 위 에이전트 중 하나 이상이 로컬에서 실행된 상태 (로그 파일이 존재해야 집계 가능)

**가장 빠른 실행 (별도 설정 없음):**

```bash
npx tokscale@latest
# 또는
bunx tokscale@latest
```

README에 따르면 이 한 줄로 전체 TUI 경험이 제공되며, 별도 설정 파일이 필요 없다.

**패키지 구조:**  
tokscale은 `swc`처럼 별칭 패키지로 동작해 `@tokscale/cli`를 설치한다. 사전 빌드된 Rust 네이티브 모듈(`@tokscale/core`)이 포함되므로, 일반 사용자는 소스 빌드가 필요 없다.

**소스 빌드 (로컬 개발 목적):**

```bash
git clone https://github.com/junhoyeo/tokscale.git
cd tokscale
bun install
bun run build:core   # Rust 네이티브 모듈 빌드
```

README는 Rust 네이티브 코어가 병렬 파일 스캔과 SIMD JSON 파싱을 사용해 순수 JS 구현 대비 약 10배 빠른 처리 속도를 제공한다고 설명한다. 이 수치는 README의 기재 내용이며 본 파이프라인이 직접 측정한 결과가 아니다.

---

## 핵심 기능 살펴보기

### 1. 그룹화 전략으로 비용 귀속

README가 명시하는 그룹화 옵션:

```bash
tokscale --group-by workspace,model   # 워크스페이스 × 모델
tokscale --group-by session,model     # 세션 × 모델
tokscale --group-by machine,model     # 머신 × 모델
```

README 샘플 출력 예시에는 세션 × 모델 그룹화 시 OpenCode·Claude·Amp를 합산해 `claude-opus-4-5` 비용이 $2,424로 표시되는 형태가 포함되어 있다. 실제 사용 환경의 수치가 아닌, README에 기재된 예시다.

### 2. 중복 제거

포크된 세션 간에 같은 메시지가 여러 도구에서 집계될 경우, 타임스탬프·모델·공급자·토큰 수·비용·에이전트 이름의 핑거프린트로 중복을 제거한다고 README가 설명한다.

### 3. 가격 재정의

LiteLLM 호환 형식 필드명(`input_cost_per_token`, `output_cost_per_token`, `cache_read_input_token_cost`)을 사용해 단가를 재정의할 수 있다. 사내 프록시나 커스텀 계약 단가를 적용할 때 유용하다.

### 4. CI 헤드리스 모드

```yaml
# GitHub Actions 예시 (README 인용)
- name: Report token usage
  run: tokscale --json
```

README 예시는 `codex exec` 실행 로그를 지정 디렉터리에 저장한 뒤, 별도 스텝에서 `tokscale --json`으로 토큰 사용량을 보고하는 패턴을 포함한다.

### 5. 구독 쿼터 조회

```bash
tokscale usage          # TUI 뷰
tokscale usage --json   # JSON 출력
tokscale usage --light  # 경량 모드
```

---

## 비용·제약 정리

| 항목 | 내용 |
|---|---|
| tokscale 자체 비용 | 무료, MIT 라이선스 |
| 필수 환경 | Node.js(npx) 또는 Bun |
| 로컬 실행 여부 | 로그 파싱은 완전 로컬. 리더보드 제출은 opt-in |
| Cursor | `tokscale cursor sync` 별도 필요 (로컬 파일 직접 파싱 아님) |
| 로컬 추론 도구 | LM Studio, Unsloth Studio 등은 비용 $0으로 처리 |
| 클라우드와 차이 | 다른 디바이스, 계정 차이, 로컬 히스토리 누락으로 불일치 가능 |

[README](https://github.com/junhoyeo/tokscale)는 로컬 총계와 클라우드 사용량의 차이가 발생할 수 있음을 명시한다. 클라우드 스냅샷 비용은 N/A로 표시된다.

---

## 도입 조건과 피할 조건

**이 도구가 맞는 경우:**
- Claude Code, Codex, OpenCode 등 2개 이상 에이전트를 함께 운영하며 월별 비용을 한곳에서 파악하고 싶을 때
- CI 파이프라인에서 에이전트 실행 비용을 자동 보고하려 할 때
- 로그를 외부 서비스에 전송하지 않고 로컬에서만 집계하고 싶을 때

**이 도구가 맞지 않는 경우:**
- 단일 에이전트(예: Cursor만)를 사용하고 공식 대시보드가 충분한 경우
- Cursor를 주력으로 쓰고 추가 싱크 단계 없이 바로 파싱을 기대하는 경우
- API 비용 $0인 로컬 추론 도구만 사용하고 절감 근거가 필요한 경우

---

## 아직 검증되지 않은 사항

이 파이프라인은 tokscale을 직접 설치·실행하지 않았다. 독자가 직접 확인해야 할 검증 절차는 다음과 같다.

1. **로그 경로 일치 여부:** `tokscale --help`로 에이전트별 데이터 소스 경로가 본인 환경과 맞는지 먼저 확인
2. **중복 제거 정확도:** 같은 세션을 여러 도구로 집계할 때 중복이 실제로 제거되는지 샘플 세션으로 테스트
3. **가격 재정의 형식:** 최신 릴리스에서 필드명이 동일한지 릴리스 노트 확인
4. **합격 기준:** `tokscale --json`의 `cost` 합계가 각 에이전트 공식 대시보드 청구 금액과 ±5% 이내로 일치하면 신뢰 가능한 것으로 판단

---

## 출처

- [junhoyeo/tokscale — GitHub README](https://github.com/junhoyeo/tokscale) (2026-12-19 조회)
- [tokscale 프로필 — hermesatlas.com](https://hermesatlas.com/projects/junhoyeo/tokscale) (2026-12-08 업데이트 확인)
- [tokscale 분석 — tomrochette.com](https://tomrochette.com/agents/session-analytics/tokscale/) (2026-10-21 조회 기준 수치 포함)


커버 이미지: [Department for Science, Innovation and Technology](https://commons.wikimedia.org/w/index.php?curid=159311380) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
