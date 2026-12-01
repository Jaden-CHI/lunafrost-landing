---
title: 'parakeet.cpp: Python 없이 로컬에서 돌리는 Whisper 대안 ASR'
slug: parakeet-cpp-local-asr-without-python
date: '2026-12-01'
category: AI Tools
tags:
  - STT
  - 로컬AI
  - parakeet
  - ggml
  - 음성인식
  - whisper대안
  - 오픈소스
description: >-
  C++17/ggml로 포팅된 NVIDIA Parakeet 음성 인식 엔진 parakeet.cpp를 소개합니다. 단일 바이너리와 GGUF
  파일만으로 VAD·화자 분리·음향 이벤트 태깅까지 로컬에서 실행하는 방법을 정리했습니다.
cover: /images/posts/daily-2026-12-01/commons-116509317.webp
published: true
automated: true
sources:
  - 'https://www.youtube.com/watch?v=-YYhDsoCQXI'
  - 'https://www.youtube.com/watch?v=BMiP6pXZe48'
  - 'https://locallyuncensored.com/blog/local-ai-image-and-video-generator.html'
  - 'https://www.youtube.com/watch?v=bRNw7BR-JrI'
  - 'https://www.youtube.com/watch?v=p_PcFsbVh6I&xstg=CAMSBhUDzO3xHw%3D%3D'
  - 'https://www.youtube.com/watch?v=6uTjXHkLKko'
  - 'https://www.youtube.com/watch?v=gNd_IuuNNDs'
  - 'https://zeroskillai.com/faceless-youtube-ai-automation/'
  - >-
    https://dev.to/purpledoubled/i-built-an-all-in-one-local-ai-app-chat-image-gen-and-video-gen-in-one-ui-2dda
  - 'https://www.youtube.com/watch?v=UdO9tELznyQ'
  - 'https://www.youtube.com/watch?v=bu7W1xp920A&vl=bn'
  - 'https://www.youtube.com/watch?v=gIY2NBICIN4'
  - 'https://www.youtube.com/watch?v=CHw0wAsbBQo'
  - 'https://www.youtube.com/watch?v=kLGGeBpiKCo'
  - 'https://www.youtube.com/watch?v=sTUD4drYYrk'
  - 'https://www.youtube.com/watch?v=plMvGHMN504'
  - 'https://en.wikipedia.org/wiki/OpenAI_Operator'
  - 'https://www.youtube.com/watch?v=9tMjK6QwJHc'
  - 'https://www.youtube.com/watch?v=YXd60MyW9N0'
  - >-
    https://www.youtube.com/watch?v=yNy5-akjFMg&xstg=CAMSEBUJ_b-oH-PhF0yjBgb_zzE%3D
  - 'https://www.youtube.com/watch?v=JDMRCiEMfAg'
  - 'https://www.youtube.com/watch?v=MQqEk2b2b-A'
  - 'https://www.youtube.com/watch?v=Lw7mrsG58KY'
  - 'https://en.wikipedia.org/wiki/LTX-2'
  - 'https://www.youtube.com/watch?v=1hWEiNoylBM'
  - 'https://www.youtube.com/playlist?list=PLGGEd9DPh_5k'
  - 'https://en.wikipedia.org/wiki/LTX_Studio'
  - 'https://github.com/groxaxo/parakeet-tdt-0.6b-v3-fastapi-openai'
  - 'https://openwhispr.com/blog/parakeet-vs-whisper-vs-nemotron'
  - 'https://arxiv.org/pdf/2607.14846'
  - 'https://github.com/achetronic/parakeet'
  - 'https://localaimaster.com/blog/local-speech-to-speech-assistant'
  - 'https://builderai.tools/tool/parakeet-tdt'
  - 'https://whisper.remskill.com/blog/parakeet-model'
  - 'https://awesomeosai.com/self-hosted/speech-to-text'
  - >-
    https://www.creativeainews.com/articles/parakeet-cpp-nvidia-parakeet-ggml-2026/
  - 'https://github.com/browser-act'
  - >-
    https://finance.yahoo.com/sectors/technology/articles/browseract-open-sources-two-ai-153600047.html
  - >-
    https://natlawreview.com/press-releases/browseract-open-sources-two-ai-agent-skills-giving-agents-power-use-real-web
  - 'https://en.wikipedia.org/wiki/OpenAI_Codex_(AI_agent)'
  - 'https://github.com/browseract-ai/docs'
  - 'https://en.wikipedia.org/wiki/BrowserStack'
  - 'https://en.wikipedia.org/wiki/Codex_(AI_agent)'
  - >-
    https://www.globenewswire.com/news-release/2026/05/14/3295199/0/en/BrowserAct-Open-Sources-Two-AI-Agent-Skills-Giving-Agents-the-Power-to-Use-the-Real-Web.html
  - 'https://vibecrowd.ai/repos/browser-act--skills'
  - 'https://baeseokjae.github.io/posts/browseract-skills-2026/'
  - 'https://github.com/mudler/parakeet.cpp'
  - 'https://github.com/latentsig/parakeet.cpp'
  - 'https://github.com/mudler/parakeet.cpp/blob/master/README.md'
  - 'https://github.com/sizeak/parakeet.cpp'
  - 'https://github.com/nabil6391/parakeet.cpp'
  - 'https://github.com/pratik-saptarshi/parakeet.cpp'
  - >-
    https://medium.com/@hellorahulk/running-nvidia-nemotron-3-5-asr-locally-with-parakeet-cpp-and-how-it-beat-whisper-on-my-laptop-42105b504307
  - 'https://news.creeta.com/en/parakeet-cpp-gguf-guide-2026/'
  - 'https://github.com/mproffitt/parakeet.cpp'
  - >-
    https://modelslab.com/blog/audio-generation/parakeet-cpp-vs-whisper-self-hosted-asr-comparison-2026
  - 'https://www.youtube.com/watch?v=yJ-anIAl4y8'
editorialLane: youtube
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: Yuri Litvinenko / 30pin
  title: Apple DOS Compatibility Card with an Intel i486 SX processor.jpg
  source: 'https://commons.wikimedia.org/w/index.php?curid=116509317'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons direct
  imageId: commons-116509317
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/a/ad/Apple_DOS_Compatibility_Card_with_an_Intel_i486_SX_processor.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 7920768b40c6e1a2ad7a2f5742717ddee5397d5c1d57b3efbe17230c714f20f7
  verifiedAt: '2026-12-01T14:14:00.178Z'
  originalArtist: Yuri Litvinenko / 30pin
  changes: Resized and converted to WebP
---
> **TL;DR** `parakeet.cpp`는 NVIDIA NeMo Parakeet 음성 인식 모델을 C++17/ggml로 포팅한 오픈소스 프로젝트입니다. Python 런타임 없이 단일 바이너리와 단일 GGUF 파일만으로 전사·VAD·화자 분리·음향 이벤트 태깅을 실행할 수 있으며, CPU와 주요 GPU 백엔드(CUDA·ROCm·Vulkan·Metal)를 모두 지원합니다. MIT 라이선스이고, 저자는 LocalAI 개발자인 mudler입니다.

---

## parakeet.cpp란 무엇인가

[`parakeet.cpp`](https://github.com/mudler/parakeet.cpp)는 2026년 5월 28일 GitHub에 처음 등장한 로컬 ASR(자동 음성 인식) 엔진입니다. `whisper.cpp`, `llama.cpp`와 동일한 ggml 텐서 라이브러리 위에서 동작하며, NVIDIA NeMo Parakeet 체크포인트를 GGUF 포맷으로 변환해 추론합니다.

핵심 설계 원칙은 세 가지입니다.

- **Python 불필요** — 추론 시 Python 의존성이 없습니다. 빌드 결과물은 단일 바이너리입니다.
- **단일 파일 배포** — 모델 가중치, VAD, 화자 분리, 음향 이벤트 모델을 하나의 Bundle GGUF 파일로 묶을 수 있습니다. 이 기능은 2026년 10월 4일에 추가되었습니다.
- **다중 백엔드** — CPU 외에 CUDA(NVIDIA), HIP(AMD ROCm), Vulkan, Metal(Apple Silicon)을 지원합니다.

---

## 지원 모델

공식 README 기준으로 확인된 주요 모델은 다음과 같습니다.

| 모델 | 파라미터 | 특징 |
|---|---|---|
| `parakeet-tdt_ctc-110m` | 110M | 영어, 경량 |
| `parakeet-tdt-0.6b-v3` | 0.6B | 25개 유럽 언어 |
| `nemotron-3.5-asr-streaming-0.6b` | 0.6B | 40+ 로케일, 스트리밍 |
| `parakeet-ctc/rnnt 0.6B·1.1B` | 0.6B/1.1B | CTC·RNN-T 아키텍처 |

**주의**: `parakeet-tdt-0.6b-v3`의 다국어 지원은 25개 유럽 언어 기준이며, 한국어 포함 여부는 공식 README에 명시되어 있지 않습니다.

모든 모델은 HuggingFace의 [`mudler/parakeet-cpp-gguf`](https://huggingface.co/mudler/parakeet-cpp-gguf) 저장소에서 F16, q8\_0, q6\_k, q5\_k, q4\_k 양자화 버전으로 제공됩니다.

라이선스는 parakeet.cpp 코드 자체는 **MIT**, 대부분의 NVIDIA Parakeet 모델 가중치는 **CC-BY-4.0**입니다.

---

## 설치 및 빌드

소스 빌드는 세 단계입니다. CMake와 C++17 호환 컴파일러가 필요합니다.

```bash
# 1. 서브모듈 포함 클론
git clone --recursive https://github.com/mudler/parakeet.cpp

# 2. CMake 구성
cmake -B build -DPARAKEET_BUILD_TESTS=ON

# 3. 빌드
cmake --build build -j
```

빌드가 완료되면 `build/examples/cli/parakeet-cli` 바이너리가 생성됩니다.

Docker를 선호한다면 사전 빌드 이미지를 사용할 수도 있습니다.

```bash
# CPU 버전
docker run ghcr.io/mudler/parakeet.cpp-cli:latest

# CUDA 버전
docker run ghcr.io/mudler/parakeet.cpp-cli:latest-cuda
```

---

## CLI 주요 사용법

공식 README에 명시된 명령 패턴입니다.

**기본 전사**

```bash
parakeet-cli transcribe --model parakeet-tdt_ctc-110m.gguf --input audio.wav
```

**타임스탬프 포함 출력**

```bash
parakeet-cli transcribe --model parakeet-tdt_ctc-110m.gguf \
  --input audio.wav --timestamps
```

JSON 형식으로 받으려면 `--json` 플래그를 추가합니다.

**스트리밍 모드**

```bash
parakeet-cli transcribe --model nemotron-3.5-asr-streaming.gguf \
  --input audio.wav --stream
```

**씬 분석 — 화자 분리 + 음향 이벤트 동시 출력**

이것이 parakeet.cpp의 차별점 중 하나입니다. 단일 명령으로 단어별 타임스탬프, 화자 레이블, 음향 이벤트(예: 박수, 음악)를 함께 출력합니다.

```bash
parakeet-cli scene \
  --model  ASR_MODEL.gguf \
  --diar   DIARIZATION_MODEL.gguf \
  --sound  CED_MODEL.gguf \
  --input  meeting.wav
```

Bundle GGUF를 사용하면 `--diar`와 `--sound`에 별도 파일을 지정할 필요 없이 하나의 GGUF 파일로 처리할 수 있습니다.

---

## OpenAI 호환 서버

`parakeet-server`는 `POST /v1/audio/transcriptions` 엔드포인트를 제공하는 소규모 HTTP 서버입니다. Whisper API와 동일한 경로를 사용하므로 기존 클라이언트 코드를 그대로 연결할 수 있습니다.

단, 공식 README는 이 서버가 "한 번에 모델 하나, 요청 하나, WAV 파일"만 처리하는 예제 수준이라고 명시하며, 프로덕션 환경에서는 mudler의 다른 프로젝트인 [LocalAI](https://localai.io)를 사용하도록 권장합니다.

---

## 속도에 대한 현실적 이해

[공식 README](https://github.com/mudler/parakeet.cpp/blob/master/README.md)는 단일 클립 데모 결과로 "CPU에서 NeMo 대비 약 1.5배, GPU에서 whisper.cpp turbo 대비 약 12배, CPU에서 whisper.cpp turbo 대비 약 27배 빠르다"는 수치를 제시합니다. README 자체가 **"이는 단일 클립 데모이며 공식 벤치마크가 아님"**이라고 명확히 경고하고 있습니다.

독립적인 벤치마크 환경에서의 검증 결과는 현재 공식 자료에 존재하지 않으므로, 위 수치는 참고 수준으로 받아들이는 것이 적절합니다.

---

## Whisper.cpp와 비교할 때 고려할 점

두 프로젝트는 같은 ggml 위에서 동작하고 로컬 ASR을 목표로 한다는 점에서 비슷하지만, 모델 계보가 다릅니다.

- **whisper.cpp**: OpenAI Whisper 아키텍처, 광범위한 다국어 지원
- **parakeet.cpp**: NVIDIA NeMo Parakeet 아키텍처, VAD·화자 분리·음향 이벤트를 단일 파이프라인으로 처리하는 씬 분석 기능 내장

한국어를 주요 언어로 사용해야 한다면 현재 공식 모델 목록을 먼저 확인하는 것을 권장합니다. Parakeet 모델의 다국어 지원은 주로 유럽 언어 중심입니다.

---

## 개발자·크리에이터 활용 시나리오

- **팟캐스트·인터뷰 편집**: 씬 분석으로 화자별 발화 구간을 자동 분리해 편집 타임라인 초안 생성
- **회의 녹화 처리**: Bundle GGUF 하나로 전사·화자 레이블·소음 이벤트를 오프라인 처리
- **CI 파이프라인 삽입**: Python 의존성 없이 단일 바이너리를 컨테이너에 포함해 오디오 QA 자동화
- **OpenAI Whisper API 대체**: 기존 `/v1/audio/transcriptions` 호출 코드 수정 없이 로컬 서버로 라우팅

---

## 정리

`parakeet.cpp`는 whisper.cpp 사용자라면 익숙한 ggml 생태계 위에서 NVIDIA Parakeet 모델을 Python 없이 돌릴 수 있게 해 주는 프로젝트입니다. VAD·화자 분리·음향 이벤트를 하나의 명령으로 처리하는 씬 분석은 오디오 후처리 워크플로를 단순화하는 데 실용적입니다. MIT 라이선스와 Docker 이미지 지원으로 개인 프로젝트부터 소규모 팀 도구까지 진입 장벽이 낮습니다.

한국어 지원 여부 등 미확인 항목은 공식 저장소의 모델 테이블을 직접 확인하세요.

> 📎 공식 저장소: [github.com/mudler/parakeet.cpp](https://github.com/mudler/parakeet.cpp)


## 참고 자료
- [참고 자료 1](https://www.youtube.com/watch?v=-YYhDsoCQXI)
- [참고 자료 2](https://www.youtube.com/watch?v=BMiP6pXZe48)
- [참고 자료 3](https://locallyuncensored.com/blog/local-ai-image-and-video-generator.html)
- [참고 자료 4](https://www.youtube.com/watch?v=bRNw7BR-JrI)
- [참고 자료 5](https://www.youtube.com/watch?v=p_PcFsbVh6I&xstg=CAMSBhUDzO3xHw%3D%3D)
- [참고 자료 6](https://www.youtube.com/watch?v=6uTjXHkLKko)
- [참고 자료 7](https://www.youtube.com/watch?v=gNd_IuuNNDs)
- [참고 자료 8](https://zeroskillai.com/faceless-youtube-ai-automation/)
- [참고 자료 9](https://dev.to/purpledoubled/i-built-an-all-in-one-local-ai-app-chat-image-gen-and-video-gen-in-one-ui-2dda)
- [참고 자료 10](https://www.youtube.com/watch?v=UdO9tELznyQ)
- [참고 자료 11](https://www.youtube.com/watch?v=bu7W1xp920A&vl=bn)
- [참고 자료 12](https://www.youtube.com/watch?v=gIY2NBICIN4)
- [참고 자료 13](https://www.youtube.com/watch?v=CHw0wAsbBQo)
- [참고 자료 14](https://www.youtube.com/watch?v=kLGGeBpiKCo)
- [참고 자료 15](https://www.youtube.com/watch?v=sTUD4drYYrk)
- [참고 자료 16](https://www.youtube.com/watch?v=plMvGHMN504)
- [참고 자료 17](https://en.wikipedia.org/wiki/OpenAI_Operator)
- [참고 자료 18](https://www.youtube.com/watch?v=9tMjK6QwJHc)
- [참고 자료 19](https://www.youtube.com/watch?v=YXd60MyW9N0)
- [참고 자료 20](https://www.youtube.com/watch?v=yNy5-akjFMg&xstg=CAMSEBUJ_b-oH-PhF0yjBgb_zzE%3D)
- [참고 자료 21](https://www.youtube.com/watch?v=JDMRCiEMfAg)
- [참고 자료 22](https://www.youtube.com/watch?v=MQqEk2b2b-A)
- [참고 자료 23](https://www.youtube.com/watch?v=Lw7mrsG58KY)
- [참고 자료 24](https://en.wikipedia.org/wiki/LTX-2)
- [참고 자료 25](https://www.youtube.com/watch?v=1hWEiNoylBM)
- [참고 자료 26](https://www.youtube.com/playlist?list=PLGGEd9DPh_5k)
- [참고 자료 27](https://en.wikipedia.org/wiki/LTX_Studio)
- [참고 자료 28](https://github.com/groxaxo/parakeet-tdt-0.6b-v3-fastapi-openai)
- [참고 자료 29](https://openwhispr.com/blog/parakeet-vs-whisper-vs-nemotron)
- [참고 자료 30](https://arxiv.org/pdf/2607.14846)
- [참고 자료 31](https://github.com/achetronic/parakeet)
- [참고 자료 32](https://localaimaster.com/blog/local-speech-to-speech-assistant)
- [참고 자료 33](https://builderai.tools/tool/parakeet-tdt)
- [참고 자료 34](https://whisper.remskill.com/blog/parakeet-model)
- [참고 자료 35](https://awesomeosai.com/self-hosted/speech-to-text)
- [참고 자료 36](https://www.creativeainews.com/articles/parakeet-cpp-nvidia-parakeet-ggml-2026/)
- [참고 자료 37](https://github.com/browser-act)
- [참고 자료 38](https://finance.yahoo.com/sectors/technology/articles/browseract-open-sources-two-ai-153600047.html)
- [참고 자료 39](https://natlawreview.com/press-releases/browseract-open-sources-two-ai-agent-skills-giving-agents-power-use-real-web)
- [참고 자료 40](https://en.wikipedia.org/wiki/OpenAI_Codex_(AI_agent))
- [참고 자료 41](https://github.com/browseract-ai/docs)
- [참고 자료 42](https://en.wikipedia.org/wiki/BrowserStack)
- [참고 자료 43](https://en.wikipedia.org/wiki/Codex_(AI_agent))
- [참고 자료 44](https://www.globenewswire.com/news-release/2026/05/14/3295199/0/en/BrowserAct-Open-Sources-Two-AI-Agent-Skills-Giving-Agents-the-Power-to-Use-the-Real-Web.html)
- [참고 자료 45](https://vibecrowd.ai/repos/browser-act--skills)
- [참고 자료 46](https://baeseokjae.github.io/posts/browseract-skills-2026/)
- [참고 자료 47](https://github.com/mudler/parakeet.cpp)
- [참고 자료 48](https://github.com/latentsig/parakeet.cpp)
- [참고 자료 49](https://github.com/mudler/parakeet.cpp/blob/master/README.md)
- [참고 자료 50](https://github.com/sizeak/parakeet.cpp)
- [참고 자료 51](https://github.com/nabil6391/parakeet.cpp)
- [참고 자료 52](https://github.com/pratik-saptarshi/parakeet.cpp)
- [참고 자료 53](https://medium.com/@hellorahulk/running-nvidia-nemotron-3-5-asr-locally-with-parakeet-cpp-and-how-it-beat-whisper-on-my-laptop-42105b504307)
- [참고 자료 54](https://news.creeta.com/en/parakeet-cpp-gguf-guide-2026/)
- [참고 자료 55](https://github.com/mproffitt/parakeet.cpp)
- [참고 자료 56](https://modelslab.com/blog/audio-generation/parakeet-cpp-vs-whisper-self-hosted-asr-comparison-2026)
- [참고 자료 57](https://www.youtube.com/watch?v=yJ-anIAl4y8)

커버 이미지: [Yuri Litvinenko / 30pin](https://commons.wikimedia.org/w/index.php?curid=116509317) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
