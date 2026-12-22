---
title: "context-mode로 줄인 로그에 첫 오류가 남았는지 확인하기"
slug: context-mode-ai-coding-agent-context-window-saver
date: '2026-12-14'
category: AI Tools
tags:
  - context-window
  - AI 코딩 에이전트
  - Claude Code
  - Codex
  - SQLite
  - 개발 도구
  - 로컬 플러그인
description: "이 사이트의 12월 22일 실행 로그 끝에는 종료 코드 1과 Node 버전 경고가 있었다."
cover: /images/posts/daily-2026-12-14/commons-84529164.webp
published: true
automated: true
sources: ["https://github.com/mksglu/context-mode","https://github.com/mksglu/context-mode/blob/v2.2.0/docs/how-it-works.md","https://zentor.ai/blog/is-context-mode-open-source"]
editorialLane: github
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: 'Jonathan Cutrer from San Angelo, Texas, United States'
  title: Circuit board Closeup (39722209942)
  source: 'https://commons.wikimedia.org/w/index.php?curid=84529164'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: afe2937a-d9de-4580-ac63-80bebdce1ff7
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/2/21/Circuit_board_Closeup_%2839722209942%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 11cb6d22d2e81dbf2004c58d679c3896cab6685aafbe9a0c4ff5daf37f5e6d7d
  verifiedAt: '2026-12-14T12:24:24.219Z'
  originalArtist: >-
    <a rel="nofollow" class="external text"
    href="https://www.flickr.com/people/47121680@N00">Jonathan Cutrer</a> from
    San Angelo, Texas, United States
  changes: Resized and converted to WebP
updated: "2026-12-22"
related: gemini-4-argon-guide-1m-token-thinking-level
---
앞쪽에는 공유 이미지 검색의 HTTP 429와 후보 소진 메시지가 있었다. 요약본으로 재시도 대상을 결정할 때는 마지막 경고보다 실패한 공급처와 작업 단계가 남았는지 본다.

`context-mode`는 AI 코딩 에이전트가 파일 읽기·명령 실행·웹 페이지 가져오기로 쌓아 올리는 대용량 툴 출력을 에이전트 컨텍스트 창 밖의 로컬 SQLite에 저장하는 플러그인입니다. Claude Code, Codex, Gemini CLI 등과 연동하는 도구로,, 무료·텔레메트리 없음·로컬 실행이 핵심입니다.

---

## 왜 컨텍스트 창이 문제인가

AI 코딩 에이전트는 작업을 수행하면서 끊임없이 컨텍스트 창을 채웁니다. 파일을 읽고, 셸 명령을 실행하고, 웹 페이지를 가져올 때마다 그 결과 전체가 컨텍스트에 쌓입니다. 창이 가득 차면 에이전트 호스트는 대화를 **압축(compaction)** 합니다. 이 시점부터 에이전트는 긴 원본 대신 짧은 요약과 다음 메시지만 보게 됩니다. 맥락이 증발하는 셈입니다.

[`mksglu/context-mode`](https://github.com/mksglu/context-mode) README에 따르면 이 도구는 **툴 출력을 에이전트 컨텍스트 창에서 제외**시킵니다. 에이전트는 필요한 답변을 그대로 받지만, 원본 바이트는 로컬 데이터베이스에 저장되며 요청 시에만 불러옵니다.

---

## 작동 원리

### 임계값 기반 분기

[`docs/how-it-works.md`](https://github.com/mksglu/context-mode/blob/v2.2.0/docs/how-it-works.md)에 명시된 처리 흐름은 다음과 같습니다.

- **4,096바이트 이하** 출력 → 에이전트에 그대로 반환
- **4,096바이트 초과** 출력 → 청크로 분할해 `context.db`(SQLite FTS5)에 기록

4 KB를 넘는 출력이 발생하면 에이전트는 원문 대신 "최적 매칭 전체 청크(≤96바이트) + `ctx_search(...) for more`" 형태의 짧은 응답을 받습니다. 필요할 때만 `ctx_search`로 색인을 조회하는 방식입니다.

### SQLite FTS5 색인

색인된 콘텐츠는 `~/.context-mode/content/` 아래 프로젝트별 SQLite 파일에 저장됩니다. TTL 기간 내에 이미 색인된 URL을 다시 요청하면 HTTP fetch를 완전히 건너뛰고 기존 색인을 직접 검색합니다. 반복적인 웹 페이지 조회가 많은 작업에서 중복 트래픽을 줄이는 효과가 있습니다.

### 압축(Compaction) 이후 세션 복구

에이전트 호스트가 대화를 압축할 때 훅이 추가한 내용 대부분이 요약되어 사라집니다. context-mode는 세션 저널에서 **STATE_BUDGET(2,048바이트)** 크기의 작은 블록을 재구성해 에이전트가 위치를 되찾도록 합니다. 복원 우선순위는 오류 → 프롬프트·편집·인덱스 쓰기 → 가중치가 낮아진 오래된 행 순입니다.

---

## 지원 에이전트와 설치

지원 목록은 [프로젝트의 최신 안내](https://github.com/mksglu/context-mode)에서 사용 중인 에이전트와 버전을 기준으로 확인합니다. 패키지 검색 키워드만으로는 개별 기능의 지원 여부를 판단할 수 없습니다.

설치 경로는 에이전트마다 다릅니다. README에 명시된 예시는 아래와 같습니다.

```bash
# Claude Code
claude plugin marketplace add mksglu/context-mode

# Codex
codex plugin marketplace add mksglu/context-mode

# OpenCode
opencode plugin add context-mode

# npm 전역 설치 후 Codex 연동
npm i -g context-mode && context-mode setup --agents codex
```

---

## 라이선스: ELv2의 의미

context-mode는 **Elastic License 2.0(ELv2)** 으로 배포됩니다. README에 따르면 사용·포크·수정·재배포는 허용되나 두 가지는 금지됩니다.

1. **관리형 서비스(hosted/managed service)로 타인에게 제공**하는 것
2. **라이선스 고지를 제거**하는 것

프로젝트 측은 MIT 대신 ELv2를 선택한 이유로 "MIT는 코드를 경쟁 클로즈드소스 SaaS로 재패키징하는 것을 허용하지만 ELv2는 이를 막는다"고 [명시하고 있습니다](https://zentor.ai/blog/is-context-mode-open-source).

ELv2는 OSI 기준 "오픈소스"가 아닌 **소스 어베일러블(source-available)** 라이선스입니다. 개인 개발자나 팀 내 사용에는 제약이 없지만, 이 플러그인을 기반으로 타인에게 서비스를 제공하려는 경우 라이선스 조항을 별도로 검토해야 합니다.

---

## 알아두어야 할 것들

**검증된 사실:**
- 플러그인 자체는 무료이며 모든 처리가 로컬 머신에서 이루어집니다. 텔레메트리 없음.
- npm 패키지명 `context-mode`, 현재 버전 `2.2.1`, package.json `description`은 "Context window saver for 11 coding agents. Local and free: sandboxed code execution, FTS5 search, session continuity"입니다.
- Context Mode Gateway는 플러그인과 **별개**의 호스티드 서비스로, 별도 계정과 구독이 필요합니다.

**주의가 필요한 주장:**
- README가 명시한 "컨텍스트 99% 절감"은 프로젝트 외부의 독립적인 벤치마크로 검증되지 않은 수치입니다.
- 여러 추적 도구 간 최신 커밋 일자에 불일치가 있어 현재 메인테넌스 상태는 직접 저장소에서 확인하는 것을 권장합니다.

---

AI 코딩 에이전트를 오래 써본 개발자라면 컨텍스트 창이 예상보다 빠르게 소진된다는 점을 경험했을 것입니다. context-mode는 그 문제를 에이전트 외부, 로컬 SQLite 레이어에서 흡수하려는 접근입니다. 로컬 실행과 무료라는 조건이 맞는다면 현재 쓰고 있는 에이전트가 지원 목록에 있는지 먼저 확인해 보는 것이 출발점입니다.

## 압축한 로그가 첫 실패를 남겼는지 보는 방법

테스트 로그 첫머리에 원인 한 줄, 중간에 같은 경고 100줄, 마지막에 종료 코드 한 줄을 둔다. 압축 전후에 ‘실패한 파일과 첫 오류가 무엇인가’를 같은 문장으로 묻는다.

종료 코드만 답하면 크기를 아무리 줄였어도 디버깅에는 부족하다. 원문에서 첫 오류 주변을 다시 찾는 횟수와 그때 추가로 읽은 분량까지 합산한다. 자주 되돌아가는 로그는 오류 앞뒤만 먼저 남기는 방식과 비교한다.

커버 이미지: [Jonathan Cutrer from San Angelo, Texas, United States](https://commons.wikimedia.org/w/index.php?curid=84529164) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
