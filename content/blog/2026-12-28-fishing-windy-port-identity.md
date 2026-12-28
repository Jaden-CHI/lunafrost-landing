---
title: Fishing Windy에서 영목항이 완도로 바뀌지 않게 하는 법
slug: fishing-windy-port-identity
date: '2026-12-28'
category: App Dev
tags:
  - Fishing Windy
  - Flutter
  - 데이터 동기화
  - 회귀 테스트
description: >-
  로컬과 서버가 같은 번호를 서로 다른 항구에 쓴다면 즐겨찾기는 무엇을 믿어야 할까? 실제 저장소의 모의 응답과 Flutter 테스트로
  확인했다.
cover: /images/posts/fishing-windy-port-identity/cover.png
published: true
fieldNoteDate: '2026-12-28'
---
즐겨찾기에 저장한 영목항의 번호가 FS_007이다. 서버에서 똑같은 번호와 함께 ‘완도 선착장’이 도착한다. 최신 데이터라는 이유로 덮어쓰면 사용자는 항구를 바꾸지 않았는데도 다른 곳을 보게 된다.

이 조합은 운영 장애를 추정해 만든 이야기가 아니다. Fishing Windy의 `test/forecast_port_identity_test.dart`에 들어 있는 **모의 서버 응답**이다. 실제 서비스에서 이용자의 위치가 바뀌었다는 뜻도 아니다.

## 응답을 받았을 때가 더 까다롭다

`lib/data/fishing_spot_repository.dart`는 앱에 들어 있는 항구 목록을 먼저 읽는다. 서버에 연결할 수 없으면 이 목록을 반환한다. 연결에 성공해도 응답을 그대로 반환하지 않고 `_mergeRows`에서 같은 ID가 가리키는 대상을 비교한다.

~~~dart
if (seed != null &&
    (row['name'] != seed['name'] ||
        row['lat'] != seed['lat'] ||
        row['lon'] != seed['lon'])) {
  continue;
}
~~~

예제의 완도 행은 이 지점에서 제외된다. 마지막에 로컬 목록을 순회하며 승인된 행이 없으면 원래 행을 사용한다. 충돌한 항구 자체가 목록에서 사라지지 않는 이유다.

## 번호를 바꿔야 할 때와 버려야 할 때

| 테스트 입력 | 검사한 결과 |
| --- | --- |
| FS_007에 완도 이름과 좌표를 붙인 목록 | 로컬 FS_007은 영목항, 위도 36.3996148 유지 |
| 정상적인 완도 서버 목록 | 로컬 완도 ID인 FS_020으로 연결 |
| 서버 번호가 연결되지 않은 항구 9개 | 같은 번호를 추측해 보낸 요청 0건 |

첫 행만 통과하면 완도 데이터를 늘 버리는 코드도 성공해 버린다. 두 번째 행이 있어야 잘못 온 완도와 올바르게 연결된 완도를 구별한다.

## 실행한 범위

~~~sh
flutter test --no-pub --reporter expanded test/tide_summary_service_test.dart test/forecast_port_identity_test.dart
~~~

두 파일을 함께 실행해 32개 테스트가 통과했다. 이 숫자는 항구 수가 아니다. 03시부터 12시까지 네 표본에서 06시의 조위가 1.4m이고 전체 차이가 1.9m인지 검사하는 조석 테스트도 포함한다.

이 방식에는 대가가 있다. 실제로 이름이 바뀌거나 좌표가 정정된 항구도 기존 값과 다르면 거부된다. 다음 점검에서는 거부한 행을 모아 표기 변경과 다른 항구의 충돌을 구분하는 편이 낫다. 비교 조건을 먼저 느슨하게 풀면 처음의 문제가 돌아온다.
