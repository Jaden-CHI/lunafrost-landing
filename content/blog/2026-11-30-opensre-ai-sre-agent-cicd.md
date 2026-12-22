---
title: "OpenSRE가 고친 CI를 다시 실패시켜 보는 이유"
slug: opensre-ai-sre-agent-cicd
date: '2026-11-30'
category: AI Tools
tags:
  - OpenSRE
  - CI/CD
  - SRE
  - AI에이전트
  - DevOps
  - LangGraph
  - Python
  - 오픈소스
  - 인시던트관리
description: "테스트를 건너뛰어 초록색이 된 경우를 걸러내려면 원래 실패한 입력을 별도 회귀 테스트로 보관한다."
cover: /images/posts/daily-2026-11-30/commons-150801116.webp
published: true
automated: true
sources: ["https://github.com/Tracer-Cloud/opensre","https://gitstock.org/trending/2026-11-30","https://github.com/Tracer-Cloud/opensre/","https://github.com/Tracer-Cloud/opensre/releases/tag/v0.1.2026.11.25"]
editorialLane: github
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: Ogidya
  title: >-
    Framework Laptop 13 - 2023 AMD Ryzen - Internal motherboard and component
    view.jpg
  source: 'https://commons.wikimedia.org/w/index.php?curid=150801116'
  license: CC BY 4.0
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons direct
  imageId: commons-150801116
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/8/86/Framework_Laptop_13_-_2023_AMD_Ryzen_-_Internal_motherboard_and_component_view.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: f454cc4e59b150782b905b3d7db3b39942b21b845a216d64c6e98bebc1bfc7da
  verifiedAt: '2026-11-30T06:06:25.868Z'
  originalArtist: >-
    <a href="//commons.wikimedia.org/wiki/User:Ogidya"
    title="User:Ogidya">Ogidya</a>
  changes: Resized and converted to WebP
updated: "2026-12-22"
related: agent-autoloop-cli-background-loop
---
수정 전 커밋에서 실패하고 수정 후에 통과하는지 대조한 뒤 전체 실행 건수도 비교한다. 건수가 줄었다면 빠진 테스트부터 검토한다.

[`Tracer-Cloud/opensre`](https://github.com/Tracer-Cloud/opensre)는 실패한 CI 체크를 읽고, 로그·지표·트레이스를 바탕으로 근본 원인을 추적한 뒤, 증거 링크와 함께 수정 사항을 대화 형식으로 제시하는 오픈소스 AI SRE 에이전트입니다. Python·LangGraph 기반, Apache-2.0 라이선스, 현재 공개 알파 상태입니다.

---

## 왜 CI가 빨갛게 남아 있는가

빌드가 실패하면 대부분의 팀은 로그를 훑고, 추측하고, 재실행을 반복합니다. 근본 원인 분석(RCA)은 시니어 엔지니어의 컨텍스트에 의존하는 경우가 많고, 그 시간이 쌓이면 적색 메인 브랜치가 며칠씩 유지되기도 합니다.

[OpenSRE](https://github.com/Tracer-Cloud/opensre)는 이 흐름을 에이전트로 자동화하려는 시도입니다. Tracer Cloud가 공개한 이 저장소는 "세계 최초 오픈소스 AI SRE"를 표방하며, CI/CD 신뢰성과 운영 환경 인시던트 조사를 하나의 에이전트로 처리합니다.

[gitstock.org 2026-11-30 관측](https://gitstock.org/trending/2026-11-30) 기준 ★16,713, 포크 2,273개이며 당일 309스타가 추가되었습니다.

---

## OpenSRE가 하는 일

README가 명시한 에이전트 작동 흐름은 다음 네 단계입니다.

1. **컨텍스트 획득** — 실패한 CI 체크, 최근 커밋·배포, 로그·지표·트레이스를 수집합니다.
2. **민감 정보 마스킹** — 외부 LLM 호출 전 민감 식별자를 선택적으로 가립니다.
3. **교차 추론** — 연결된 시스템에 걸쳐 추론하며 CI 실패와 코드 실패를 구분합니다.
4. **대화형 응답** — 증거 링크와 함께 대화 형태로 결과를 제시합니다.

[README](https://github.com/Tracer-Cloud/opensre/)가 제시하는 네 가지 이점은 다음과 같습니다.

- 빠른 적색 빌드 복구
- 단순 재실행 대신 근본 원인 수정
- CI 비용 가시화(실패율·개발자 소요 시간·메인 브랜치 적색 유지 시간)
- 모든 엔지니어에게 시니어 수준의 컨텍스트 제공

---

## 기술 스택과 저장소 구조

주 언어는 **Python(≥3.12 필요)**, 에이전트 파이프라인은 **LangGraph**로 구성됩니다. `langgraph.json`은 호스팅된 에이전트 런타임을 위한 LangGraph 배포 설정을 담고 있습니다.

저장소 디렉터리 구조([GitHub](https://github.com/Tracer-Cloud/opensre/)):

```
app/          # 에이전트 로직, CLI, 툴, 통합, LangGraph 파이프라인
tests/        # 유닛·통합·e2e·카오스 엔지니어링 테스트
docs/         # 사용자 문서
.github/      # CI 워크플로
langgraph.json
```

라이선스는 **Apache-2.0**입니다.

---

## 대표 워크플로 세 가지

[README](https://github.com/Tracer-Cloud/opensre/)가 명시한 주요 사용 시나리오입니다.

### 1. 저장소 CI 신뢰성 분석

에이전트가 저장소 전체의 CI 실패 패턴을 분석하고 반복 실패 원인을 정리합니다.

### 2. PR의 실패 체크 수정

특정 PR에서 실패한 체크를 에이전트가 조사하고, 수정 사항을 사용자가 검토할 수 있도록 제출합니다.

### 3. CI를 계속 초록으로 유지하는 에이전트 설정

헤드리스 CLI 모드(`opensre` 단독 실행)를 사용하면 터미널·스크립트·CI 잡에서 비대화식(non-interactive)으로 에이전트 1턴을 실행할 수 있습니다. 이를 활용해 CI 잡 자체에 에이전트를 삽입하는 구성이 가능합니다.

---

## 설치 및 현재 상태

최신 릴리스는 [`v0.1.2026.11.25`](https://github.com/Tracer-Cloud/opensre/releases/tag/v0.1.2026.11.25)(2026-11-25 00:00 UTC 배포)입니다. Linux·macOS 환경에서는 아래 명령으로 설치하며, Windows는 WSL을 사용합니다.

```bash
curl -fsSL https://install.opensre.com | bash -s -- --release --version 0.1.2026.11.25
```

Docker 이미지 사용 방식은 퀵스타트 문서에 별도로 안내되어 있습니다.

2026-11-25 기준 이슈 20개, PR 16개가 열려 있습니다.

---

## 마지막 오류보다 먼저 읽을 로그

가상 기록을 시간 순으로 놓아 보자. 10:02 의존성 설치 실패, 10:03 테스트 파일 없음, 10:04 결과 업로드 실패다. 마지막 문장만 보면 저장소 문제처럼 보이지만 테스트 파일은 처음부터 만들어지지 않았다.

첫 실패를 고친 뒤 같은 커밋으로 재실행해 뒤의 두 오류가 함께 사라지는지 본다. 사라지지 않으면 별도 문제로 분리한다. 원인 분석 보고서에는 이처럼 가설을 틀렸다고 판정할 수 있는 확인 절차가 있어야 한다.

## 주의할 점

[README](https://github.com/Tracer-Cloud/opensre/)는 **공개 알파** 상태를 명시합니다. 핵심 워크플로는 초기 탐색에 활용할 수 있지만, API와 통합 방식은 변경될 수 있습니다.

Tracer Cloud는 운영 파이프라인 연결 전에 **읽기 전용 접근과 선택한 모델로 범위를 제한**한 뒤 에이전트를 먼저 측정하는 방식을 권장합니다. OpenSRE는 셀프호스트 에이전트로 설계되었으며, 자체 인프라와 모델 위에서 실행됩니다.

지원 모델 목록이나 Cloud 관리형 옵션의 가격·조건은 현재 1차 출처(README, 릴리스 노트)에서 확인되지 않아 이 글에서는 다루지 않습니다.

---

## 개발자·SRE에게 주는 시사점

CI 에이전트라는 카테고리 자체는 새롭지 않지만, OpenSRE의 접근은 구체적입니다. 로그 요약에 그치지 않고 커밋·배포·지표를 교차 추론해 CI 실패와 코드 실패를 구분하는 단계까지 목표로 합니다. LangGraph 파이프라인을 직접 뜯어볼 수 있는 오픈소스 구조도 커스터마이징을 고려하는 팀에게 유리합니다.

알파 단계인 만큼 프로덕션 파이프라인에 바로 연결하기보다는, 실험용 저장소에서 CI 패턴 분석 용도로 먼저 써보는 방향이 현실적입니다.

---

**저장소:** [github.com/Tracer-Cloud/opensre](https://github.com/Tracer-Cloud/opensre) · **확인일:** 2026-11-30

커버 이미지: [Ogidya](https://commons.wikimedia.org/w/index.php?curid=150801116) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
