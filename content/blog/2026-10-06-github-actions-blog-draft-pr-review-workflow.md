---
title: "GitHub Actions에서 초안 검토와 공개를 나누는 법"
slug: github-actions-blog-draft-pr-review-workflow
date: '2026-10-06'
category: Content
tags:
  - GitHub Actions
  - Claude Code
  - PR 리뷰
  - 블로그 자동화
  - Draft PR
  - CI/CD
description: "이 블로그는 12월 22일 예약 작업의 마지막 명령을 바꿨다."
cover: /images/posts/github-actions-blog-draft-pr-review-workflow/cover.webp
published: true
sources: ["https://github.blog/changelog/2025-05-01-draft-pull-requests-are-now-available-in-all-repositories/","https://code.claude.com/docs/en/github-actions","https://github.blog/changelog/2025-11-07-actions-pull_request_target-and-environment-branch-protections-changes/","https://github.blog/changelog/2026-06-11-github-agentic-workflows-is-now-in-public-preview/"]
coverAlt: 여러 모니터와 태블릿이 있는 개발 작업환경 사진
coverCredit:
  author: Jakub Zerdzicki
  source: >-
    https://unsplash.com/photos/developer-working-on-multiple-screens-in-a-dark-office-v9iowyOH7QQ
  license: Unsplash License
  licenseUrl: 'https://unsplash.com/license'
  alt: 여러 모니터와 태블릿이 있는 개발 작업환경 사진
updated: "2026-12-22"
related: markdown-blog-draft-publication-guard
---
예전에는 검사에 통과하면 main으로 바로 보냈지만 지금은 blog/draft-실행번호 브랜치에 커밋하고 일반 PR을 연다. 아래의 Draft PR 자동 리뷰 예시와 달리 공개를 결정하는 동작은 사람이 하는 병합이다.

## 핵심 내용
- 아래처럼 초안 제외 조건을 설정하면 **Draft PR**의 자동 리뷰를 건너뛰고, `Ready for review` 전환 시점에 워크플로가 트리거된다.
- **Claude Code GitHub Actions**를 연동하면 PR에 AI 인라인 코멘트가 자동으로 달린다.
- 트리거는 `pull_request_target` 대신 `pull_request`를 쓰는 것이 보안상 권장된다.
- **GitHub Agentic Workflows**(현재 퍼블릭 프리뷰)를 쓰면 YAML 없이 Markdown으로 워크플로를 기술할 수 있다.

---

블로그를 혼자 쓰든 팀으로 운영하든, 초안 피드백 루프는 항상 느리다. 에디터에게 링크를 보내고, 댓글을 기다리고, 수정 후 다시 공유하는 과정이 반복된다. 코드 리뷰처럼 PR 기반으로 초안을 관리하면 이 루프를 자동화할 수 있다.

## Draft PR: 초안 신호를 명확히 보내기

[2025년 5월부터 Draft Pull Request는 공개·비공개 구분 없이 모든 리포지토리에서 무료로 사용할 수 있다.](https://github.blog/changelog/2025-05-01-draft-pull-requests-are-now-available-in-all-repositories/) Draft PR은 세 가지 역할을 한다.

1. 리뷰어에게 "아직 작업 중"이라는 명확한 신호를 보낸다.
2. CODEOWNERS 리뷰어 알림을 억제한다.
3. `Ready for review`로 전환하기 전까지 병합을 차단한다.

블로그 초안 워크플로에서 이 특성은 핵심이다. **초안 단계에서는 AI 리뷰를 건너뛰고, 작성자가 직접 `Ready for review`를 누르는 순간에만 워크플로를 실행**하는 구조를 만들 수 있기 때문이다.

## 워크플로 전체 흐름

```
[작성자] Draft PR 생성 (자동 리뷰 없음)
    ↓
[작성자] "Ready for review" 클릭
    ↓  ← ready_for_review 이벤트 트리거
[GitHub Actions] Claude Code 리뷰 실행
    ↓
[PR] 인라인 코멘트 + 요약 코멘트 자동 게시
    ↓
[작성자] 피드백 반영 후 @claude 멘션으로 추가 요청
    ↓
[병합 승인]
```

## 핵심 설정 1 — 트리거

[Claude Code GitHub Actions 공식 문서](https://code.claude.com/docs/en/github-actions)의 코드 리뷰 워크플로 예제는 다음 트리거 조합을 사용한다.

```yaml
on:
  pull_request:
    types: [opened, synchronize, ready_for_review, reopened]
```

`ready_for_review` 타입이 핵심이다. Draft 상태에서 Ready for review로 전환되는 순간 워크플로가 실행된다. 나머지 타입(`opened`, `synchronize`, `reopened`)은 이미 Ready 상태인 PR이 업데이트될 때를 커버한다.

### `pull_request_target`은 쓰지 않는다

[2025년 12월 8일부터 적용된 GitHub 보안 변경](https://github.blog/changelog/2025-11-07-actions-pull_request_target-and-environment-branch-protections-changes/)에 따르면, `pull_request_target`은 GitHub Actions에서 가장 많이 남용되는 트리거 중 하나다. 이 이벤트로 트리거된 워크플로는 베이스 리포지토리의 `GITHUB_TOKEN`과 시크릿에 접근할 수 있어, 포크에서 검토되지 않은 PR의 헤드를 체크아웃하면 공격자 제어 코드가 워크플로 전체 권한으로 실행될 수 있다. 공식 가이드는 높은 권한이 필요하지 않다면 `pull_request`를 쓸 것을 권장한다.

## 핵심 설정 2 — Claude Code GitHub Actions 연동

[Claude Code GitHub Actions](https://code.claude.com/docs/en/github-actions)는 PR이나 이슈 코멘트에서 `@claude`를 언급하면 분석·코멘트·커밋 푸시를 수행하는 GitHub Action이다. 빠른 설정은 Claude Code에서 `/install-github-app` 명령을 실행하면 GitHub App 설치, 인증 시크릿 추가, 워크플로 PR 준비까지 자동으로 처리한다.

수동 설정 시 필요한 권한은 세 가지다.

- **Contents** (읽기·쓰기): Claude가 파일 수정 가능
- **Issues** (읽기·쓰기): Claude가 이슈에 응답 가능
- **Pull requests** (읽기·쓰기): Claude가 PR 코멘트 게시 및 변경 푸시 가능

시크릿은 `ANTHROPIC_API_KEY`(API 키) 또는 `CLAUDE_CODE_OAUTH_TOKEN`(구독 토큰) 중 하나를 리포지토리 시크릿으로 저장한다.

### 인라인 코멘트가 달리는 조건

공식 문서에 따르면 `--comment` 옵션을 사용해야 Claude가 발견한 각 이슈에 인라인 코멘트를 PR에 직접 게시한다. 이 옵션 없이는 결과를 워크플로 실행 로그에서만 확인할 수 있다. 이슈가 없으면 요약 코멘트 하나가 게시된다.

### Claude가 자동으로 건너뛰는 PR

[공식 문서](https://code.claude.com/docs/en/github-actions)는 Claude가 Draft PR, 이미 Claude 코멘트가 있는 PR, 단순 자동화 PR을 건너뛴다고 명시한다. 초안 단계에서 의도적으로 리뷰를 받고 싶다면 별도 트리거 설계가 필요하다.

## 블로그 초안용 커스텀 프롬프트 작성

공식 예제는 코드 리뷰 중심으로 설계되어 있다. 블로그 초안에 맞는 리뷰를 받으려면 프롬프트를 직접 작성해야 한다. 공식 템플릿은 없지만, 워크플로 파일의 `prompt` 필드에 다음과 같이 기술할 수 있다.

```yaml
with:
  prompt: |
    이 PR은 블로그 초안입니다. 다음 기준으로 리뷰해주세요:
    1. 첫 문단이 핵심 주제를 명확히 전달하는가
    2. 주장에 근거나 예시가 있는가
    3. 독자(개발자, 크리에이터)에게 맞는 어조인가
    4. 제목과 본문의 일관성
    문제가 없으면 요약 코멘트 하나만 남겨주세요.
```

## GitHub Agentic Workflows: YAML 없는 미래

[2026년 2월 테크니컬 프리뷰로 시작해 2026년 6월 11일 퍼블릭 프리뷰로 전환된 GitHub Agentic Workflows](https://github.blog/changelog/2026-06-11-github-agentic-workflows-is-now-in-public-preview/)는 복잡한 YAML 대신 일반 Markdown으로 워크플로를 작성하는 방식이다. `.github/workflows/`에 Markdown 파일을 추가하고 자연어로 자동화 목표를 기술하면, `gh aw` CLI가 이를 표준 GitHub Actions 워크플로로 변환한다.

보안 측면에서 에이전트는 기본적으로 읽기 전용 권한으로 실행되고, 쓰기 작업은 사전 승인된 "safe outputs"를 통하며 Agent Workflow Firewall 뒤의 샌드박스 컨테이너 안에서 동작한다.

블로그 초안 리뷰처럼 빈번하게 트리거되는 경우 API 비용이 누적될 수 있으므로, 비용 모니터링 설정을 함께 검토하는 것이 좋다.

## 알아야 할 제약 사항

- **포크 PR 시크릿 차단**: 퍼블릭 리포지토리에서는 GitHub이 포크 PR로 트리거된 실행에서 시크릿을 차단한다. 외부 기고자의 PR에는 AI 리뷰가 실행되지 않을 수 있다.
- **Draft 자동 스킵**: Claude는 Draft PR을 기본적으로 건너뛴다. 이 동작은 설계상 의도된 것이며, `Ready for review` 전환이 트리거 역할을 한다.
- **비용**: `ANTHROPIC_API_KEY` 사용 시 API 호출 비용이 발생한다. 구체적인 단가는 Anthropic 콘솔에서 확인해야 한다.

---

"초안을 코드처럼 리뷰한다"는 아이디어는 단순하지만, Draft PR → `ready_for_review` 트리거 → AI 인라인 코멘트로 이어지는 파이프라인을 구성하면 실제로 편집 루프가 짧아진다. YAML이 부담스럽다면 GitHub Agentic Workflows가 퍼블릭 프리뷰인 지금이 실험해볼 타이밍이다.

## 초안에서 공개로 넘어갈 때 놓치기 쉬운 변경

편집자가 초안의 틀린 요금을 지적하고 작성자가 금액만 고쳤다고 하자. 리뷰 시작 시점의 변경분만 검사하면 검색 결과에 노출되는 설명에는 옛 금액이 남을 수 있다. 본문과 설명, 표에 같은 값이 쓰였는지를 마지막 커밋에서 다시 대조한다.

승인을 필수로 둘 때는 ‘검토 시작’ 이벤트를 ‘게시 승인’과 같은 신호로 쓰지 않는다.

커버 이미지: [Jakub Zerdzicki](https://unsplash.com/photos/developer-working-on-multiple-screens-in-a-dark-office-v9iowyOH7QQ) · [Unsplash License](https://unsplash.com/license). 본문 이해를 돕기 위한 자료 이미지입니다.
