import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://moonyth.app/about" },
  title: "About",
  description: "Moonyth가 개발하는 앱과 웹 도구, 기술 블로그의 편집 원칙",
};

export default function AboutPage() {
  return (
    <>
      <div className="fixed inset-0 z-0" style={{ background: "var(--dark)" }} />
      <Header />

      <main className="relative z-10 flex-1 max-w-3xl mx-auto w-full px-5 sm:px-6 py-12 sm:py-16">
        <h1
          className="font-[family-name:var(--font-inter)] text-4xl sm:text-5xl font-bold mb-12"
          style={{ color: "var(--text)" }}
        >
          About
        </h1>

        <div className="space-y-8">
          <section>
            <h2
              className="font-[family-name:var(--font-inter)] text-2xl font-bold mb-4"
              style={{ color: "var(--tertiary)" }}
            >
              Moonyth
            </h2>
            <p className="leading-relaxed" style={{ color: "var(--text-muted)" }}>
              lunafrost를 운영하는 개발자 Moonyth입니다. 골프와 낚시 일정을 잡을 때 날씨를 확인하는 Golf Windy와 Fishing Windy,
              브라우저에서 문서를 편집하는 <Link className="underline" href="/tools/moageul/">모아글</Link>을 만들고 있습니다.
              <Link className="underline" href="/apps"> 프로젝트 목록</Link>에서 앱과 확장 프로그램을 살펴볼 수 있습니다.
            </p>
          </section>

          <div className="w-10 h-px opacity-40" style={{ background: "var(--border)" }} />

          <section>
            <h2
              className="font-[family-name:var(--font-inter)] text-2xl font-bold mb-4"
              style={{ color: "var(--tertiary)" }}
            >
              글을 쓰고 고치는 기준
            </h2>
            <p className="leading-relaxed" style={{ color: "var(--text-muted)" }}>
              이 사이트의 <Link className="underline" href="/blog/scheduled-blog-failure-recovery-checklist">발행 실패 기록</Link>처럼
              운영 과정에서 확인한 사실과 외부 문서를 바탕으로 제안한 검증 방법을 구분합니다.
              조사와 초안 작성에는 AI를 사용합니다. 기존에는 자동 공개한 글도 있으며, 지금은 검토를 마친 글만 예약 발행하거나 직접 병합합니다.
              글의 예시 수치는 실측으로 표시하지 않는 한 설명을 위한 가정입니다. 오류를 발견하시면 글 주소와 재현 조건을 아래 이메일로 보내 주세요.
            </p>
          </section>

          <div className="w-10 h-px opacity-40" style={{ background: "var(--border)" }} />

          <section>
            <h2
              className="font-[family-name:var(--font-inter)] text-2xl font-bold mb-4"
              style={{ color: "var(--tertiary)" }}
            >
              Contact
            </h2>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              문의사항은{' '}
              <a
                href="mailto:moonyth.contact@gmail.com"
                className="break-all no-underline transition-colors duration-200"
                style={{ color: "var(--tertiary)" }}
              >
                moonyth.contact@gmail.com
              </a>
              으로 연락해주세요. 보통 1–2일 내에 답변드립니다.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
