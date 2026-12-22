---
title: "SwarmUI에서 대기 시간과 생성 시간 나누기"
slug: swarmui-local-image-video-generation-webui-guide
date: '2026-11-20'
category: AI Tools
tags:
  - SwarmUI
  - 로컬AI
  - 이미지생성
  - 노코드
  - ComfyUI
  - 오픈소스
  - 멀티GPU
  - Flux
  - 텍스트-투-이미지
  - 셀프호스트
description: "작업 한 개를 보낸 뒤 같은 설정으로 네 개를 연속 요청한다."
cover: /images/posts/daily-2026-11-20/commons-202599857.webp
published: true
automated: true
sources: ["https://github.com/mcmonkeyprojects/SwarmUI","https://github.com/mcmonkeyprojects/SwarmUI/blob/master/docs/Model%20Support.md"]
editorialLane: youtube
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: 'Lizzy Ofusori, Tebogo Bokaba, and Siyabonga'
  title: Cyber AI Literature Review Thematic Map Ofusori 2024.jpg
  source: 'https://commons.wikimedia.org/w/index.php?curid=202599857'
  license: CC BY 4.0
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons direct
  imageId: commons-202599857
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/5/50/Cyber_AI_Literature_Review_Thematic_Map_Ofusori_2024.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: f0b0b6315a70c918f69cb4c4a2196f7d484c431809a863cebe2ee8b02c9d5318
  verifiedAt: '2026-11-20T05:41:11.045Z'
  originalArtist: 'Lizzy Ofusori, Tebogo Bokaba, and Siyabonga'
  changes: Resized and converted to WebP
updated: "2026-12-22"
related: amuse-tensorstack-local-ai-studio-windows
---
접수, 첫 생성 시작, 파일 저장 시각을 따로 적으면 마지막 요청이 느린 원인이 대기열인지 생성 자체인지 구분된다. 첫 실행 때만 발생하는 모델 로딩은 별도 행으로 남긴다.

SwarmUI는 ComfyUI를 백엔드로 쓰면서 노드 연결 없이 폼 기반 UI만으로 이미지·영상을 생성할 수 있는 MIT 라이선스 무료 오픈소스 웹 인터페이스입니다. 멀티-GPU 작업 분배와 멀티-유저 계정을 하나의 설치로 지원하며, Flux·Wan·LTX-V·Krea 2 등 최신 모델을 빠르게 반영합니다.

---

## SwarmUI란 무엇인가

[SwarmUI](https://github.com/mcmonkeyprojects/SwarmUI)(구 StableSwarmUI)는 Alex "mcmonkey" Goodwin이 개발하는 오픈소스 프로젝트입니다. 공식 저장소 설명에 따르면 SwarmUI는 **"여러 GPU와 다수 사용자를 하나의 설치에서 운용할 수 있도록 설계된 모듈형 AI 이미지 생성 웹 인터페이스"** 입니다.

이름 "Swarm"은 핵심 아이디어에서 직접 왔습니다. 동일 사용자를 위해 여러 GPU가 동시에 이미지를 생성하는 **GPU 스웜(swarm)** 개념이 프로젝트 이름의 기원입니다. ComfyUI를 내부 백엔드 엔진으로 구동하되, 그 위에 Generate 탭(폼 기반)을 추가해 노드를 직접 연결하지 않아도 모델 선택 → 프롬프트 입력 → 생성이라는 단순한 흐름만으로 결과를 얻을 수 있도록 합니다.

---

## ComfyUI와 무엇이 다른가

ComfyUI는 노드 그래프 방식으로 파이프라인을 직접 구성하는 도구입니다. 강력하지만 처음 접하는 사람에게는 진입 장벽이 있습니다. SwarmUI는 이 ComfyUI를 **내부 엔진으로만** 쓰고, 사용자에게는 폼 기반 UI를 제공합니다. 즉, 두 도구는 경쟁 관계가 아니라 계층 관계입니다.

| 항목 | ComfyUI | SwarmUI |
|---|---|---|
| UI 패러다임 | 노드 그래프 | 폼(Generate 탭) |
| 멀티-GPU 분배 | 직접 설정 필요 | 기본 지원 |
| 멀티-유저 계정 | 미지원 | 지원 |
| 커스텀 노드 접근 | 직접 조작 | ComfyUI 탭을 통해 접근 가능 |

---

## 지원 모델

[SwarmUI 공식 Model Support 문서](https://github.com/mcmonkeyprojects/SwarmUI/blob/master/docs/Model%20Support.md)(2026년 9월 기준)에 따르면, 현시점 가장 추천하는 이미지 생성 모델로 **Krea 2**가 명시되어 있습니다. 지원 목록에는 다음이 포함됩니다.

**이미지 모델 (일부)**
- Krea 2
- Flux 3 Image (5.6B)
- Qwen Image 2.1 (Alibaba, 7B)
- ERNIE (Baidu, 8B)
- MOSS Image (OpenMOSS, 5B)
- MiniMax H3 Image (20B)
- HiDream O1, Ideogram 4, Ming, MageFlow, SenseNova-U1

**영상 모델 (일부)**
- LTX-V
- Hunyuan Video
- Cosmos
- Wan

오디오 등 추가 모달리티 지원도 계획 중임을 공식 소개에서 밝히고 있습니다. 최신 모델이 출시되면 비교적 빠르게 목록에 반영되는 편이며, 2026년 10월까지 main 브랜치 개발이 지속되고 있음이 커밋 이력으로 확인됩니다.

> ⚠️ SwarmUI 자체는 MIT 라이선스이지만, 함께 사용하는 각 모델(Krea 2, Qwen Image 2.1 등)은 별도의 라이선스를 가집니다. 모델을 내려받기 전 해당 모델의 라이선스를 반드시 개별 확인하세요.

---

## 설치 방법

[공식 README](https://github.com/mcmonkeyprojects/SwarmUI)에 명시된 설치 흐름은 다음과 같습니다.

```bash
git clone https://github.com/mcmonkeyprojects/SwarmUI
```

저장소를 클론한 뒤 플랫폼별 스크립트를 실행합니다. 최신 태그 릴리스는 **2026년 2월 6일의 `0.9.8-Beta`** 입니다. 이후 수정 사항은 태그 없이 master 브랜치에만 계속 반영되고 있으므로, 최신 상태를 유지하려면 `git pull`로 직접 업데이트해야 합니다.

또한 Pinokio를 경유한 원클릭 설치 경로도 존재한다는 내용이 외부 영상 제목·설명에서 언급됩니다(영상 내부는 직접 확인하지 못했으므로 세부 절차는 공식 문서를 참조하세요).

---

## 멀티-GPU 설계: "Swarm"의 의미

SwarmUI의 가장 큰 차별점 중 하나는 멀티-GPU 아키텍처입니다. 공식 문서에 따르면 단일 사용자가 여러 GPU를 보유하고 있을 때 SwarmUI가 이를 동시에 활용해 배치 이미지를 병렬 생성할 수 있도록 설계되어 있습니다. 여기에 멀티-유저 계정 기능까지 더해, 소규모 팀이나 스튜디오에서 단일 서버를 공유하는 시나리오를 염두에 두고 있습니다.

예를 들어 GPU 2장을 보유한 환경에서 프롬프트 배치 20개를 넣으면, 두 GPU가 각각 작업을 나눠 처리하는 방식입니다. 단, 실제 처리 성능은 하드웨어·모델·VRAM 용량에 따라 달라지며, 이 글에서는 직접 테스트하지 않았으므로 성능 수치는 제시하지 않습니다.

---

## 개발자·크리에이터가 주목할 포인트

**개발자라면**
- ComfyUI 백엔드를 그대로 쓰므로 커스텀 노드 생태계를 버릴 필요 없음
- 멀티-유저 API 서버 형태로 운용하면 팀 단위 셀프호스트 추론 환경 구성 가능
- MIT 라이선스이므로 내부 도구로 포크·수정 가능(단, 연동 모델 라이선스 별도 확인)

**크리에이터라면**
- 노드 연결 없이 프롬프트 → 이미지·영상 생성 흐름이 단순
- Wan·LTX-V 등 영상 모델도 같은 UI에서 접근 가능해 워크플로 통합이 쉬움
- Krea 2·Flux 등 최신 이미지 모델이 빠르게 반영되므로 모델 업데이트 추적 비용이 낮음

---

## 확인이 필요한 부분

- **릴리스 버전 추적**: 태그 릴리스가 `0.9.8-Beta`(2026-02-06)에 멈춰 있고 이후 변경은 master 브랜치에만 반영됩니다. CI/CD 파이프라인에서 버전 고정이 필요하다면 커밋 해시를 직접 지정해야 합니다.
- **모델 라이선스**: SwarmUI가 추천하는 Krea 2, Qwen Image 2.1 등은 각기 다른 상업적 사용 조건을 가질 수 있습니다.
- **한국어 커뮤니티 자료**: 이번 리서치에서 SwarmUI를 다루는 한국어 콘텐츠는 별도로 확인되지 않았습니다.

---

SwarmUI는 "ComfyUI는 너무 복잡하고, 클라우드 API는 비용이 부담된다"는 두 불편함을 동시에 해소하려는 프로젝트입니다. 멀티-GPU 환경을 갖춘 개발자나 최신 이미지·영상 모델을 로컬에서 빠르게 실험하고 싶은 크리에이터라면 공식 저장소([mcmonkeyprojects/SwarmUI](https://github.com/mcmonkeyprojects/SwarmUI))와 [Model Support 문서](https://github.com/mcmonkeyprojects/SwarmUI/blob/master/docs/Model%20Support.md)부터 확인해보세요.

## GPU 한 장을 더 쓰기 전에 작업을 나누는 법

긴 고해상도 출력 한 건 뒤로 썸네일 시안 열 건이 밀렸다고 하자. 시안을 기다리는 디자이너에게 중요한 값은 전체 생성량이 아니라 첫 시안을 받는 시간이다.

같은 모델을 쓰는 시안끼리 모은 경우와 도착순으로 처리한 경우를 비교한다. 모델 교체 시간과 가장 오래 기다린 작업도 기록해야 시안만 빨라지고 최종본이 계속 뒤로 밀리는 상황을 발견할 수 있다.

커버 이미지: [Lizzy Ofusori, Tebogo Bokaba, and Siyabonga](https://commons.wikimedia.org/w/index.php?curid=202599857) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
