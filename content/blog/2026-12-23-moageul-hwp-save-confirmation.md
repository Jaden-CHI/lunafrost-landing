---
title: '모아글에서 저장한 HWP, 다시 열어 보니'
slug: moageul-hwp-save-confirmation
date: '2026-12-23'
category: App Dev
tags:
  - 모아글
  - HWP
  - WebAssembly
  - 문서 편집기
description: >-
  브라우저의 저장 표시와 실제 파일을 별도로 검사했다. 14,336바이트짜리 업무 보고서에서 제목, 한글 본문, 남은 서식 문구까지 다시
  읽었다.
cover: /images/posts/moageul-hwp-save-confirmation/cover.png
published: true
fieldNoteDate: '2026-12-23'
---
보고서의 ‘달성률 100%’가 화면에 보인다고 해서 저장된 한글 파일에도 그 숫자가 들어갔다고 장담할 수 있을까? [모아글](/tools/moageul/)의 저장 과정을 점검할 때는 편집기 화면을 닫은 뒤에도 확인할 수 있는 증거가 필요했다.

## 다운로드 버튼이 생긴 시점과 파일이 생긴 시점

모아글 저장소의 `scripts/make-demo.mjs`는 빈 문서에서 업무 보고 서식을 고르고 예시 문장을 채운다. 저장 형식을 HWP로 정한 뒤 ‘다운로드 준비’를 누르면 다운로드 링크가 나타난다. 여기서 테스트를 끝내면 링크가 생겼다는 사실만 확인하게 된다.

스크립트는 링크를 누른 후 출력 폴더를 최대 15초 동안 살핀다. 파일 크기가 0보다 커지면 ‘다운로드 완료 확인’을 누르고 문서 상태가 ‘사본 저장 확인됨’으로 바뀌는지 기다린다. **사용자가 확인한 상태와 파일 내용 검사는 서로 다른 절차다.**

![업무 보고서 HWP 사본의 다운로드를 확인한 모아글 화면](/images/posts/moageul-hwp-save-confirmation/saved.png)

*12월 17일 프로젝트 데모의 마지막 프레임. 보고서와 작성자는 시연용 데이터다.*

## 편집 화면 대신 디스크에서 출발하기

12월 22일에 데모 산출물인 `주간 업무 보고.hwp`를 다시 검사했다. 파일 크기는 14,336바이트였고 시스템의 `file` 명령은 한글 5.x 형식으로 판별했다. 다음으로 프로젝트에 포함된 엔진으로 첫 페이지를 읽었다. 아래는 모아글 루트에서 실행한 검사의 핵심이다.

~~~js
import init, { HwpDocument } from "./pkg/rhwp.js";
import { readFile } from "node:fs/promises";

await init({ module_or_path: await readFile("pkg/rhwp_bg.wasm") });
const doc = new HwpDocument(await readFile("output/demo/주간 업무 보고.hwp"));
try {
  console.log(doc.getPageText(0));
} finally {
  doc.free();
}
~~~

| 대조 위치 | 첫 페이지에서 찾은 문자열 |
| --- | --- |
| 문서 제목 | 주간 업무 보고 |
| 추진 현황 | 3곳 계약 완료 (달성률 100%) |
| 주요 쟁점 | [문제점과 영향] |

마지막 행이 의외로 유용했다. 입력한 숫자가 보존됐다는 것과 제출할 문서가 완성됐다는 것은 다르다. 실제 보고서라면 대괄호로 남은 서식 안내부터 찾아봐야 한다.

## 이 검사로 알 수 없는 것

같은 엔진으로 읽었으므로 다른 편집기에서의 줄바꿈이나 인쇄 배치는 확인하지 못했다. 외부에 보낼 문서라면 수신자가 사용하는 편집기에서 표의 마지막 행과 페이지 수까지 비교하겠다. 파일이 안 생긴 문제와 파일은 열리지만 내용이 밀린 문제는 그때부터 다른 경로로 추적할 수 있다.
