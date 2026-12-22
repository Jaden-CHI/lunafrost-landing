---
title: "presenterm에서 코드가 잘리는 슬라이드 찾기"
slug: presenterm-markdown-terminal-slide-tool
date: '2026-12-05'
category: AI Tools
tags:
  - presenterm
  - 마크다운
  - 발표자료
  - CLI
  - 터미널
  - 오픈소스
  - PDF내보내기
  - 코드하이라이팅
  - Mermaid
  - Rust
description: "실제 발표할 창 크기로 터미널을 줄이고 가장 긴 명령의 마지막 옵션이 보이는지 확인한다."
cover: /images/posts/daily-2026-12-05/commons-149277146.webp
published: true
automated: true
sources: ["https://github.com/mfontanini/presenterm","https://www.x-cmd.com/install/presenterm/","https://marp.app/"]
editorialLane: practical
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: I G
  title: >-
    Jabra UC Voice 550 Duo Microphone Control Panel Printed Circuit Board
    (28450744935)
  source: 'https://commons.wikimedia.org/w/index.php?curid=149277146'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: 9ed21233-f3f0-4ddb-9f31-dbcaa9b11ac8
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/2/29/Jabra_UC_Voice_550_Duo_Microphone_Control_Panel_Printed_Circuit_Board_%2828450744935%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: e37d22abcbb1ec3e46af633b873495d5bac28ac88b66dbf74f699603a0b0bb88
  verifiedAt: '2026-12-05T05:58:23.503Z'
  originalArtist: >-
    <a rel="nofollow" class="external text"
    href="https://www.flickr.com/people/21051491@N02">I G</a>
  changes: Resized and converted to WebP
updated: "2026-12-22"
related: cli-anything-gui-to-cli-for-ai-agents
---
줄바꿈 때문에 아래 설명이 밀리면 글꼴을 줄이기 전에 명령을 두 단계로 나눈다. 명령을 복사해 실행할 자료와 관객에게 보여 줄 요약은 달라도 된다.

[presenterm](https://github.com/mfontanini/presenterm)은 Markdown 파일 하나로 터미널에서 슬라이드를 만들고, PDF·HTML로 내보낼 수 있는 Rust 기반 오픈소스 도구입니다. PowerPoint나 Google Slides 없이도 코드 하이라이팅, Mermaid 그래프, 발표자 노트까지 갖춘 발표 환경을 구축할 수 있습니다. BSD-2-Clause 라이선스로 무료입니다.

---

발표 자료를 만들 때마다 GUI 도구를 열어야 할까요? 개발자와 크리에이터에게는 텍스트 에디터와 터미널이 이미 가장 익숙한 환경입니다. **presenterm**은 그 환경 그대로 슬라이드를 작성하고 발표할 수 있게 해 주는 도구입니다.

## presenterm이란?

[presenterm](https://github.com/mfontanini/presenterm)은 Matias Fontanini가 개발한 터미널 기반 Markdown 슬라이드 도구입니다. BSD-2-Clause 라이선스로 배포되며, [x-cmd.com 기준 9,000스타](https://www.x-cmd.com/install/presenterm/)를 기록하고 있습니다(관측일: x-cmd.com 페이지 게시 시점 기준).

기존 `mdless`나 `lookatme` 같은 터미널 슬라이드 도구의 현대적 대안으로, 이미지 렌더링, 그래프, 수식 렌더링, PDF 내보내기까지 훨씬 넓은 기능을 제공합니다.

---

## 핵심 기능

### 슬라이드 작성은 Markdown 그대로

슬라이드 구분자(`---`)를 기준으로 각 섹션이 하나의 슬라이드가 됩니다. 별도 포맷 변환 없이 평소 쓰던 Markdown 문법 그대로입니다.

```markdown
# 발표 제목

첫 번째 슬라이드 내용입니다.

---

## 두 번째 슬라이드

- 항목 1
- 항목 2
```

### 코드 하이라이팅과 단계별 강조

다양한 언어의 코드 스니펫을 슬라이드 안에서 직접 렌더링할 수 있습니다. 더 나아가 **선택적·동적 코드 하이라이팅**으로 코드 블록의 특정 줄만 순차적으로 강조할 수 있어, 단계별 설명이 필요한 기술 발표에 유용합니다.

슬라이드 내 코드 스니펫은 pseudo terminal 환경에서 **직접 실행**하는 것도 지원합니다.

### 그래프와 수식 렌더링

- **Mermaid** 그래프 렌더링
- **D2** 그래프 렌더링
- **LaTeX** 및 **Typst** 수식 렌더링

아키텍처 다이어그램이나 수식이 포함된 발표도 외부 이미지 파일 없이 Markdown 안에서 처리할 수 있습니다.

### 이미지와 GIF

이미지와 애니메이션 GIF를 슬라이드에 삽입할 수 있습니다. 단, 완전한 렌더링을 위해서는 터미널이 이미지 프로토콜을 지원해야 합니다. 지원 옵션은 `auto`(자동 감지), `kitty-local`, `kitty-remote`, `iterm2`, `iterm2-multipart`, `sixel`, `ascii-blocks`이며, 미지원 터미널에서는 `ascii-blocks` 폴백이 적용됩니다.

> **권장 터미널**: kitty, iTerm2, WezTerm, Ghostty, foot

### 발표자 노트와 듀얼 뷰

두 개의 터미널 창을 동시에 열면, 마스터 뷰에서 **발표자 노트**와 **다음 슬라이드 미리보기**를 함께 볼 수 있습니다. 파일을 저장할 때마다 슬라이드가 **자동 리로드**되어 발표 준비 중 빠른 편집 루프가 가능합니다.

### 슬라이드 단계 공개와 테마

`pause` 구문으로 슬라이드 내 내용을 단계별로 공개할 수 있으며, 색상·여백·레이아웃(좌/중앙 정렬)·푸터를 커스터마이징하는 테마 기능도 내장되어 있습니다. 여러 내장 테마 중 하나를 바로 선택할 수도 있습니다.

---

## 주요 CLI 명령

공식 README 기준으로 아래 명령을 지원합니다.

| 명령 | 동작 |
|---|---|
| `presenterm slides.md` | 발표 보기 |
| `presenterm -p slides.md` | 발표 모드 실행 |
| `presenterm -t dark slides.md` | 테마 지정 |
| `presenterm -e slides.md` | PDF로 내보내기 |
| `presenterm -E slides.md` | HTML로 내보내기 |
| `presenterm --validate-overflows slides.md` | 화면 넘침 검증 |
| `presenterm --validate-snippets slides.md` | 코드 스니펫 검증 |

`--validate-overflows`와 `--validate-snippets`는 CI 파이프라인에 연결해 발표 자료를 자동 검증하는 데 활용할 수 있습니다.

---

## 대안 도구와의 비교

| 도구 | 형식 | 출력 | 특징 |
|---|---|---|---|
| **presenterm** | Markdown | 터미널 + PDF + HTML | 터미널 네이티브, 코드 실행, 그래프 |
| **[Marp](https://marp.app/)** | Markdown | HTML + PDF + PPTX | 가장 Markdown 친화적, 웹 기반 |
| **Slidev** | Vue+Markdown | HTML + PDF | 개발자 중심, Vue 임베딩 (GitHub 47,600스타) |

Marp는 MIT 라이선스 오픈소스로, Markdown 파일을 HTML·PDF·PowerPoint로 변환하는 CLI 도구입니다. 웹 환경에서 슬라이드를 공유하거나 비개발자와 협업할 때 더 적합합니다.

presenterm의 차별점은 **터미널을 떠나지 않는 워크플로**입니다. 에디터에서 Markdown을 수정하고 저장하는 순간 터미널의 슬라이드가 즉시 갱신됩니다. 코드 블록을 슬라이드 안에서 직접 실행할 수 있다는 점도 기술 발표나 라이브 코딩 세션에서 유용합니다.

---

## 알아두어야 할 제약

- **이미지 렌더링**: kitty, iTerm2, WezTerm, Ghostty, foot 등 이미지 프로토콜을 지원하는 터미널에서만 완전하게 동작합니다.
- **PDF·HTML 내보내기 의존성**: 외부 의존성이 필요할 수 있으나, 공식 1차 자료에서 구체적인 목록이 명시되지 않아 [공식 릴리스 노트](https://github.com/mfontanini/presenterm)에서 직접 확인을 권장합니다.
- **Windows 지원**: cross-platform으로 명시되어 있으나, Windows 터미널에서의 이미지 프로토콜 지원 범위는 별도 확인이 필요합니다.

---

## 발표장 마지막 줄에서 읽을 수 있는 코드 길이

노트북에서는 맞던 코드가 프로젝터에서 두 줄이 되면 다음 줄에 붙인 설명이 엉뚱한 문장을 가리킬 수 있다. 가장 긴 명령과 한글 주석이 들어간 슬라이드를 먼저 열고 발표에 쓸 글자 크기로 맞춘다.

한 화면에 안 들어가면 글자를 줄이는 대신 입력과 출력을 두 장으로 나눈다. 발표 중 실행할 예제는 실패해도 다음 장으로 갈 수 있게 예상 출력을 별도 장에 남겨 둔다. 예상값을 실시간 시연 결과처럼 표시하지 않는다.

## 정리

presenterm은 발표 자료를 Markdown으로 작성하고 싶은 개발자·크리에이터에게 현실적인 선택지입니다. GUI 도구 없이 텍스트 파일과 터미널만으로 코드 하이라이팅, 그래프, 발표자 노트를 갖춘 슬라이드를 만들고 PDF나 HTML로 배포할 수 있습니다.

저장소: [github.com/mfontanini/presenterm](https://github.com/mfontanini/presenterm) — BSD-2-Clause, 무료

커버 이미지: [I G](https://commons.wikimedia.org/w/index.php?curid=149277146) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
