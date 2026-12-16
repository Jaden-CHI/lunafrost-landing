---
title: 'OpenUI: LLM이 텍스트 대신 인터랙티브 UI를 돌려주는 오픈소스 프레임워크'
slug: openui-generative-ui-framework
date: '2026-12-10'
category: App Dev
tags:
  - OpenUI
  - Generative UI
  - LLM
  - AI 에이전트
  - 오픈소스
  - TypeScript
  - React
  - 스트리밍
description: >-
  thesysdev/openui는 LLM이 텍스트 대신 버튼·카드·폼 같은 인터랙티브 UI를 스트리밍으로 반환할 수 있도록 표준화하는 MIT
  라이선스 풀스택 Generative UI 프레임워크입니다. React, Vue, Svelte, Angular를 지원하며 2026년 10월
  1.0을 릴리스했습니다.
cover: /images/posts/daily-2026-12-10/commons-134006179.webp
published: true
automated: true
sources: ["https://github.com/thesysdev/openui","https://gitstock.org/trending/weekly/2026-12-10","https://github.com/thesysdev/openui/blob/main/README.md","https://www.advanceintelligence.ai/story/2026-10-15-06","https://kongchang.com/en/articles/openui-an-open-standard-for-generative-ui","https://openui.com","https://freshweights.com/launch/openui-the-open-standard-for-generative-ui/","https://openui.com/playground"]
editorialLane: github
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: Jernej Furman from Slovenia
  title: GPT4 circuit board (52917382718)
  source: 'https://commons.wikimedia.org/w/index.php?curid=134006179'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: b22ac33c-33c0-427c-ad69-c11e8cd3767e
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/a/a7/GPT4_circuit_board_%2852917382718%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: d32937533765ef788f7ad509333feb1fce7cdd0983cf44cfa985e3c2dfcf2283
  verifiedAt: '2026-12-10T12:57:13.086Z'
  originalArtist: >-
    <a rel="nofollow" class="external text"
    href="https://www.flickr.com/people/91261194@N06">Jernej Furman</a> from
    Slovenia
  changes: Resized and converted to WebP
---
> **TL;DR** `thesysdev/openui`는 LLM이 텍스트 대신 버튼·카드·폼·차트 같은 인터랙티브 UI를 스트리밍으로 반환할 수 있게 해주는 MIT 라이선스 Generative UI 프레임워크입니다. 자체 경량 직렬화 언어(OpenUI Lang)를 중심으로 React, Vue, Svelte, Angular 렌더러를 제공하며, 2026년 10월 15일 1.0을 릴리스했습니다. 2026-12-10 기준 GitHub 주간 트렌딩 1위(★22,074)를 기록했습니다.

---

## LLM 출력을 "텍스트"에서 "화면"으로

AI 에이전트가 사용자 질문에 답할 때 대부분의 구현은 여전히 마크다운 문자열을 반환하고 프런트엔드가 이를 렌더링합니다. 이 방식의 한계는 단순합니다. 모델이 "버튼을 클릭하세요"라고 쓸 수는 있어도, 실제로 클릭 가능한 버튼을 돌려줄 수는 없습니다.

[`thesysdev/openui`](https://github.com/thesysdev/openui)는 이 문제를 프레임워크 수준에서 해결합니다. LLM이 OpenUI Lang이라는 경량 스트리밍 언어로 UI 명세를 출력하면, OpenUI 렌더러가 토큰을 수신하는 즉시 화면을 점진적으로 구성합니다. 개발자는 별도의 파싱 로직 없이 "컴포넌트 라이브러리를 정의"하는 것만으로 모델이 그 라이브러리 안에서 UI를 조립하도록 만들 수 있습니다.

Thesys가 개발하고 MIT 라이선스로 공개한 이 프로젝트는 저장소 생성일 2024-12-02부터 약 2년 만에 GitHub 주간 트렌딩 1위에 올랐습니다(★22,074, 관측일 2026-12-10, 출처: [gitstock.org](https://gitstock.org/trending/weekly/2026-12-10)).

---

## 핵심 개념: OpenUI Lang

OpenUI의 설계 중심에는 **OpenUI Lang**이 있습니다. [공식 README](https://github.com/thesysdev/openui/blob/main/README.md)에 따르면 이 언어는 "LLM이 생성하는 UI를 위해 설계된 콤팩트하고 스트리밍 출력에 최적화된 언어"입니다. JSON 대비 최대 67% 적은 토큰을 사용한다고 Thesys는 주장합니다. 단, 이 수치는 Thesys 자체 측정값이며 독립적인 검증은 확인되지 않았습니다.

작동 흐름은 세 단계로 요약됩니다.

1. **컴포넌트 라이브러리 정의** — 개발자가 프로젝트에서 사용할 UI 컴포넌트 집합을 선언하면, OpenUI가 LLM에게 전달할 시스템 프롬프트를 자동으로 생성합니다.
2. **LLM이 OpenUI Lang 토큰 스트리밍** — 모델은 JSON 대신 OpenUI Lang으로 UI 구조를 출력합니다.
3. **렌더러가 토큰 수신 즉시 화면 구성** — React, Vue, Svelte, Angular 렌더러가 각각 스트리밍 토큰을 받아 화면을 점진적으로 업데이트합니다.

예를 들어 사용자가 "이번 달 지출 내역을 보여줘"라고 물으면, 에이전트는 "이번 달 지출은 총 32만 원입니다"라는 텍스트 대신 카테고리별 막대 차트와 항목별 테이블을 조합한 인터랙티브 화면을 직접 스트리밍할 수 있습니다.

---

## 패키지 구성

[README](https://github.com/thesysdev/openui/blob/main/README.md)에서 확인된 패키지 목록은 다음과 같습니다.

| 패키지 | 용도 |
|---|---|
| `@openuidev/react-lang` | React용 OpenUI Lang 렌더러 |
| `@openuidev/react-ui` | 프리빌트 채팅 레이아웃·컴포넌트 라이브러리 |
| `@openuidev/langchain` | LangChain·LangGraph 에이전트용, AG-UI를 통해 OpenUI 스트리밍 |
| `@openuidev/assistant-ui` | assistant-ui 앱용 Tool UI 렌더러 |
| `@openuidev/server` | 서버 사이드 유틸리티 |

React 프로젝트에 기본 패키지를 추가하는 명령은 다음과 같습니다.

```bash
npm install @openuidev/react-lang @openuidev/react-ui
```

---

## AI 코딩 도구 연동: Agent Skill

OpenUI는 Claude Code, Cursor, GitHub Copilot 같은 AI 코딩 어시스턴트가 OpenUI Lang을 이해하고 Generative UI 앱을 스캐폴딩·디버깅할 수 있도록 Agent Skill을 제공합니다. README에 명시된 설치 명령은 아래와 같습니다.

```bash
npx skills add thesysdev/skills --skill openui
```

이 Skill을 추가하면 AI 어시스턴트가 OpenUI 프로젝트 구조와 OpenUI Lang 문법을 컨텍스트로 인식합니다.

---

## 1.0 릴리스: 무엇이 추가됐나

2026년 10월 15일 릴리스된 OpenUI 1.0의 주요 변경 사항은 [1.0 릴리스 노트](https://www.advanceintelligence.ai/story/2026-10-15-06) 기준으로 다음과 같습니다.

- **커스텀 함수 및 커스텀 액션** 지원 추가
- **라이브러리 확장 방법** 공식화
- **응답 저장용 메시지 형식** 추가
- 액션 작성 간소화

한 가지 중요한 제약이 있습니다. **현재 1.0 신기능은 React 렌더러에서만 사용 가능**합니다. Vue, Svelte, Angular 패키지는 0.4 버전을 유지하고 있으며, 이 환경에서는 기능 제약이 존재합니다.

---

## 주목할 맥락과 주의사항

[kongchang.com의 소개 글](https://kongchang.com/en/articles/openui-an-open-standard-for-generative-ui)과 [openui.com](https://openui.com) 공식 사이트는 OpenUI를 "생성형 UI를 위한 오픈 스탠다드"로 표현합니다. 그러나 이는 프로젝트 측의 자체 포지셔닝이며, W3C나 IETF 같은 공식 표준화 기구의 인정을 받은 것은 아닙니다.

[freshweights.com](https://freshweights.com/launch/openui-the-open-standard-for-generative-ui/)에서 확인된 스타 추이를 보면, 2026년 10월 15일 릴리스 직후 약 10,900개였던 스타가 2026년 12월 5일 17,903개, 그리고 2026년 12월 10일 22,074개로 증가했습니다. 주간 증가량으로 제시된 +6,157은 [gitstock.org의 2026-12-10 스냅샷](https://gitstock.org/trending/weekly/2026-12-10) 단일 출처이며, 이전 주 수치와의 직접 비교 데이터는 별도로 확보되지 않았습니다.

README에는 로드맵이나 릴리스 일정이 명시되어 있지 않습니다. 플레이그라운드는 [openui.com/playground](https://openui.com/playground)에서 접근할 수 있습니다.

---

## 개발자·크리에이터에게 의미하는 것

Generative UI는 에이전트가 단순 답변 기계에서 "도구를 조작하는 인터페이스"로 진화하는 과정에서 필연적으로 등장하는 문제입니다. 채팅 인터페이스만으로는 복잡한 데이터 조회, 멀티스텝 폼, 실시간 대시보드를 자연스럽게 처리하기 어렵습니다.

OpenUI의 접근법은 이 문제를 "모델이 더 잘 쓰게 만드는 것"이 아니라 "모델의 출력 형식 자체를 UI 명세로 바꾸는 것"에 가깝습니다. LangChain·LangGraph 연동 패키지가 별도로 존재한다는 점은, 기존 에이전트 파이프라인에 Generative UI 레이어를 얹는 것이 목표임을 시사합니다.

TypeScript 기반 프로젝트라는 점, React 외 프레임워크 지원이 아직 1.0 수준에 도달하지 않은 점, 그리고 핵심 토큰 절감 수치가 자체 측정값이라는 점은 채택 전 고려해야 할 현실적 변수입니다.

## 화면을 잘 그렸는데 금액이 틀리는 경우

응답 데이터가 원화 12,000원과 달러 10달러 두 행이라면 합계 12,010을 표시하는 카드가 아무리 깔끔해도 틀린 결과다. 통화별 소계를 별도로 계산한 뒤 화면에 넘기고 환율 기준이 없으면 하나로 합치지 않는다.

값이 없는 경우와 실제 0인 경우도 별도의 예시로 둔다. 구성 요소가 지원하지 않는 형식이라면 원래 값이 보이는 표로 돌아가게 한다. 채팅 문장이 사라져도 숫자의 단위와 기준일은 화면에 남아야 한다.

커버 이미지: [Jernej Furman from Slovenia](https://commons.wikimedia.org/w/index.php?curid=134006179) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
