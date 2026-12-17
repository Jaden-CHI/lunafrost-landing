---
title: 'HyperFrames: HTML을 쓰면 MP4가 나오는 AI 에이전트용 오픈소스 영상 편집기'
slug: hyperframes-html-to-mp4-ai-agent-video
date: '2026-12-17'
category: AI Tools
tags:
  - HyperFrames
  - HeyGen
  - AI 에이전트
  - 영상편집
  - 오픈소스
  - HTML
  - MP4
  - Claude Code
  - Remotion
  - TypeScript
description: >-
  HeyGen이 Apache 2.0으로 공개한 HyperFrames는 HTML·CSS·미디어 컴포지션을 결정론적 MP4로 변환하는 오픈소스
  프레임워크다. Claude Code·Codex 같은 AI 코딩 에이전트와 스킬 형태로 연결해 영상 제작을 자동화할 수 있다.
cover: /images/posts/daily-2026-12-17/commons-60366330.webp
published: true
automated: true
sources:
  - 'https://github.com/HuggerHustle/ai-radar/issues/431'
  - 'https://github.com/kouweizhu/agents-radar/issues/1298'
  - 'https://github.com/kouweizhu/agents-radar/issues/1282'
  - 'https://github.com/Chestnuts-Sisyphus/gittok/issues/2333'
  - 'https://github.com/kouweizhu/agents-radar/issues/1388'
  - 'https://github.com/diclogic/ai-daily-digest/issues/243'
  - 'https://www.dataaihub.co/github'
  - 'https://startupcorners.com/digest/devtools-digest-2026-12-12'
  - 'https://alextech.ai/en/news/github-digest-16-december-2026'
  - 'https://gitstock.org/trending/2026-12-01'
  - 'https://gitstock.org/trending/2026-12-13'
  - 'https://gitstock.org/trending/2026-12-14'
  - 'https://gitstock.org/trending/weekly/2026-12-01'
  - 'https://gitstock.org/trending/monthly/2026-12-16'
  - 'https://en.wikipedia.org/wiki/Codeberg'
  - 'https://gitstock.org/trending/weekly/2026-12-13'
  - 'https://gitstock.org/trending/monthly/2026-12-15'
  - 'https://gitstock.org/trending/monthly/2026-12-01'
  - 'https://github.com/magnitudedev/magnitude'
  - 'https://github.com/magnitudedev/magnitude/blob/main/README.md'
  - 'https://github.com/magnitudedev'
  - 'https://buildwithneej.substack.com/p/5-github-repos-that-went-off-this-e5a'
  - 'https://magnitude.dev/'
  - 'https://docs.magnitude.dev/introduction'
  - 'https://hoangyell.com/magnitude-explained/'
  - 'https://repowise.dev/repo/magnitudedev/magnitude'
  - 'https://noor4tech.com/en/blog/magnitude-local-inference-engine-guide'
  - 'https://www.opensourceprojects.dev/post/magnitude'
  - 'https://github.com/heygen-com/hyperframes'
  - 'https://github.com/heygen-com/hyperframes/blob/main/README.md'
  - 'https://github.com/Bhupi820970/hyperframes'
  - 'https://github.com/DSD4LiF3/hyperframes'
  - 'https://github.com/heygen-com'
  - 'https://github.com/Mats2208/hyperframes'
  - >-
    https://github.com/heygen-com/hyperframes/blob/main/docs/guides/claude-design-hyperframes.md
  - >-
    https://github.com/heygen-com/hyperframes?trk=c6a9670e-a495-43a4-85ae-16eae0a1aadc&sc_channel=el
  - 'https://hyperframes.heygen.com/'
  - 'https://git-homed.org/repo/heygen-com__hyperframes'
  - 'https://ai.miraheze.org/wiki/Magnitude'
  - 'https://ai-tldr.dev/tools/magnitude/'
  - 'https://github.com/ns0m/scoop-bucket/issues/51'
  - 'https://en.wikipedia.org/wiki/Java_Agent_Development_Framework'
  - 'https://techvault.belmon.tech/en/tech/magnitude'
  - 'https://en.wikipedia.org/wiki/CrewAI'
  - 'https://en.wikipedia.org/wiki/OPNsense'
  - 'https://www.everydev.ai/tools/magnitude'
editorialLane: github
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: Memorial Student Center Texas A&M University
  title: Artificial Intelligence in the Military (33176990985)
  source: 'https://commons.wikimedia.org/w/index.php?curid=60366330'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: 876c4e46-f295-40bd-8a24-30bbd0b80729
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/0/05/Artificial_Intelligence_in_the_Military_%2833176990985%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 9020844333d7e71b477b61e7235042419f0f76f1a90a8fd72bb0e349ce65130a
  verifiedAt: '2026-12-17T04:38:46.013Z'
  originalArtist: >-
    <a rel="nofollow" class="external text"
    href="https://www.flickr.com/people/58292105@N06">Memorial Student Center
    Texas A&amp;M University</a>
  changes: Resized and converted to WebP
---
> 문서 조사 기반 글입니다. 제품 설치·실행 결과가 아니며, 예제와 검증 절차는 별도 확인이 필요합니다. 조사일: 2026-12-17.

> **문서 조사 범위**: `heygen-com/hyperframes` GitHub README, HyperFrames 공식 사이트(hyperframes.heygen.com) · **조사일**: 2026-12-17

---

## TL;DR

HyperFrames는 HeyGen이 Apache 2.0으로 공개한 오픈소스 프레임워크다. HTML·CSS·JavaScript와 seekable 애니메이션을 작성하면 Puppeteer + FFmpeg 파이프라인이 이를 결정론적 MP4로 변환한다. CLI로 로컬에서 쓰거나, Claude Code·Codex 같은 AI 코딩 에이전트에 스킬로 연결하거나, AWS Lambda 기반 분산 렌더 코어로 활용할 수 있다. Remotion과 달리 Apache 2.0이라 상업 프로젝트에도 별도 라이선스 비용 없이 쓸 수 있다.

---

## 왜 지금 이 도구인가

기존 영상 AI 도구 대부분은 "AI 모델이 픽셀을 직접 생성"하는 접근을 취한다. 로컬 diffusion 모델로 클립을 만들거나(Amuse v4, LTX), AI가 긴 영상을 잘라 쇼츠로 변환하는(AutoClip) 방식이다. HyperFrames는 반대 방향을 택했다.

> "HTML, CSS, 미디어와 seekable 애니메이션을 결정론적 MP4 비디오로 변환하는 무료 오픈소스 프레임워크. CLI로 로컬에서, AI 코딩 에이전트의 스킬로, 또는 호스팅 워크플로의 렌더링 코어로 활용할 수 있다." — [heygen-com/hyperframes README](https://github.com/heygen-com/hyperframes/blob/main/README.md)

에이전트가 HTML로 각 장면을 작성하면 HyperFrames가 미리보기를 열고 MP4로 렌더링한다. 영상을 "생성"하는 것이 아니라 웹 기술로 "합성"한다는 패러다임이다.

저장소는 TypeScript로 작성됐으며, 2026-12-16 기준 커밋이 활성화돼 있다. GitHub Trending 집계 사이트([Chestnuts-Sisyphus/gittok issues, 2026-12-17](https://github.com/Chestnuts-Sisyphus/gittok/issues/2333))에서 해당 저장소가 트렌딩 상위권에 포함된 것으로 기록됐다.

---

## 아키텍처: 패키지 구조

[공식 README](https://github.com/heygen-com/hyperframes/blob/main/README.md)에 따르면 HyperFrames는 여러 패키지의 모노레포로 구성된다.

| 패키지 | 역할 |
|---|---|
| `hyperframes` (CLI) | 프로젝트 생성·미리보기·린트·렌더 |
| `@hyperframes/core` | 타입·파서·생성기·런타임·프레임 어댑터 |
| `@hyperframes/engine` | Puppeteer + FFmpeg 기반 seekable 페이지→비디오 캡처 |
| `@hyperframes/producer` | 캡처·인코딩·오디오 믹스 풀 렌더링 파이프라인 |
| `@hyperframes/studio` | 브라우저 기반 컴포지션 에디터 UI |
| `@hyperframes/shader-transitions` | WebGL 셰이더 전환 효과 |
| `@hyperframes/aws-lambda` | 분산 렌더링용 AWS Lambda SDK |

핵심은 `@hyperframes/engine`이다. Puppeteer로 HTML 장면을 seekable하게 로드한 뒤 프레임 단위로 캡처하고, FFmpeg로 인코딩한다. 브라우저 렌더링 결과를 그대로 비디오로 굳히기 때문에 CSS 애니메이션이나 WebGL 셰이더도 그대로 반영된다.

---

## 세 가지 사용 경로

### ① 코딩 에이전트 스킬로 연결

에이전트(Claude Code, Codex, Cursor, Gemini CLI)가 영상을 직접 만들 수 있도록 스킬을 설치한다.

```bash
# 프로젝트 폴더에서
npx skills add heygen-com/hyperframes

# 특정 스킬만 설치
npx skills add heygen-com/hyperframes --skill <name>

# 전체 9개 스킬 설치
npx skills add heygen-com/hyperframes --all
```

설치 후 에이전트에게 "30초 모션 그래픽 소개 영상을 만들어줘"라고 요청하면 에이전트가 HTML 컴포지션을 작성하고 HyperFrames가 렌더링을 맡는다.

스킬 중 `/reverse-any-video`는 기존 비디오 파일을 편집 가능한 HyperFrames 프로젝트로 재구성하며, 오리지널과 프레임 단위로 대조 확인한다고 README는 설명한다.

### ② CLI 로컬 렌더

```bash
# 환경 점검
npx hyperframes doctor

# 프리뷰 (localhost:3002에서 프레임 단위 스크러빙 가능)
npx hyperframes preview

# 렌더
npx hyperframes render -o output.mp4
```

Node.js 22.19 이상과 FFmpeg가 필수 의존성이다. `hyperframes doctor`로 환경을 먼저 점검할 수 있다.

### ③ HyperFrames Studio 앱 (데스크톱)

Mac·Windows·Linux용 데스크톱 앱을 내려받아 무료 HeyGen 계정으로 로그인해 쓸 수 있다. 텍스트로 비디오를 설명하거나 영상을 올리면 내장 에이전트가 작업한다. Pro 플랜에서는 HeyGen의 비디오·이미지·음성·음악 모델을 추가로 제공한다고 [공식 사이트](https://hyperframes.heygen.com/)는 설명하지만, Pro 플랜 가격은 공개 문서에서 확인하지 못했다. 가입 전 공식 사이트에서 직접 확인을 권장한다.

---

## Remotion과의 차이

[공식 README](https://github.com/heygen-com/hyperframes/blob/main/README.md)는 Remotion과의 라이선스 차이를 명시하고 있다.

- **HyperFrames**: Apache 2.0 — 상업 프로젝트에 별도 허가 없이 사용 가능
- **Remotion**: 소스는 공개되어 있으나 Remotion 고유 라이선스(source-available) 적용

기술적으로 두 도구 모두 웹 기술로 비디오를 합성하는 접근이지만, HyperFrames는 AI 에이전트 스킬 시스템을 1등 시민으로 설계했다는 점이 다르다.

---

## 도입 판단 기준

**적합한 경우:**
- 마케팅 슬라이드형 영상, 애니메이션 모션 그래픽, 데이터 시각화 영상을 반복 생산하는 팀
- Claude Code·Codex를 이미 쓰고 있고 영상 제작을 에이전트 워크플로에 통합하고 싶은 개발자
- Remotion의 source-available 라이선스가 걸리는 상업 프로젝트

**피해야 할 경우:**
- 실사 푸티지 중심의 타임라인 편집·색보정 등 전통 NLE 기능이 필요한 경우
- Wan·LTX 같은 diffusion 모델 기반 AI 영상 생성이 주목적인 경우
- FFmpeg 미설치 환경 (필수 의존성)

**아직 직접 검증하지 않은 사항:**
- `/reverse-any-video` 스킬의 복원 정확도와 소요 시간
- AWS Lambda 분산 렌더 설정의 실제 복잡도
- Pro 플랜 HeyGen 모델의 렌더 품질과 속도

합격 기준 예시: 1분짜리 모션 그래픽 컴포지션을 `npx hyperframes render -o output.mp4`로 렌더해 로컬 PC(M-시리즈 Mac 또는 RTX 3080급)에서 실시간 대비 ×2 이내에 완료되는지 확인.

---

## 출처

- [heygen-com/hyperframes — GitHub README](https://github.com/heygen-com/hyperframes/blob/main/README.md) (조사일: 2026-12-17)
- [HyperFrames 공식 사이트](https://hyperframes.heygen.com/) (조사일: 2026-12-17)
- [GitHub Trending 집계 — Chestnuts-Sisyphus/gittok issues #2333](https://github.com/Chestnuts-Sisyphus/gittok/issues/2333) (관측일: 2026-12-17)

커버 이미지: [Memorial Student Center Texas A&M University](https://commons.wikimedia.org/w/index.php?curid=60366330) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
