---
title: "Amuse에서 노트북으로 감당할 수 있는 작업량 찾기"
slug: amuse-tensorstack-local-ai-studio-windows
date: '2026-12-11'
category: AI Tools
tags:
  - Amuse
  - TensorStack
  - 로컬AI
  - 이미지생성
  - 영상생성
  - 음성합성
  - 음악생성
  - 오픈소스
  - Windows
  - FLUX
  - Wan2.2
  - ACE-Step
  - 노코드
description: "한 장을 만든 직후 같은 설정으로 열 장을 연속 생성해 보는 계획이다."
cover: /images/posts/daily-2026-12-11/commons-80487858.webp
published: true
automated: true
sources: ["https://www.amuse-ai.com/","https://github.com/saddam213/TensorStack","https://github.com/saddam213/AmuseAI","https://www.tensorstack.ai/amuse.html","https://github.com/saddam213/AmuseAI/releases"]
editorialLane: youtube
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: 'Don DeBold from San Jose, CA, USA'
  title: Amdahl Circuit Board (5900039949)
  source: 'https://commons.wikimedia.org/w/index.php?curid=80487858'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: 2559e15a-e477-4536-a223-9ae9a752b5e8
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/b/bd/Amdahl_Circuit_Board_%285900039949%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 44f85a59517fbf6ccda6f1de9f26b4388a54a1d75f503a962f0fcf5595e5b982
  verifiedAt: '2026-12-11T13:38:37.816Z'
  originalArtist: >-
    <a rel="nofollow" class="external text"
    href="https://www.flickr.com/people/28156071@N00">Don DeBold</a> from San
    Jose, CA, USA
  changes: Resized and converted to WebP
updated: "2026-12-22"
related: swarmui-local-image-video-generation-webui-guide
---
첫 장과 마지막 장의 저장 시간 차이, 다른 앱이 응답하지 않은 구간, 남은 디스크 공간을 기록한다. 가끔 표지 한 장을 만드는 사람과 매일 여러 시안을 뽑는 사람의 선택이 달라진다.

[Amuse](https://www.amuse-ai.com/)는 TensorStack이 만든 오픈소스 Windows 데스크톱 앱으로, 이미지·영상·음악·음성·LLM을 하나의 UI에서 로컬 실행한다. 클라우드 계정·구독 없이 Apache 2.0 라이선스로 무료 사용 가능하며, 최신 릴리스는 v4.0.0(2026-11-27, amuse-ai.com 기준)이다.

---

## 왜 Amuse인가

로컬 AI 작업 흐름의 고질적인 문제는 도구 파편화다. 이미지 생성에는 ComfyUI, 영상 생성에는 별도 파이프라인, 음성 합성에는 또 다른 앱, 음악 생성에는 하나 더 — 이 모든 것을 각각 설치하고 환경을 맞춰야 했다.

[Amuse](https://www.amuse-ai.com/)는 이 문제를 단일 Windows 데스크톱 앱으로 해결한다. 기반 SDK인 [TensorStack](https://github.com/saddam213/TensorStack)은 ONNX Runtime, Hugging Face Diffusers, stable-diffusion.cpp, llama.cpp, audio.cpp를 하나의 C# .NET API로 묶은 오픈소스 라이브러리이며, Amuse는 그 위에 올라가는 노코드 프론트엔드다.

---

## 확인된 기능 목록

> 아래 내용은 [github.com/saddam213/AmuseAI](https://github.com/saddam213/AmuseAI)의 README 및 [tensorstack.ai/amuse.html](https://www.tensorstack.ai/amuse.html), [amuse-ai.com](https://www.amuse-ai.com/)을 2026-12-11 기준으로 확인한 것이다. 직접 실행·측정은 하지 않았다.

### 이미지

| 모드 | 설명 |
|---|---|
| Text to Image | 텍스트 프롬프트 → 이미지 |
| Image to Image | 참조 이미지 기반 변환 |
| Image Edit / Inpaint | 선택 영역 편집·채우기 |
| Paint to Image | 스케치 → 이미지 |

지원 모델로는 FLUX.2·Qwen Image·Z-Image·MiniMax H3 Image가 공식 사이트에 나열되어 있다.

### 영상

| 모드 | 설명 |
|---|---|
| Text to Video | 프롬프트 → 클립 |
| Image to Video | 이미지를 시작 프레임으로 사용 |
| Video to Video / Frame to Frame | 기존 영상 변환 |
| Video Compose | 타임라인 에디터로 클립 조합 |

[README](https://github.com/saddam213/AmuseAI)에는 Wan 2.1·2.2(T2V, I2V, VACE, 5B, 14B 변형), CogVideoX, LTX-2.3/2.5, MiniMax H3가 열거되어 있다.

### 오디오

음악 생성 파이프라인으로 ACE-Step v1.5·v1.5 XL, HeartMuLa, MiniMax Music 3, Stable Audio 3, YuE2가 README에 나열되어 있다. 음성 인식(STT)에는 Whisper가 쓰인다.

### 텍스트 (로컬 LLM)

[GitHub README](https://github.com/saddam213/AmuseAI)에 따르면 텍스트 모드에서 Thinking·Tool Calls가 지원되고, 문서·이미지·오디오를 컨텍스트로 첨부할 수 있다. 내장 도구로 웹 검색·계산기·파일 검색이 있으며, MCP 서버(로컬 또는 원격) 연결도 지원된다고 명시되어 있다.

---

## 릴리스 이력 및 버전 주의사항

[amuse-ai.com](https://www.amuse-ai.com/)의 릴리스 목록 기준(2026-12-11 관측):

- **v4.0.0** — 2026-11-27
- **v3.8.7** — 2026-11-14 (MiniMax H3 Image 파이프라인 추가)
- **v3.8.6** — 2026-10-29

한편 [tensorstack.ai/amuse.html](https://www.tensorstack.ai/amuse.html)에는 2026-12-11 기준 여전히 v3.8.7이 최신으로 표시되어 있다. 두 출처의 버전 표기가 일치하지 않으므로, 설치 전 [GitHub Releases 페이지](https://github.com/saddam213/AmuseAI/releases)에서 현재 최신 태그를 직접 확인하길 권장한다.

---

## 하드웨어 요건

[공식 사이트](https://www.tensorstack.ai/amuse.html)에 명시된 내용:

- **소형 이미지 모델**: VRAM 8 GB
- **영상 및 대형 모델**: VRAM 16 GB 이상 권장
- **GPU 가속**: NVIDIA CUDA 12.8 또는 AMD ROCm 7.2 (RDNA 3·RDNA 4 최적화)
- **추론 백엔드**: ONNX Runtime(DirectML), HuggingFace Diffusers & Transformers, stable-diffusion.cpp, llama.cpp, audio.cpp 복수 지원
- **설치 파일 크기**: 407 MB ([tensorstack.ai/amuse.html](https://www.tensorstack.ai/amuse.html) 기준)

> **macOS·Linux 미지원**: Amuse는 현재 Windows 전용이다. CUDA 또는 Vulkan GPU가 필요하다.

---

## 구체적 작업 흐름 예제

### 예제 1 — 짧은 영상 클립 제작

[README](https://github.com/saddam213/AmuseAI)와 [amuse-ai.com](https://www.amuse-ai.com/) 릴리스 노트 기준으로 다음 흐름이 가능하다.

1. **Text to Video**로 텍스트 프롬프트를 입력해 초안 클립 생성
2. 원하는 시작 장면 이미지를 준비해 **Image to Video**로 움직임 추가
3. **Video Compose** 타임라인 에디터에서 여러 클립을 조합·순서 편성

### 예제 2 — 긴 영상 Chunking

릴리스 노트에 따르면 `[Chunk2]`, `[Chunk3]` 태그로 구간별 프롬프트를 달리 하여 단일 패스보다 긴 영상을 생성할 수 있다. MiniMax H3, LTX-2.3/2.5, Wan 2.2 5B에서 지원된다고 명시되어 있다.

```
프롬프트 예시 (릴리스 노트 패턴 기반):
A cat walks across the room [Chunk2] The cat jumps onto a table [Chunk3] The cat sits and looks at the camera
```

### 예제 3 — 소스 빌드 (개발자용)

[공식 사이트](https://www.tensorstack.ai/amuse.html)에 기재된 빌드 시작점:

```bash
git clone https://github.com/saddam213/AmuseAI.git
```

이후 Visual Studio(.NET 데스크톱 개발 워크로드)에서 `Amuse.sln`을 열면 된다고 명시되어 있다. 필요한 Visual Studio 버전은 공식 사이트에서 직접 확인하길 권장한다.

---

## 라이선스 및 주의사항

앱 자체는 **Apache 2.0** 라이선스로 무료 오픈소스다. 단, [GitHub README](https://github.com/saddam213/AmuseAI)에 명시된 대로 **앱 내에서 다운로드하는 개별 모델(Wan, MiniMax Music, ACE-Step 등)의 라이선스는 앱 라이선스와 별개**다. 상업적 용도를 고려한다면 각 모델의 라이선스를 별도로 확인해야 한다.

[amuse-ai.com](https://www.amuse-ai.com/)에는 2026-12-11 관측 기준 "Star on GitHub 674"라고 표기되어 있다. 비교 가능한 과거 시점 수치가 없으므로 증가율은 판단할 수 없다.

---

## 로컬 이미지 생성이 내 PC에 맞는지 비교하기

같은 프롬프트와 해상도에서 첫 실행 준비 시간, 두 번째 이미지가 나올 때까지의 시간, 동시에 열어 둔 편집기의 반응을 기록한다. 가능하면 모델과 시드도 고정한다. 처음 내려받는 시간은 반복 생성 시간에 섞지 않는다.

하루에 한 장을 만드는 사람은 시작부터 저장까지의 시간이, 여러 시안을 만드는 사람은 열 장 중 실제로 선택한 수가 더 중요하다. 후보를 고르고 보정한 시간까지 포함해야 작업 전체의 이득을 판단할 수 있다.

## 정리

Amuse는 ComfyUI, 별도 TTS 앱, 음악 생성 파이프라인을 각각 운영하는 대신, 단일 Windows UI에서 이미지·영상·음악·음성·LLM을 모두 로컬로 처리하고 싶은 개발자와 크리에이터에게 현실적인 선택지다. 클라우드 의존 없이 데이터가 로컬에 머문다는 점도 프라이버시 측면에서 메리트다.

다만 현재 **Windows 전용**이고 영상·대형 모델에는 VRAM 16 GB 이상이 필요하며, v4.0.0과 v3.8.7의 출처 간 버전 표기 불일치가 있으므로 설치 전 [GitHub Releases](https://github.com/saddam213/AmuseAI/releases)를 직접 확인하는 것이 안전하다.

커버 이미지: [Don DeBold from San Jose, CA, USA](https://commons.wikimedia.org/w/index.php?curid=80487858) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
