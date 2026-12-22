---
title: "DocETL로 문서를 표로 바꿀 때 빈칸을 구분하는 방법"
slug: docetl-llm-declarative-etl-pipeline
date: '2026-12-12'
category: AI Tools
tags:
  - DocETL
  - LLM
  - ETL
  - 데이터파이프라인
  - 오픈소스
  - YAML
  - Python
description: "계약서 세 장에 각각 “수수료 없음”, “수수료 미정”, 수수료 항목 자체가 없는 경우를 넣는다."
cover: /images/posts/daily-2026-12-12/commons-198937996.webp
published: true
automated: true
sources: ["https://github.com/ucbepic/docetl","https://www.vldb.org/pvldb/vol18/p3035-shankar.pdf","https://doi.org/10.14778/3836663.3836673","https://pypi.org/project/docetl/","https://docetl.org"]
editorialLane: practical
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: Shixart1985
  title: >-
    Close-up view of electronic components on a circuit board with metallic caps
    and blue cylinder
  source: 'https://commons.wikimedia.org/w/index.php?curid=198937996'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: cc29cf6a-20c0-4ad7-bd3d-efa81973ddcf
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/b/b2/Close-up_view_of_electronic_components_on_a_circuit_board_with_metallic_caps_and_blue_cylinder.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 832822cf335df74b3f39ae39d90e8366a5e09c561de73ea45be3ccc6743367e8
  verifiedAt: '2026-12-12T13:39:58.202Z'
  originalArtist: >-
    <a href="//commons.wikimedia.org/wiki/User:Shixart1985"
    title="User:Shixart1985">Shixart1985</a>
  changes: Resized and converted to WebP
updated: "2026-12-22"
related: dlt-rest-api-duckdb-pipeline
---
세 결과가 모두 0이면 월 비용을 실제보다 낮게 계산한다. 금액과 근거 문장, 미정 여부를 다른 열에 저장하면 나중에 사람이 읽어야 할 문서만 추릴 수 있다.

DocETL은 UC Berkeley EPIC Data Lab이 만든 MIT 라이선스 오픈소스로, YAML 또는 Python API로 LLM 기반 비정형 문서 파이프라인을 선언적으로 구성합니다. `map / reduce / filter / resolve` 등 의미론적 연산자가 LLM 호출을 오케스트레이션하고, MOAR 옵티마이저가 비용과 정확도를 함께 최적화합니다. Python ≥ 3.10, LLM API 키만 있으면 시작할 수 있습니다.

---

## 왜 DocETL인가

수백 건의 고객 지원 티켓, 계약서, 뉴스 기사를 LLM으로 정제·집계해야 할 때 흔히 마주치는 문제가 있습니다. 각 문서마다 프롬프트를 직접 호출하는 절차적 코드를 작성하다 보면, 긴 문서 처리, 오류 재시도, 비용 추적, 출력 스키마 정합성 유지가 모두 개발자 몫이 됩니다.

[DocETL](https://github.com/ucbepic/docetl)은 이 문제를 선언형으로 해결합니다. 개발자는 "무엇을 추출·변환·집계할지"를 YAML 또는 Python API로 기술하고, DocETL이 LLM 호출 오케스트레이션, 병렬 처리, 파이프라인 최적화를 담당합니다. 논문은 [VLDB 2025에 게재](https://www.vldb.org/pvldb/vol18/p3035-shankar.pdf)되었고, 최신 옵티마이저 MOAR는 [VLDB 2026에 발표](https://doi.org/10.14778/3836663.3836673)되었습니다.

[PyPI 기준 최신 릴리스는 `0.3.0`(2026-06-16)](https://pypi.org/project/docetl/)이며, 2026년 3월 VLDB MOAR 논문 기준으로 GitHub 스타 3,700개를 기록했습니다.

---

## 핵심 개념: 의미론적 연산자

DocETL은 연산자를 두 카테고리로 나눕니다.

**LM 파워드 연산자** — LLM 프롬프트와 출력 스키마로 문서를 처리합니다.

| 연산자 | 역할 |
|---|---|
| `map` | 문서 1건 → 변환된 문서 1건 |
| `parallel_map` | map의 병렬 실행 |
| `reduce` | 여러 문서 → 집계 결과 |
| `filter` | 조건에 맞는 문서만 통과 |
| `resolve` | 동일 엔티티 중복 제거·정규화 |
| `equijoin` | 두 데이터셋 조인 |

**보조 연산자** — LLM을 호출하지 않고 결정론적 변환을 수행합니다(`split`, `gather`, `unnest`). 긴 문서를 청크로 나누거나 중첩 배열을 평탄화할 때 씁니다.

---

## 설치 및 기본 사용

```bash
pip install docetl
```

Python ≥ 3.10이 필요합니다. LLM 호출에는 사용하는 모델 공급자의 API 키가 필요합니다.

---

## 예제 1 — YAML로 고객 티켓 분류

고객 지원 티켓 JSON 파일 100건에서 카테고리와 우선순위를 추출하고, 카테고리별로 집계하는 파이프라인입니다.

[공식 README](https://github.com/ucbepic/docetl)에 명시된 YAML 구조에 따라, `datasets` · `default_model` · `operations` · `pipeline` 섹션으로 구성합니다.

```yaml
# pipeline.yaml
datasets:
  tickets:
    type: file
    path: tickets.json

default_model: gpt-4o-mini

operations:
  - name: classify_ticket
    type: map
    prompt: |
      다음 고객 지원 티켓을 분석하세요.
      티켓 내용: {{ input.body }}
      카테고리(billing/technical/general)와 우선순위(high/medium/low)를 JSON으로 반환하세요.
    output:
      schema:
        category: string
        priority: string

  - name: aggregate_by_category
    type: reduce
    reduce_key: category
    prompt: |
      같은 카테고리의 티켓 {{ inputs | length }}건을 요약하세요.
      공통 문제와 high 우선순위 건수를 포함하세요.
    output:
      schema:
        summary: string
        high_priority_count: integer

pipeline:
  steps:
    - name: process
      input: tickets
      operations:
        - classify_ticket
        - aggregate_by_category
  output:
    type: file
    path: output.json
```

```bash
docetl run pipeline.yaml
```

---

## 예제 2 — Python API로 뉴스 기사 요약

[공식 GitHub](https://github.com/ucbepic/docetl)에 따르면 Python API는 프로덕션 코드와 노트북에 적합합니다. `default_model` 설정 후 `.map()` · `.reduce()` 를 체이닝하고, `.show()`로 5건을 미리보기하거나 `.collect()`로 전체를 실행합니다.

```python
import docetl

docetl.default_model = "gpt-4o-mini"

# 긴 기사는 split → map → gather 패턴으로 처리
result = (
    docetl.load("articles.json")
    .split(split_key="content", chunk_size=1000)   # 보조 연산자: LLM 호출 없음
    .map(
        prompt="다음 단락의 핵심 주장을 한 문장으로 요약하세요: {{ input.content_chunk }}",
        output={"chunk_summary": "string"}
    )
    .gather(gather_key="chunk_summary")             # 보조 연산자: 청크 재조합
    .reduce(
        reduce_key="article_id",
        prompt="단락 요약들을 종합해 최종 기사 요약을 작성하세요: {{ inputs | map(attribute='chunk_summary') | join(' ') }}",
        output={"final_summary": "string"}
    )
)

result.show()   # 5건 미리보기
# result.collect()  # 전체 실행
```

`split → map → gather` 패턴은 컨텍스트 한도를 초과하는 긴 문서를 처리할 때 권장되는 구조입니다.

---

## MOAR 옵티마이저: 비용과 정확도의 균형

[VLDB 2026 MOAR 논문](https://doi.org/10.14778/3836663.3836673)에 따르면, MOAR(Multi-Objective Agentic Rewrites)는 30개 이상의 디렉티브를 제공합니다. 연산자를 개별 최적화하면 전체 최적 계획을 얻을 수 없다는 점에 착안해, **전체 파이프라인 맥락에서** 리라이트를 탐색하는 전역 탐색 알고리즘을 설계한 것이 특징입니다.

논문이 보고한 비용 사례: 최적화 비용 $2.37를 포함해 총 $3.65의 LLM API 비용이 소요되었습니다. 오픈소스 LLM을 사용할 경우 이 비용은 미미해진다고 논문은 명시합니다.

`gpt-4o-mini`가 기본 최적화 모델로 쓰이며, [v0.2.6(2025-12-28) 릴리스](https://pypi.org/project/docetl/)부터 폴백 모델 지원이 추가되어 공급자 장애 시 대체 모델로 전환할 수 있습니다.

---

## 한 문장에 불만이 두 개일 때의 집계

‘배송은 늦었고 포장도 찢어졌지만 제품은 좋았다’는 후기 한 건이다. 배송과 포장 불만을 각 한 번씩 세면 불만 유형은 두 건이지만 불만을 제기한 고객은 한 명이다. 추출 전에 어느 숫자를 보고할지 정한다.

후기 ID와 근거 문장을 유지한 채 유형별로 행을 펼친다. 유형 분포는 펼친 행으로 계산하고 고객 비율은 중복을 뺀 고객 ID로 계산한다. 같은 표에서 두 지표를 계산할 때 분모를 적어 두면 비율이 100%를 넘은 이유를 설명할 수 있다.

## 주의할 점

- **비용은 LLM 호출량에 비례합니다.** 처리 문서 수와 사용하는 모델에 따라 크게 달라지므로, `.show()`로 소규모 미리보기를 먼저 실행해 비용을 가늠하는 것이 좋습니다.
- **프로젝트 거버넌스**: DocETL은 UC Berkeley 연구 랩 소속 프로젝트로 운영 중입니다. 프로덕션 의존 전에 프로젝트 지속성을 고려하세요.
- **DocWrangler UI**: DocETL을 백엔드로 사용하는 시각적 인터페이스가 별도로 존재하나, 현재 릴리스 상태와 설치 방법은 [공식 사이트](https://docetl.org)에서 직접 확인하세요.
- **v0.3.0 세부 변경 목록**: PyPI에서 릴리스 날짜(2026-06-16)는 확인되나 구체적 변경 내역은 [GitHub 릴리스 페이지](https://github.com/ucbepic/docetl)에서 직접 확인하세요.

---

## 마치며

DocETL은 "LLM으로 문서를 처리하고 싶은데, 프롬프트 루프를 직접 짜기 번거롭다"는 개발자에게 실용적인 선택지입니다. YAML 선언만으로 파이프라인을 구성하고, MOAR 옵티마이저가 비용·정확도 균형을 자동으로 탐색합니다. 저널리즘·법률·의료·정책·금융 등 비정형 문서가 많은 도메인에서 LLM 파이프라인의 첫 시작점으로 검토해볼 만합니다.

- 공식 사이트: [docetl.org](https://docetl.org)
- GitHub: [ucbepic/docetl](https://github.com/ucbepic/docetl)
- PyPI: [pypi.org/project/docetl](https://pypi.org/project/docetl/)

커버 이미지: [Shixart1985](https://commons.wikimedia.org/w/index.php?curid=198937996) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
