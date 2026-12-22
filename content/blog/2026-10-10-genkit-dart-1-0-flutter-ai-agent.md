---
title: "Flutter와 Genkit에서 늦게 도착한 답변 처리하기"
slug: genkit-dart-1-0-flutter-ai-agent
date: '2026-10-10'
category: App Dev
tags:
  - Genkit
  - Flutter
  - Dart
  - AI Agent
  - pub.dev
  - Human-in-the-loop
description: "검색창에 서울을 입력한 직후 부산으로 바꾼 경우를 생각해 보자."
cover: /images/posts/genkit-dart-1-0-flutter-ai-agent/ai-pattern-recognition.webp
published: true
automated: true
sources: ["https://flutter.dev/blog/announcing-genkit-dart-1-0","https://dart.dev/blog/announcing-genkit-dart-1-0"]
coverAlt: 패턴 인식을 시각화한 다채로운 입체 점 배열
coverCredit:
  author: Google DeepMind / Vincent Schwenk
  source: >-
    https://unsplash.com/photos/a-group-of-colorful-dots-kPpnfia1EqI
  license: Unsplash License
  licenseUrl: 'https://unsplash.com/license'
  alt: 패턴 인식을 시각화한 다채로운 입체 점 배열
updated: "2026-12-22"
related: claude-async-tools-messages-api
---
서울 응답을 2초 늦춘 가짜 서버로 두 응답의 순서를 뒤집으면 화면이 살아 있는지만 검사하는 코드의 한계가 드러난다. 마지막 검색어뿐 아니라 결과 카드의 지역명도 부산이어야 한다.

## 핵심 내용
Google이 2026년 10월 8일 **Genkit Dart 1.0** 안정 버전을 [공식 발표](https://flutter.dev/blog/announcing-genkit-dart-1-0)했다. Gemini, Claude, OpenAI를 단일 API로 교체할 수 있고, 타입 안전한 flow, Human-in-the-loop 인터럽트, 로컬 개발자 UI까지 갖춘 프로덕션 수준 AI 에이전트 프레임워크가 [pub.dev](https://dart.dev/blog/announcing-genkit-dart-1-0)에서 지금 바로 사용 가능하다.

---

## 왜 지금 Genkit Dart인가

Flutter로 앱을 만드는 개발자라면 AI 기능을 붙이는 순간 딜레마에 빠진다. Python 백엔드를 따로 유지하거나, 각 모델 SDK를 개별 연동하거나, 타입 안전성을 포기하거나. Genkit Dart 1.0은 이 세 가지 문제를 Dart 생태계 안에서 한 번에 해결하려는 시도다.

프리뷰 기간 동안 Flutter·Dart 커뮤니티 피드백을 반영해 API를 다듬었고, 이번 1.0 릴리스는 프로덕션 워크로드를 공식적으로 지원하는 첫 안정 버전이다.

---

## 핵심 기능 4가지

### 1. 단일 API로 멀티 모델 전환

[공식 발표](https://dart.dev/blog/announcing-genkit-dart-1-0)에 따르면 Google Gemini, Anthropic Claude, OpenAI, 그리고 OpenAI 호환 모델을 **애플리케이션 로직 재작성 없이** 교체할 수 있다. 모델을 바꾸고 싶을 때 플러그인 설정만 수정하면 된다.

```dart
// Gemini에서 Claude로 전환할 때 비즈니스 로직은 그대로
final ai = Genkit(plugins: [claude()]); // 또는 gemini(), openai()

final response = await ai.generate(
  model: claudeSonnet,
  prompt: '사용자 요청 내용',
);
```

벤더 락인 없이 비용이나 성능 기준으로 모델을 A/B 테스트하는 워크플로가 자연스럽게 가능해진다.

### 2. 엔드투엔드 타입 안전성과 Flow

`schemantic` 패키지로 데이터 스키마를 Dart에서 한 번 정의하면 구조화된 모델 출력 생성과 서버·클라이언트 간 타입 공유가 된다. AI 로직은 **flow**로 감싸 관찰 가능하게 만든다.

```dart
final summarizeFlow = defineFlow(
  name: 'summarize',
  inputSchema: Schema.string(),
  outputSchema: Schema.object({'summary': Schema.string()}),
  fn: (text) async {
    final result = await ai.generate(prompt: '요약해줘: $text');
    return {'summary': result.text};
  },
);
```

flow 단위로 실행 결과를 추적할 수 있어 디버깅과 모니터링이 훨씬 명확해진다.

### 3. Human-in-the-loop 인터럽트

결제 확인, 민감 정보 처리, 사용자 동의가 필요한 액션에서 에이전트를 멈추고 싶을 때 `defineTool` 내부에서 `.interrupt(...)`를 반환하면 된다. 이후 사용자가 확인하면 중단 지점부터 생성이 재개된다.

```dart
final paymentTool = defineTool(
  name: 'processPayment',
  fn: (amount) async {
    // 사용자 확인이 필요한 경우 인터럽트
    return ToolResult.interrupt(
      message: '${amount}원 결제를 진행할까요?',
      metadata: {'amount': amount},
    );
  },
);
```

자율 에이전트가 임의로 돈을 쓰거나 데이터를 삭제하는 사고를 방지하는 안전망이다. 크리에이터 도구나 커머스 앱에서 특히 유용하다.

### 4. 클라이언트·서버 유연 배포

- `GenkitRouter`: Dart 서버에서 flow 실행
- `defineRemoteAction`: 클라이언트에서 서버 flow 호출
- `defineRemoteModel`: AI 로직은 클라이언트에 두되, 모델 요청은 안전한 백엔드를 통해 라우팅

API 키를 클라이언트에 노출하지 않으면서도 Flutter 앱에서 직접 AI 기능을 호출하는 구조를 만들 수 있다.

---

## 로컬 개발 워크플로

`genkit start` 명령어를 실행하면 로컬 개발자 UI가 뜨고, flow를 직접 실행해보며 실행 트레이스를 검사할 수 있다. 프로덕션에서는 `genkit_otel`로 OpenTelemetry 트레이스와 메트릭을 내보낼 수 있다.

개발 → 검증 → 프로덕션 모니터링까지 하나의 툴체인으로 이어지는 구조다.

---

## 실험적 기능: 상태형 에이전트와 A2UI

`package:genkit/experimental.dart`를 import하면 `defineAgent`, `remoteAgent`로 멀티턴 영속 에이전트를, `genkit_a2ui`로 인터랙티브 네이티브 UI 스트리밍을 시도해볼 수 있다. 아직 실험적 단계이며 정식 출시 일정은 공개되지 않았지만, [공식 블로그](https://flutter.dev/blog/announcing-genkit-dart-1-0)는 조기 사용자 피드백이 API 설계에 반영된다고 밝혔다.

---

## Flutter 화면을 닫은 뒤 도착한 답변

사진 설명을 요청하고 곧바로 다른 사진을 선택하면 첫 번째 요청이 늦게 끝나면서 두 번째 사진에 잘못된 설명이 붙을 수 있다. 흐름 자체의 성공 여부와 별개로 화면에 어느 결과를 표시할지 정해야 한다.

테스트에서는 A 요청을 일부러 늦추고 B를 먼저 완료시킨다. 현재 선택한 사진 ID와 요청 시점의 ID가 다르면 A 결과를 화면에 쓰지 않는다. 같은 사진을 두 번 수정하는 경우까지 구분하려면 편집 번호도 함께 비교한다.

## 지금 시작하려면

Genkit Dart 1.0은 pub.dev에서 바로 사용할 수 있다. 공식 레퍼런스는 [dart.dev 블로그](https://dart.dev/blog/announcing-genkit-dart-1-0)와 [flutter.dev 블로그](https://flutter.dev/blog/announcing-genkit-dart-1-0)에 있다. 모델별 API 사용 비용은 각 모델 제공자 정책을 별도로 확인해야 한다.

Flutter 단일 코드베이스로 AI 에이전트 앱을 만들고 싶었다면, 이번 1.0 릴리스가 그 진입점이 될 수 있다.

커버 이미지: [Google DeepMind / Vincent Schwenk](https://unsplash.com/photos/a-group-of-colorful-dots-kPpnfia1EqI) · [Unsplash License](https://unsplash.com/license). 본문 이해를 돕기 위한 자료 이미지이며 제품 화면은 아닙니다.
