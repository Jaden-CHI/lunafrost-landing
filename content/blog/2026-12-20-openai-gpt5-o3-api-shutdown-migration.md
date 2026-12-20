---
title: 'GPT-5·o3 API 종료: 지금 코드를 고쳐야 하는 이유'
slug: openai-gpt5-o3-api-shutdown-migration
date: '2026-12-20'
category: AI Tools
tags:
  - OpenAI
  - GPT-5
  - o3
  - API 종료
  - 마이그레이션
  - Responses API
  - Chat Completions
  - AI 에이전트
  - 개발 도구
description: >-
  2026년 12월 11일부로 GPT-5·o3 계열 모델 ID가 OpenAI API에서 차단됐습니다. 자동 리다이렉트 없음, Pro 변형은
  API 구조 변경, Assistants API도 별도 종료. 개발자가 지금 해야 할 체크리스트를 정리합니다.
cover: /images/posts/daily-2026-12-20/commons-41977834.webp
published: true
automated: true
sources:
  - 'https://www.honeyhive.ai/learn/openai-responses-api'
  - 'https://developers.openai.com/api/docs/changelog'
  - 'https://github.com/sahuagin/mu/issues/834'
  - 'https://help.openai.com/en/articles/9624314-model-release-notes'
  - 'https://releasebot.io/updates/openai/openai-models'
  - 'https://en.wikipedia.org/wiki/ChatGPT'
  - 'https://en.wikipedia.org/wiki/OpenAI_o3'
  - 'https://github.com/openai/openai-python/blob/main/CHANGELOG.md'
  - 'https://releases.sh/openai'
  - >-
    https://applescoop.org/story/openai-retires-gpt-5-o3-api-snapshots-december-11-what-changes
  - 'https://appdevelopermagazine.com/gemini-api-mid-conversation-updates/'
  - 'https://www.raymondcamden.com/2026/12/16/geminis-decisions-api-updated'
  - 'https://ai.google.dev/gemini-api/docs/changelog'
  - 'https://releasebot.io/updates/google/gemini-api'
  - 'https://en.wikipedia.org/wiki/Google_AI_Studio'
  - 'https://releasebot.io/updates/google/gemini'
  - >-
    https://www.thehansindia.com/tech/upcoming-ai-updates-in-december-2026-google-openai-and-more-1147442
  - 'https://en.wikipedia.org/wiki/Google_Gemini'
  - 'https://en.wikipedia.org/wiki/Google_One'
  - 'https://en.wikipedia.org/wiki/NotebookLM'
  - 'https://github.com/resources/insights/enterprise-content-roundup-december-26'
  - 'https://releasebot.io/updates/github'
  - 'https://releases.sh/github'
  - 'https://www.havoptic.com/whats-new/github-copilot'
  - 'https://dailycited.com/stories/github-copilot/'
  - >-
    https://wisevoter.com/world/2026/12/14/github-copilot-cli-prerelease-browser-use
  - >-
    https://opentools.ai/news/ai-tool-updates-december-15-pm-copilot-code-review-max-adaptive
  - 'https://opentools.ai/news/ai-tool-updates-december-16-am-cursor-live-apps'
  - >-
    https://tech.hub.ms/github-copilot/roundups/weekly-github-copilot-roundup-2026-11-16
  - >-
    https://blog.github.com/changelog/2026-12-16-github-copilot-in-xcode-now-in-stable-ga/
  - >-
    https://fourweekmba.com/ai-github-copilot-goes-ga-in-xcode-27-3-42-days-after-preview/
  - >-
    https://dtptips.com/github-copilot-is-now-built-into-xcode-27-3-setup-features-and-limitations/
  - 'https://en.wikipedia.org/wiki/Xcode'
  - 'https://en.wikipedia.org/wiki/GitHub_Codespaces'
  - >-
    https://freenode.net/article/github-copilot-is-generally-available-in-xcode-27-3
  - >-
    https://whatsnew.fyi/product/github/releases/2026-12-17-github-copilot-is-now-generally-available-in-xcod
  - >-
    https://www.yodev.dev/t/como-usar-github-copilot-en-xcode-27-3-ya-es-ga-y-no-necesitas-la-beta-yodev-tested/6137
  - >-
    https://machineherald.io/article/2026-12/18-github-copilot-reaches-general-availability-in-xcodes-built-in-coding-assistant-with-xcode-273/
  - >-
    https://dev.to/somnath_khadanga_2e5c2364/openai-shuts-down-gpt-5-and-o3-on-december-11-a-saas-migration-guide-1lk2
  - 'https://tecadmin.net/openai-gpt-5-o3-shutdown-december-2026/'
  - 'https://en.wikipedia.org/wiki/OpenAI_o4-mini'
  - >-
    https://www.digitalapplied.com/blog/gpt-5-o3-api-shutdown-december-11-migration
  - >-
    https://www.zeniteq.com/news/openai-gpt-5-and-o3-api-shutdown-migration-guide-m5uspg
  - 'https://en.wikipedia.org/wiki/GPT-4o'
  - 'https://therouter.ai/blog/openai-gpt5-deprecation-migration-planning-guide/'
editorialLane: updates
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: 'germanium from Eichwalde, Germany'
  title: Kay Fuzz Tone - circuit board (2007-04-03 21.50.15 by germanium)
  source: 'https://commons.wikimedia.org/w/index.php?curid=41977834'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: 9bd57a01-14c1-4934-9893-b009bab17f59
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/c/c1/Kay_Fuzz_Tone_-_circuit_board_%282007-04-03_21.50.15_by_germanium%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: b110f866d3fe67f71c09d54cb15862db2ea05e0aaf37a012db6f4730135f8fe1
  verifiedAt: '2026-12-20T03:38:17.028Z'
  originalArtist: >-
    <a rel="nofollow" class="external text"
    href="https://www.flickr.com/people/97468729@N00">germanium</a> from
    Eichwalde, Germany
  changes: Resized and converted to WebP
---
> 문서 조사 기반 글입니다. 제품 설치·실행 결과가 아니며, 예제와 검증 절차는 별도 확인이 필요합니다. 조사일: 2026-12-20.

> **확인일**: 2026-12-20 KST  
> **조사 범위**: OpenAI 공식 Model Release Notes, API Changelog, applescoop.org·tecadmin.net·digitalapplied.com 이차 분석 문서. 이 파이프라인은 코드를 직접 실행하지 않으며, 아래 체크리스트는 문서 조사 기반 제안이지 실측 결과가 아닙니다.

---

## TL;DR

2026년 12월 11일부로 `gpt-5`, `gpt-5-mini`, `gpt-5-nano`, `gpt-5-pro`, `o3`, `o3-pro`와 각각의 날짜 고정 스냅샷이 OpenAI API에서 차단됐다. 자동 리다이렉트는 없다. 해당 ID를 그대로 쓰는 코드는 지금 에러를 반환하고 있으며, Pro 변형은 모델 ID 교체만으론 안 되고 API 경로(Responses API + `reasoning.mode`)까지 바꿔야 한다.

---

## 무슨 일이 일어났나

[OpenAI Model Release Notes](https://help.openai.com/en/articles/9624314-model-release-notes)에 따르면, OpenAI는 2026년 6월 11일에 이 여섯 모델 계열의 종료를 먼저 공지했고, 약 175일 뒤인 12월 11일을 종료일로 지정했다. [API Changelog](https://developers.openai.com/api/docs/changelog)에서도 같은 날짜로 기록되어 있다.

종료된 모델 ID로 요청을 보내면 더 이상 응답을 받지 못한다. 날짜 없는 별칭(`gpt-5`)도 날짜 고정 스냅샷(`gpt-5-2025-08-07`)도 동일하게 차단된다.

---

## 기존 기능과의 세 가지 차이

### 1. 자동 리다이렉트 없음

이전에 일부 모델 종료에서 OpenAI가 구버전 ID를 신버전으로 자동 라우팅한 사례가 있었다. 이번엔 다르다. [applescoop.org 분석](https://applescoop.org/story/openai-retires-gpt-5-o3-api-snapshots-december-11-what-changes)에 따르면, GPT-5·o3 계열은 대체 없이 요청 자체를 거부한다. 모델 ID를 직접 교체하지 않으면 프로덕션 오류가 발생한다.

### 2. 종료 대상과 권장 대체 모델

[tecadmin.net 마이그레이션 가이드](https://tecadmin.net/openai-gpt-5-o3-shutdown-december-2026/)가 OpenAI deprecations 페이지를 기반으로 정리한 대체 모델은 아래와 같다.

| 종료된 ID | 권장 대체 |
|---|---|
| `gpt-5`, `gpt-5-2025-08-07` | `gpt-6.2-sol` |
| `gpt-5-mini`, `gpt-5-mini-2025-08-07` | `gpt-6.1-terra` |
| `gpt-5-nano`, `gpt-5-nano-2025-08-07` | `gpt-6-luna` |
| `gpt-5-pro`, `gpt-5-pro-2025-10-06` | `gpt-6.2-sol` + `reasoning.mode: pro` |
| `o3`, `o3-2025-04-16` | `gpt-6.2-sol` |
| `o3-pro`, `o3-pro-2025-10-06` | `gpt-6.2-sol` + `reasoning.mode: pro` |

### 3. Pro 변형은 API 경로 자체가 바뀐다

`gpt-5-pro`와 `o3-pro`의 대체는 단순 ID 교체가 아니다. OpenAI는 `gpt-6.2-sol`을 쓰되 Responses API 요청에서 `reasoning.mode`를 `pro`로 설정하라고 지정한다. Chat Completions 경로만 유지하는 기존 코드는 동작 방식을 추가로 확인해야 한다.

```python
# 종료된 방식 (Chat Completions + o3-pro)
client.chat.completions.create(
    model="o3-pro",
    messages=[{"role": "user", "content": "..."}]
)

# 대체 방식 (Responses API + reasoning.mode)
# ⚠️ 아래는 공식 문서 구조를 기반으로 한 예시이며,
# 실제 파라미터 이름과 SDK 버전은 OpenAI 공식 문서에서 직접 확인할 것
client.responses.create(
    model="gpt-6.2-sol",
    reasoning={"mode": "pro"},
    input=[{"role": "user", "content": "..."}]
)
```

---

## 비용 변화 (이차 출처 기준, 직접 확인 필요)

[digitalapplied.com](https://www.digitalapplied.com/blog/gpt-5-o3-api-shutdown-december-11-migration)이 정리한 입력 토큰 단가 비교:

- `gpt-5` → `gpt-6.2-sol`: 입력 $1.25 → $2 per M tokens (약 1.6배)
- `gpt-5-mini` → `gpt-6.1-terra`: 입력 $0.25 → $1 per M tokens (약 4배)

> ⚠️ 이 수치는 이차 정리 문서를 인용한 것이다. 실 청구 단가는 [OpenAI Pricing 페이지](https://openai.com/api/pricing)에서 직접 확인해야 한다. 특히 `gpt-5-mini`→`gpt-6.1-terra` 전환 시 비용 구조 변화가 크므로 사용량 기반으로 별도 측정을 권장한다.

---

## Assistants API: 별개의 종료 주의

[OpenAI API Changelog](https://developers.openai.com/api/docs/changelog)에 따르면 Assistants API 종료일은 2026년 8월 26일로, 이번 모델 ID 종료와 별개다. Assistants threads·runs 위에 구축된 코드가 있다면 이미 별도 마이그레이션(Responses API + Conversations API)이 완료됐어야 하며, 아직 이전하지 않았다면 모델 ID 교체보다 이쪽이 더 시급하다.

---

## 실용 체크리스트

이 파이프라인은 코드를 직접 실행하지 않는다. 아래는 문서 조사 기반 **제안** 절차이며 실측 결과가 아니다.

### 도입할 조건

- 프로덕션 코드에 `gpt-5*`, `o3*`, `o3-pro*` 중 하나라도 하드코딩된 경우
- 함수 호출(function calling)을 Chat Completions 경로로만 쓰고 Responses API를 적용하지 않은 경우

### 피할 조건 (추가 검증 필요)

- Pro 모드(`reasoning.mode: pro`) + Responses API를 샌드박스에서 먼저 측정하지 않고 바로 프로덕션에 적용하는 것
- Assistants API를 아직 쓰고 있다면 이번 종료와 별개의 마이그레이션을 먼저 완료해야 함

### 아직 실행하지 않은 검증 절차 / 합격 기준

1. 모델 ID 전수 검색  
   ```bash
   grep -r "gpt-5\|o3" . --include="*.py" --include="*.ts" --include="*.env"
   ```  
   → 0건이어야 통과

2. `shutdown_date` 필드 CI 연동  
   [OpenAI API Changelog](https://developers.openai.com/api/docs/changelog)에 따르면 모델 엔드포인트에 선택적 `shutdown_date` 필드가 제공된다. 이를 CI 체크에 넣으면 차기 종료 모델을 사전에 감지할 수 있다. (실제 구현 방식은 별도 측정 필요)

3. 대체 모델 품질 비교  
   같은 프롬프트·같은 temperature로 응답 품질 A/B 비교. 평가 기준을 교체 전에 사전 정의할 것.

4. Pro 경로 비용·지연 측정  
   `gpt-5-pro`·`o3-pro`를 Responses API의 `reasoning.mode: pro`로 대체할 때 p95 응답 시간과 비용을 별도 측정. 공식 문서에 성능 보증 수치가 없으므로 직접 측정 전까지 확인 불가.

---

## 불확실한 점

- Pro 모드 전환 시 실제 지연(latency)과 비용이 `o3-pro` 대비 얼마나 달라지는지는 공식 발표에 수치가 없다.
- 대체 모델의 사용량이 기존 플랜 한도 안에서 어떻게 메터링되는지 공식 발표로 명확히 설명된 부분을 아직 확인하지 못했다.

---

## 출처

- [OpenAI Model Release Notes](https://help.openai.com/en/articles/9624314-model-release-notes) — 종료일·대체 모델 1차 출처
- [OpenAI API Changelog](https://developers.openai.com/api/docs/changelog) — 날짜·shutdown_date 필드 1차 출처
- [applescoop.org — OpenAI retires GPT-5 and o3 in its API](https://applescoop.org/story/openai-retires-gpt-5-o3-api-snapshots-december-11-what-changes) — 자동 리다이렉트 없음 분석
- [tecadmin.net — GPT-5 & o3 Shutdown Migration Guide](https://tecadmin.net/openai-gpt-5-o3-shutdown-december-2026/) — 대체 모델 ID 목록
- [digitalapplied.com — GPT-5 and o3 Leave OpenAI's API on Dec 11](https://www.digitalapplied.com/blog/gpt-5-o3-api-shutdown-december-11-migration) — 입력 단가 비교 (이차 출처)


커버 이미지: [germanium from Eichwalde, Germany](https://commons.wikimedia.org/w/index.php?curid=41977834) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
