---
title: "AutoClip이 자른 쇼츠에서 빠진 전제 찾기"
slug: autoclip-local-ai-shorts-clipping-mcp
date: '2026-12-03'
category: AI Tools
tags:
  - AutoClip
  - 오픈소스
  - 쇼츠
  - MCP
  - 로컬AI
  - 영상편집
  - AI에이전트
  - CLI
description: "“그래서 무료입니다” 앞에 “학교 계정으로 가입할 때만”이 있었다면 짧은 클립은 가격을 잘못 전달한다."
cover: /images/posts/daily-2026-12-03/commons-192577834.webp
published: true
automated: true
sources: ["https://github.com/zhouxiaoka/autoclip","https://github.com/zhouxiaoka/autoclip/blob/main/README.md","https://github.com/zhouxiaoka/autoclip/releases/tag/v1.6.0","https://github.com/zhouxiaoka/autoclip/releases","https://github.com/zhouxiaoka/autoclip/blob/main/docs/CLI_AND_MCP.md","https://github.com/zhouxiaoka/autoclip/blob/main/docs/OPENCODE.en.md","https://github.com/zhouxiaoka/autoclip/blob/main/LICENSE"]
editorialLane: github
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: Shixart1985
  title: >-
    Machine places components on a circuit board during manufacturing in a
    factory environment
  source: 'https://commons.wikimedia.org/w/index.php?curid=192577834'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: 4b71d0a1-d21d-4c00-ae4a-627535ffe4b5
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/7/7b/Machine_places_components_on_a_circuit_board_during_manufacturing_in_a_factory_environment.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 071bb1e543e6e365fabe31dbdd031d9de12005977462aa18da3305174fc06c4e
  verifiedAt: '2026-12-02T20:02:30.462Z'
  originalArtist: >-
    <a href="//commons.wikimedia.org/wiki/User:Shixart1985"
    title="User:Shixart1985">Shixart1985</a>
  changes: Resized and converted to WebP
updated: "2026-12-22"
related: ai-youtube-shorts-automation-pipeline
---
후보의 첫 문장에 조건이나 대명사가 나오면 원본에서 앞 문장을 확인한다. 자막만 고칠지 시작점을 앞당길지는 소리만 들어도 뜻이 맞는지로 결정한다.

[`zhouxiaoka/autoclip`](https://github.com/zhouxiaoka/autoclip)은 MIT 라이선스 로컬 우선 AI 클리핑 도구입니다. 긴 영상을 TikTok·릴스·YouTube Shorts용 하이라이트 클립으로 자동 변환하고, MCP 서버를 내장해 Claude Code·Cursor·OpenCode 같은 AI 에이전트가 클립 파이프라인을 직접 호출할 수 있습니다. 최신 버전은 v1.6.6(2026-12-01 릴리스)이며, GitHub 스타 ★20.7k를 기록 중입니다(관측: 2026-12-02, [github.com/zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip)).

---

## AutoClip이 해결하는 문제

기존 블로그에서 다룬 영상 도구들(`MiniMax H3`, `Wan 2.2`, `SwarmUI`)은 모두 "텍스트 프롬프트 → 영상 생성" 계열입니다. AutoClip은 방향이 완전히 다릅니다. **이미 있는 긴 영상을 AI가 분석해 하이라이트 구간을 추려내는** 편집 자동화 도구입니다.

사용할 기능과 지원 형식은 [AutoClip 저장소](https://github.com/zhouxiaoka/autoclip)의 해당 버전 안내와 대조합니다.

[README](https://github.com/zhouxiaoka/autoclip/blob/main/README.md)가 명시하는 출력 타겟은 TikTok·Instagram 릴스·YouTube Shorts·더우인·샤오홍슈이며, 자막·커버·게시 문구까지 함께 생성합니다.

---

## 세 가지 실행 방식

| 사용 시나리오 | 방식 | 사전 요구사항 |
|---|---|---|
| 로컬 PC에서 GUI 클리핑 | 데스크톱 앱 | macOS Apple Silicon(13+) 또는 Windows 10/11 x64 |
| 셀프호스트 웹 / Linux | Docker + Compose v2 | Docker 환경 |
| 배치 처리 / 에이전트 연동 | CLI / MCP 서버 | Python 3.10+(3.11 권장) + FFmpeg |

[README](https://github.com/zhouxiaoka/autoclip/blob/main/README.md)는 인터뷰·팟캐스트·강의·구술 영상·라이브 녹화에 적합하다고 설명합니다. 데스크톱 앱 용량은 macOS 331 MB, Windows 205 MB입니다.

---

## v1.6의 주요 신기능

### 라이브 리플레이 탭

[v1.6.0 릴리스 노트](https://github.com/zhouxiaoka/autoclip/releases/tag/v1.6.0)에 따르면, 게임·토크 스트림용 라이브 리플레이 탭이 추가되었습니다. OBS Studio·Twitch·YouTube·Kick·Discord·로컬 녹화 여섯 가지 소스를 지원하며, OBS WebSocket 서버(포트 4455)로 연결하면 AutoClip이 스트림 종료 직후 녹화를 무손실 `-c copy` 방식으로 트리밍해 클립 큐에 쌓습니다.

단, [README](https://github.com/zhouxiaoka/autoclip/blob/main/README.md)는 게임 하이라이트 감지가 8초 이상 플레이에서 작동하며, 비전 지원 모델에서 가장 잘 동작한다고 명시합니다. 실제 게임 장르별 정확도는 직접 테스트 없이 단언하기 어렵습니다.

### AI 스타일 클로너

[v1.6.0 릴리스 노트](https://github.com/zhouxiaoka/autoclip/releases/tag/v1.6.0)에 따르면, 바이럴 쇼츠·릴스 참조 클립을 앱에 드래그하면 약 60초 안에 타이포그래피·팔레트·모션·3D 깊이를 재사용 가능한 `.zip` 템플릿 팩으로 추출합니다. 브랜드 색상·크기를 실시간 조정 후 브랜드 킷으로 저장하고, `.zip`을 한 클릭으로 공유할 수 있습니다.

### Gemini 및 서드파티 프리셋 추가

[릴리스 페이지](https://github.com/zhouxiaoka/autoclip/releases)에 따르면, v1.6.6(2026-12-01)은 Gemini 텍스트 완성을 네이티브 REST 인터페이스로 직접 연결하고, CometAPI·Novita AI·PoYo AI 프리셋 제공자와 공식 아이콘을 설정 페이지에 추가했습니다.

---

## MCP 서버와 AI 에이전트 연동

AutoClip이 단순 편집 도구를 넘어 개발자 도구로 주목받는 이유가 여기 있습니다. [CLI_AND_MCP.md](https://github.com/zhouxiaoka/autoclip/blob/main/docs/CLI_AND_MCP.md)에 따르면, MCP 서버(`uvx autoclip-mcp`)를 통해 Claude Code·Cursor·Codex·OpenCode가 영상을 직접 클리핑할 수 있으며, Agent Skill은 `npx skills add`로 설치합니다.

```bash
# MCP 서버 직접 실행
uvx autoclip-mcp

# Agent Skill 방식으로 설치
npx skills add zhouxiaoka/autoclip

# Claude Code에 MCP 서버 등록
claude mcp add autoclip -- uvx autoclip-mcp

# OpenCode에 한 번에 설정
autoclip mcp install opencode
```

[OPENCODE.en.md](https://github.com/zhouxiaoka/autoclip/blob/main/docs/OPENCODE.en.md)는 AutoClip을 로컬 MCP 서버로 등록하면, 에이전트가 영상 경로를 받아 하이라이트 클리핑·수직 영상 내보내기·게시까지 처리한다고 설명합니다. 최근 MCP 에이전트 생태계가 빠르게 확장되는 흐름에서, 영상 편집 파이프라인을 에이전트 워크플로에 직접 연결하는 접근은 크리에이터·개발자 모두에게 실용적인 조합입니다.

---

## 로컬 모델 지원과 주의사항

[README](https://github.com/zhouxiaoka/autoclip/blob/main/README.md)에 따르면 Ollama·LM Studio 및 llama.cpp·vLLM 등 OpenAI 호환 서버를 지원하며, 현재 **Qwen3.8 27B**를 권장 모델로 명시하고 컨텍스트 윈도우 16k 토큰 이상 사용을 권합니다.

```bash
# 로컬 Ollama 환경 진단
autoclip doctor --provider ollama

# 로컬 모델로 클리핑 실행
autoclip run talk.mp4 --provider ollama --json
```

중요한 한계도 README가 직접 명시합니다. 로컬 모델은 "단순하고 명확한 작업에서 가장 잘 작동"하며, 복잡한 하이라이트 감지에는 비전 지원 모델이 더 적합합니다. 클라우드 분석·전사·AI 커버는 각자의 API 키를 사용하고, 비용은 선택한 모델 제공자의 가격 정책에 따르며 공식 문서에 단가가 명시되지 않습니다.

---

## 플랫폼별 클리핑 CLI 예제

[CLI_AND_MCP.md](https://github.com/zhouxiaoka/autoclip/blob/main/docs/CLI_AND_MCP.md) 기준 주요 명령입니다.

```bash
# YouTube Shorts 타겟으로 클리핑
autoclip produce talk.mp4 --platform youtube_shorts --json

# 출력물 내보내기 (게시 킷 포함)
autoclip outputs PROJECT_ID --export-kits

# MCP 서버 opencode에 등록
autoclip mcp install opencode
```

---

## 프로젝트 현황 요약

| 항목 | 내용 |
|---|---|
| 저장소 | [github.com/zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip) |
| 라이선스 | [MIT](https://github.com/zhouxiaoka/autoclip/blob/main/LICENSE) |
| 최신 버전 | v1.6.6 (2026-12-01 릴리스) |
| GitHub 스타 | ★20.7k (관측: 2026-12-02) |
| 언어 | Python |
| 에이전트 연동 | MCP 서버, CLI, Agent Skill |
| 로컬 AI | Ollama, LM Studio, llama.cpp, vLLM |

[릴리스 페이지](https://github.com/zhouxiaoka/autoclip/releases)에는 v1.5.8부터 v1.6.6까지 순차적인 릴리스가 기록되어 있어 활발한 유지보수가 확인됩니다. ★20.7k는 2026-12-02 시점의 누적 수치이며, 시점별 비교 데이터 없이 증가 속도를 단언하지 않습니다.

긴 영상 자산을 가진 크리에이터라면 로컬 모델 조합으로 비용 없이 파이프라인을 먼저 검증해 보고, 하이라이트 품질이 중요한 작업에서 클라우드 비전 모델로 전환하는 단계적 접근이 현실적입니다.

## 하이라이트 앞 5초가 결론을 뒤집는 경우

인터뷰에서 ‘추천합니다’만 잘라 내면 앞의 ‘비용을 감당할 수 있는 팀에만’이라는 조건이 사라질 수 있다. 후보 구간의 앞뒤를 원본과 대조하고 조건이나 부정 표현이 잘렸다면 시작점을 앞당긴다.

세로 화면에서는 발화자가 바뀌는 순간의 얼굴 위치와 자막이 겹치는지도 본다. 검토표에 원본 시작·종료 시각과 제외 이유를 남기면 같은 장면이 다음 자동 편집에서 다시 선택된 이유를 추적하기 쉽다.

커버 이미지: [Shixart1985](https://commons.wikimedia.org/w/index.php?curid=192577834) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
