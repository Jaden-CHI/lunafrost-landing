---
title: "GPT-5·o3 API 전환 전 실제 호출 경로를 찾는 법"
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
description: "모델 이름을 일괄 치환하기 전에 어떤 작업이 아직 그 이름을 보내는지 확인하자."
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
updated: "2026-12-22"
related: gemini-25-api-auto-routing-december-2026
---
설정 파일에 적힌 기본값과 실제로 실행되는 야간 배치의 값이 다를 수 있다. 이 글은 특정 모델의 종료를 단정하지 않고 교체 대상을 찾고 검증하는 절차를 다룬다.

## 먼저 종료 대상과 내 요청을 대조한다

[OpenAI API 지원 종료 목록](https://developers.openai.com/api/docs/deprecations/)에서 공지된 모델 식별자, 적용 날짜, 대체 경로를 직접 대조한다. 제품 화면에서 보이는 이름과 API 요청의 모델 이름은 구분해야 한다. 목록에 일치하는 항목이 없다면 종료를 전제로 변경하지 않는다.

이 글의 이전 버전에서는 이차 자료의 대체 모델과 비용을 바탕으로 전환을 권했다. 실제 계정에서 요청과 비용을 재현하지 못해 해당 표와 실행 예시를 제거했다.

## 배치와 대화창이 같은 설정을 쓴다는 가정부터 확인하기

저장소의 추적 파일에서 후보를 찾는 예다. 출력은 파일 경로로 한정한다.

~~~sh
git grep -ilE 'gpt-5|(^|[^[:alnum:]])o3([^[:alnum:]]|$)'
~~~

검색 결과에는 과거 문서와 테스트 데이터도 섞인다. 반대로 배포 환경에서만 설정한 값은 나오지 않는다. 실제 요청을 보내기 직전에 작업 이름과 모델 식별자, 호출 경로를 기록하되 키나 사용자 본문은 남기지 않는다.

| 가상의 호출 위치 | 점검할 동작 | 통과 기준 |
| --- | --- | --- |
| 고객 대화창 | 답변 도중 취소 | 취소 후 추가 메시지가 표시되지 않음 |
| 야간 요약 | 빈 원문이 섞인 세 건 | 빈 입력만 건너뛰고 두 건 저장 |
| 주문 분류 | 같은 요청 재전송 | 주문 상태 변경은 한 번만 발생 |

## 전환 결과를 비교할 때

우선 외부에 영향을 주지 않는 복사본으로 새 경로를 시험한다. 원래 처리하던 입력을 고정하고 오류 건수와 재시도 횟수, 저장된 결과를 대조한다. 도구 호출을 동반한다면 실제 발송과 결제 대신 호출 인자만 기록한다.

예를 들어 요청 비용이 1,000원에서 900원으로 줄어도 정상 처리 건수가 100건에서 75건으로 떨어지면 성공 한 건당 10원에서 12원으로 올라간다. 이 숫자는 계산 예시이며 제품 단가가 아니다.

이미 종료된 경로는 복구 수단으로 쓸 수 없다. 새 경로가 검증을 통과하지 못하면 해당 작업을 대기열에 남기고 검증한 대안만 사용한다. 복구 뒤에는 대기 중이던 요청이 두 번 처리되지 않았는지 주문 번호 단위로 확인한다.

커버 이미지: [germanium from Eichwalde, Germany](https://commons.wikimedia.org/w/index.php?curid=41977834) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
