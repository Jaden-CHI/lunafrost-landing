---
title: "Emdash와 Git Worktree에서 병렬 작업 분리하기"
slug: emdash-classic-parallel-ai-agents-git-worktree
date: '2026-12-16'
category: AI Tools
tags:
  - Emdash
  - AI 코딩 에이전트
  - Git Worktree
  - Claude Code
  - 오픈소스
  - 병렬 개발
description: "이번 사이트 개편은 기존 작업 폴더에 미커밋 변경이 있어 origin/main에서 별도 worktree를 만드는 방식으로 진행했다."
cover: /images/posts/daily-2026-12-16/commons-199291480.webp
published: true
automated: true
sources: ["https://github.com/generalaction/emdash","https://github.com/generalaction/emdash/blob/main/README.md","https://emdash.com/changelog"]
editorialLane: practical
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: Shixart1985
  title: Person working on a computer circuit board with tools at a desk
  source: 'https://commons.wikimedia.org/w/index.php?curid=199291480'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: 8f16b4a7-4fa0-4584-9e41-bed539a77efc
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/4/45/Person_working_on_a_computer_circuit_board_with_tools_at_a_desk.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 8393331b2d34a3dfbbe8e6e9fda5153e71629697a3bf2492c7d1a08b14c5e5e7
  verifiedAt: '2026-12-15T18:17:34.554Z'
  originalArtist: >-
    <a href="//commons.wikimedia.org/wiki/User:Shixart1985"
    title="User:Shixart1985">Shixart1985</a>
  changes: Resized and converted to WebP
updated: "2026-12-22"
related: opencode-terminal-ai-coding-agent-guide
---
새 폴더에서 의존성을 설치하고 변경 목록을 따로 확인했다. 이 경험은 Git 작업 폴더 분리에 관한 것이며 Emdash 제품을 실행한 결과는 아니다.

Emdash Classic은 Claude Code, Codex, OpenCode 같은 CLI 에이전트를 각각의 Git worktree에서 동시에 실행하는 오픈소스(Apache-2.0) 데스크톱 앱이다. 앱 자체는 무료이며 에이전트 API 비용은 별도다. 2026년 11월 기준 신규 기능 개발은 팀용 클라우드 제품 Emdash 2.0으로 이전됐고, Classic은 버그 수정 모드로 유지된다.

---

## 왜 병렬 에이전트가 필요한가

AI 코딩 에이전트를 쓰다 보면 자연스럽게 "두 가지 방향을 동시에 시도해 보고 싶다"는 순간이 온다. 예를 들어 같은 버그에 대해 `useState` 리팩터링 접근과 전역 상태 도입 접근을 각각 에이전트에게 맡겨두고, 결과물을 나란히 보고 싶다. 그런데 단일 작업 디렉터리에서 에이전트를 순차적으로 실행하면 앞 작업의 변경사항이 남아 있어 충돌이 나거나, 직접 `git stash`와 브랜치 전환을 반복해야 한다.

[Emdash Classic](https://github.com/generalaction/emdash)은 이 문제를 Git worktree 격리로 해결한다. 각 태스크는 독립된 worktree에서 실행되므로 메인 작업 트리를 건드리지 않고 여러 수정·기능을 동시에 탐색할 수 있다. diff를 검토한 뒤 원하는 결과만 머지하면 된다.

---

## 핵심 개념: Git Worktree 격리

`git worktree`는 하나의 로컬 리포지토리에서 여러 브랜치를 동시에 서로 다른 디렉터리에 체크아웃하는 Git 기능이다. Emdash는 이를 에이전트 단위로 자동화한다.

**흐름 예시:**

1. Emdash에서 이슈를 열고 에이전트(예: Claude Code)를 선택한다.
2. 앱이 별도 worktree(`feature/fix-login-claude` 등)를 자동 생성하고 에이전트를 그 안에서 실행한다.
3. 동시에 다른 에이전트(예: OpenCode)에게 같은 이슈를 다른 접근법으로 할당하면, 두 번째 worktree(`feature/fix-login-opencode`)가 독립적으로 생성된다.
4. 두 에이전트가 병렬로 작업하는 동안 diff 뷰어에서 각 결과를 비교하고, 마음에 드는 쪽을 PR로 올린다.

메인 브랜치는 양쪽 작업 내내 깨끗하게 유지된다.

---

## 지원 에이전트와 이슈 트래커

[공식 README](https://github.com/generalaction/emdash/blob/main/README.md)에 따르면 Emdash는 설치된 CLI 에이전트를 자동으로 감지하며, **27개 CLI 에이전트**를 지원한다고 명시돼 있다. 목록에는 Claude Code, Codex, Cursor, OpenCode, Amp, Devin, Qwen Code, Droid, GitHub Copilot 등이 포함된다.

이슈 트래커 연동도 폭넓다. **Linear, GitHub, Jira, GitLab, Asana, Featurebase, Monday.com, Forgejo, Plain, YouTrack**의 티켓을 에이전트에 직접 넘길 수 있다. 예를 들어 Linear에서 버그 티켓을 선택하고 "Claude Code로 실행"을 누르면, 티켓 내용이 에이전트 프롬프트 컨텍스트로 자동 주입된다. PR 생성과 CI/CD 체크 확인도 앱 안에서 가능하다.

---

## 라이프사이클 훅과 세션 추적

훅을 지원하는 에이전트의 경우, Emdash는 에이전트의 사용자 수준 설정 파일에 마커를 삽입한다. 이 훅을 통해 에이전트의 상태·알림·재개 가능 세션을 추적하며, Emdash 세션 밖에서 에이전트가 단독으로 실행될 때는 훅이 아무 동작도 하지 않도록 설계됐다. 즉, 평소 터미널 작업 흐름을 방해하지 않는다.

어떤 에이전트 CLI 버전에서 훅이 실제로 동작하는지는 공식 README에 구체적으로 열거돼 있지 않으므로, 사용 중인 에이전트 버전에서 직접 확인하는 것이 안전하다.

---

## SSH 원격 머신 지원과 프라이버시 모델

로컬 머신 외에 SSH를 통한 원격 머신에서도 동작한다. SSH 에이전트·키·패스워드 인증(OpenSSH 인증서 포함)을 지원하고, 자격증명은 OS 키체인에 저장된다.

프라이버시 측면에서는 **로컬 우선(local-first)** 설계다. 앱 상태는 로컬 SQLite 데이터베이스에 저장되고, Emdash 서버로는 코드나 채팅을 전송하지 않는다. 단, 에이전트 CLI 자체는 선택한 LLM 프로바이더(Anthropic, OpenAI 등)로 코드·프롬프트·컨텍스트를 전송하므로, 프로바이더별 데이터 정책을 별도로 확인해야 한다.

---

## 비용과 현실적인 제약

| 항목 | 내용 |
|---|---|
| 앱 라이선스 | Apache-2.0, 무료 오픈소스 |
| 에이전트 API 비용 | 각 프로바이더 요금제에 따름 (Emdash가 명시하지 않음) |
| 플랫폼 | macOS, Windows, Linux |
| 없는 것 | 브라우저 클라이언트, 모바일 앱, 자체 이슈 보드 |

가장 중요한 비용 주의사항은 병렬 실행이다. 세 에이전트에 같은 원문을 각각 보내면 그 부분의 입력량은 세 배가 된다. 전체 비용은 각 작업의 출력과 재시도, 캐시 적용에 따라 달라진다. 작업을 나누기 전에 각 에이전트 프로바이더의 컨텍스트 창 크기와 단가를 확인하고 태스크 범위를 적절히 조정하는 것이 좋다.

---

## Emdash Classic vs. 대안

[2026년 11월 5일 Emdash 블로그](https://emdash.com/changelog)에 따르면 기존 데스크톱 앱이 "Emdash Classic"으로 개명됐다. 오픈소스는 유지하고 버그 수정은 계속하되, 신규 기능 개발은 팀용 클라우드 제품인 **Emdash 2.0**으로 이전됐다. Emdash 2.0은 2026년 12월 기준 early access 단계이며 가격은 공식 문서에서 확인되지 않는다.

유사한 목적의 대안으로는 **Orca**와 **T3 Code**(macOS·Windows·Linux 지원, 오픈소스)가 있다. **Paperclip**은 Node.js 서버와 React UI 기반의 에이전트 오케스트레이션 플랫폼으로, 에이전트 조직도·예산 관리·RBAC 같은 팀 단위 운영에 더 적합하다.

---

## 작업 폴더가 달라도 충돌하는 세 가지

한 에이전트는 가입 화면을, 다른 에이전트는 가입 API를 수정한다고 하자. 파일이 달라도 두 개발 서버가 같은 포트를 쓰거나 같은 시험 DB를 초기화하면 엉뚱한 화면을 검증하게 된다. 포트·DB 이름·결과물 경로를 작업별로 정한다.

마지막에는 화면이 보내는 필드명과 서버가 읽는 필드명을 한 요청으로 맞춰 본다. 양쪽 단위 검사가 모두 성공해도 한쪽은 displayName, 다른 쪽은 name을 기대할 수 있다. 이 검사는 분리된 작업 폴더가 아니라 두 변경을 합친 상태에서 한다.

## 정리

Emdash Classic은 "AI 에이전트 한 번에 하나씩"이라는 병목을 없애기 위한 실용적인 도구다. Git worktree를 직접 관리하는 번거로움을 없애고, 이슈 트래커에서 PR까지의 흐름을 하나의 앱으로 연결한다는 점이 개발자에게 실질적인 가치다. Classic 모드로 전환됐으나 오픈소스인 만큼 현재 기능 수준에서 충분히 사용 가능하고, 팀 단위 기능이 필요하다면 Emdash 2.0 early access를 주시할 만하다.


> 소스코드: [github.com/generalaction/emdash](https://github.com/generalaction/emdash)

커버 이미지: [Shixart1985](https://commons.wikimedia.org/w/index.php?curid=199291480) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
