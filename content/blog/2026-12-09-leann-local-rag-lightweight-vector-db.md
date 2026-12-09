---
title: 'LEANN: 임베딩 저장 없이 로컬 RAG를 돌리는 경량 벡터 DB'
slug: leann-local-rag-lightweight-vector-db
date: '2026-12-09'
category: AI Tools
tags:
  - RAG
  - 벡터DB
  - 로컬AI
  - Python
  - 임베딩
  - 오픈소스
description: >-
  그래프 기반 선택적 재연산으로 벡터 저장소를 97% 줄이는 오픈소스 경량 벡터 DB LEANN의 작동 원리, 설치 방법, Python API
  사용법을 1차 출처 기준으로 정리했습니다.
cover: /images/posts/daily-2026-12-09/commons-131731459.webp
published: true
automated: true
sources:
  - 'https://zairalabs.ai/guide/guides/open-source-tools/'
  - >-
    https://github.com/GagnDeep/awesome-best-open-source-ai-automation-tools-2026
  - 'https://en.wikipedia.org/wiki/OpenAI_Codex_(AI_agent)'
  - >-
    https://dev.to/lightningdev123/best-open-source-cli-coding-agents-to-explore-in-2026-5bn7
  - 'https://frontman.sh/blog/best-open-source-ai-coding-tools-2026/'
  - 'https://findarepo.com/categories/dev-tools/'
  - 'https://digitalescapetools.com/developer-tools.html'
  - 'https://iceberglakehouse.com/posts/agentic-coding-tools/'
  - 'https://dashen-tech.com/en/open-source/7-essential-cli-tools-2026/'
  - 'https://github.com/kouweizhu/agents-radar/issues/1266'
  - 'https://github.com/kouweizhu/agents-radar/issues/1220'
  - 'https://github.com/HuggerHustle/ai-radar/issues/413'
  - 'https://github.com/kouweizhu/agents-radar/issues/1236'
  - 'https://github.com/kouweizhu/agents-radar/issues/1298'
  - 'https://github.com/kouweizhu/agents-radar/issues/1204'
  - 'https://en.wikipedia.org/wiki/CrewAI'
  - 'https://startupcorners.com/digest/devtools-digest-2026-12-09'
  - 'https://startupcorners.com/digest/devtools-digest-2026-12-07'
  - 'https://github.com/StarTrail-org/LEANN/issues'
  - 'https://github.com/StarTrail-org/LEANN/blob/main/CLAUDE.md'
  - 'https://github.com/StarTrail-org/LEANN'
  - 'https://github.com/StarTrail-org/LEANN/blob/main/docs/roadmap.md'
  - 'https://github.com/StarTrail-org/LEANN/releases'
  - 'https://github.com/StarTrail-org/LEANN/releases/tag/v0.3.8'
  - 'https://github.com/StarTrail-org/LEANN/releases/tag/v0.3.9'
  - 'https://github.com/StarTrail-org/LEANN/blob/main/LICENSE'
  - 'https://github.com/StarTrail-org/LEANN/activity'
  - 'https://github.com/StarTrail-org/LEANN/blob/main/README.md'
  - 'https://github.com/RinDig/icm-architect'
  - 'https://github.com/RinDig/icm-architect/blob/main/README.md'
  - 'https://github.com/RinDig'
  - 'https://github.com/RinDig/icm-architect/blob/main/references/core.md'
  - 'https://gitdiscover.org/repositories/RinDig/icm-architect'
  - 'https://bestgithubrepositories.com/RinDig/icm-architect'
  - 'https://reporadar.spreix.com/repos/RinDig/icm-architect'
  - 'https://repowise.dev/repo/rindig/icm-architect'
  - >-
    https://explainx.ai/blog/icm-architect-agent-skill-folder-structure-agent-architecture-github-2026
  - 'https://github.com/Lesereingrape/LEANN'
  - 'https://github.com/StarTrail-org/LEANN/blob/main/docs/configuration-guide.md'
  - 'https://github.com/blackhatempire/leann'
  - 'https://github.com/WizardofTryout/leann'
  - 'https://ai-tldr.dev/tools/leann/'
  - 'https://github.com/SuperMarioYL/LEANN'
  - 'https://github.com/WadydX/leann'
editorialLane: practical
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: José Antonio Ortigueira Amor
  title: Regina 10 exciting games - Printed circuit board
  source: 'https://commons.wikimedia.org/w/index.php?curid=131731459'
  license: CC BY 4.0
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: 7da12d1e-88c4-410a-b221-d1b6fa0cda29
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/3/33/Regina_10_exciting_games_-_Printed_circuit_board.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 67668931ada6984270b85265814314861050de41170bf7e3611c07d0300a56c8
  verifiedAt: '2026-12-09T09:35:48.881Z'
  originalArtist: José Antonio Ortigueira Amor
  changes: Resized and converted to WebP
---
## TL;DR

- LEANN은 임베딩 벡터를 디스크에 저장하지 않고, **가지치기된 그래프 구조만 저장**한 뒤 검색 시점에 임베딩을 재연산하는 경량 벡터 DB다.
- 프로젝트 README와 기반 논문([arxiv:2506.08276](https://arxiv.org/abs/2506.08276))은 전통적인 벡터 DB 대비 **97% 저장소 절감**을 주장한다(독립 재현 벤치마크는 직접 확인하지 못했다).
- `uv pip install leann`으로 설치하고, `LeannBuilder → LeannSearcher → LeannChat` 세 클래스로 로컬 RAG 파이프라인을 구성한다.
- MIT 라이선스, Python, [GitHub ★ 13.9k](https://ai-tldr.dev/tools/leann/)(관측: 2026-12-09, 출처: ai-tldr.dev).

---

## 왜 벡터 저장소가 문제인가

RAG 파이프라인을 로컬에서 운용할 때 가장 먼저 부딪히는 벽은 **디스크 공간**이다. FAISS나 ChromaDB 같은 전통적인 벡터 DB는 문서마다 임베딩 전체(보통 float32 × 수백~수천 차원)를 저장한다. 문서 수백만 건이 쌓이면 수십 GB가 순식간에 소진되고, 클라우드로 옮기면 비용 문제가 생긴다.

[LEANN(StarTrail-org/LEANN)](https://github.com/StarTrail-org/LEANN)은 이 문제를 다른 방향으로 푼다. **임베딩을 저장하는 대신 그래프만 저장하고, 검색할 때 필요한 노드의 임베딩만 즉석에서 재연산**한다. 이 접근법을 논문에서는 *graph-based selective recomputation*이라 부른다.

---

## 작동 원리

전통적인 벡터 DB의 흐름은 다음과 같다.

```
문서 → 임베딩 모델 → 벡터 저장 → 쿼리 시 ANN 탐색
```

LEANN의 흐름은 이렇게 바뀐다.

```
문서 → 임베딩 모델 → 그래프 엣지만 저장 → 쿼리 시 필요한 노드만 재임베딩 + 탐색
```

인덱스 빌드 단계에서 HNSW·DiskANN·IVF 중 하나를 백엔드로 선택해 그래프를 구성하고, 임베딩 자체는 버린다. 검색 시 그래프를 순회하면서 방문하는 노드의 원문만 꺼내 실시간으로 임베딩을 계산한다. 재연산 비용이 늘어나는 대신 저장 공간이 대폭 줄어드는 트레이드오프다.

파일 변경 감지는 Merkle 트리로 구현되어 있으며, `leann watch` 명령으로 폴더를 모니터링하면 변경된 파일만 증분 인덱싱한다.

---

## 설치

Python 패키지 관리자로 [uv](https://github.com/astral-sh/uv)를 권장한다.

```bash
# 가상환경 생성
uv venv && source .venv/bin/activate

# 설치 (GPU가 있는 경우)
uv pip install leann

# Linux CPU 전용 환경
uv pip install 'leann[cpu]'
```

> **macOS 14 주의**: 최신 릴리스의 바이너리 휠이 없는 경우 버전을 고정하거나 소스 빌드가 필요하다. README는 `uv pip install 'leann==0.3.9'`를 대안으로 제시한다.

> **Windows**: 로드맵 이슈 #14에 2026 Q1 P0 목표로 포함되어 있으나, 릴리스 페이지에서 Windows 바이너리 휠 제공 여부는 직접 확인하지 못했다.

---

## Python API: 세 클래스로 끝내는 RAG 파이프라인

LEANN은 `LeannBuilder`, `LeannSearcher`, `LeannChat` 세 클래스를 중심으로 선언적 API를 제공한다([GitHub README](https://github.com/StarTrail-org/LEANN/blob/main/README.md) 기준).

### 1단계: 인덱스 빌드

```python
from leann import LeannBuilder

builder = LeannBuilder(
    backend_name="hnsw",          # hnsw | diskann | ivf
    embedding_mode="ollama",      # sentence-transformers | openai | mlx | ollama
    embedding_model="nomic-embed-text",
)
builder.add_directory("./docs")
builder.build("./my_index")
```

`embedding_options`를 포함한 설정은 `index/meta.json`에 저장되어, 이후 `LeannSearcher`나 `LeannChat`이 자동으로 재사용한다.

### 2단계: 시맨틱 검색

```python
from leann import LeannSearcher

searcher = LeannSearcher("./my_index")
results = searcher.search("transformer attention mechanism", top_k=5)
for r in results:
    print(r.text, r.score)
```

### 3단계: 대화형 RAG

```python
from leann import LeannChat

chat = LeannChat("./my_index", llm_provider="ollama", llm_model="llama3")
response = chat.ask("이 문서에서 멀티헤드 어텐션은 어떻게 구현되어 있나요?")
print(response)
```

LLM 프로바이더로는 OpenAI, Ollama, HuggingFace, Anthropic을 지원한다.

---

## 지원 임베딩 백엔드

| `embedding_mode` | 모델 예시 |
|---|---|
| `sentence-transformers` | `facebook/contriever` |
| `openai` | `text-embedding-3-small` |
| `mlx` | `mlx-community/Qwen3-Embedding-0.6B-8bit` |
| `ollama` | `nomic-embed-text` |

OpenAI API 형식을 따르는 프로바이더라면 대부분 즉시 호환된다.

---

## 번들 애플리케이션 예제

저장소의 `apps/` 폴더에는 여러 데이터 소스를 처리하는 예제 앱이 포함되어 있다.

**브라우저 히스토리 RAG**

```bash
python -m apps.browser_rag \
  --query "arxiv papers machine learning transformer architecture" \
  --chrome-profile "Default"
```

Chrome 히스토리 최대 5,000개 항목을 처리할 수 있다고 README에 명시되어 있다.

**WeChat 채팅 검색**

```bash
python -m apps.wechat_rag \
  --query "Show me all group chats about weekend plans"
```

README는 40만 개 메시지를 64MB 저장소로 검색한다고 예시를 제시한다. 단, 이 수치는 특정 데이터셋 조건(언어, 평균 메시지 길이, 임베딩 모델)이 명시되지 않아 그대로 일반화하기 어렵다.

이 외에도 Apple Mail, iMessage, PDF·TXT·MD 문서, AST-aware 청킹을 사용하는 코드베이스, MCP 기반 Slack·Twitter 라이브 데이터 앱이 포함되어 있다.

---

## FAISS·ChromaDB와의 차이

| | FAISS | ChromaDB | LEANN |
|---|---|---|---|
| 저장 방식 | 임베딩 전체 | 임베딩 전체 | 그래프 구조만 |
| 로컬 실행 | ✅ | ✅ | ✅ |
| 증분 인덱싱 | 별도 구현 필요 | 기본 지원 | `leann watch` |
| 멀티소스 앱 | 직접 구현 | 직접 구현 | `apps/` 번들 |
| 클라우드 의존 | 없음 | 없음 | 없음 |

FAISS는 성능과 유연성이 뛰어나지만 저장소 절감이 필요한 엣지·로컬 환경에서는 LEANN이 대안이 될 수 있다. 단, 재연산 비용이 추가되므로 임베딩 모델이 무거울수록 검색 지연이 늘어날 수 있다는 점은 고려해야 한다.

---

## 릴리스 현황

[릴리스 페이지](https://github.com/StarTrail-org/LEANN/releases) 기준으로 확인된 버전은 다음과 같다.

- v0.3.5 — 2026-11-12
- v0.3.1 — 2026-08-19
- v0.2.8 — 2026-08-12

---

## 정리

LEANN은 "임베딩을 저장하지 말고 필요할 때 다시 계산하자"는 단순한 아이디어를 실용적인 로컬 RAG 도구로 구현했다. 설치부터 대화형 검색까지 세 클래스로 연결되는 API 설계가 깔끔하고, `apps/` 폴더의 번들 예제 덕분에 이메일·브라우저·채팅 등 실제 개인 데이터에 바로 적용해볼 수 있다.

97% 저장소 절감 주장은 프로젝트 소유자의 README와 논문에 근거한 수치이며, 자신의 데이터셋과 임베딩 모델 조합에서 실제 절감 비율은 달라질 수 있다. macOS 14 버전 고정 이슈와 Windows 지원 미확인은 도입 전에 확인해야 할 사항이다.

> **시작점**: `uv pip install leann` → `apps/` 폴더의 예제 중 가장 가까운 데이터 소스를 골라 실행해보는 것이 가장 빠른 진입로다.


## 참고 자료
- [참고 자료 1](https://zairalabs.ai/guide/guides/open-source-tools/)
- [참고 자료 2](https://github.com/GagnDeep/awesome-best-open-source-ai-automation-tools-2026)
- [참고 자료 3](https://en.wikipedia.org/wiki/OpenAI_Codex_(AI_agent))
- [참고 자료 4](https://dev.to/lightningdev123/best-open-source-cli-coding-agents-to-explore-in-2026-5bn7)
- [참고 자료 5](https://frontman.sh/blog/best-open-source-ai-coding-tools-2026/)
- [참고 자료 6](https://findarepo.com/categories/dev-tools/)
- [참고 자료 7](https://digitalescapetools.com/developer-tools.html)
- [참고 자료 8](https://iceberglakehouse.com/posts/agentic-coding-tools/)
- [참고 자료 9](https://dashen-tech.com/en/open-source/7-essential-cli-tools-2026/)
- [참고 자료 10](https://github.com/kouweizhu/agents-radar/issues/1266)
- [참고 자료 11](https://github.com/kouweizhu/agents-radar/issues/1220)
- [참고 자료 12](https://github.com/HuggerHustle/ai-radar/issues/413)
- [참고 자료 13](https://github.com/kouweizhu/agents-radar/issues/1236)
- [참고 자료 14](https://github.com/kouweizhu/agents-radar/issues/1298)
- [참고 자료 15](https://github.com/kouweizhu/agents-radar/issues/1204)
- [참고 자료 16](https://en.wikipedia.org/wiki/CrewAI)
- [참고 자료 17](https://startupcorners.com/digest/devtools-digest-2026-12-09)
- [참고 자료 18](https://startupcorners.com/digest/devtools-digest-2026-12-07)
- [참고 자료 19](https://github.com/StarTrail-org/LEANN/issues)
- [참고 자료 20](https://github.com/StarTrail-org/LEANN/blob/main/CLAUDE.md)
- [참고 자료 21](https://github.com/StarTrail-org/LEANN)
- [참고 자료 22](https://github.com/StarTrail-org/LEANN/blob/main/docs/roadmap.md)
- [참고 자료 23](https://github.com/StarTrail-org/LEANN/releases)
- [참고 자료 24](https://github.com/StarTrail-org/LEANN/releases/tag/v0.3.8)
- [참고 자료 25](https://github.com/StarTrail-org/LEANN/releases/tag/v0.3.9)
- [참고 자료 26](https://github.com/StarTrail-org/LEANN/blob/main/LICENSE)
- [참고 자료 27](https://github.com/StarTrail-org/LEANN/activity)
- [참고 자료 28](https://github.com/StarTrail-org/LEANN/blob/main/README.md)
- [참고 자료 29](https://github.com/RinDig/icm-architect)
- [참고 자료 30](https://github.com/RinDig/icm-architect/blob/main/README.md)
- [참고 자료 31](https://github.com/RinDig)
- [참고 자료 32](https://github.com/RinDig/icm-architect/blob/main/references/core.md)
- [참고 자료 33](https://gitdiscover.org/repositories/RinDig/icm-architect)
- [참고 자료 34](https://bestgithubrepositories.com/RinDig/icm-architect)
- [참고 자료 35](https://reporadar.spreix.com/repos/RinDig/icm-architect)
- [참고 자료 36](https://repowise.dev/repo/rindig/icm-architect)
- [참고 자료 37](https://explainx.ai/blog/icm-architect-agent-skill-folder-structure-agent-architecture-github-2026)
- [참고 자료 38](https://github.com/Lesereingrape/LEANN)
- [참고 자료 39](https://github.com/StarTrail-org/LEANN/blob/main/docs/configuration-guide.md)
- [참고 자료 40](https://github.com/blackhatempire/leann)
- [참고 자료 41](https://github.com/WizardofTryout/leann)
- [참고 자료 42](https://ai-tldr.dev/tools/leann/)
- [참고 자료 43](https://github.com/SuperMarioYL/LEANN)
- [참고 자료 44](https://github.com/WadydX/leann)

커버 이미지: [José Antonio Ortigueira Amor](https://commons.wikimedia.org/w/index.php?curid=131731459) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
