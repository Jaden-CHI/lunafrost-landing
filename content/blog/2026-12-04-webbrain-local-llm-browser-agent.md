---
title: "WebBrain에서 브라우저 문맥 공유 범위 확인하기"
slug: webbrain-local-llm-browser-agent
date: '2026-12-04'
category: AI Tools
tags:
  - WebBrain
  - 브라우저AI
  - 로컬AI
  - MCP
  - AI에이전트
  - 브라우저자동화
  - 오픈소스
  - Ollama
  - llama.cpp
  - Chrome
  - Firefox
description: "공개 예제 탭 두 개에 서로 다른 연습용 문구를 넣고 한 탭만 요약한다."
cover: /images/posts/daily-2026-12-04/commons-84529166.webp
published: true
automated: true
sources: ["https://explainx.ai/blog/mozilla-webbrain-local-first-browser-agent-spotlight-november-2026","https://github.com/webbrain-one/webbrain","https://www.webbrain.one/","https://www.webbrain.one/docs/mcp/"]
editorialLane: youtube
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: 'Jonathan Cutrer from San Angelo, Texas, United States'
  title: Circuit board Closeup (39722209902)
  source: 'https://commons.wikimedia.org/w/index.php?curid=84529166'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: 94b203d7-40bc-496d-b596-3f009b356478
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/8/88/Circuit_board_Closeup_%2839722209902%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: d656cde1d3c0e5027869c17087a333bebbf5d99e1479ff77655f820804e8cff1
  verifiedAt: '2026-12-03T23:42:57.187Z'
  originalArtist: >-
    <a rel="nofollow" class="external text"
    href="https://www.flickr.com/people/47121680@N00">Jonathan Cutrer</a> from
    San Angelo, Texas, United States
  changes: Resized and converted to WebP
updated: "2026-12-22"
related: browser-use-ai-agent-browser-automation
---
다른 탭의 문구가 나오면 선택 범위를 재검토한다. 나오지 않았다고 외부 전송이 없다는 뜻은 아니다. 로컬 처리 여부는 연결된 서비스와 통신 기록을 별도로 확인해야 한다.

WebBrain은 Chrome·Firefox 사이드패널에 붙는 오픈소스 AI 브라우저 에이전트다. Ollama·llama.cpp 등 로컬 LLM을 선택하면 페이지 데이터가 기기 밖으로 나가지 않는다. MCP 서버를 등록하면 Claude Code·Cursor·Codex가 이미 로그인된 실제 브라우저 세션에 작업을 위임할 수 있다. 2026년 11월 20일 Mozilla Add-ons 블로그에 소개됐으며, 2026-11-21 기준 GitHub 스타 약 1,740개([출처: explainx.ai](https://explainx.ai/blog/mozilla-webbrain-local-first-browser-agent-spotlight-november-2026))를 기록했다.

---

## WebBrain이 등장한 배경

기존 브라우저 AI 플러그인 대부분은 클라우드 API 필수, 혹은 별도 Python 환경에서 에이전트 코드를 직접 작성해야 하는 구조다. 로컬 LLM을 쓰고 싶은 개발자·크리에이터에게는 진입 장벽이 높다.

[WebBrain(webbrain-one/webbrain)](https://github.com/webbrain-one/webbrain)은 이 문제를 세 가지 방향으로 해결한다.

1. **확장 프로그램으로 설치** — 별도 서버·Python 환경 없이 Chrome Web Store·Firefox Add-ons·Edge Add-ons에서 바로 설치하거나 소스로 직접 로드한다.
2. **로컬 LLM 우선** — llama.cpp·Ollama·LM Studio·Jan·vLLM·SGLang을 그대로 연결한다. 클라우드 API를 선택할 수도 있고, 설정 없이 쓰는 관리형 기본 옵션도 존재한다.
3. **MCP 서버로 코딩 에이전트 연동** — Claude Code·Codex·Cursor·OpenCode가 이미 인증된 실제 브라우저 세션에 작업을 위임할 수 있다.

GitHub 저장소 최신 커밋은 2026년 12월 2일이며, 2026년 11월 25일에는 Omarchy 브라우저 에이전트 통합과 사이트가 플로팅 런처를 숨길 수 있는 `embed` 기능이 추가됐다.

---

## 핵심 기능 세 가지

### 1. Ask · Act · Dev 모드

[공식 문서](https://www.webbrain.one/)에 따르면 사이드패널은 세 가지 모드를 제공한다.

| 모드 | 용도 |
|------|------|
| **Ask** | 현재 페이지 내용에 대한 질문·요약 |
| **Act** | 클릭·타이핑·탐색 등 실제 조작 |
| **Dev** | 페이지 디버깅 |

중요한 작업은 기본으로 **사용자 승인**이 필요하다. 승인 게이트를 끄면 경고 배너가 표시되며, 언제든 Stop 버튼으로 에이전트를 즉시 중단할 수 있다.

### 2. 로컬 LLM 연결 — 페이지 데이터 기기 밖으로 나가지 않음

로컬 모델을 선택한 경우 페이지 데이터가 외부 서버로 전송되지 않는다. 지원 백엔드는 llama.cpp·Ollama·LM Studio·Jan·vLLM·SGLang이며, 클라우드 프런티어 API와 혼용도 가능하다.

> 개인정보가 민감한 사내 도구나 로그인 세션을 다룰 때 로컬 모드가 유용한 이유다.

### 3. MCP 서버 — 이미 로그인된 세션을 코딩 에이전트에게 넘기기

[공식 MCP 문서](https://www.webbrain.one/docs/mcp/)에 따르면 아래 명령 한 줄로 Claude Code에 WebBrain MCP 서버를 등록할 수 있다.

```bash
claude mcp add --transport stdio --scope user webbrain -- npx -y @webbrain/mcp-server
```

등록 후 Claude Code·Codex·Cursor·OpenCode는 쿠키 내보내기·헤드리스 로그인·자격증명 재생 없이 **이미 로그인된 실제 브라우저**를 조작할 수 있다. 단, 승인 게이트는 여전히 브라우저에서 작동하므로 중요한 작업은 사용자 확인 없이 실행되지 않는다.

**포트 구조** (공식 문서 기준): 확장 프로그램은 WebBrain Cloud(17373), MCP 서버(17374), LM Studio 플러그인(17375) 중 한 번에 하나의 브리지 소켓만 유지한다.

> **현재 제약** — MCP 서버 연동은 Chromium 계열만 지원한다. Firefox MV3는 오프스크린 도큐먼트를 지원하지 않아 브리지가 불가하다.

---

## 실용 예제

### 예제 1: 반복 가입 폼 자동화

[공식 문서](https://www.webbrain.one/)에 소개된 사용 사례다. 로컬 플레인텍스트에 저장한 짧은 프로필(이름·이메일·주소 등)을 참조해 Act 모드에서 반복 가입 폼을 자동 입력한다. 클라우드로 개인 정보를 보내지 않아도 된다.

### 예제 2: 멀티스텝 탐색

```
"GitHub에 가서 트렌딩 저장소를 찾아줘"
```

Act 모드에서 에이전트가 URL 이동 → 페이지 읽기 → 항목 클릭을 연결해 수행한다. 각 단계마다 승인 게이트가 작동하므로 의도치 않은 조작을 막을 수 있다.

### 예제 3: Claude Code와 로그인 세션 공유

스크래핑 대상 사이트에 이미 브라우저로 로그인돼 있다고 가정하자. MCP 서버를 등록한 뒤 Claude Code 터미널에서 "현재 로그인된 대시보드의 최근 7일 데이터를 JSON으로 추출해줘"라고 지시하면, 에이전트가 헤드리스 세션이나 별도 인증 없이 해당 세션을 그대로 활용한다.

---

## 브라우저에 보이는 정보와 모델에 필요한 정보

주문 목록에서 지연 건수만 세는 과제라면 고객 이름과 전화번호는 필요하지 않다. 가상의 주문일·상태·예정일 세 열만 있는 시험 표로 먼저 계산해 보고 결과를 수작업 집계와 맞춘다.

현재 페이지의 합계와 모든 페이지의 합계를 구분한다. 1페이지의 지연 2건과 2페이지의 3건을 합산하지 못한다면 더 많은 계정 권한을 주기 전에 페이지 이동과 집계 범위를 먼저 확인한다.

## 알아 두어야 할 불확실한 점

- **라이선스**: 배포하거나 수정할 때는 [공식 저장소](https://github.com/webbrain-one/webbrain)에서 사용하는 버전의 라이선스 원문을 확인한다.
- **GitHub 스타 수**: 약 1,740개는 2026-11-21 기준 [explainx.ai 출처](https://explainx.ai/blog/mozilla-webbrain-local-first-browser-agent-spotlight-november-2026)이며 이후 변화는 미확인이다.
- **WebBrain Cloud 가격**: 관리형 기본 옵션의 가격 정책은 공식 1차 자료에서 확인되지 않아 이 글에서는 생략했다.
- **Firefox MCP**: MCP 서버 연동은 현재 Chromium 계열에서만 작동한다.

---

## 정리

WebBrain은 "AI 에이전트가 브라우저를 조작한다"는 아이디어를 **확장 프로그램 + 로컬 LLM + MCP 서버**라는 세 축으로 구현한다. Python 프레임워크를 세팅하거나 클라우드 API 키를 넘기지 않아도 되며, 이미 로그인된 세션을 그대로 코딩 에이전트에 위임할 수 있다는 점이 개발자와 크리에이터 모두에게 실용적인 차별점이다.

Mozilla Add-ons 블로그 소개(2026-11-20)와 꾸준한 커밋 이력을 보면 프로젝트가 활발히 유지되고 있음을 확인할 수 있다. 로컬 LLM 환경을 갖춰 두었다면 확장 프로그램 설치 한 번으로 바로 써볼 수 있다.

커버 이미지: [Jonathan Cutrer from San Angelo, Texas, United States](https://commons.wikimedia.org/w/index.php?curid=84529166) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
