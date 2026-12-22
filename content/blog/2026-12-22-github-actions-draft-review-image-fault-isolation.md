---
title: 'GitHub Actions 블로그 초안 검토: 이미지 장애와 본문 생성 분리하기'
slug: github-actions-draft-review-image-fault-isolation
date: '2026-12-22'
category: App Dev
tags:
  - GitHub Actions
  - CI/CD
  - 정적 블로그
  - 워크플로 설계
  - fault isolation
  - continue-on-error
  - 콘텐츠 파이프라인
  - 블로그 자동화
description: >-
  정적 블로그 초안 PR 검토 시 외부 이미지 공급처 장애가 본문 생성까지 차단하는 문제를 GitHub Actions의
  continue-on-error, outputs, needs 조합으로 분리하는 방법을 설계 수준에서 정리합니다.
cover: /images/posts/daily-2026-12-22/commons-41977839.webp
published: true
automated: true
sources:
  - 'https://github.com/Jaden-CHI/lunafrost-landing/pull/4'
  - >-
    https://github.blog/changelog/2026-02-05-github-actions-early-february-2026-updates/
  - 'https://github.com/lambdaclass/stabileo/pull/1293'
  - 'https://github.com/Jonathan0823/portfolio/issues/93'
  - 'https://github.com/ktsu2i/blog/pull/72'
  - 'https://en.wikipedia.org/wiki/GitHub_Copilot'
  - >-
    https://fontalternatives.com/blog/preview-deployments-github-commit-status-cloudflare/
  - 'https://en.wikipedia.org/wiki/Hugo_(software)'
  - 'https://github.com/jeffjaehoyang/jeff-blog-v3/pull/1'
  - >-
    https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions
  - >-
    https://www.wasilzafar.com/pages/series/software-engineering/deep-dive-github-actions-03-jobs-steps-structure.html
  - >-
    https://oneuptime.com/blog/post/2026-02-02-github-actions-job-dependencies/view
  - >-
    https://oneuptime.com/blog/post/2026-01-26-job-dependencies-github-actions/view
  - >-
    https://adhdecode.com/articles/github-actions/github-actions-needs-dependency-jobs/
  - >-
    https://oneuptime.com/blog/post/2025-12-20-job-dependencies-github-actions/view
  - 'https://timesofcloud.com/github-actions/job-dependencies/'
  - >-
    https://docs.github.com/en/enterprise-server@3.14/actions/concepts/workflows-and-actions
  - 'https://github.com/githubnext/gh-aw/pull/3451'
  - 'https://github.com/digidem/comapeo-docs/pull/183'
  - 'https://github.com/viggy28/streambed/issues/113'
  - 'https://github.com/davidsneighbour/kollitsch.dev/issues/2027'
  - 'https://github.com/duykhang68/blogcucnhanh'
  - 'https://blog.codercops.com/blog/our-tech-stack-2026-what-we-use-why'
  - 'https://github.com/alexsosn/franko-tei/issues/117'
  - 'https://github.com/ChiefGyk3D/no-php-no-cry/pull/276'
  - >-
    https://staticsignal.io/posts/git-is-your-cms-a-content-workflow-that-scales-without-a-database/
  - 'https://niteagent.com/blog/build-log-automated-quality-gate-pipeline/'
  - 'https://docs.github.com/en/actions/reference/workflows-and-actions/contexts'
  - 'https://docs.github.com/actions/reference/workflow-syntax-for-github-actions'
  - >-
    https://docs.github.com/en/enterprise-server@3.21/actions/reference/workflows-and-actions/contexts
  - >-
    https://docs.github.com/en/actions/reference/workflows-and-actions/expressions
  - >-
    https://docs.github.com/en/actions/tutorials/migrate-to-github-actions/manual-migrations/migrate-from-travis-ci
  - >-
    https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/run-job-variations
  - >-
    https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax
  - >-
    https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands
  - 'https://docs.github.com/en/actions/using-jobs/defining-outputs-for-jobs'
  - 'https://architecturediagram.ai/blog/github-actions-architecture-diagram'
  - 'https://runs-on.com/github-actions/jobs-and-steps/'
  - >-
    https://mkabumattar.com/blog/post/github-actions-reusable-workflows-shared-ci-library/
  - 'https://marcphilipp.de/blog/2026/08/10/one-required-check-to-rule-them-all/'
  - >-
    https://daminibansal.medium.com/reusable-github-actions-workflows-a-complete-guide-bb61283b9996
  - >-
    https://oneuptime.com/blog/post/2026-01-25-workflow-conditions-github-actions/view
  - >-
    https://dev.to/datanestdigital/github-actions-workflows-github-actions-patterns-best-practices-pge
  - >-
    https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
editorialLane: manual
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: 'germanium from Eichwalde, Germany'
  title: Kay Fuzz Tone - circuit board pattern (2007-04-02 18.51.19 by germanium)
  source: 'https://commons.wikimedia.org/w/index.php?curid=41977839'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: 412d85c1-091b-4c6c-b7cc-d7a496e4177c
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/a/ae/Kay_Fuzz_Tone_-_circuit_board_pattern_%282007-04-02_18.51.19_by_germanium%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 88e9e30992a1d43f2efb2c8ee00c5a0cebe0f6690ee5fc02aa9c915d06ce5eed
  verifiedAt: '2026-12-22T11:49:49.490Z'
  originalArtist: >-
    <a rel="nofollow" class="external text"
    href="https://www.flickr.com/people/97468729@N00">germanium</a> from
    Eichwalde, Germany
  changes: Resized and converted to WebP
---
> 문서 조사 기반 글입니다. 제품 설치·실행 결과가 아니며, 예제와 검증 절차는 별도 확인이 필요합니다. 조사일: 2026-12-22.


> **확인 날짜**: 2026-12-22 KST  
> **문서 조사 범위**: GitHub Actions 공식 문서(Workflow Syntax, Contexts, Passing information between jobs, Expressions), runs-on.com 가이드, blog.codercops.com 2026 사례, niteagent.com 콘텐츠 품질 게이트 사례, jeffjaehoyang/jeff-blog-v3 PR #1(2026-10-05).  
> 이 파이프라인은 아래 설명한 워크플로를 직접 실행하거나 블로그에 배포하지 않았습니다. 모든 "결과"는 제안·예상이며 실제 관측치가 아닙니다.

---

## 왜 이 문제가 생기나

정적 블로그 초안을 PR로 올려 검토할 때 가장 흔한 고장은 두 가지가 얽힌 형태입니다.

1. **이미지 공급처 장애** — Unsplash, 외부 CDN, 이미지 생성 API 등이 일시적으로 응답하지 않아 이미지 체크 잡이 실패한다.
2. **본문 생성 차단** — 이미지 체크와 본문 생성이 같은 잡이나 직렬 의존 관계로 묶여 있어, 이미지 하나가 막히면 본문 초안도 작성되지 않는다.

[GitHub Actions Workflow Syntax 문서](https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions)에 명시된 기본 동작대로라면, `needs`에 나열된 잡이 실패하면 의존 잡은 별도 `if` 조건 없이 `skipped` 상태가 됩니다. 즉 이미지 체크 잡과 본문 생성 잡을 단순히 `needs`로 연결해 두면, 외부 이미지 URL 타임아웃 한 번으로 초안 리뷰 전체가 멈춥니다.

---

## 핵심 메커니즘 세 가지

### 1. 잡 수준 `continue-on-error: true` — 고장 격리

[Workflow Syntax 문서](https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions)는 다음을 명시합니다.

> `continue-on-error: false`인 잡이 실패하면 진행 중이거나 큐에 있는 모든 잡이 취소된다. 반면 `continue-on-error: true`인 잡이 실패하면 나머지 잡은 영향을 받지 않는다.

이미지 체크 잡에 이 플래그를 걸면, 외부 URL이 응답하지 않아 체크가 실패해도 본문 생성 잡은 계속 실행됩니다.

### 2. `outputs` + `needs.<job_id>.result` — 결과를 플래그로 전달

[Defining outputs for jobs](https://docs.github.com/en/actions/using-jobs/defining-outputs-for-jobs) 문서에 따르면, 잡 outputs를 `jobs.<job_id>.outputs`로 정의하고 하위 잡은 `needs.<job_id>.outputs.<output_name>` 구문으로 값을 읽습니다. 이미지 체크 스텝에서 `echo "image_ok=true" >> "$GITHUB_OUTPUT"` 형태로 플래그를 쓰면, 본문 생성 잡은 이 값을 보고 "폴백 이미지 사용" 경로를 선택할 수 있습니다.

### 3. `if: ${{ !cancelled() }}` — `skipped` 방지

[Contexts 레퍼런스](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts)에는 다음이 나옵니다.

> 스텝 수준에서 `continue-on-error`를 적용하면 `conclusion`은 `success`, `outcome`은 `failure`로 남는다.

잡 수준 `continue-on-error: true`와 함께 의존 잡에 `if: ${{ !cancelled() }}`를 명시해야 `check-images`가 실패해도 `generate-draft`가 `skipped`가 아닌 실행 상태로 진입합니다. 이 조건이 없으면 기본 동작에 따라 본문 생성 잡은 조용히 건너뛰어집니다.

---

## 워크플로 설계 예시 (제안)

아래는 1차 문서에서 확인된 문법만 사용한 **제안 구조**입니다. 실제 실행 결과는 별도 검증이 필요합니다.

```yaml
# .github/workflows/draft-review.yml
name: Draft Review

on:
  pull_request:
    paths:
      - 'content/drafts/**'

jobs:
  # ── 잡 1: 이미지 공급처 가용성 체크 ─────────────────
  check-images:
    runs-on: ubuntu-latest
    continue-on-error: true        # 외부 이미지 장애가 전체 워크플로를 막지 않음
    outputs:
      image_ok: ${{ steps.probe.outputs.image_ok }}
    steps:
      - uses: actions/checkout@v4
      - id: probe
        name: Probe external image URLs
        run: |
          IMAGE_URL=$(grep '^image:' content/drafts/*.md | head -1 | awk '{print $2}')
          if curl --silent --max-time 10 --head "$IMAGE_URL" | grep -q "200"; then
            echo "image_ok=true" >> "$GITHUB_OUTPUT"
          else
            echo "image_ok=false" >> "$GITHUB_OUTPUT"
          fi

  # ── 잡 2: 본문 생성 (이미지 잡 결과와 무관하게 실행) ─
  generate-draft:
    runs-on: ubuntu-latest
    needs: check-images
    if: ${{ !cancelled() }}        # check-images 실패 시에도 skipped가 되지 않음
    steps:
      - uses: actions/checkout@v4
      - name: Generate post body
        env:
          IMAGE_OK: ${{ needs.check-images.outputs.image_ok }}
        run: |
          if [ "$IMAGE_OK" = "false" ]; then
            echo "이미지 공급처 장애 → 번들 폴백 이미지 사용"
            # 폴백 경로 지정 로직
          else
            echo "정상 이미지 경로 사용"
          fi
          # 본문 초안 생성 스크립트 실행
```

**제안·예상 결과**: `check-images`가 외부 URL 타임아웃으로 실패해도 `generate-draft`는 `image_ok=false`를 읽어 번들 이미지로 대체하고 본문을 계속 생성할 것으로 예상됩니다. 실제 관측치는 아닙니다.

---

## 실제 프로젝트 사례 (조사 범위 내)

[jeffjaehoyang/jeff-blog-v3 PR #1](https://github.com/jeffjaehoyang/jeff-blog-v3/pull/1)(2026-10-05 머지)은 Dropbox 외부 호스팅에서 로컬 번들로 이미지를 이전하면서, `check.sh`가 써드파티 이미지 호스트를 감지하고 figure/cover 파일 누락을 플래그 처리하도록 구성했습니다. 이 PR은 "외부 의존성 제거"를 선택했지만, 외부 이미지를 계속 사용하는 경우라면 플래그 전달 패턴이 대안이 됩니다.

[blog.codercops.com(2026)](https://blog.codercops.com/blog/our-tech-stack-2026-what-we-use-why)은 콘텐츠 저장소에 독립 CI를 두어 frontmatter 유효성 검사, 이미지 참조 체크, 외부 URL 404 확인을 수행하되, 링크 검사는 **비차단**으로 처리해 본문 생성 흐름을 막지 않습니다.

[niteagent.com의 정적 블로그 품질 게이트 파이프라인](https://niteagent.com/blog/build-log-automated-quality-gate-pipeline/)은 정적 분석 → 콘텐츠 검증(소스·이미지·길이) → 빌드 게이트 → 배포 후 검증의 4단계로 나누어 운영합니다. 다만 "결함의 94% 차단"은 해당 사이트의 단일 사례 보고이며 독립 검증은 확인하지 않았습니다.

---

## 도입할 조건과 피할 조건

| 도입할 때 | 피할 때 |
|---|---|
| 외부 이미지 URL(CDN, Unsplash 등)을 초안 frontmatter에 직접 참조할 때 | 모든 이미지를 로컬 번들로 관리하고 외부 의존성이 없을 때 |
| 이미지 체크 실패가 PR을 불필요하게 차단해 리뷰어 대기가 발생할 때 | 이미지 품질이 발행 전제 조건이어서 반드시 차단해야 할 때 |
| 폴백 이미지(AI 일러스트 등)로 대체 발행이 허용되는 편집 정책일 때 | 폴백 이미지가 없거나 브랜드 가이드라인상 허용되지 않을 때 |

---

## 아직 실행하지 않은 검증 절차와 합격 기준

1. **이미지 URL 타임아웃 주입 테스트** — 실제 외부 URL 대신 `http://localhost:9999`(연결 거부)를 사용해 `check-images`가 실패하더라도 `generate-draft`가 실행되는지 확인. 합격 기준: `generate-draft` 잡 상태가 `success`, `IMAGE_OK=false` 로그 출력.

2. **outputs 전달 검증** — `check-images` 잡이 `continue-on-error: true`로 실패할 때 `needs.check-images.outputs.image_ok` 값이 `generate-draft`에서 실제로 읽히는지 확인. [Contexts 문서](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts)에서 스텝 수준의 `conclusion`/`outcome` 구분은 명시되어 있으나, 잡 수준 `continue-on-error`와 `outputs`를 동시에 사용할 때 하위 잡에서 outputs가 정상 전달되는지는 조사 범위 내에서 명시적 설명을 확인하지 못했습니다. 실험 전 별도 테스트 또는 GitHub Actions 커뮤니티 토론 확인이 필요합니다.

3. **폴백 이미지 경로 존재 확인** — `image_ok=false` 경로에서 번들 이미지 파일이 저장소에 실제로 존재하는지 CI에서 검증. 합격 기준: `ls assets/fallback.png` exit code 0.

4. **PR 보호 규칙과의 호환성** — 브랜치 보호에 `generate-draft`가 required check로 등록된 경우, `check-images` 실패 시 `generate-draft`가 `skipped`가 아닌 `success`로 완료되는지 확인. [`!cancelled()` 조건을 사용하지 않으면 기본 동작으로 `skipped`가 되어 required check를 통과하지 못할 수 있습니다.](https://docs.github.com/actions/using-workflows/workflow-syntax-for-github-actions)

---

## 대안의 단점

**이미지 체크를 아예 제거하는 방법**: 가장 단순하지만 발행 후 깨진 이미지가 독자에게 노출되는 위험이 있습니다. 편집 흐름에서 이미지 품질 신호를 완전히 잃습니다.

**이미지 체크와 본문 생성을 단일 잡 내 순차 스텝으로 두는 방법**: 스텝 수준 `continue-on-error`로 체크 실패를 흘릴 수 있지만, `outcome`/`conclusion` 구분을 직접 처리해야 하고 이후 스텝에서 조건 로직이 복잡해집니다. 또한 잡 단위 고장 격리가 아니므로 Runner 수준 문제(메모리, 타임아웃)가 발생하면 함께 중단됩니다.

**별도 콘텐츠 저장소로 분리하는 방법**: blog.codercops.com 사례처럼 콘텐츠 저장소와 빌드 저장소를 분리하면 이미지 체크와 빌드 체인이 처음부터 독립됩니다. 그러나 저장소 간 이벤트 트리거와 토큰 관리 복잡도가 늘어나며, 소규모 블로그에는 과도한 구조일 수 있습니다.

---

## 복구 방법

워크플로가 의도와 다르게 동작해 `generate-draft`가 계속 `skipped`로 남는다면 다음 순서로 확인합니다.

1. `check-images` 잡에 `continue-on-error: true`가 잡 수준(스텝 수준이 아닌)에 있는지 확인합니다.
2. `generate-draft`의 `if:` 조건이 `${{ !cancelled() }}`로 명시되어 있는지 확인합니다. 조건이 없으면 `needs`의 기본 동작이 `skipped`를 만듭니다.
3. `outputs` 값이 비어 있다면 `probe` 스텝이 실패 직후 `$GITHUB_OUTPUT`에 쓰기 전에 종료되는지 확인합니다. 실패 시에도 outputs를 기록하려면 스텝에 별도 `if: always()` 조건이 필요할 수 있습니다.
4. 위 세 항목을 고쳐도 문제가 지속되면, 테스트용 브랜치에서 `check-images`를 의도적으로 실패시키는 더미 커밋으로 동작을 직접 확인하는 것이 가장 빠른 진단 방법입니다.


커버 이미지: [germanium from Eichwalde, Germany](https://commons.wikimedia.org/w/index.php?curid=41977839) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
