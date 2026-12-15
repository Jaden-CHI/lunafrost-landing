---
title: 'Emdash Classic: AI 에이전트를 Git Worktree에서 병렬 실행하기'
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
description: >-
  여러 AI 코딩 에이전트를 Git worktree에서 충돌 없이 병렬로 실행하는 오픈소스 데스크톱 앱 Emdash Classic의 작동
  방식과 활용법을 정리했습니다.
cover: /images/posts/daily-2026-12-16/commons-199291480.webp
published: true
automated: true
sources:
  - 'https://en.wikipedia.org/wiki/OpenH264'
  - 'https://github.com/datnguyenquy94/news-radar/issues/1304'
  - 'https://en.wikipedia.org/wiki/OpenHarmony'
  - 'https://en.wikipedia.org/wiki/Uno_Platform'
  - 'https://en.wikipedia.org/wiki/PHP_Development_Tools'
  - 'https://en.wikipedia.org/wiki/OpenSUSE'
  - 'https://en.wikipedia.org/wiki/WiX'
  - 'https://en.wikipedia.org/wiki/OpenJDK'
  - 'https://github.com/Zijian-Ni/awesome-ai-agents-2026'
  - 'https://ucstrategies.com/news/new-ai-tools-december-2026/'
  - 'https://dupple.com/learn/best-ai-workflow-automation-tools'
  - 'https://en.wikipedia.org/wiki/Flowable'
  - 'https://en.wikipedia.org/wiki/Automation_Anywhere'
  - 'https://blog.n8n.io/best-ai-workflow-automation-tools/'
  - 'https://techreviewer.co/categories/ai-workflow-automation'
  - 'https://tray.ai/blog/best-ai-workflow-automation-tools/'
  - 'https://www.whenever.dev/blog/best-ai-workflow-automation-tools'
  - 'https://www.incredible.one/blog/ai-workflow-automation-tools'
  - 'https://plotly.com/blog/best-local-llm-2026/'
  - 'https://www.f6s.com/software/category/local-llm'
  - 'https://www.storagereview.com/best/local-llm-tools'
  - 'https://pinggy.io/blog/top_5_local_llm_tools_and_models/'
  - 'https://en.wikipedia.org/wiki/Ollama'
  - 'https://www.unite.ai/best-llm-tools-to-run-models-locally/'
  - 'https://en.wikipedia.org/wiki/Llama.cpp'
  - 'https://vdf.ai/resources/local-llm/'
  - 'https://blog.klabbet.com/2026/12/07/local-llm-development-is-here/'
  - 'https://en.wikipedia.org/wiki/Apertus_(LLM)'
  - 'https://github.com/generalaction/emdash'
  - 'https://github.com/generalaction/emdash/blob/main/README.md'
  - 'https://github.com/franorzabal-hub/emdash'
  - 'https://github.com/generalaction/emdash?tab=readme-ov-file'
  - 'https://github.com/shi-vy/emdash'
  - 'https://github.com/blazery/emdash'
  - 'https://github.com/SoeunFather/emdash'
  - 'https://github.com/AmoKorankye/emdash-ade'
  - 'https://github.com/DevxD98/emdash'
  - 'https://github.com/jamesbraid/emdash'
  - 'https://github.com/wizarck/paperclip-mcp'
  - 'https://github.com/paperclipai/paperclip/blob/master/README.md'
  - 'https://github.com/paperclipai/paperclip/blob/master/cli/README.md'
  - 'https://github.com/paperclipai'
  - 'https://github.com/darljed/paperclip-mcp'
  - 'https://github.com/devli13/mcp-paperclip'
  - 'https://github.com/elevateinformatics/paperclip-mcp'
  - 'https://en.wikipedia.org/wiki/OpenAI_Codex_(AI_agent)'
  - 'https://github.com/paperclipai/paperclip/releases'
  - 'https://munderdiffl.in/blog/emdash-alternatives/'
  - >-
    https://dev.to/nora_podium/t3-code-alternatives-in-2026-what-to-use-when-you-need-a-backlog-a-cloud-or-your-own-server-4869
  - 'https://emdash.com/changelog'
  - 'https://en.wikipedia.org/wiki/Team_Fortress_2_Classified'
  - 'https://wayf.ai/blog/emdash-cms-review/'
  - 'https://groundingpage.com/facts/emdash/'
  - 'https://aibesttool.com/ai/emdash'
  - 'https://aimap.page/en/software/emdash/download/'
  - 'https://en.wikipedia.org/wiki/Commodore_OS'
  - 'https://www.pandacodegen.com/blog/cloudflare-emdash-wordpress-replacement'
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
---
> **TL;DR** — Emdash Classic은 Claude Code, Codex, OpenCode 같은 CLI 에이전트를 각각의 Git worktree에서 동시에 실행하는 오픈소스(Apache-2.0) 데스크톱 앱이다. 앱 자체는 무료이며 에이전트 API 비용은 별도다. 2026년 11월 기준 신규 기능 개발은 팀용 클라우드 제품 Emdash 2.0으로 이전됐고, Classic은 버그 수정 모드로 유지된다.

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

가장 중요한 비용 주의사항은 병렬 실행이다. 에이전트 3개를 동시에 돌리면 API 토큰 소비도 3배로 증가한다. 작업을 나누기 전에 각 에이전트 프로바이더의 컨텍스트 창 크기와 단가를 확인하고 태스크 범위를 적절히 조정하는 것이 좋다.

---

## Emdash Classic vs. 대안

[2026년 11월 5일 Emdash 블로그](https://emdash.com/changelog)에 따르면 기존 데스크톱 앱이 "Emdash Classic"으로 개명됐다. 오픈소스는 유지하고 버그 수정은 계속하되, 신규 기능 개발은 팀용 클라우드 제품인 **Emdash 2.0**으로 이전됐다. Emdash 2.0은 2026년 12월 기준 early access 단계이며 가격은 공식 문서에서 확인되지 않는다.

유사한 목적의 대안으로는 **Orca**와 **T3 Code**(macOS·Windows·Linux 지원, 오픈소스)가 있다. **Paperclip**은 Node.js 서버와 React UI 기반의 에이전트 오케스트레이션 플랫폼으로, 에이전트 조직도·예산 관리·RBAC 같은 팀 단위 운영에 더 적합하다.

---

## 정리

Emdash Classic은 "AI 에이전트 한 번에 하나씩"이라는 병목을 없애기 위한 실용적인 도구다. Git worktree를 직접 관리하는 번거로움을 없애고, 이슈 트래커에서 PR까지의 흐름을 하나의 앱으로 연결한다는 점이 개발자에게 실질적인 가치다. Classic 모드로 전환됐으나 오픈소스인 만큼 현재 기능 수준에서 충분히 사용 가능하고, 팀 단위 기능이 필요하다면 Emdash 2.0 early access를 주시할 만하다.

> 최신 버전: v1.2.13 (2026-11-19 기준, [aimap.page](https://aimap.page/en/software/emdash/download/) 메타데이터)  
> 소스코드: [github.com/generalaction/emdash](https://github.com/generalaction/emdash)


## 참고 자료
- [참고 자료 1](https://en.wikipedia.org/wiki/OpenH264)
- [참고 자료 2](https://github.com/datnguyenquy94/news-radar/issues/1304)
- [참고 자료 3](https://en.wikipedia.org/wiki/OpenHarmony)
- [참고 자료 4](https://en.wikipedia.org/wiki/Uno_Platform)
- [참고 자료 5](https://en.wikipedia.org/wiki/PHP_Development_Tools)
- [참고 자료 6](https://en.wikipedia.org/wiki/OpenSUSE)
- [참고 자료 7](https://en.wikipedia.org/wiki/WiX)
- [참고 자료 8](https://en.wikipedia.org/wiki/OpenJDK)
- [참고 자료 9](https://github.com/Zijian-Ni/awesome-ai-agents-2026)
- [참고 자료 10](https://ucstrategies.com/news/new-ai-tools-december-2026/)
- [참고 자료 11](https://dupple.com/learn/best-ai-workflow-automation-tools)
- [참고 자료 12](https://en.wikipedia.org/wiki/Flowable)
- [참고 자료 13](https://en.wikipedia.org/wiki/Automation_Anywhere)
- [참고 자료 14](https://blog.n8n.io/best-ai-workflow-automation-tools/)
- [참고 자료 15](https://techreviewer.co/categories/ai-workflow-automation)
- [참고 자료 16](https://tray.ai/blog/best-ai-workflow-automation-tools/)
- [참고 자료 17](https://www.whenever.dev/blog/best-ai-workflow-automation-tools)
- [참고 자료 18](https://www.incredible.one/blog/ai-workflow-automation-tools)
- [참고 자료 19](https://plotly.com/blog/best-local-llm-2026/)
- [참고 자료 20](https://www.f6s.com/software/category/local-llm)
- [참고 자료 21](https://www.storagereview.com/best/local-llm-tools)
- [참고 자료 22](https://pinggy.io/blog/top_5_local_llm_tools_and_models/)
- [참고 자료 23](https://en.wikipedia.org/wiki/Ollama)
- [참고 자료 24](https://www.unite.ai/best-llm-tools-to-run-models-locally/)
- [참고 자료 25](https://en.wikipedia.org/wiki/Llama.cpp)
- [참고 자료 26](https://vdf.ai/resources/local-llm/)
- [참고 자료 27](https://blog.klabbet.com/2026/12/07/local-llm-development-is-here/)
- [참고 자료 28](https://en.wikipedia.org/wiki/Apertus_(LLM))
- [참고 자료 29](https://github.com/generalaction/emdash)
- [참고 자료 30](https://github.com/generalaction/emdash/blob/main/README.md)
- [참고 자료 31](https://github.com/franorzabal-hub/emdash)
- [참고 자료 32](https://github.com/generalaction/emdash?tab=readme-ov-file)
- [참고 자료 33](https://github.com/shi-vy/emdash)
- [참고 자료 34](https://github.com/blazery/emdash)
- [참고 자료 35](https://github.com/SoeunFather/emdash)
- [참고 자료 36](https://github.com/AmoKorankye/emdash-ade)
- [참고 자료 37](https://github.com/DevxD98/emdash)
- [참고 자료 38](https://github.com/jamesbraid/emdash)
- [참고 자료 39](https://github.com/wizarck/paperclip-mcp)
- [참고 자료 40](https://github.com/paperclipai/paperclip/blob/master/README.md)
- [참고 자료 41](https://github.com/paperclipai/paperclip/blob/master/cli/README.md)
- [참고 자료 42](https://github.com/paperclipai)
- [참고 자료 43](https://github.com/darljed/paperclip-mcp)
- [참고 자료 44](https://github.com/devli13/mcp-paperclip)
- [참고 자료 45](https://github.com/elevateinformatics/paperclip-mcp)
- [참고 자료 46](https://en.wikipedia.org/wiki/OpenAI_Codex_(AI_agent))
- [참고 자료 47](https://github.com/paperclipai/paperclip/releases)
- [참고 자료 48](https://munderdiffl.in/blog/emdash-alternatives/)
- [참고 자료 49](https://dev.to/nora_podium/t3-code-alternatives-in-2026-what-to-use-when-you-need-a-backlog-a-cloud-or-your-own-server-4869)
- [참고 자료 50](https://emdash.com/changelog)
- [참고 자료 51](https://en.wikipedia.org/wiki/Team_Fortress_2_Classified)
- [참고 자료 52](https://wayf.ai/blog/emdash-cms-review/)
- [참고 자료 53](https://groundingpage.com/facts/emdash/)
- [참고 자료 54](https://aibesttool.com/ai/emdash)
- [참고 자료 55](https://aimap.page/en/software/emdash/download/)
- [참고 자료 56](https://en.wikipedia.org/wiki/Commodore_OS)
- [참고 자료 57](https://www.pandacodegen.com/blog/cloudflare-emdash-wordpress-replacement)

커버 이미지: [Shixart1985](https://commons.wikimedia.org/w/index.php?curid=199291480) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
