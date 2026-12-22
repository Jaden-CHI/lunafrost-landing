---
title: "DeepSeek 작업을 검색·파일·음성으로 나눌 때 남길 기록"
slug: deepseek-app-tools-api-web-search-file-voice
date: '2026-11-15'
category: AI Tools
tags:
  - DeepSeek
  - API
  - 웹검색
  - 음성
  - 파일파싱
  - OCR
  - 개발자도구
description: "회의 날짜가 잘못 읽혔다면 검색 결과의 날짜, 문서에서 추출한 날짜, 음성 합성에 전달한 문자열을 거꾸로 대조한다."
cover: /images/posts/daily-2026-11-15/commons-95608091.webp
published: true
automated: true
sources: ["https://api-docs.deepseek.com/"]
editorialLane: updates
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: mikemacmarketing
  title: Artificial Intelligence & AI & Machine Learning.jpg
  source: 'https://commons.wikimedia.org/w/index.php?curid=95608091'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons direct
  imageId: commons-95608091
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/f/f3/Artificial_Intelligence_%26_AI_%26_Machine_Learning.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 60cd5f8296fb458ccb766ef5ba9dc2fdf4570b6312ce69c66ca15fc1bfd8999a
  verifiedAt: '2026-11-15T04:45:20.611Z'
  originalArtist: mikemacmarketing
  changes: Resized and converted to WebP
updated: "2026-12-22"
related: gemini-25-api-auto-routing-december-2026
---
마지막 문자열까지 맞는데 낭독만 틀렸다면 검색을 반복할 필요가 없다. 중간 기록에는 원문 전체 대신 해당 문장과 문서 위치만 남긴다.

검색 결과를 찾아 회의 문서와 대조한 뒤 한 문장으로 읽어 주는 기능을 만든다고 하자. 앱에서 이 작업을 할 수 있어도 개발자용 API가 같은 기능을 한 요청에 제공한다는 뜻은 아니다. 이전 글의 단일 엔드포인트와 일괄 요금 설명은 이 구분이 불분명해 제외했다.

## 먼저 텍스트 입력만으로 기준 만들기

[DeepSeek 공식 API 시작 문서](https://api-docs.deepseek.com/)에서 요청 형식과 모델 목록을 확인한다. SDK 연결이 되는지 보는 첫 시험에서는 외부 URL도 파일도 넘기지 않는다. 대신 출처와 날짜를 적은 짧은 문장 두 개를 직접 입력한다.

> 공지 A: 정기 점검은 금요일 10시 예정.

> 공지 B: 금요일 점검은 취소하며 다음 날짜는 미정.

기대하는 요약은 ‘금요일 점검 취소, 다음 일정 미정’이다. 두 공지를 모두 인용하면서도 금요일 10시를 다음 일정으로 읽어 준다면 검색을 붙이기 전에 취소와 정정 규칙부터 다듬는다.

## 기능별로 나눌 계약

| 단계 | 입력 | 다음 단계에 넘길 것 |
|---|---|---|
| 검색 | 검색어와 허용 출처 | 원문 주소, 게시 시각, 검색 시각 |
| 파일 읽기 | 공개 예제 문서 | 해당 페이지와 추출한 문장 |
| 요약 | 출처가 표시된 문장 | 결론과 근거, 모르는 항목 |
| 음성 변환 | 승인된 문안 | 녹음 결과와 사용한 대본 |

각 단계가 실제로 선택한 API에서 지원되는지는 별개의 확인 사항이다. 특히 웹 주소를 문자열로 보내는 것만으로 원문을 읽었다고 판단하지 않는다. 검색 결과가 없을 때는 ‘찾지 못함’과 ‘검색 실행 실패’를 구분해서 표시한다.

## 비용도 최종 성공 건수로 계산하기

외부 검색, 문서 변환, 모델 호출, 음성 생성에 각각 사용한 비용을 더한다. 실패한 재시도도 포함하고 최종 검토를 통과한 안내 건수로 나눈다. 검색에 성공했더라도 대본이 폐기된 경우는 분모에 넣지 않는다. 이 예시는 시스템 설계안이며 제품의 실행 결과나 요금 견적은 아니다.

## 한 번에 실패한 요청을 세 조각으로 나누기

회의 자료의 ‘다음 배포는 3월 8일’을 읽어 일정 안내 음성을 만드는 과제다. 원문에서 날짜를 잘못 읽은 것인지, 요약 중 바뀐 것인지, 음성에서 다르게 읽은 것인지 최종 파일만 들어서는 알 수 없다.

추출 문장, 요약문, 발음용 대본을 같은 작업 번호로 비교한다. 날짜가 처음 달라진 단계만 다시 처리하고 나머지는 보존한다. 외부 문서를 보낼 수 없는 경우엔 공개 예문으로 기능부터 비교한다.

커버 이미지: [mikemacmarketing](https://commons.wikimedia.org/w/index.php?curid=95608091) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
