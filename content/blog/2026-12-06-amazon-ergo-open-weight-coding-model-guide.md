---
title: "Amazon Ergo 호스팅 비용을 통과한 수정 건수로 비교하기"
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
description: "한 달에 30만 원으로 수정 100건을 제안해 60건을 채택했다면 건당 5천 원이다."
cover: /images/posts/daily-2026-12-06/commons-177510703.webp
published: true
automated: true
sources: ["https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html","https://aws.amazon.com/bedrock/pricing/"]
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
updated: "2026-12-22"
related: claude-platform-google-cloud-anthropic-managed
---
40만 원으로 100건을 채택하는 환경은 월 지출이 커도 건당 4천 원이다. 이 가상 비교에서 채택 조건은 두 환경 모두 같은 테스트와 사람의 리뷰를 통과하는 것이다.

Amazon Ergo 1.0으로 코딩 작업을 처리할 때 첫 질문은 ‘가중치를 받을 수 있는가’보다 ‘한 달에 몇 건을 검토까지 끝내는가’에 가깝다. 같은 모델이라도 업무 시간에만 짧게 사용하는 팀과 야간에도 대량 작업을 돌리는 팀은 서버를 쓰는 시간이 다르다.

## 전체 파라미터와 활성 파라미터 구분하기

[AWS의 Ergo 1.0 모델 카드](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html)는 전체 1.1조 파라미터 가운데 토큰당 550억 개가 활성화되는 구조를 설명한다. 비율로는 5%다. 이 값은 추론 중 선택되는 비율이지 전체 가중치의 5%만 저장해도 된다는 의미는 아니다.

자체 호스팅을 검토한다면 배포 형식, 동시 요청 수, 문맥 길이에 따라 필요한 메모리를 따로 확인한다. 단일 요청의 속도만 보고 동시 처리 가능 인원을 정하면 긴 작업이 몰릴 때 대기열을 과소평가하기 쉽다.

## Bedrock 비용을 한 작업 단위로 계산하기

위 모델 카드에 기재된 입력 100만 토큰당 1달러, 출력 100만 토큰당 3달러를 적용한 가정이다. 입력 4만 토큰, 출력 5천 토큰을 쓰는 수정 요청이라면 입력 0.04달러에 출력 0.015달러를 더해 0.055달러다. 같은 요청 1,000건이면 55달러이고 전부 한 번씩 재시도하면 110달러다.

이 계산은 모델 사용료만 다룬다. 실제 계약과 리전별 요금은 [Bedrock 가격표](https://aws.amazon.com/bedrock/pricing/)에서 다시 확인해야 한다. 저장소를 읽는 도구나 빌드 비용은 별도다.

## 팀별로 비교할 항목

| 상황 | 먼저 측정할 값 | 판단할 때 빠뜨리기 쉬운 것 |
|---|---|---|
| 간헐적 코드 리뷰 | 하루 최대 동시 요청 수 | 자체 서버가 쉬는 시간 |
| 야간 일괄 수정 | 마감 전 통과한 검사 수 | 재시도와 대기열 |
| 사내 코드 처리 | 외부 전송 가능 범위 | 로그와 백업에 남는 코드 |

동일한 저장소와 테스트 명령으로 짧은 함수 수정과 여러 파일에 걸친 변경을 나눠 비교한다. 가중치 공개 여부만으로 재배포나 서비스 제공 권리를 추정하지 말고 적용할 라이선스 원문을 확인한다.

## 월 비용을 ‘통과한 수정 한 건’으로 나누기

예산을 비교하는 가상 사례다. 월 고정비 60만 원인 자체 서버에서 검사를 통과한 수정이 300건이면 건당 2천 원이다. 같은 서버가 100건만 처리하면 6천 원으로 오른다. 여기에 운영 인건비와 가변 비용은 아직 포함하지 않았다.

외부 API도 최초 생성뿐 아니라 실패한 시도와 재검토 비용을 같은 기간에 합산한다. 요청 수가 아니라 동일한 테스트를 통과한 수정 건수를 분모로 써야 재시도가 잦은 구성이 싸 보이는 착시를 줄일 수 있다.

커버 이미지: [155LA3](https://commons.wikimedia.org/w/index.php?curid=177510703) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
