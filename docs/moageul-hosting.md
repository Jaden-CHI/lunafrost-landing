# 모아글 웹 배포

주소: `/tools/moageul`. `/tools`에서 직접 연결하며 Next.js rewrite로 정적 HTML을 제공합니다. 편집기는 Next.js layout을 사용하지 않으므로 홈페이지의 Analytics, Speed Insights, GA 스크립트를 불러오지 않습니다. 문서 처리와 사본 생성은 브라우저에서 수행하며 파일 업로드 API는 없습니다.

엔진은 rhwp 0.9.2 / 모아글 0.2.0입니다. 소스는 공개 저장소 https://github.com/Jaden-CHI/moageul (MIT)이 정본입니다. `public/tools/moageul/`에는 빌드된 편집기·글꼴·WASM·라이선스만 포함합니다. 진단 로그·사용자 문서·공개 테스트 corpus·테스트 샘플은 포함하지 않습니다.

모아글 저장소의 `node scripts/package-web.mjs`로 `/tools/moageul/` base를 사용하는 `output/web/`를 만듭니다. 그 결과를 이 저장소의 `public/tools/moageul/`에 동기화한 뒤 `npm run build`로 홈페이지를 검증합니다. 배포본 갱신 시 기존 디렉터리에 남은 이전 해시 자산을 정리하고 신규 빌드 전체를 넣으세요. root LICENSE.txt, THIRD_PARTY_LICENSES.txt, notices/, fonts/licenses/ 고지를 유지합니다.

모아글 경로의 CSP는 외부 스크립트·웹폰트·연결을 차단하며 WASM과 브라우저 내 Blob 저장을 허용합니다. 기존 홈페이지 다른 경로의 정책은 변경하지 않습니다. 문서 임시 복구 데이터는 `moonyth.app` 브라우저 저장 공간에 남을 수 있습니다. 공개 배포가 모든 브라우저·문서의 호환 검증 완료를 의미하지 않습니다.

## 앱 설치(PWA, 0.2.0부터)

`manifest.webmanifest`와 서비스 워커 `sw.js`가 함께 배포됩니다. 서비스 워커 범위는 `/tools/moageul/`뿐이라 홈페이지 다른 경로에는 영향이 없습니다. 같은 경로의 앱 파일만 저장하며 문서는 저장하지 않습니다. `sw.js`는 `Cache-Control: no-cache`로 제공해 새 배포가 바로 감지되게 합니다. 새 버전은 모아글 탭을 모두 닫은 뒤 적용됩니다.
서비스 워커는 끝에 `/`가 있는 `/tools/moageul/`에서만 페이지를 맡을 수 있습니다. 그래서 `skipTrailingSlashRedirect`로 Next.js의 끝 슬래시 자동 이동을 끄고, `/tools/moageul`과 `/tools/moageul/`을 둘 다 편집기로 연결합니다. 모아글 외 경로는 `redirects()`의 규칙으로 예전처럼 끝 슬래시를 없앤 주소로 이동합니다. `/tools` 목록의 링크는 `/tools/moageul/`입니다.
