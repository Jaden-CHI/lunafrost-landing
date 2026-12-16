import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://moonyth.app/privacy-policy" },
  title: "개인정보처리방침",
  description: "Moonyth 및 AlwaysPDF Tools 개인정보처리방침",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="fixed inset-0 z-0" style={{ background: "var(--dark)" }} />
      <Header />

      <main className="relative z-10 flex-1 max-w-3xl mx-auto w-full px-6 py-16">
        <h1
          className="font-[family-name:var(--font-inter)] text-4xl font-bold mb-4"
          style={{ color: "var(--text)" }}
        >
          개인정보처리방침
        </h1>
        <p className="text-sm mb-12" style={{ color: "var(--text-muted)" }}>
          최종 수정일: 2026년 12월 16일
        </p>

        <div className="space-y-10" style={{ color: "var(--text-muted)" }}>

          <section>
            <h2 className="font-[family-name:var(--font-inter)] text-2xl font-bold mb-4" style={{ color: "var(--tertiary)" }}>
              제1조 (총칙)
            </h2>
            <p className="leading-relaxed">
              Moonyth(이하 "회사")는 이용자의 개인정보를 매우 중요하게 생각하며, 개인정보 보호 관련 법령을 준수합니다.
              본 방침은 WellDay 모바일 앱, lunafrost 웹사이트, AI 제작소 웹사이트, TaskSnap, AlwaysPDF Tools에 공통 적용됩니다.
            </p>
          </section>

          <div className="w-10 h-px opacity-30" style={{ background: "var(--border)" }} />

          <section>
            <h2 className="font-[family-name:var(--font-inter)] text-2xl font-bold mb-4" style={{ color: "var(--tertiary)" }}>
              제2조 (수집하는 개인정보 항목)
            </h2>
            <div className="space-y-4 leading-relaxed">
              <div>
                <p className="font-medium mb-1" style={{ color: "var(--text)" }}>WellDay 앱</p>
                <p>물 섭취 목표, 약 이름 및 복용 일정, 푸시 알림을 위한 기기 토큰을 수집합니다. 데이터는 기기 내에서만 처리됩니다.</p>
              </div>
              <div>
                <p className="font-medium mb-1" style={{ color: "var(--text)" }}>웹사이트</p>
                <p>웹사이트 제공과 보안, 이용 통계 및 성능 분석을 위해 IP 주소, 방문 경로, 기기·브라우저 정보, 쿠키 식별자가 처리될 수 있습니다. 방문자에게 광고 목적으로 이름이나 이메일 입력을 요구하지 않습니다.</p>
                <p>관리자 전용 기능은 GitHub 로그인으로 접근 권한을 확인합니다. 계정명, 표시 이름, 프로필 이미지 주소와 만료 시각을 서명된 세션 쿠키에 최대 12시간 보관합니다.</p>
              </div>
              <div>
                <p className="font-medium mb-1" style={{ color: "var(--text)" }}>AlwaysPDF Tools</p>
                <p>
                  PDF 합치기, 분할, 기본 압축, 이미지 변환, 페이지 회전, 페이지 정리, 서명, 워터마크,
                  메타데이터 제거, OCR 텍스트 추출, PDF 뷰어, PDF 편집, 페이지 번호 추가, PDF 자르기,
                  PDF → Text 등 무료 기능은 사용자의 브라우저 안에서 로컬로 처리되며 회사 서버로 전송되지 않습니다.
                </p>
                <p className="mt-3">
                  PDF → Word, PDF → Excel, PDF → PowerPoint, Word/Excel/PowerPoint → PDF, 검색 가능한 PDF,
                  PDF/A 변환, 강력 압축 등 Pro 서버 변환 기능은 사용자가 파일 업로드에 명시적으로 동의하고
                  변환을 실행한 경우에만 선택한 파일을 https://api.memoham.com 서버로 전송합니다.
                  전송된 파일은 변환 결과를 생성하기 위한 목적으로만 사용됩니다.
                </p>
              </div>
              <div>
                <p className="font-medium mb-1" style={{ color: "var(--text)" }}>TaskSnap</p>
                <p>할 일 목록, 우선순위, 완료 상태 등 작업 데이터를 수집합니다. 모든 데이터는 사용자의 기기 로컬 스토리지에만 저장되며 외부 서버로 전송되지 않습니다.</p>
              </div>
              <div className="p-4 rounded-lg border text-sm" style={{ borderColor: "var(--border)", background: "rgba(200,223,245,0.03)" }}>
                <strong style={{ color: "var(--tertiary)" }}>중요 안내:</strong> WellDay 앱의 건강 기록과 AlwaysPDF Tools의 무료 로컬 기능 처리 파일은 이용자의 개인 기기 안에서만 처리되며 회사 서버로 전송되지 않습니다.
              </div>
            </div>
          </section>

          <div className="w-10 h-px opacity-30" style={{ background: "var(--border)" }} />

          <section>
            <h2 className="font-[family-name:var(--font-inter)] text-2xl font-bold mb-4" style={{ color: "var(--tertiary)" }}>
              제3조 (개인정보 보유 및 이용 기간)
            </h2>
            <ul className="space-y-2 leading-relaxed list-none">
              <li>• 앱 데이터: 삭제 요청 시까지 보관</li>
              <li>• 웹사이트 방문 로그: 3개월 보관</li>
              <li>• 댓글: 삭제 요청 시까지 보관</li>
              <li>• AlwaysPDF Tools Pro 변환 파일: 변환 처리 중 임시 보관 후 결과 응답 완료 시 자동 삭제</li>
            </ul>
          </section>

          <div className="w-10 h-px opacity-30" style={{ background: "var(--border)" }} />

          <section>
            <h2 className="font-[family-name:var(--font-inter)] text-2xl font-bold mb-4" style={{ color: "var(--tertiary)" }}>
              제4조 (개인정보의 제3자 제공)
            </h2>
            <p className="leading-relaxed">
              웹사이트 호스팅, 방문 통계 및 성능 측정에 Vercel(Analytics, Speed Insights)을 사용합니다. Google은 분석에 동의한 경우 GA4를 통해, 광고가 제공되는 경우 아래 제6조에 따라 정보를 처리할 수 있습니다.
              AlwaysPDF Tools의 Pro 변환 파일은 회사가 운영하는 변환 API에서만 처리되며 광고, 추적, 판매, 재판매 또는 별도 분석 목적으로 사용하지 않습니다.
            </p>
          </section>

          <div className="w-10 h-px opacity-30" style={{ background: "var(--border)" }} />

          <section>
            <h2 className="font-[family-name:var(--font-inter)] text-2xl font-bold mb-4" style={{ color: "var(--tertiary)" }}>
              제5조 (이용자 권리)
            </h2>
            <p className="leading-relaxed">
              이용자는 앱 설정 또는 이메일 요청을 통해 언제든지 개인정보를 수정하거나 삭제할 수 있습니다.
              AlwaysPDF Tools Pro 변환 파일은 변환 완료 후 자동 삭제되므로 별도 계정 데이터로 보관되지 않습니다.
            </p>
          </section>

          <div className="w-10 h-px opacity-30" style={{ background: "var(--border)" }} />

          <section>
            <h2 className="font-[family-name:var(--font-inter)] text-2xl font-bold mb-4" style={{ color: "var(--tertiary)" }}>
              제6조 (쿠키와 광고 설정)
            </h2>
            <p className="leading-relaxed">
              Google AdSense 광고가 게재되는 경우 Google과 제3자 광고 공급업체는 쿠키를 사용하여 이 사이트 및 다른 사이트의 이전 방문 기록을 바탕으로 광고를 제공할 수 있습니다.
              자세한 내용은 <a className="underline" href="https://policies.google.com/technologies/partner-sites?hl=ko">Google 파트너 사이트 정보 처리 안내</a>에서 확인할 수 있습니다.
            </p>
            <p className="mt-3 leading-relaxed">
              <a className="underline" href="https://myadcenter.google.com/">Google 내 광고 센터</a>에서 개인 맞춤 광고를 끌 수 있으며,
              참여하는 제3자 공급업체의 맞춤 광고는 <a className="underline" href="https://optout.aboutads.info/">AdChoices</a>에서 거부할 수 있습니다.
              맞춤 광고를 꺼도 일반 광고는 표시될 수 있습니다. 브라우저에서 쿠키를 차단하거나 삭제하면 로그인 등 일부 기능이 제한될 수 있습니다.
              이 사이트의 ‘분석 설정’은 GA4 방문 통계에만 적용되며 광고 동의나 거부를 대신하지 않습니다.
            </p>
          </section>

          <div className="w-10 h-px opacity-30" style={{ background: "var(--border)" }} />

          <section>
            <h2 className="font-[family-name:var(--font-inter)] text-2xl font-bold mb-4" style={{ color: "var(--tertiary)" }}>
              제7조 (개인정보 보호책임자)
            </h2>
            <p className="leading-relaxed">
              개인정보 관련 문의는 아래 이메일로 연락해 주세요.
            </p>
            <p className="mt-3">
              <a
                href="mailto:moonyth.blog@gmail.com"
                className="transition-colors duration-200"
                style={{ color: "var(--tertiary)" }}
              >
                moonyth.blog@gmail.com
              </a>
            </p>
          </section>

          <div className="w-10 h-px opacity-30" style={{ background: "var(--border)" }} />

          <section>
            <h2 className="font-[family-name:var(--font-inter)] text-2xl font-bold mb-4" style={{ color: "var(--tertiary)" }}>
              제8조 (방침 변경)
            </h2>
            <p className="leading-relaxed">
              본 방침은 법령 변경 또는 서비스 변경에 따라 수시로 개정될 수 있으며, 변경 시 웹사이트를 통해 공지합니다.
            </p>
          </section>

          <div className="w-10 h-px opacity-30" style={{ background: "var(--border)" }} />

          <section id="ga4-analytics-privacy">
            <h2 className="font-[family-name:var(--font-inter)] text-2xl font-bold mb-4" style={{ color: "var(--tertiary)" }}>
              moonyth.app GA4 방문 통계 안내
            </h2>
            <div className="space-y-4 leading-relaxed">
              <p>
                이 사이트는 <strong>Google Analytics 4(GA4)</strong> 기능 하나를 통해 방문 통계를 수집할 수 있어요.
                이 기능은 방문자가 동의 버튼을 눌러야만 작동하고, 동의 전에는 Google로 어떤 요청도 보내지 않아요.
                이 안내는 위 쿠키 조항과 별개로, 이 사이트에 적용된 이 GA4 기능 하나만을 설명해요. 같은 사이트에서 함께 쓰이는
                Vercel Analytics 등 다른 분석 도구는 이 안내의 대상이 아니에요.
              </p>
              <div>
                <p className="font-medium mb-1" style={{ color: "var(--text)" }}>수집 및 전송되는 정보</p>
                <ul className="space-y-1 list-none">
                  <li>• 쿠키 식별자: _ga, _gid, _gat, _ga_&lt;ID&gt; 등 GA4가 발급하는 쿠키 값</li>
                  <li>• 방문 페이지 주소(쿼리 문자열·해시 제외)와 참조 사이트의 도메인(상세 경로 제외)</li>
                  <li>• 기기·브라우저·접속 환경 정보(화면 크기, 브라우저 종류, 대략적 위치 추정에 쓰이는 IP 주소)</li>
                  <li>• 이 정보는 Google LLC(미국)로 전송되며, 대한민국 밖에서 처리될 수 있어요.</li>
                </ul>
              </div>
              <div>
                <p className="font-medium mb-1" style={{ color: "var(--text)" }}>수집하지 않는 정보</p>
                <p>입력 폼 내용, 클릭한 텍스트/버튼의 구체적 내용, 페이지 본문 등 콘텐츠성 정보는 수집하지 않아요(GA4 향상된 측정 기능 꺼짐). 이 정보가 완전히 익명이라고 주장하지 않아요.</p>
              </div>
              <div>
                <p className="font-medium mb-1" style={{ color: "var(--text)" }}>동의와 철회</p>
                <p>
                  이 기능은 방문자가 명시적으로 동의를 눌러야 작동해요. 이미 동의했더라도 화면의 [분석 설정] 버튼을 눌러
                  언제든지 철회할 수 있어요. 철회하면 이후 데이터는 더 이상 전송되지 않고 관련 쿠키를 가능한 범위에서
                  삭제해요. 다만 철회 이전에 이미 전송된 데이터를 소급 삭제하는 기능은 제공하지 않아요. 동의 선택은 변경하거나 브라우저 저장공간을 지울 때까지 저장돼요. 분석 쿠키의 만료기간은 60일이며 동의 상태에서 재방문하면 갱신될 수 있어요.
                </p>
              </div>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                이 안내는 신규 GA4 방문 통계 기능에 적용됩니다. 기존 서비스의 다른 개인정보 처리에 관한 내용은 위 방침을 함께 확인해 주세요.
              </p>
            </div>
<div lang="en"><h3>GA4 analytics notice (English)</h3><p>This GA4 feature runs only after you accept. It sends cookie identifiers, allowed public page paths without query strings or fragments, referrer origin, and device/connection information to Google LLC, which may process it outside Korea. It does not collect form fields, document or financial data, or page content. Advertising features and enhanced measurement are disabled.</p><p>Use Analytics settings to decline or withdraw. Withdrawal stops this feature and clears its cookies where possible; it does not erase previously transmitted data. Your choice stays in browser storage until changed or cleared. Analytics cookies have a renewable 60-day expiry. This notice covers GA4 only, not any other services described in the main policy.</p><p><a href="https://policies.google.com/privacy">Google Privacy Policy</a></p></div>
</section>

        </div>

        {/* Privacy Policy Navigation */}
        <div className="mt-16 pt-8" style={{ borderTop: "1px solid var(--border)" }}>
          <p className="text-sm font-medium mb-4" style={{ color: "var(--text)" }}>
            다른 개인정보처리방침 보기
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/privacy-policy"
              className="p-4 rounded-lg border no-underline"
              style={{
                borderColor: "var(--tertiary)",
                background: "rgba(0,122,255,0.05)",
                color: "var(--text)",
              }}
            >
              <p className="font-medium" style={{ color: "var(--tertiary)" }}>lunafrost</p>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>기본 개인정보처리방침</p>
            </Link>
            <Link
              href="/golfwindy/privacy"
              className="p-4 rounded-lg border no-underline transition-all duration-200 hover:bg-opacity-5 hover:border-tertiary"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface)",
                color: "var(--text)",
              }}
            >
              <p className="font-medium" style={{ color: "var(--text)" }}>⛳ Golf Windy</p>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>골프 날씨 가이드</p>
            </Link>
            <Link
              href="/fishinghwindy/privacy"
              className="p-4 rounded-lg border no-underline transition-all duration-200 hover:bg-opacity-5 hover:border-tertiary"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface)",
                color: "var(--text)",
              }}
            >
              <p className="font-medium" style={{ color: "var(--text)" }}>🎣 Fishing Windy</p>
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>낚시 포인트 가이드</p>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
