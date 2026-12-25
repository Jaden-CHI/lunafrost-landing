---
title: '도큐봄 PDF 병합 순서, 페이지 세 장으로 확인하기'
slug: docubom-pdf-merge-order
date: '2026-12-25'
category: App Dev
tags:
  - 도큐봄
  - PDF
  - pdf-lib
  - Playwright
description: 두 PDF의 파일명을 알파벳 역순으로 넣고 내려받은 파일의 페이지 폭을 읽었다. 페이지 수만 세면 놓치는 순서 오류를 확인하는 방법이다.
cover: /images/posts/docubom-pdf-merge-order/cover.png
published: true
fieldNoteDate: '2026-12-25'
---
표지가 보고서 뒤에 붙어 있어도 병합한 PDF의 페이지 수는 맞는다. 더 까다로운 경우는 보고서의 첫 장과 둘째 장만 뒤집히는 오류다. 파일 두 개가 제대로 들어왔는지만 봐서는 구별하기 어렵다.

도큐봄 로컬 배포본에서 개인정보가 든 문서를 쓰지 않고 이 두 경우를 한 번에 구별할 수 있는 시험을 만들었다.

## 글자 대신 폭이 다른 빈 페이지를 썼다

| 입력 파일 | 페이지 폭 | 높이 |
| --- | --- | --- |
| B-report.pdf | 첫 장 420, 둘째 장 440 | 모두 700 |
| A-cover.pdf | 한 장 600 | 700 |

폭은 PDF 페이지 좌표 단위다. 각 페이지의 폭이 다르므로 텍스트 추출이나 OCR 없이도 어느 장이 어디에서 왔는지 판별할 수 있다. 먼저 B를 넣은 이유도 있다. 우연히 이름순으로 정렬하는 프로그램이라면 A가 앞으로 이동하기 때문이다.

## 실제 버튼으로 받은 두 파일

로컬 `dist`를 브라우저에서 열고 `#merge` 화면에 두 파일을 전달했다. ‘PDF 합치기’를 눌러 받은 `merged.pdf`를 다시 읽었다. 두 번째 실행에서는 새 브라우저에서 파일 선택 순서만 바꿨다.

![A-cover.pdf를 먼저 넣고 B-report.pdf를 뒤에 넣은 두 번째 병합 시험](/images/posts/docubom-pdf-merge-order/reverse.png)

| 입력 순서 | 출력에서 읽은 폭 | 확인한 내용 |
| --- | --- | --- |
| B → A | 420, 440, 600 | 이름순으로 자동 정렬되지 않음 |
| A → B | 600, 420, 440 | 보고서 내부 순서는 그대로 유지 |

페이지가 모두 세 장이라는 검사만 했다면 두 결과를 구분할 수 없었다. 다운로드한 파일에서 값을 읽는 코드는 짧다.

~~~js
const merged = await PDFDocument.load(bytes);
const widths = merged.getPages().map(page => page.getWidth());
~~~

## 문제가 생기면 어디를 먼저 볼까

`src/components/tools/MergePDF.tsx`는 현재 파일 배열을 `files.map(f => f.file)`로 넘긴다. `src/lib/pdf-merge.ts`에서는 그 배열을 차례대로 순회한다.

~~~js
const pages = await merged.copyPages(doc, doc.getPageIndices());
pages.forEach(page => merged.addPage(page));
~~~

입력 목록부터 순서가 다르면 파일을 추가하는 화면을 살핀다. 목록은 맞는데 결과가 다르면 복사와 추가 과정을 본다. 이번 시험에서는 둘 다 예상 순서와 일치했다.

이 결과를 서명이나 책갈피가 그대로 보존된다는 뜻으로 확대하면 안 된다. 사용한 문서는 빈 페이지였고, 검사한 것은 페이지의 개수와 순서뿐이다. 같은 폭의 실제 문서라면 각 장의 모서리에 서로 다른 표식을 넣는 방법으로 바꿔야 한다.
