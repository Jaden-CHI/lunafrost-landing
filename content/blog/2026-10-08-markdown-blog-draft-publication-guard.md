---
title: "Markdown 초안이 목록과 상세 주소에 노출되지 않게 하려면"
slug: markdown-blog-draft-publication-guard
date: '2026-10-08'
category: App Dev
tags:
  - Markdown
  - Next.js
  - 블로그
  - 테스트
description: "12월 22일 이 저장소에서 Node.js 22.17.0으로 existingPosts를 실행했다."
published: true
automated: true
recoveredAt: '2026-10-19T04:55:35.603Z'
cover: /images/posts/markdown-blog-draft-publication-guard/commons-85252170.webp
coverAlt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
coverCredit:
  author: tony_duell
  title: Microprocessor PCB fitted
  source: 'https://commons.wikimedia.org/w/index.php?curid=85252170'
  license: CC BY 2.0
  licenseUrl: 'https://creativecommons.org/licenses/by/2.0/'
  alt: AI와 기술 관련 공유 자료 이미지 (제품 화면 아님)
  provider: Wikimedia Commons / Openverse
  imageId: a05868b8-4246-40c6-b915-669b4adcdee2
  originalUrl: >-
    https://upload.wikimedia.org/wikipedia/commons/4/45/Microprocessor_PCB_fitted.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original
  originalHash: 7e4f3dabf03dea7db72f6b8574508b05e205a3c8b4c7a08644f0c480b3636a27
  verifiedAt: '2026-10-19T04:55:35.603Z'
  originalArtist: tony_duell
  changes: Resized and converted to WebP
updated: "2026-12-22"
related: github-actions-blog-draft-pr-review-workflow
---
Markdown 80건 중 published가 불리언 true인 파일은 74건이었다. 나머지 6건 중에는 공개 글과 주소가 같은 초안도 있다. 주소의 200 응답만으로는 초안 노출을 판별할 수 없어 실제 반환한 제목과 본문까지 대조해야 한다.

## 파일 개수를 확인한 명령

저장소 루트에서 실행한 읽기 전용 검사다. 글이 추가되면 숫자는 달라진다.

~~~sh
node --input-type=module -e '
import { existingPosts } from "./scripts/blog-content.mjs";
const posts = existingPosts("content/blog");
console.log(posts.length, posts.filter(p => p.published === true).length);
'
~~~

출력은 `80 74`였다. 이 검사는 현재 체크아웃한 브랜치의 파일만 센다. 검토용 브랜치에서 공개 플래그를 미리 설정해도 운영 브랜치에 병합되기 전에는 운영 사이트의 숫자가 바뀌지 않는다.

## 핵심 내용
- 공개 상태는 제목이나 파일 경로가 아니라 명확한 메타데이터로 관리합니다.
- 목록에서만 초안을 숨기면 주소를 아는 사람이 상세 페이지에 접근할 수 있습니다.
- 문자열과 불리언을 구별하는 검증을 테스트에 포함해야 합니다.

## 파일이 있다고 공개된 글은 아닙니다

Markdown 블로그는 별도 데이터베이스 없이도 운영할 수 있습니다. 파일 앞부분의 메타데이터에 제목, 날짜, 슬러그, 공개 여부를 기록하고 본문과 함께 버전 관리합니다. [gray-matter](https://github.com/jonschlinkert/gray-matter)는 이런 frontmatter를 데이터와 본문으로 나누는 데 사용하는 도구입니다.

하지만 파일을 읽을 수 있다는 사실과 독자에게 공개해도 된다는 판단은 다릅니다. 초안, 검토 중인 글, 발행 완료 글을 같은 폴더에 저장한다면 읽기 단계에서 공개 조건을 분명히 적용해야 합니다.

```yaml
title: 검토 중인 글
slug: draft-example
date: '2026-10-08'
published: false
```

## 참인지 엄격하게 비교하기

JavaScript에서 문자열은 비어 있지 않으면 참으로 평가됩니다. 따라서 `published` 값이 실수로 문자열 `"false"`로 들어갔을 때 단순 조건문을 쓰면 초안이 노출될 수 있습니다. 공개 값은 불리언 `true`만 허용하는 편이 분명합니다.

```javascript
function isPublished(metadata) {
  return metadata.published === true;
}
```

값이 빠졌거나 문자열이면 기본적으로 비공개로 처리합니다. 작성 단계에서는 자료형 오류를 검출하고, 읽기 단계에서는 공개 조건을 좁게 적용하는 두 장치를 함께 두면 실수에 강해집니다.

## 목록과 상세 페이지를 함께 검사하기

목록에서 초안을 제거해도 상세 페이지가 파일명을 기준으로 그대로 열어 준다면 접근 제어가 완성된 것이 아닙니다. 상세 조회에서도 같은 공개 조건을 적용해야 합니다. Next.js에서는 없는 콘텐츠를 처리하는 [notFound 함수](https://nextjs.org/docs/app/api-reference/functions/not-found)를 사용할 수 있습니다.

목록, 상세, 검색 결과, 사이트맵, 피드가 각각 독립적으로 파일을 읽으면 규칙이 달라지기 쉽습니다. 가능하면 공통 공개 필터를 사용하고, 각 출력 경로가 초안 데이터를 받지 않도록 구성합니다. 미리보기 화면은 공개 사이트와 분리하고 별도 인증을 둡니다.

## 이 블로그 코드에서 확인한 결과

2026년 11월 21일, moonyth.app의 로컬 작업 사본에서 AI 코딩 도우미가 Node.js v22.17.0으로 아래 테스트를 실행했다. 운영자가 직접 브라우저에서 사용한 후기와 구분되는 코드 검증 기록이다.

```bash
node --test scripts/blog-content.test.mjs
```

결과는 테스트 7개 통과, 실패 0개였다. 그중 공개 상태와 관련된 검증은 다음과 같다.

| 입력 또는 상황 | 실제 테스트 결과 | 해석 |
| --- | --- | --- |
| 불리언 `published: false`를 포함한 Markdown | 파싱 후에도 `false` 유지 | 저장 과정에서 초안 값이 바뀌지 않음 |
| 문자열 `published: "false"` | 파서가 오류 발생 | 문자열을 불리언처럼 허용하지 않음 |
| 한국 시간 자정을 넘긴 자동 발행 기록 | 해당 날짜가 이미 발행된 것으로 판정 | UTC 날짜 때문에 같은 날 중복 발행하는 상황 방지 |
| 저장소의 공개 글과 로컬 커버 파일 | 파싱·파일 존재·동일 이미지 바이트 중복 검사 통과 | 이 작업 사본의 콘텐츠 기본 무결성 확인 |

### 무엇을 검증하지 않았나

이 명령은 데이터 검증 테스트다. 실제 웹사이트의 초안 주소에 요청해서 404를 받는지, 배포 후 캐시에서 초안이 노출되지 않는지까지 확인한 결과는 아니다. 문자열 `"true"`와 공개 값 누락도 현재 테스트의 직접적인 입력 사례에는 없으므로, 7개가 통과했다는 이유로 모든 경로가 안전하다고 판단하면 안 된다.

이 구분이 중요하다. 파서 검사에 통과한 것과 독자가 보는 페이지가 올바른 것은 별개의 문제다. 운영 반영 전에는 초안용 테스트 글을 만들고 목록·상세 주소·사이트맵을 각각 확인하는 통합 검증이 추가로 필요하다.

### 이 방식의 선택 기준

이 블로그처럼 글을 Git에서 관리한다면 작성 시점의 엄격한 자료형 검사가 실수를 빨리 찾는 데 유용하다. 반면 편집자가 관리자 화면에서 즉시 발행을 바꾸는 CMS라면 데이터베이스의 공개 상태와 캐시 갱신도 함께 설계해야 한다. 파일 기반 방식이 모든 팀에 더 좋은 것은 아니다.

## 문자열 한 쌍으로 재현하는 공개 실수

아래 코드는 브라우저 콘솔에서도 확인할 수 있다. 왼쪽은 흔히 쓰는 참·거짓 변환이고 오른쪽은 공개 조건이다.

~~~js
for (const value of [true, false, "true", "false", undefined]) {
  console.log(JSON.stringify(value), Boolean(value), value === true);
}
~~~

두 문자열 모두 가운데 열은 true지만 마지막 열은 false다. 그래서 화면에서 문자열을 임의로 고쳐 읽는 대신, 작성 단계에서 잘못된 값을 알려 주고 공개 단계에서는 거부하는 쪽을 택한다.

## 배포 전에 추가할 테스트 네 가지

첫째, `published: true`인 글만 목록에 나타나야 합니다. 둘째, `false`와 누락 값은 비공개여야 합니다. 셋째, 문자열 `"true"`나 `"false"`는 잘못된 입력으로 처리해야 합니다. 넷째, 초안의 슬러그를 직접 요청해도 본문이 노출되지 않아야 합니다.

공개 상태를 바꾼 뒤에는 배포 방식도 확인해야 합니다. 정적 빌드에 포함된 글이라면 파일만 수정하고 배포하지 않은 상태에서 화면이 바뀌기를 기대할 수 없습니다. 변경 커밋, 빌드 결과, 실제 상세 페이지를 순서대로 확인하는 습관이 도움이 됩니다.

이 원칙은 초안을 숨기는 기능에만 해당하지 않습니다. 자동화가 잘못된 메타데이터를 만들더라도 검증되지 않은 글이 바로 공개되지 않도록 하는 마지막 방어선이기도 합니다.

커버 이미지: [tony\_duell](https://commons.wikimedia.org/w/index.php?curid=85252170) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). 자료 이미지이며 제품 화면은 아닙니다. 크기 조정 및 WebP 변환.
