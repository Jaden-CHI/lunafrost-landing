---
title: 'TaskSnap 출시 전, 팝업을 다시 열어 본 이유'
slug: tasksnap-selection-release-check
date: '2026-12-30'
category: App Dev
tags:
  - TaskSnap
  - Chrome 확장 프로그램
  - Manifest V3
  - 저장소
description: >-
  확장 프로그램이 설치되는 것과 저장한 할 일이 남는 것은 별개다. TaskSnap 0.1.1을 새 프로필에 올려 저장 경로와 출시 전 확인할
  권한을 점검했다.
cover: /images/posts/tasksnap-selection-release-check/cover.png
published: true
fieldNoteDate: '2026-12-30'
---
추가 버튼을 누르자 할 일이 목록에 나타났다. 여기서 화면을 찍고 끝내면 메모리 안에 잠깐 생긴 항목과 실제로 저장된 항목을 구분할 수 없다. TaskSnap의 로컬 배포본으로 해 본 가장 작은 시험은 팝업을 다시 불러오는 일이었다.

## 소스 폴더보다 먼저 본 파일

`manifest.json`에는 버전 0.1.1, Manifest V3, 기본 팝업 `dist/popup/popup.html`이 적혀 있다. 백그라운드 서비스 워커도 `dist/background/service-worker.js`를 가리킨다. 개발 중 열어 둔 HTML이 정상이어도 배포 파일이 오래됐으면 사용자가 보는 화면은 다를 수 있다.

그래서 Playwright로 임시 Chromium 프로필을 만들고 확장 프로그램 폴더를 로드했다. 서비스 워커의 주소에서 확장 프로그램 ID를 얻어 그 프로필에서 팝업 문서를 열었다. 개인 브라우저의 작업 목록이나 로그인 상태는 사용하지 않았다.

## 한 줄만 저장하고 화면을 다시 불러왔다

1. 빈 팝업의 입력란에 ‘출시 전 권한 목록 검토’를 썼다.
2. 추가 버튼을 누른 뒤 같은 문구가 목록에 나타날 때까지 기다렸다.
3. 팝업 문서를 새로고침하고 같은 문구가 다시 나타나는지 확인했다.

![새로고침 뒤에도 출시 전 권한 목록 검토 항목이 남아 있는 TaskSnap 팝업](/images/posts/tasksnap-selection-release-check/reopen.png)

`src/popup/popup.js`의 `addTask`는 항목을 만든 뒤 `Storage.saveTask(task)`를 기다린다. `src/shared/storage.js`는 기존 배열에서 같은 ID를 찾아 교체하고, 없을 때만 새로 추가한다. 마지막 저장 줄은 아래와 같다.

~~~js
await chrome.storage.sync.set({ tasks });
~~~

이번에 통과한 것은 같은 프로필에서 문서를 다시 불러오는 경우다. 다른 기기에 로그인한 뒤 동기화되는지나 오프라인 편집이 충돌할 때 어떤 값이 남는지는 이 시험으로 알 수 없다.

## 출시 전에는 팝업 밖도 확인한다

TaskSnap에는 웹페이지에서 글자를 선택해 할 일로 가져오는 기능이 있다. 서비스 워커가 `CAPTURE_SELECTION` 메시지를 보내면 콘텐츠 스크립트가 현재 선택 문자열을 읽는다. 팝업 저장에는 성공해도 이 전달 과정은 따로 실패할 수 있다.

배포 목록에는 `<all_urls>` 범위가 들어 있다. 출시 검토에서는 선택 기능을 어느 페이지에서 제공할지, 더 좁은 범위로도 필요한 사용 흐름을 유지할 수 있는지 따져 볼 항목이다. 실제 스토어 심사 결과나 권한 축소까지 확인한 실험은 아니다.
