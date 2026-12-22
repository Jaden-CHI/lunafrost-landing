---
title: "Claude 비동기 도구의 응답 순서가 뒤집힐 때"
slug: claude-async-tools-messages-api
date: '2026-12-13'
category: AI Tools
tags:
  - Anthropic
  - Claude
  - Messages API
  - Async Tools
  - AI 에이전트
  - 툴 호출
description: "배송지 변경 전 견적 A와 변경 후 견적 B를 동시에 기다린다고 하자."
cover: /images/posts/daily-2026-12-13/commons-84529171.webp
published: true
automated: true
sources: ["https://docs.anthropic.com/en/release-notes/api","https://claude.com/resources/articles/async-tools","https://platform.claude.com/docs/en/managed-agents/async-tools","https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools"]
editorialLane: updates
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: 'Jonathan Cutrer from San Angelo, Texas, United States'
  title: Circuit board Closeup (24884297897)
  source: 'https://commons.wikimedia.org/w/index.php?curid=84529171'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: ed10d3ab-e7bd-4b2c-8cac-710869834bf7
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/9/9f/Circuit_board_Closeup_%2824884297897%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 50c636d73f59dca161a7dcb27a2e80f494abec23c9d051ad57d6c5a751170869
  verifiedAt: '2026-12-13T11:39:10.556Z'
  originalArtist: >-
    <a rel="nofollow" class="external text"
    href="https://www.flickr.com/people/47121680@N00">Jonathan Cutrer</a> from
    San Angelo, Texas, United States
  changes: Resized and converted to WebP
updated: "2026-12-22"
related: genkit-dart-1-0-flutter-ai-agent
---
B가 먼저 끝났을 때 뒤늦은 A가 최종 금액을 덮으면 안 된다. 요청 번호뿐 아니라 주소 버전을 함께 비교하고 이전 결과는 이력으로만 남긴다.

2026년 12월 9일, Anthropic이 Messages API에 Async Tools를 GA(정식 출시)했다. Claude가 느린 툴 호출 결과를 기다리는 동안 멈추지 않고 다른 작업을 계속할 수 있게 된다. 기존 통합 코드의 툴 응답 방식이 바뀌므로 전환 전에 반드시 코드 검토가 필요하다.

---

## 무엇이 바뀌었나

기존 Messages API에서 Claude는 **모든 툴 호출 결과가 돌아올 때까지 대기**해야 했다. 빌드 실행이나 대용량 데이터 분석처럼 수십 초 이상 걸리는 작업이 포함되면, 그 시간 동안 Claude 전체가 블로킹 상태에 머물렀다.

[2026년 12월 9일 Anthropic 공식 릴리스 노트](https://docs.anthropic.com/en/release-notes/api)와 [발표 글](https://claude.com/resources/articles/async-tools)에 따르면, Async Tools를 사용하면 애플리케이션이 "결과가 나중에 올 것"이라고 Claude에 먼저 알릴 수 있고, Claude는 그 사이 다른 작업을 계속 진행한다. 느린 툴 호출이 실행되는 동안 Claude의 방향을 조정하는 메시지를 추가로 보내는 것도 가능하다.

---

## 프로토콜이 어떻게 달라지나

### Messages API 사용 시

기존에는 툴 호출 결과를 받으면 곧바로 `tool_result` 블록을 완성해서 응답했다. Async Tools에서는 흐름이 다음과 같이 바뀐다.

1. **`wait` 툴을 요청에 추가**한다.
2. 오래 걸리는 툴 호출에 대해 **`status: "running"`으로 즉시 응답**한다.
3. 작업이 완료되면 **같은 호출에 대한 실제 결과를 나중에 전송**한다.

```json
// 느린 툴 호출에 대한 즉시 응답 예시
{
  "type": "tool_result",
  "tool_use_id": "toolu_01abc",
  "status": "running"
}
```

이후 작업이 끝나면 실제 결과를 담은 `tool_result`를 전송하면 된다. Claude는 `status: "running"` 응답을 받는 순간부터 대기 없이 다음 단계를 처리한다.

### Claude Managed Agents 사용 시 (퍼블릭 베타)

세션 생성 시 아래와 같이 `async_tools` 옵션을 활성화한다.

```json
{
  "async_tools": { "type": "enabled" }
}
```

단, Managed Agents에서의 Async Tools는 **현재 퍼블릭 베타** 상태이므로 동작이 변경될 수 있다. [Anthropic 공식 Managed Agents 문서](https://platform.claude.com/docs/en/managed-agents/async-tools)를 전환 전에 먼저 읽도록 명시적으로 권고하고 있다.

---

## 어떤 상황에 적합한가

[공식 발표 글](https://claude.com/resources/articles/async-tools)이 제시하는 대표 사례는 다음 세 가지다.

- **테스트 실행**: 빌드나 테스트가 끝날 때까지 기다리는 동안 Claude가 다른 코드 작업을 계속할 수 있다.
- **대용량 데이터셋 분석**: 분석 작업이 돌아가는 동안 Claude가 중간 처리를 병렬로 진행한다.
- **여러 문서에 걸친 검색**: 검색 결과가 오는 동안 이미 도착한 문서를 처리한다.

공통점은 **툴 호출 대기 시간 동안 Claude가 할 수 있는 다른 작업이 존재**하는 경우다. 단순히 단일 API를 호출하고 결과를 받는 흐름이라면 기존 동기 방식이 더 단순하다.

---

## 지원 모델과 플랫폼

[공식 문서](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools)에 따르면 Async Tools는 **Claude Opus 4.8 이상**의 모델을 지원한다. 코드에서 모델 지원 여부를 동적으로 확인하려면 Models API의 `capabilities.async_tools.supported` 값을 읽으면 된다.

플랫폼 가용성은 다음과 같다.

| 플랫폼 | Messages API | Managed Agents |
|---|---|---|
| Claude Platform | ✅ | ✅ |
| Claude Platform on AWS | ✅ | ✅ |
| Anthropic 관리형 Google Cloud | ✅ | ✅ |
| Google 관리형 Google Cloud | ✅ | ❌ |
| Microsoft Foundry | ✅ | ❌ |

> 플랫폼 목록은 계속 갱신될 수 있으므로 최신 Availability 표는 [platform.claude.com/docs](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools)에서 직접 확인해야 한다.

---

## 반드시 알아야 할 제약 사항

전환 전에 확인해야 할 제한이 여러 개 있다.

**사용 불가 기능**: Async Tools를 활성화하면 **배치 처리, SDK 툴 러너, 온디맨드 대화 압축(compaction)** 을 함께 사용할 수 없다. 토큰 임계값 기반 압축과 프롬프트 캐싱은 특정 조건 하에서 계속 지원된다.

**비동기 처리가 불가한 툴**: 커스텀 툴에만 적용 가능하다. MCP 커넥터, 프로그래매틱 툴 호출, bash·텍스트 에디터·컴퓨터 사용 등 Anthropic 스키마 클라이언트 툴은 async 처리가 되지 않는다.

**배치 요청 제외**: 배치 요청에서는 Async Tools를 사용할 수 없다.

**타임아웃은 개발자 책임**: API가 타임아웃을 직접 관리하지 않으며, 개발자가 자체 코드에서 처리해야 한다.

**ZDR 및 HIPAA**: Messages API에서 Async Tools는 ZDR(제로 데이터 보존) 대상이지만, Covered Models 제외 조건이 있으며 HIPAA 워크로드에는 적용되지 않는다.

---

## 기존 코드에서 주의할 점

[Anthropic 발표 글](https://claude.com/resources/articles/async-tools)은 "Async Tools는 클라이언트가 툴 호출에 응답하는 방식을 변경하므로, 전환 전에 기존 통합을 업데이트해야 한다"고 명시한다. 기존 코드에서 모든 `tool_result` 응답이 즉시 완성된 결과를 반환한다고 가정하고 있다면, `status: "running"` 중간 응답과 이후 결과 전송 흐름을 별도로 처리하는 로직을 추가해야 한다.

별도 과금 정책은 현재 공식적으로 발표되지 않았다.

---

## 먼저 끝난 작업이 최신 요청은 아니다

사용자가 서울 날씨를 묻고 곧바로 부산으로 정정했다고 하자. 부산 조회가 먼저 끝나고 서울 결과가 뒤늦게 오면 완료 순서대로 덮어쓰는 화면에는 서울이 남는다.

도구 호출 ID와 사용자 요청의 수정 번호를 함께 보관한다. 서울 결과는 해당 호출의 완료로 기록하되 현재 카드에는 부산 결과만 표시한다. 로그에는 두 작업이 모두 성공했어도 최종 화면이 틀릴 수 있다는 점이 핵심이다.

## 정리

Async Tools는 에이전트 툴 호출 아키텍처를 블로킹에서 비블로킹으로 바꾸는 프로토콜 변경이다. 단순히 성능을 올리는 튜닝이 아니라, 애플리케이션이 중간 상태(`status: "running"`)를 명시적으로 관리해야 하는 방식으로 인터페이스 자체가 달라진다. 느린 외부 작업과 Claude를 함께 엮는 에이전트를 운영 중이라면 [공식 문서](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools)에서 제약 목록을 먼저 확인하고 마이그레이션 계획을 세우는 것이 순서다.

커버 이미지: [Jonathan Cutrer from San Angelo, Texas, United States](https://commons.wikimedia.org/w/index.php?curid=84529171) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
