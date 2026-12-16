import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://moonyth.app/tools" },
  title: "AI Tools",
  description: "Moonyth가 직접 제작하고 운영하는 실용적인 웹 도구",
};

export default function ToolsPage() {
  return (
    <>
      <div className="fixed inset-0 z-0" style={{ background: "var(--dark)" }} />
      <Header />

      <main className="relative z-10 flex-1 max-w-6xl mx-auto w-full px-5 sm:px-6 py-12 sm:py-16">
        <div className="mb-12">
          <h1
            className="font-[family-name:var(--font-inter)] text-4xl sm:text-5xl font-bold mb-4"
            style={{ color: "var(--text)" }}
          >
            AI Tools
          </h1>
          <p style={{ color: "var(--text-muted)" }}>
            직접 제작하고 운영하는 실용적인 웹 도구를 소개합니다.
          </p>
        </div>

        <a
          href="/tools/moageul"
          className="group mb-6 block rounded-[24px] border p-6 no-underline transition duration-300 hover:-translate-y-1 sm:p-8"
          style={{ borderColor: "var(--border)", background: "var(--surface)" }}
        >
          <div className="mb-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em]" style={{ color: "var(--tertiary)" }}>
            Web Tool · Document Editor · Beta
          </div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="relative h-9 w-[108px] overflow-hidden">
                <Image
                  src="/tools/moageul/moageul-editorial.png"
                  alt="모아글"
                  width={1774}
                  height={887}
                  sizes="148px"
                  className="absolute -left-[18%] -top-[54%] h-auto w-[136%] max-w-none"
                />
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-[1.75]" style={{ color: "var(--text-muted)" }}>
                공문에서 요청 사항과 제출 기한·서류를 찾고 AI로 요약하세요. 메모로 공문·보고서·회의록 초안을 작성하고 HWP·HWPX로 저장할 수 있습니다.
                문서 분석과 AI 작업은 브라우저 안에서 처리합니다.
              </p>
              <p className="mt-3 text-sm" style={{ color: "var(--text-muted)" }}>
                데스크톱 Chrome·Edge 권장 · AI 초안·요약 생성 시 WebGPU 및 최초 약 1GB 다운로드 필요
              </p>
            </div>
            <span className="shrink-0 text-sm font-medium" style={{ color: "var(--tertiary)" }}>
              편집기 열기
            </span>
          </div>
        </a>

      </main>

      <Footer />
    </>
  );
}
