---
title: 'Amazon Ergo: 오픈 웨이트 1.1조 파라미터 코딩 모델 가이드'
slug: amazon-ergo-open-weight-coding-model-guide
date: '2026-12-06'
category: AI Tools
tags:
  - Amazon Ergo
  - 오픈웨이트
  - 코딩모델
  - AWS
  - Bedrock
  - 에이전트
  - MoE
  - 자체호스팅
  - HuggingFace
description: >-
  Amazon이 AWS re:Invent 2026에서 공개한 오픈 웨이트 추론 모델 Ergo의 구조, 라이선스, Bedrock 가격, 자체
  호스팅 옵션을 개발자 관점에서 정리했습니다.
cover: /images/posts/daily-2026-12-06/commons-177510703.webp
published: true
automated: true
sources:
  - 'https://endoflife.date/api-platform'
  - 'https://developer.atlassian.com/changelog/'
  - 'https://developers.openai.com/api/docs/changelog'
  - 'https://developers.zoom.us/changelog/'
  - 'https://en.wikipedia.org/wiki/Android_17'
  - 'https://developers.openai.com/api/docs/deprecations'
  - 'https://en.wikipedia.org/wiki/Xbox_(app)'
  - 'https://en.wikipedia.org/wiki/COSMIC_desktop'
  - 'https://en.wikipedia.org/wiki/Android_16'
  - 'https://realpython.com/ai-news-weekly-2026-12-04/'
  - 'https://en.wikipedia.org/wiki/Sourcegraph'
  - 'https://github.com/Riku4230/ai-update-newsletter-watch/issues/2595'
  - 'https://en.wikipedia.org/wiki/GPT-5.2'
  - 'https://en.wikipedia.org/wiki/ChatGPT'
  - 'https://releasebot.io/updates/anthropic/claude-code'
  - 'https://beevr.ai/blog/ai-coding-agents-november-2026'
  - >-
    https://www.everydev.ai/p/news-weekly-ai-dev-news-digest-november-28-december-4-2026
  - 'https://dev.to/magnus_ferm/dev-news-digest-4-dec-2026-1800-3bl1'
  - >-
    https://dev.to/jamilxt/cursor-is-now-grok-build-what-actually-changes-before-december-7-235c
  - >-
    https://dev.to/paullovelace/cursor-is-now-grok-build-what-the-spacex-rebrand-means-for-developers-15nd
  - 'https://driveteslacanada.ca/news/cursor-now-grok-build/'
  - >-
    https://www.nacionale.com/en/articles/what-is-grok-build-cursor-renamed-spacex-what-changes-for-users
  - 'https://www.testmuai.com/blog/cursor-is-now-grok-build/'
  - 'https://en.wikipedia.org/wiki/SpaceXAI'
  - 'https://en.wikipedia.org/wiki/Grok_(chatbot)'
  - 'https://en.wikipedia.org/wiki/XAI_(company)'
  - 'https://news.sulat.com/2026/12/01/cursor-grok-build/'
  - 'https://thenewstack.io/gemini-live-voice-coding/'
  - 'https://www.cometapi.com/gemini-4-live-released/'
  - 'https://munderdiffl.in/blog/gemini-4-live/'
  - 'https://en.wikipedia.org/wiki/Google_Antigravity'
  - >-
    https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/
  - 'https://en.wikipedia.org/wiki/Gemini_Robotics'
  - 'https://en.wikipedia.org/wiki/Gemini_(language_model)'
  - >-
    https://technewsreel.com/software-and-development/google-adds-gemini-4-live-voice-interaction-to-antigravity-coding-platform
  - >-
    https://urgent.news/2026/12/04/google-just-gave-antigravity-a-voice-heres-why-developers-will-now
  - >-
    https://dev.to/ibrahim_moustafa_0b93eaa8/gemini-4-live-and-live-translate-faster-voice-ai-what-is-proven-3f53
  - >-
    https://siliconangle.com/2026/12/02/googles-gemini-4-live-and-gemini-4-live-translate-models-are-much-faster-and-smarter/
  - >-
    https://www.unite.ai/google-cuts-gemini-4-live-voice-and-translation-latency/
  - 'https://agentpedia.codes/blog/gemini-4-live-translate-guide'
  - 'https://en.wikipedia.org/wiki/Google_Gemini'
  - >-
    https://www.beri.net/article/gemini-4-live-translate-launch-0-39s-latency-tau-voice-v2-79-6-pricing-per-minute-preview-enterprise-api-coming-soon-voice-agent-evals
  - 'https://ashutoshai.com/ai-compass/2026/12/02/'
  - 'https://casrai.org/news/amazon-ergo-open-weight-ai-model-research-2026'
  - 'https://codanics.com/amazon-ergo/'
  - >-
    https://ppc.land/amazon-makes-its-1-1-trillion-parameter-ergo-model-free-to-download/
  - >-
    https://www.unite.ai/amazon-releases-open-weight-ergo-model-for-agentic-coding/
  - >-
    https://www.urdupoint.com/technology/en/detail/artificial-intelligence/amazon-releases-ergo-open-weights-model-for-coding-agents-7997.html
  - >-
    https://www.how2shout.com/news/amazon-ergo-launched-a-free-open-weight-coding-model-built-for-ai-agents.html
  - 'https://maccus.fr/en/amazon-ergo-open-weights/'
  - >-
    https://mlq.ai/news/amazon-releases-ergo-an-open-weights-coding-model-priced-at-1-per-million-tokens/
  - >-
    https://wisevoter.com/world/2026/12/03/amazon-releases-ergo-open-weight-ai-model
editorialLane: updates
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: 155LA3
  title: Elka 50 circuit board
  source: 'https://commons.wikimedia.org/w/index.php?curid=177510703'
  license: CC BY 4.0
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: 4a83ff4c-9d67-49af-bc78-3cd631081393
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/5/5c/Elka_50_circuit_board.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: e338dbd6f92a69ee649fa7686d1bad1afd0e050db846a4b1f9f02435f1d6e4f5
  verifiedAt: '2026-12-06T05:46:26.203Z'
  originalArtist: 155LA3
  changes: Resized and converted to WebP
---
> **TL;DR** Amazon Ergo는 2026년 12월 1일 AWS re:Invent에서 공개된 1.1조 파라미터 MoE 추론 모델입니다. 토큰당 활성 파라미터는 550억, 컨텍스트 창은 100만 토큰입니다. 가중치를 무료로 다운로드할 수 있고, Bedrock에서는 입력 $1/M·출력 $3/M 토큰으로 호출할 수 있습니다. Amazon 최초의 프론티어급 가중치 공개 사례입니다.

---

## Amazon Ergo란 무엇인가

Amazon Frontier Model Research는 2026년 12월 1일, 소프트웨어 엔지니어링과 장기 에이전트 작업을 위한 추론 모델 **Amazon Ergo**를 오픈 웨이트로 공개했습니다. 이 발표는 라스베이거스 AWS re:Invent 현장에서 이루어졌으며, [여러 AI 미디어가 같은 날 보도했습니다](https://www.unite.ai/amazon-releases-open-weight-ergo-model-for-agentic-coding/).

Ergo는 Amazon이 오픈 웨이트 형태로 공개한 첫 프론티어급 모델입니다. [이 출시 이전까지 Amazon은 자사 모델의 가중치를 외부에 제공한 적이 없었습니다](https://mlq.ai/news/amazon-releases-ergo-an-open-weights-coding-model-priced-at-1-per-million-tokens/). 오픈 웨이트 대형 모델 시장은 DeepSeek, Qwen(알리바바), Moonshot AI 등 중국 연구소들이 주도해왔는데, [Ergo는 AWS 고객에게 미국산 대안을 제공하며 자체 하드웨어에서도 실행 가능한 선택지를 추가합니다](https://www.unite.ai/amazon-releases-open-weight-ergo-model-for-agentic-coding/).

---

## 모델 구조: MoE와 100만 토큰 컨텍스트

Ergo는 **Mixture-of-Experts(MoE) 트랜스포머** 구조를 채택합니다. 전체 파라미터는 1.1조이지만, [토큰당 실제로 활성화되는 파라미터는 550억에 불과합니다](https://ppc.land/amazon-makes-its-1-1-trillion-parameter-ergo-model-free-to-download/). MoE 구조 덕분에 추론 비용이 전체 파라미터 수에 비해 낮아지는 구조입니다.

주요 스펙 요약:

| 항목 | 수치 |
|---|---|
| 전체 파라미터 | 1.1조 |
| 활성 파라미터 (토큰당) | 550억 |
| 컨텍스트 창 | 100만 토큰 |
| 최대 출력 | 128,000 토큰 |

[Hugging Face(`Amazon-FMR/Ergo`)에서 받을 수 있는 가중치는 세 가지 정밀도로 제공됩니다](https://ppc.land/amazon-makes-its-1-1-trillion-parameter-ergo-model-free-to-download/):

- **MXFP4**: 626 GB
- **MXFP8**: 1.17 TB
- **BF16**: 2.22 TB

추측적 디코딩(speculative decoding)을 위한 소형 드래프트 모델도 함께 포함됩니다.

> **실용 포인트**: 가장 작은 MXFP4 버전도 626 GB입니다. 자체 호스팅을 고려한다면 가중치 다운로드 비용은 무료이지만, 이를 적재하고 서빙할 인프라 비용은 별도로 계산해야 합니다.

---

## 라이선스: 상업적 이용 가능, 단 조건 있음

[Amazon Ergo Open-Weights License는 모델 사용·파인튜닝·수정·재배포·상업적 판매를 허용합니다](https://casrai.org/news/amazon-ergo-open-weight-ai-model-research-2026). 개인 개발자와 기업 모두 별도 계약 없이 가중치를 활용할 수 있습니다.

단, 예외 조건이 있습니다. [제3자에게 모델 호스팅 서비스(MaaS)를 제공하는 사업자가 12개월 연속 매출 2,000만 달러를 초과하면 Amazon과 별도 계약이 필요합니다](https://casrai.org/news/amazon-ergo-open-weight-ai-model-research-2026). 이 별도 계약의 세부 내용은 현재 공개되지 않았습니다.

스타트업이나 개인 개발자라면 이 임계값에 해당할 가능성이 낮으므로 사실상 오픈 소스에 준하는 조건으로 사용 가능합니다. 다만 대규모 MaaS 운영을 계획 중이라면 라이선스 전문을 직접 확인하는 것이 필요합니다.

---

## 두 가지 사용 경로: 자체 호스팅 vs Bedrock API

### 경로 1: 자체 서버 호스팅

[SGLang과 vLLM이 출시 시점부터 Ergo를 지원합니다](https://www.how2shout.com/news/amazon-ergo-launched-a-free-open-weight-coding-model-built-for-ai-agents.html). Hugging Face에서 가중치를 받은 뒤 이 두 프레임워크 중 하나로 서빙하는 흐름입니다.

```bash
# Hugging Face에서 MXFP4 버전 다운로드 (626 GB)
# huggingface-cli download Amazon-FMR/Ergo --local-dir ./ergo-mxfp4

# SGLang 또는 vLLM으로 서빙
# (각 프레임워크의 공식 문서에서 모델 경로와 옵션을 확인하세요)
```

자체 호스팅은 데이터가 외부로 나가지 않아야 하는 규제 환경이나, 커스텀 파인튜닝이 필요한 경우에 유리합니다. 단, 수백 GB에서 수 TB에 달하는 가중치를 감당할 GPU 클러스터가 필요합니다.

### 경로 2: Amazon Bedrock API

인프라 없이 바로 사용하고 싶다면 Bedrock을 선택할 수 있습니다. [글로벌 교차 리전 스탠다드 티어 기준 가격은 입력 100만 토큰당 $1, 출력 100만 토큰당 $3입니다](https://mlq.ai/news/amazon-releases-ergo-an-open-weights-coding-model-priced-at-1-per-million-tokens/).

```json
{
  "modelId": "amazon.ergo-1.0",
  "region": "us-east-1"
}
```

Bedrock 모델 ID는 `amazon.ergo-1.0`이며, [2026년 12월 1일부터 Amazon의 AI 코딩 도구 Kiro에서도 사용 가능하다고 Amazon이 밝혔습니다](https://www.unite.ai/amazon-releases-open-weight-ergo-model-for-agentic-coding/).

---

## 설계 대상 작업과 텍스트 전용 제한

Ergo는 소프트웨어 엔지니어링, 디버깅, 멀티스텝 에이전트 워크플로에 맞게 설계된 추론 모델입니다. 100만 토큰의 긴 컨텍스트 창은 대형 코드베이스 분석이나 긴 에이전트 루프에 적합합니다.

단, **텍스트 전용 모델**입니다. [이미지 처리나 코드 실행 환경은 별도로 구성해야 합니다](https://codanics.com/amazon-ergo/). 멀티모달 작업이 필요하다면 다른 모델과 조합해야 합니다.

[Amazon은 자사의 7가지 코딩 벤치마크에서 미국산 오픈 웨이트 모델 중 1위라고 주장합니다](https://wisevoter.com/world/2026/12/03/amazon-releases-ergo-open-weight-ai-model). 그러나 이는 자체 평가 수치로, 독립적인 제3자 검증은 아직 이루어지지 않았습니다.

---

## 개발자·크리에이터가 주목할 포인트

- **오픈 웨이트이므로 파인튜닝 가능**: 도메인 특화 코드나 사내 스타일 가이드에 맞게 커스터마이징할 수 있습니다.
- **Bedrock 가격 구조가 단순**: 입력 $1/M, 출력 $3/M 고정 단가로 비용 예측이 쉽습니다.
- **자체 호스팅 진입 장벽**: MXFP4 기준 626 GB는 개인 개발자에게는 부담이 크므로, 소규모라면 Bedrock API가 현실적입니다.
- **MaaS 창업 계획이 있다면**: 라이선스의 2,000만 달러 조항을 사전에 반드시 검토하세요.

---

Amazon Ergo는 오픈 웨이트 대형 모델 시장에 미국 클라우드 벤더가 처음으로 직접 진입한 사례입니다. 가중치 공개, Bedrock 통합, SGLang/vLLM 지원이라는 세 가지 접점을 동시에 제공한다는 점에서 개발자 선택지가 실질적으로 늘어났습니다. 다만 자체 호스팅의 인프라 비용과 텍스트 전용 제한은 도입 전에 반드시 고려해야 할 현실적인 변수입니다.


## 참고 자료
- [참고 자료 1](https://endoflife.date/api-platform)
- [참고 자료 2](https://developer.atlassian.com/changelog/)
- [참고 자료 3](https://developers.openai.com/api/docs/changelog)
- [참고 자료 4](https://developers.zoom.us/changelog/)
- [참고 자료 5](https://en.wikipedia.org/wiki/Android_17)
- [참고 자료 6](https://developers.openai.com/api/docs/deprecations)
- [참고 자료 7](https://en.wikipedia.org/wiki/Xbox_(app))
- [참고 자료 8](https://en.wikipedia.org/wiki/COSMIC_desktop)
- [참고 자료 9](https://en.wikipedia.org/wiki/Android_16)
- [참고 자료 10](https://realpython.com/ai-news-weekly-2026-12-04/)
- [참고 자료 11](https://en.wikipedia.org/wiki/Sourcegraph)
- [참고 자료 12](https://github.com/Riku4230/ai-update-newsletter-watch/issues/2595)
- [참고 자료 13](https://en.wikipedia.org/wiki/GPT-5.2)
- [참고 자료 14](https://en.wikipedia.org/wiki/ChatGPT)
- [참고 자료 15](https://releasebot.io/updates/anthropic/claude-code)
- [참고 자료 16](https://beevr.ai/blog/ai-coding-agents-november-2026)
- [참고 자료 17](https://www.everydev.ai/p/news-weekly-ai-dev-news-digest-november-28-december-4-2026)
- [참고 자료 18](https://dev.to/magnus_ferm/dev-news-digest-4-dec-2026-1800-3bl1)
- [참고 자료 19](https://dev.to/jamilxt/cursor-is-now-grok-build-what-actually-changes-before-december-7-235c)
- [참고 자료 20](https://dev.to/paullovelace/cursor-is-now-grok-build-what-the-spacex-rebrand-means-for-developers-15nd)
- [참고 자료 21](https://driveteslacanada.ca/news/cursor-now-grok-build/)
- [참고 자료 22](https://www.nacionale.com/en/articles/what-is-grok-build-cursor-renamed-spacex-what-changes-for-users)
- [참고 자료 23](https://www.testmuai.com/blog/cursor-is-now-grok-build/)
- [참고 자료 24](https://en.wikipedia.org/wiki/SpaceXAI)
- [참고 자료 25](https://en.wikipedia.org/wiki/Grok_(chatbot))
- [참고 자료 26](https://en.wikipedia.org/wiki/XAI_(company))
- [참고 자료 27](https://news.sulat.com/2026/12/01/cursor-grok-build/)
- [참고 자료 28](https://thenewstack.io/gemini-live-voice-coding/)
- [참고 자료 29](https://www.cometapi.com/gemini-4-live-released/)
- [참고 자료 30](https://munderdiffl.in/blog/gemini-4-live/)
- [참고 자료 31](https://en.wikipedia.org/wiki/Google_Antigravity)
- [참고 자료 32](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/)
- [참고 자료 33](https://en.wikipedia.org/wiki/Gemini_Robotics)
- [참고 자료 34](https://en.wikipedia.org/wiki/Gemini_(language_model))
- [참고 자료 35](https://technewsreel.com/software-and-development/google-adds-gemini-4-live-voice-interaction-to-antigravity-coding-platform)
- [참고 자료 36](https://urgent.news/2026/12/04/google-just-gave-antigravity-a-voice-heres-why-developers-will-now)
- [참고 자료 37](https://dev.to/ibrahim_moustafa_0b93eaa8/gemini-4-live-and-live-translate-faster-voice-ai-what-is-proven-3f53)
- [참고 자료 38](https://siliconangle.com/2026/12/02/googles-gemini-4-live-and-gemini-4-live-translate-models-are-much-faster-and-smarter/)
- [참고 자료 39](https://www.unite.ai/google-cuts-gemini-4-live-voice-and-translation-latency/)
- [참고 자료 40](https://agentpedia.codes/blog/gemini-4-live-translate-guide)
- [참고 자료 41](https://en.wikipedia.org/wiki/Google_Gemini)
- [참고 자료 42](https://www.beri.net/article/gemini-4-live-translate-launch-0-39s-latency-tau-voice-v2-79-6-pricing-per-minute-preview-enterprise-api-coming-soon-voice-agent-evals)
- [참고 자료 43](https://ashutoshai.com/ai-compass/2026/12/02/)
- [참고 자료 44](https://casrai.org/news/amazon-ergo-open-weight-ai-model-research-2026)
- [참고 자료 45](https://codanics.com/amazon-ergo/)
- [참고 자료 46](https://ppc.land/amazon-makes-its-1-1-trillion-parameter-ergo-model-free-to-download/)
- [참고 자료 47](https://www.unite.ai/amazon-releases-open-weight-ergo-model-for-agentic-coding/)
- [참고 자료 48](https://www.urdupoint.com/technology/en/detail/artificial-intelligence/amazon-releases-ergo-open-weights-model-for-coding-agents-7997.html)
- [참고 자료 49](https://www.how2shout.com/news/amazon-ergo-launched-a-free-open-weight-coding-model-built-for-ai-agents.html)
- [참고 자료 50](https://maccus.fr/en/amazon-ergo-open-weights/)
- [참고 자료 51](https://mlq.ai/news/amazon-releases-ergo-an-open-weights-coding-model-priced-at-1-per-million-tokens/)
- [참고 자료 52](https://wisevoter.com/world/2026/12/03/amazon-releases-ergo-open-weight-ai-model)

커버 이미지: [155LA3](https://commons.wikimedia.org/w/index.php?curid=177510703) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
