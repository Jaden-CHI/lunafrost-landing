---
title: "OpenCode에 계획만 요청했는지 확인하는 방법"
slug: opencode-terminal-ai-coding-agent-guide
date: '2026-11-04'
category: AI Tools
tags:
  - OpenCode
  - 로컬AI
  - 터미널
  - 오픈소스
  - AI코딩
  - Ollama
  - BYOK
  - CLI
description: "작업 전후에 git status --short 결과를 저장해 비교한다."
cover: /images/posts/daily-2026-11-04/commons-97505111.webp
published: true
automated: true
sources: ["https://github.com/anomalyco/OpenCode","https://dev.to/rosgluk/opencode-quickstart-install-configure-and-use-the-terminal-ai-coding-agent-4kcb"]
editorialLane: practical
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: 'Peter Shanks from Hobart, Australia'
  title: Green circuit board II (2389301870)
  source: 'https://commons.wikimedia.org/w/index.php?curid=97505111'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: 8083ed6f-6fb8-4029-bebb-4abbacca288b
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/4/43/Green_circuit_board_II_%282389301870%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 9a3429a7b41e04039a7e759332840114f7215aeffe4df85c20858fc54926bfa8
  verifiedAt: '2026-11-04T04:48:00.317Z'
  originalArtist: >-
    <a rel="nofollow" class="external text"
    href="https://www.flickr.com/people/87273935@N00">Peter Shanks</a> from
    Hobart, Australia
  changes: Resized and converted to WebP
updated: "2026-12-22"
related: emdash-classic-parallel-ai-agents-git-worktree
---
원래 있던 수정까지 에이전트의 변경으로 오해하지 않으려면 같은 파일의 diff도 대조해야 한다. 계획 단계에서 잠금 파일이 바뀌었다면 패키지 설치가 필요했는지부터 따져 본다.

OpenCode는 MIT 라이선스의 터미널 우선 AI 코딩 에이전트다. 공식 설치 한 줄로 시작하고, Ollama 로컬 모델부터 Claude·OpenAI 같은 클라우드 API(BYOK)까지 75개 이상의 프로바이더를 지원한다. 도구 자체는 무료이며, 비용은 선택한 모델 프로바이더에서만 발생한다.

---

## OpenCode란 무엇인가

[anomalyco/opencode](https://github.com/anomalyco/OpenCode)는 Neovim 사용자 커뮤니티와 terminal.shop 제작팀이 개발한 오픈소스 AI 코딩 에이전트다. 완성도 높은 TUI(터미널 UI)를 갖추고 있으며, IDE나 브라우저 없이 터미널만으로 AI 코딩 워크플로를 완결할 수 있도록 설계되었다.

> ⚠️ GitHub의 `opencode-ai/opencode` 리포지토리는 현재 아카이브(read-only) 상태다. 활성 개발은 **anomalyco/opencode**에서 진행된다. 설치 명령이나 기능은 빠른 릴리스 주기에 따라 변경될 수 있으므로, 항상 [공식 문서](https://github.com/anomalyco/OpenCode)와 changelog를 교차 확인하라.

---

## 설치: 플랫폼별 공식 명령어

공식 README 기준의 설치 방법은 아래와 같다.

### 가장 빠른 시작 — 공식 설치 스크립트

```bash
curl -fsSL https://opencode.ai/install | bash
```

### macOS / Linux (Homebrew)

```bash
brew install anomalyco/tap/opencode
```

Homebrew tap 방식은 `brew upgrade`로 최신 버전을 유지할 수 있어 장기 운영에 편리하다.

### Windows

```powershell
# Scoop
scoop install opencode

# Chocolatey
choco install opencode
```

### Arch Linux

```bash
sudo pacman -S opencode
```

### Docker (CI·격리 환경)

```bash
docker run -it --rm ghcr.io/anomalyco/opencode
```

### Node.js / SDK

```bash
# CLI 전역 설치
npm install -g opencode-ai

# JS/TS SDK
npm install @opencode-ai/sdk
```

데스크톱 앱이 필요하다면 macOS는 `brew install --cask opencode-desktop`, Windows는 공식 `.exe` 설치 파일을 제공한다.

---

## 두 가지 에이전트 모드

OpenCode는 용도에 따라 두 모드를 제공한다.

| 모드 | 목적 | 접근 권한 |
|------|------|-----------|
| `build` | 개발 작업, 코드 생성·수정 (기본값) | 전체 접근 |
| `plan` | 코드베이스 분석, 탐색, 설계 검토 | 읽기 전용 |

`plan` 모드는 파일을 수정하지 않는다. 대형 코드베이스를 먼저 파악하거나, PR 리뷰 전 영향 범위를 점검할 때 유용하다.

---

## 로컬 모델 연결: Ollama·LM Studio·llama.cpp

OpenCode는 75개 이상의 프로바이더를 지원하며, Ollama·LM Studio·llama.cpp를 통한 로컬 추론을 공식 지원한다. API 비용 없이 운영하고 싶다면 로컬 모델이 핵심이다.

### 내 장비에서 모델을 고르는 기준

같은 저장소에서 짧은 함수 수정과 여러 파일에 걸친 변경을 각각 요청한다. 메모리 사용량과 첫 응답까지 걸린 시간, 검사 통과 여부를 기록한다. 다른 에이전트에서 측정한 권장 사양을 그대로 적용하지 않는다.

## BYOK: 클라우드 API 연결

로컬 GPU가 부족하거나 대형 코드베이스를 다뤄야 할 때는 클라우드 API를 키(BYOK, Bring Your Own Key) 방식으로 연결한다. OpenCode 설정 파일은 `~/.config/opencode/`에 위치하며, 모델을 직접 지정할 수 있다.

공식 문서 예시([dev.to](https://dev.to/rosgluk/opencode-quickstart-install-configure-and-use-the-terminal-ai-coding-agent-4kcb))에 따르면 다음과 같은 모델 조합이 소개된다.

- **일상 코딩·버그 수정·PR 리뷰** → `claude-opus-5`
- **대형 코드베이스·멀티 파일 리팩터·긴 에이전트 워크플로** → `kimi-k3`

> 클라우드 API를 사용하면 각 프로바이더(Anthropic, OpenAI, Gemini 등)의 요금이 발생한다. OpenCode 자체는 MIT 라이선스 무료 오픈소스이므로 도구 비용은 없다.

---

## 비용 구조 한눈에 보기

| 운영 방식 | OpenCode 비용 | 모델 비용 | 필요 조건 |
|-----------|--------------|-----------|-----------|
| 로컬 모델 (Ollama 등) | 무료 | 없음 | 충분한 GPU/RAM |
| 클라우드 API (BYOK) | 무료 | 프로바이더 요금 | API 키 |

---

## 개발자·크리에이터가 주목해야 할 이유

터미널 중심 개발 환경을 선호하거나, IDE 플러그인 의존 없이 AI 보조 코딩을 운영하고 싶은 경우 OpenCode는 유력한 선택지다. Docker 지원으로 CI 파이프라인에 통합할 수 있고, JS/TS SDK를 통해 커스텀 자동화 스크립트 안에서 에이전트를 호출하는 것도 가능하다.

단, 프로젝트는 빠른 릴리스 주기를 가지므로 명령어·설정 형식이 바뀔 수 있다. 운영 전 [anomalyco/opencode](https://github.com/anomalyco/OpenCode) 공식 README와 changelog를 반드시 확인하라.

## 계획만 요청할 때와 편집을 맡길 때의 차이

작은 과제로 ‘검색 결과가 없을 때의 문구 교체’를 고른다. 계획 단계에서는 현재 문구가 나오는 파일과 테스트 위치만 요청한다. 이때 변경 파일이 생긴다면 작업 범위를 다시 정한다.

편집을 허용한 뒤에는 빈 결과, 로딩 중, 서버 오류 화면을 각각 열어 본다. 세 화면이 공통 문구를 쓰고 있었다면 단순 문자열 치환으로 장애 안내까지 사라질 수 있다. 변경 파일 수보다 영향받은 화면 수를 기준으로 검토한다.

커버 이미지: [Peter Shanks from Hobart, Australia](https://commons.wikimedia.org/w/index.php?curid=97505111) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
