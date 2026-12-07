---
title: 'OpenWorker: 채팅 대신 완성 결과물을 건네는 로컬 AI 에이전트'
slug: openworker-andrew-ng-local-ai-desktop-agent
date: '2026-12-07'
category: AI Tools
tags:
  - OpenWorker
  - AI 에이전트
  - 로컬 AI
  - 데스크톱 앱
  - 오픈소스
  - 앤드류 응
  - Tauri
  - MCP
description: >-
  앤드류 응이 만든 오픈소스 데스크톱 AI 코워커 OpenWorker. 대화 대신 파일·보고서 같은 완성된 결과물을 직접 전달하는 로컬 퍼스트
  에이전트의 아키텍처와 사용법을 정리했습니다.
cover: /images/posts/daily-2026-12-07/commons-104989018.webp
published: true
automated: true
sources:
  - 'https://github.com/datnguyenquy94/news-radar/issues/1298'
  - 'https://github.com/HuggerHustle/ai-radar/issues/413'
  - 'https://github.com/explore'
  - 'https://en.wikipedia.org/wiki/Gitea'
  - 'https://en.wikipedia.org/wiki/TLDR_Pages'
  - 'https://en.wikipedia.org/wiki/Atom_(text_editor)'
  - 'https://gitstock.org/trending/2026-12-06'
  - 'https://startupcorners.com/digest/devtools-digest-2026-12-06'
  - 'https://gitstock.org/trending/2026-12-07'
  - 'https://startupcorners.com/digest/devtools-digest-2026-12-05'
  - 'https://trendshift.io/yearly'
  - 'https://en.wikipedia.org/wiki/CrewAI'
  - 'https://en.wikipedia.org/wiki/OpenAI_Codex_(AI_agent)'
  - 'https://en.wikipedia.org/wiki/Codex_(AI_agent)'
  - 'https://www.alextech.ai/en/news/github-digest-01-december-2026'
  - 'https://gittrend.io/'
  - >-
    https://dev.to/sun_young_517829fc09d0c05/openworker-a-chinese-translation-of-andrew-ngs-agent-desktop-app-and-what-it-adds-4n06
  - 'https://github.com/yangshun2005/openworker-cn'
  - >-
    https://github.com/openagents-org/openagents/blob/develop/docs/agents/openworker.md
  - 'https://x.com/AndrewYNg/status/2080333504446108104'
  - 'https://github.com/andrewyng/openworker/blob/main/README.md'
  - 'https://github.com/andrewyng/openworker/blob/main/harness/README.md'
  - 'https://toolin.ai/en/blog/openworker-andrew-ng-open-source-desktop-agent'
  - 'https://github.com/thesysdev/skills'
  - 'https://github.com/thesysdev'
  - 'https://github.com/thesysdev/open-intelligent-ui/blob/main/README.md'
  - 'https://github.com/skalingclouds/openui-thesys'
  - 'https://github.com/roomedia/ax-trend/issues/4274'
  - 'https://raw.githubusercontent.com/thesysdev/openui/main/README.md'
  - 'https://en.wikipedia.org/wiki/GitHub_Copilot'
  - 'https://gtmstacker.com/registry/tool/thesys-openui/'
  - 'https://en.wikipedia.org/wiki/ChatGPT'
  - >-
    https://medium.com/@sudarshan-koirala/openworker-andrew-ngs-open-source-ai-coworker-that-delivers-finished-work-84509e57330c
  - >-
    https://dev.to/arshtechpro/openworker-andrew-ngs-local-first-ai-coworker-explained-for-developers-3hc9
  - 'https://theaiagentindex.com/agents/openworker'
  - 'https://moclaw.ai/blog/what-is-openworker'
  - 'https://en.wikipedia.org/wiki/OpenClaw'
  - >-
    https://dibi8.com/resources/ai-tools/openworker-ai-coworker-desktop-agent-2026/
  - >-
    https://www.marktechpost.com/2026/07/23/andrew-ng-just-released-openworker-an-open-source-local-first-desktop-ai-coworker-that-returns-finished-deliverables-instead-of-chat/
  - >-
    https://mer.vin/2026/07/openworker-andrew-ngs-open-source-desktop-agent-that-delivers-finished-work/
  - 'https://aiwiki.ai/wiki/openworker'
editorialLane: github
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: switthoft
  title: >-
    Guyatone OD2 Overdrive - circuit board - Micro Effects Series (SN 22070123)
    (2007-07-15 14.14.25 by switthoft)
  source: 'https://commons.wikimedia.org/w/index.php?curid=104989018'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: d3151ff1-5633-4bd4-9027-00571eb2644a
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/9/97/Guyatone_OD2_Overdrive_-_circuit_board_-_Micro_Effects_Series_%28SN_22070123%29_%282007-07-15_14.14.25_by_switthoft%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 81e53c11073fbb2c89a6bba7218273761023b8e80cd85100fd80437416710032
  verifiedAt: '2026-12-07T06:09:25.755Z'
  originalArtist: >-
    <a rel="nofollow" class="external text"
    href="https://www.flickr.com/people/86464736@N00/">switthoft</a>
  changes: Resized and converted to WebP
---
> **TL;DR** — OpenWorker는 앤드류 응(Andrew Ng)이 만든 MIT 라이선스 로컬 퍼스트 데스크톱 AI 에이전트다. 기존 AI 도구처럼 텍스트를 돌려주는 대신, 파일·터미널·SaaS 커넥터에 걸쳐 작업을 수행한 뒤 열 수 있는 완성 결과물(deliverable)을 디스크에 기록한다. 2026년 7월 23일 오픈 베타로 공개됐고, 2026년 12월 7일 GitHub Trending 3위(하루 +427 스타)를 기록했다. ([gitstock.org, 2026-12-07 관측](https://gitstock.org/trending/2026-12-07))

---

## 왜 "채팅"이 아닌가

대부분의 AI 도구는 프롬프트를 받아 텍스트로 답한다. 개발자나 크리에이터 입장에서는 그 텍스트를 복사하고, 파일에 붙이고, 커밋하는 일을 여전히 사람이 해야 한다. [앤드류 응의 출시 발표(X, 2026-07-23)](https://x.com/AndrewYNg/status/2080333504446108104)에서 그는 OpenWorker를 "완성된 작업물을 건네주는 코워커"로 소개했다. 에이전트가 계획을 세우고, 도구를 호출하고, 여러 앱을 넘나들어 작업한 다음, 문서·스프레드시트·보고서·웹 페이지 같은 결과를 디스크 파일로 남긴다는 것이 핵심 차별점이다.

---

## 아키텍처: 세 레이어 구조

[공식 README](https://github.com/andrewyng/openworker/blob/main/README.md)를 기준으로 스택은 명확히 세 레이어로 분리된다.

```
데스크톱 셸 (Tauri 2 + React GUI)
        ↓
로컬 에이전트 서버 (Python FastAPI — 엔진 · 도구 · 커넥터)
        ↓
파일 · 터미널 · 25개 이상 커넥터 · 모델 프로바이더
```

**모델 레이어**는 앤드류 응의 또 다른 오픈소스 프로젝트인 `aisuite`로 추상화되어 있어 특정 프로바이더에 종속되지 않는다. BYO-KEY 방식으로 30개의 curated 도구 호출 모델을 지원하며, 완전 로컬 실행 시에는 Ollama도 연결할 수 있다.

**프라이버시 설계**도 눈에 띈다. 유일한 클라우드 컴포넌트는 커넥터 OAuth 핸드셰이크를 중계하는 선택적 브로커뿐이다. 커넥터 토큰은 사용자 머신으로 직접 전달되고 클라우드에는 저장되지 않는다. 계정 없이 자격 증명을 직접 붙여 넣어도 앱 전체가 작동한다.

---

## 커넥터와 MCP

README 기준으로 Slack, GitHub, Gmail, Google Calendar, Google Drive, Microsoft Outlook, Jira, Confluence, Linear, Notion, monday.com, Asana, HubSpot, Attio, Zendesk, Stripe, Dropbox, Box 등 25개 이상의 네이티브 커넥터가 내장되어 있다.

특히 **Slack 양방향 연동**이 실용적이다. Slack 채널에서 `@OpenWorker`를 멘션하면 데스크톱에 세션이 열리고, 작업이 끝나면 결과가 해당 스레드 답글로 돌아온다. GitHub 커넥터도 양방향으로 동작한다.

MCP(Model Context Protocol) 프로토콜을 지원해 MCP로 접근 가능한 외부 도구도 연결할 수 있으며, 도구별 접근 제어가 적용된다.

> **주의**: 커넥터 수는 출처마다 "25+" 또는 "40개 등록"으로 차이가 있다. 현시점 정확한 수는 [공식 README](https://github.com/andrewyng/openworker/blob/main/README.md)를 직접 확인하는 것이 가장 정확하다.

---

## 거버넌스: 에이전트 행동 로깅

에이전트가 취하는 모든 행동은 로그에 기록되고 거버넌스 규칙 하에 관리된다. 결과물은 문서, 스프레드시트, 보고서, 웹 페이지 형태로 디스크 파일에 기록된다. 에이전트가 무엇을 했는지 추적 가능하다는 점은 팀 환경이나 감사(audit)가 필요한 조직에서 중요한 요소다.

---

## 소스에서 직접 실행하기

사전 조건은 Python 3.10+, Node 20+, Rust 툴체인(rustup)이다. README 기준 실행 흐름은 다음과 같다.

```bash
git clone https://github.com/andrewyng/openworker
cd openworker

# 1. 개발 환경 초기화 (Python venv 생성)
bash packaging/setup_dev_env.sh

# 2. 로컬 에이전트 서버 시작
.venv/bin/python -m coworker.server.run --cwd ~/some/project --port 8765

# 3. UI 시작
cd surfaces/gui
npm install
npm run dev
```

에이전트 서버와 GUI가 분리되어 있어, 서버만 띄워두고 다른 클라이언트나 스크립트로 호출하는 방식도 구조적으로 가능하다.

---

## Harness SDK: 에이전트를 직접 임베드하기

[Harness SDK](https://github.com/andrewyng/openworker/blob/main/harness/README.md)는 "앱을 빌드하면 OpenWorker가 에이전트를 처리한다"는 철학의 개발자 도구다. 개발자가 제품 경험과 에이전트 허용 범위를 정의하면, 에이전트 루프·모델 호출·승인·내구성 세션은 SDK가 담당한다.

코딩 에이전트 대상으로 Harness를 빌드하려면 `--agent` 플래그로 대상을 고를 수 있다.

```bash
# Claude를 대상으로 Harness 빌드
npx @openworkerai/openworker-harness-builder --agent claude --project .

# OpenWorker 데스크톱 앱 대상
npx @openworkerai/openworker-harness-builder --agent openworker --project .

# GitHub Copilot 대상
npx @openworkerai/openworker-harness-builder --agent copilot --project .
```

`--agent codex`는 Codex, Cursor, Gemini CLI, OpenCode, Windsurf를 함께 대상으로 한다. 하나의 `.agents/skills` 폴더를 공유하는 구조여서, 한 번 정의한 스킬을 여러 에이전트 환경에서 재사용할 수 있다.

---

## 릴리스 현황과 한계

[marktechpost.com(2026-07-23)](https://www.marktechpost.com/2026/07/23/andrew-ng-just-released-openworker-an-open-source-local-first-desktop-ai-coworker-that-returns-finished-deliverables-instead-of-chat/) 보도 기준으로 2026년 7월 23일 오픈 베타로 공개됐다. 2026년 10월 5일 v0.3.1이 최신 데스크톱 릴리스(2026년 11월 기준)이며, [theaiagentindex.com(2026년 11월 관측)](https://theaiagentindex.com/agents/openworker) 기준으로 GitHub 저장소 스타는 약 19,700개다. MIT 라이선스이며 유료 티어는 없다.

**현시점 확인되지 않은 항목**은 명확히 구분해 둔다.

- README에 벤치마크 데이터가 없다. 지연 시간, 작업 성공률, 토큰 수 등은 공개되지 않았다.
- Ollama 완전 로컬 실행 시 품질 차이에 대한 공식 가이드라인은 1차 자료에서 확인되지 않았다.
- `agn install openworker` 명령은 서드파티 래퍼(`openagents-org/openagents`) 문서에 등장하나, OpenWorker 공식 지원 여부는 확인되지 않았다.

---

## 개발자·크리에이터 관점 요약

OpenWorker가 흥미로운 이유는 세 가지다. 첫째, **결과물 중심 설계**다. 대화를 반복하는 대신 에이전트가 파일을 직접 쓴다. 둘째, **로컬 퍼스트 아키텍처**다. OAuth 브로커를 제외한 모든 처리가 로컬에서 일어나고, 오프라인 자격 증명 모드도 지원한다. 셋째, **멀티 에이전트 타깃 Harness SDK**다. Claude, Copilot, Cursor 등 각자의 에이전트 환경을 쓰는 팀도 하나의 스킬 정의로 함께 활용할 수 있다.

오픈 베타 단계인 만큼 프로덕션 도입 전에 직접 로컬 환경에서 검증해 볼 것을 권장한다. 소스는 [github.com/andrewyng/openworker](https://github.com/andrewyng/openworker)에 공개되어 있다.


## 참고 자료
- [참고 자료 1](https://github.com/datnguyenquy94/news-radar/issues/1298)
- [참고 자료 2](https://github.com/HuggerHustle/ai-radar/issues/413)
- [참고 자료 3](https://github.com/explore)
- [참고 자료 4](https://en.wikipedia.org/wiki/Gitea)
- [참고 자료 5](https://en.wikipedia.org/wiki/TLDR_Pages)
- [참고 자료 6](https://en.wikipedia.org/wiki/Atom_(text_editor))
- [참고 자료 7](https://gitstock.org/trending/2026-12-06)
- [참고 자료 8](https://startupcorners.com/digest/devtools-digest-2026-12-06)
- [참고 자료 9](https://gitstock.org/trending/2026-12-07)
- [참고 자료 10](https://startupcorners.com/digest/devtools-digest-2026-12-05)
- [참고 자료 11](https://trendshift.io/yearly)
- [참고 자료 12](https://en.wikipedia.org/wiki/CrewAI)
- [참고 자료 13](https://en.wikipedia.org/wiki/OpenAI_Codex_(AI_agent))
- [참고 자료 14](https://en.wikipedia.org/wiki/Codex_(AI_agent))
- [참고 자료 15](https://www.alextech.ai/en/news/github-digest-01-december-2026)
- [참고 자료 16](https://gittrend.io/)
- [참고 자료 17](https://dev.to/sun_young_517829fc09d0c05/openworker-a-chinese-translation-of-andrew-ngs-agent-desktop-app-and-what-it-adds-4n06)
- [참고 자료 18](https://github.com/yangshun2005/openworker-cn)
- [참고 자료 19](https://github.com/openagents-org/openagents/blob/develop/docs/agents/openworker.md)
- [참고 자료 20](https://x.com/AndrewYNg/status/2080333504446108104)
- [참고 자료 21](https://github.com/andrewyng/openworker/blob/main/README.md)
- [참고 자료 22](https://github.com/andrewyng/openworker/blob/main/harness/README.md)
- [참고 자료 23](https://toolin.ai/en/blog/openworker-andrew-ng-open-source-desktop-agent)
- [참고 자료 24](https://github.com/thesysdev/skills)
- [참고 자료 25](https://github.com/thesysdev)
- [참고 자료 26](https://github.com/thesysdev/open-intelligent-ui/blob/main/README.md)
- [참고 자료 27](https://github.com/skalingclouds/openui-thesys)
- [참고 자료 28](https://github.com/roomedia/ax-trend/issues/4274)
- [참고 자료 29](https://raw.githubusercontent.com/thesysdev/openui/main/README.md)
- [참고 자료 30](https://en.wikipedia.org/wiki/GitHub_Copilot)
- [참고 자료 31](https://gtmstacker.com/registry/tool/thesys-openui/)
- [참고 자료 32](https://en.wikipedia.org/wiki/ChatGPT)
- [참고 자료 33](https://medium.com/@sudarshan-koirala/openworker-andrew-ngs-open-source-ai-coworker-that-delivers-finished-work-84509e57330c)
- [참고 자료 34](https://dev.to/arshtechpro/openworker-andrew-ngs-local-first-ai-coworker-explained-for-developers-3hc9)
- [참고 자료 35](https://theaiagentindex.com/agents/openworker)
- [참고 자료 36](https://moclaw.ai/blog/what-is-openworker)
- [참고 자료 37](https://en.wikipedia.org/wiki/OpenClaw)
- [참고 자료 38](https://dibi8.com/resources/ai-tools/openworker-ai-coworker-desktop-agent-2026/)
- [참고 자료 39](https://www.marktechpost.com/2026/07/23/andrew-ng-just-released-openworker-an-open-source-local-first-desktop-ai-coworker-that-returns-finished-deliverables-instead-of-chat/)
- [참고 자료 40](https://mer.vin/2026/07/openworker-andrew-ngs-open-source-desktop-agent-that-delivers-finished-work/)
- [참고 자료 41](https://aiwiki.ai/wiki/openworker)

커버 이미지: [switthoft](https://commons.wikimedia.org/w/index.php?curid=104989018) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
