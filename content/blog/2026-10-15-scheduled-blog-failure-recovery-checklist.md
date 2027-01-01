---
title: '사진을 못 찾은 날, 블로그 본문도 없었던 이유'
slug: scheduled-blog-failure-recovery-checklist
date: '2026-10-15'
category: App Dev
tags:
  - GitHub Actions
  - 장애 분석
  - 블로그
  - 검토 워크플로
description: >-
  실패한 예약 실행과 변경 후 수동 실행을 비교했다. HTTP 429가 본문 생성을 막은 원인과 초안 PR 방식으로 바꾼 뒤에도 남은 검증
  과제를 공개한다.
published: true
automated: true
recoveredAt: '2026-10-19T04:50:33.694Z'
cover: /images/posts/scheduled-blog-failure-recovery-checklist/commons-147434244.webp
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: Bill Smith
  title: Intel Microprocessors over time
  source: 'https://commons.wikimedia.org/w/index.php?curid=147434244'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: 3740b814-46c8-49bd-a356-cc9109ecccc2
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/8/8b/Intel_Microprocessors_over_time.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 069f4ed689012237dd487ffd3c29d3632ac6ad1fa89428a6407b84c76b5c7b14
  verifiedAt: '2026-10-19T04:53:28.195Z'
  originalArtist: Bill Smith
  changes: Resized and converted to WebP
updated: '2027-01-01'
related: blog-open-images-license-and-deduplication
fieldNoteDate: '2027-01-01'
---
12월 22일 예약 작업은 1분 26초 만에 끝났다. 마지막에 보이는 문구는 종료 코드 1과 Node.js 버전 경고였다. 그 두 줄만 읽어서는 왜 글 파일이 한 개도 없는지 설명할 수 없었다.

![사진을 못 찾은 날, 블로그 본문도 없었던 이유 · 실행 기록](/images/posts/actions-cover-outage-postmortem/cover.png)

## 실패를 설명한 두 줄

[예약 실행 50981470980](https://github.com/Jaden-CHI/lunafrost-landing/actions/runs/50981470980)의 앞쪽에는 Commons 검색 오류가 있었다. 다른 후보를 찾던 중에는 이런 기록이 남았다.

~~~text
openverse search unavailable for circuit board: Image provider HTTP 429
No unused verified open image available; providers may be unavailable. No duplicate image published.
~~~

당시 `235c967` 버전의 생성 스크립트에서 `await stockCover(...)`가 `await research(...)`보다 앞에 있었다. 사진을 먼저 확보해 유료 조사 비용을 아끼는 순서였다. 검증한 사진이 없으면 예외가 발생했고, 그날은 조사 함수에 도달하지 못했다. 이미지 오류가 본문까지 사라지게 한 이유다.

## 비용을 아끼던 순서를 왜 바꿨나

지금은 글과 사진을 사람이 함께 검토한다. 초안에 사진이 빠져도 검토할 본문이 있는 편이 낫다. [변경 커밋](https://github.com/Jaden-CHI/lunafrost-landing/commit/8fd0542)에서는 글을 검사하고 복구용 원고를 저장한 다음 사진을 찾도록 바꿨다.

모든 오류를 무시하지는 않는다. 초안 모드이면서 검증된 미사용 이미지가 없다는 오류일 때만 빈 커버를 허용한다. 이때 PR에 사진 보완 요청을 표시한다. 원고 작성 비용은 이미 발생한다는 점이 이전 방식과의 차이다.

| 항목 | 예약 실행 | 변경 후 수동 실행 |
| --- | --- | --- |
| 실행 번호 | 50981470980 | 51049208340 |
| 경과 시간 | 1분 26초 | 4분 25초 |
| 남은 결과 | 이미지 후보 소진 오류 | 검토용 PR 6번 |
| 운영 사이트 공개 | 없음 | 없음 |

실행 시간이 늘었다고 처리 성능이 나빠졌다고 볼 수 없다. 첫 실행은 본문을 쓰기 전에 멈췄고 두 번째는 빌드와 PR 생성까지 마쳤다.

## 수동 성공으로 확인하지 못한 것

[수동 시험](https://github.com/Jaden-CHI/lunafrost-landing/actions/runs/51049208340)에서는 사진도 확보했다. 따라서 실제 공급처 장애가 반복됐을 때 빈 커버로 PR이 만들어지는 경우까지 입증한 것은 아니다. 다음 회귀 시험에서는 후보 소진을 의도적으로 재현해 PR 본문에 보완 요청이 붙는지 봐야 한다.

또 하나의 구분이 있다. 공개 저장소의 PR은 홈페이지에 발행되기 전에도 읽을 수 있다. 외부에 보여 주면 안 되는 초안은 PR을 열기 전까지 로컬에 둔다.

## 이미지 작업을 별도 잡으로 분리한다면

또 다른 방법은 이미지 작업의 성공 여부를 needs로 전달해 본문 검사를 계속하는 것이다. 이때 워크플로 전체에 실패 무시를 걸면 글 검증 오류까지 놓친다. 이 사이트는 잡을 더 나누지 않고 사진 후보가 소진된 경우만 처리했다. 두 방식 모두 최종 검토에서 사진이 빠졌음을 알 수 있어야 한다.

## 성공 조건을 네 가지로 분리하기

첫째는 생성 성공입니다. 제목과 본문이 정상적인 형식으로 준비됐는지 확인합니다. 둘째는 콘텐츠 검증입니다. 이미지 파일, 출처, 슬러그, 날짜가 올바른지 확인합니다. 셋째는 저장소 반영이고, 넷째는 실제 홈페이지에서 새 글이 열리는 상태입니다.

| 단계 | 남겨야 할 증거 |
|---|---|
| 생성 | 초안 파일과 종료 상태 |
| 검증 | 테스트 결과와 이미지 경로 |
| 저장 | 커밋 식별자 |
| 배포 | 게시물 URL과 실제 응답 |

작업 화면이 성공이라고 표시되는 것과 독자에게 글이 보이는 것은 같은 일이 아닙니다. 게시물 URL과 이미지 URL을 실제로 요청하는 검사가 마지막에 있어야 합니다.

## 초안 복구와 재생성 구분하기

복구 산출물이 남아 있다면 초안을 가져와 누락된 이미지나 메타데이터만 보완합니다. 전체 작업을 다시 실행하면 같은 주제의 새 글을 또 만들 수 있습니다. 보관 기간이 지나 원본이 없다면 없는 초안을 복원했다고 표현하지 말고 대체 글을 작성해야 합니다.

복구 글의 목록 날짜를 원래 일정에 맞추더라도 실제 복구 시점은 별도 필드에 보관하는 편이 좋습니다. 운영 이력을 확인하거나 같은 날짜를 두 번 처리하지 않도록 하는 데 도움이 됩니다.

## 예약 시간은 실행 보장이 아닙니다

[GitHub의 예약 실행 설명](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)은 부하 상황에서 예약 작업이 지연될 수 있음을 안내합니다. 매일 오전 특정 시각으로 cron을 설정했다고 해서 독자가 정확히 그 시각에 글을 볼 수 있다고 약속해서는 안 됩니다.

예약일 기준으로 이미 공개된 자동 글이 있는지 검사하고, 실패하면 알림을 남기며, 복구 뒤에는 실제 페이지를 확인하는 세 가지 장치가 필요합니다. 정시 발행이 중요한 서비스라면 초안을 미리 준비하는 방식과 별도의 스케줄러도 검토해야 합니다.

## 11월 7일부터 14일까지의 빈칸을 복구한 방식

이 블로그의 11월 7일자 [Dify 글](/blog/dify-self-host-rag-chatbot-ai-workflow-guide)은 실제로 14일에 보완 발행했다. 목록 날짜만 보면 일주일의 지연을 알 수 없으므로 원래 편성일과 복구 시각을 별도로 남겼다.

[날짜 처리 코드](https://github.com/Jaden-CHI/lunafrost-landing/blob/6128e03/scripts/blog-dates.mjs)는 양 끝을 포함해 최대 14일만 받고 이미 공개된 자동 발행일을 건너뛴다. 예컨대 8일 중 3일만 성공한 뒤 다시 실행하면 남은 다섯 날짜만 대상이다. 복구 뒤에는 파일 개수보다 날짜별 공개 글 수와 실제 주소를 확인한다.

커버 이미지: [Bill Smith](https://commons.wikimedia.org/w/index.php?curid=147434244) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
