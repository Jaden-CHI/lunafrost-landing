import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { evenHubApps } from "@/lib/even-hub";
import { webProjects } from "@/lib/web-projects";
import { pangPangStores } from "@/lib/pangpang";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://moonyth.app/apps" },
  title: "Apps & Projects",
  description: "모바일 앱, Even Realities G2 스마트 안경 앱, 브라우저 확장 프로그램, 웹 플랫폼 및 구축 프로젝트 쇼케이스",
};

interface Project {
  id?: string;
  preview?: string;
  previewAlt?: string;
  note?: string;
  title: string;
  description: string;
  tech: string[];
  status: string;
  links: Array<{ name: string; url: string }>;
  icon?: string;
  iconBackground?: string;
  monogram?: string;
}

const projects: Project[] = [
  {
    title: "lunafrost Landing",
    description: "AI 기반 개인 브랜드 플랫폼. Next.js + Tailwind + Vercel로 구축.",
    tech: ["Next.js", "Tailwind CSS", "Vercel", "Notion API"],
    status: "운영 중",
    links: [{ name: "웹사이트", url: "https://moonyth.app" }],
    icon: "/lunafrost-icon-64.png",
  },
  {
    title: "AlwaysPDF Tools",
    description: "PDF 병합, 편집, 서명, OCR과 문서 변환을 제공하는 도큐봄 웹서비스와 크롬 확장 프로그램.",
    tech: ["Web Service", "Chrome MV3", "OCR", "PDF Tools"],
    status: "웹·확장 프로그램 출시",
    links: [
      { name: "도큐봄 웹서비스", url: "https://docubom.com" },
      { name: "Chrome Web Store", url: "https://chromewebstore.google.com/detail/alwayspdf-tools/hbehonlonoigfakfkhlggmdlgmogkaba" },
    ],
    icon: "/alwayspdf-icon.png",
  },
  {
    title: "TaskSnap",
    description: "Todoist의 단순함과 ClickUp의 파워를 결합한 스마트 태스크 매니저. 브라우저 안에서 바로 사용하는 생산성 도구.",
    tech: ["Chrome MV3", "TypeScript"],
    status: "출시 완료",
    links: [{ name: "Chrome Web Store", url: "https://chromewebstore.google.com/detail/TaskSnap/ipdbelmbiebiejclgnpnphbcbmhijogn" }],
    icon: "/tasksnap-icon-64.png",
  },
  {
    title: "Memoham",
    description: "화려함보다 신뢰성을 택한 로컬 우선 메모 앱. 인터넷이 없어도 즉시 기록하고, 앱 잠금과 메모별 잠금으로 중요한 생각을 안전하게 보관합니다.",
    tech: ["Web Service", "iOS", "Android", "Chrome Extension", "Local-first"],
    status: "웹·앱·확장 프로그램 출시",
    links: [
      { name: "웹서비스", url: "https://memoham.com" },
      { name: "App Store", url: "https://apps.apple.com/kr/app/memoham/id6808967369" },
      { name: "Google Play", url: "https://play.google.com/store/apps/details?id=memoham.com" },
      { name: "Chrome Web Store", url: "https://chromewebstore.google.com/detail/memoham/fiedkogifoddiofhnkmohaepnjoljomk" },
    ],
    icon: "/memoham-icon.png",
  },
  {
    title: "WellDay",
    description: "일일 수분 섭취량 관리와 약 복용 알림을 한 곳에서 관리하는 건강 관리 앱. iOS와 Android 모두에서 간편한 인터페이스로 매일의 건강 습관을 형성하도록 지원합니다.",
    tech: ["React Native", "Expo", "TypeScript"],
    status: "iOS/Android 출시",
    links: [
      { name: "App Store", url: "https://apps.apple.com/kr/app/wellday/id6748712466" },
      { name: "Google Play", url: "https://play.google.com/store/apps/details?id=com.moonyth.DailyCareApp" }
    ],
    icon: "/wellday-icon-64.png",
  },
  {
    title: "Golf Windy",
    description: "골프 라운드 일정과 날씨, 바람 정보를 한눈에 확인하는 모바일 앱. 라운드 당일 조건 확인과 근처 식당 추천을 함께 제공합니다.",
    tech: ["Flutter", "Firebase", "Kakao Map API"],
    status: "iOS/Android 출시",
    links: [
      { name: "App Store", url: "https://apps.apple.com/kr/app/golf-windy/id6776418580" },
      { name: "Google Play", url: "https://play.google.com/store/apps/details?id=com.golfwindy.app" },
    ],
    icon: "/golfwindy-icon-64.png",
  },
  {
    title: "Fishing Windy",
    description: "낚시 포인트별 날씨, 조류, 파도 정보를 실시간으로 제공하는 낚시 가이드 앱. 출조 일정 관리, 조황 기록, SOS 안전 기능까지 한 곳에서 제공합니다.",
    tech: ["Flutter", "Firebase", "Weather API"],
    status: "iOS/Android 출시",
    links: [
      { name: "App Store", url: "https://apps.apple.com/kr/app/fishing-windy/id6780916105" },
      { name: "Google Play", url: "https://play.google.com/store/apps/details?id=com.moonyth.fishingwindy" },
      { name: "제휴 제안서", url: "/fishinghwindy/partnership" },
    ],
    icon: "/fishinghwindy-logo-thumb.png",
  },
  {
    title: "팡팡 디펜스 (PangPang Defense)",
    description: "귀여운 동물 블록을 맞춰 외계인을 막는 오프라인 매치3 퍼즐 디펜스 게임. 광고와 인앱 결제 없이 가볍게 즐길 수 있습니다.",
    tech: ["iOS", "Android", "Capacitor", "Offline Game"],
    status: "iOS/Android 출시",
    links: [
      { name: "App Store", url: pangPangStores.appStore },
      { name: "Google Play", url: pangPangStores.googlePlay },
      { name: "게임 지원", url: "/pangpangdefense" },
    ],
    icon: "/pangpangdefense-icon.png",
  },
  ...webProjects,
  ...evenHubApps,
  {
    title: "사이 (Saitable)",
    description: "장기, 오목, 체스를 한곳에서 가볍게 즐기는 온라인 보드게임 라운지. 한 수의 여유를 위한 웹서비스입니다.",
    tech: ["Web Service", "Board Games", "Responsive Web"],
    status: "출시 완료",
    links: [{ name: "saitable.com", url: "https://saitable.com" }],
    icon: "/apps/saitable.svg",
  },
  {
    title: "Easy-FS (이지프스)",
    description: "재무제표를 쉬운 말로 읽어 주고, 근거 있는 진단과 숫자를 바탕으로 다음에 해야 할 일까지 제안하는 재무 분석 웹서비스.",
    tech: ["Next.js", "Supabase", "Python", "AI Analysis"],
    status: "웹서비스 출시",
    links: [{ name: "easyfs.moonyth.app", url: "https://easyfs.moonyth.app" }],
    icon: "/apps/easy-fs.svg",
  },
  {
    title: "INTOVICE ERP",
    description: "근태, 결재, 영업, 프로젝트 손익과 재무 업무를 하나로 연결하는 통합 ERP 플랫폼.",
    tech: ["ERP", "Business Operations", "Web Platform"],
    status: "플랫폼 출시",
    links: [{ name: "ERP 플랫폼", url: "https://erp.moonyth.app" }],
    icon: "/apps/intovice.svg",
  },
  {
    title: "CONVIA",
    description: "프로젝트, 산출물, 팀과 고객을 연결해 컨설팅 업무의 진행 상황과 협업을 체계적으로 관리하는 플랫폼.",
    tech: ["Consulting", "Collaboration", "Web Platform"],
    status: "플랫폼 출시",
    links: [{ name: "getses.kr", url: "https://getses.kr" }],
    icon: "/apps/convia.svg",
  },
  {
    title: "INTOVICE Website Renewal",
    description: "기업의 전문성과 서비스 정보를 명확하게 전달하도록 정보 구조와 사용자 경험을 개편한 홈페이지 구축 프로젝트.",
    tech: ["Corporate Website", "UX Renewal", "Responsive Web"],
    status: "프로젝트 완료",
    links: [{ name: "intovice.com", url: "https://intovice.com" }],
    icon: "/apps/intovice.svg",
  },
  {
    title: "LUNAFROST Publishing",
    description: "1인 출판사 LUNAFROST의 브랜드와 출간작을 소개하는 공식 홈페이지. 장편 과학 미스터리 스릴러 《미궁 속 그림자》의 작품 세계와 출판사 소식을 전달합니다.",
    tech: ["Publisher Website", "Brand Experience", "Responsive Web"],
    status: "홈페이지 구축 완료",
    links: [{ name: "lunafrost.kr", url: "https://lunafrost.kr" }],
    icon: "/apps/lunafrost-publishing.png",
    iconBackground: "#101722",
  },
];

export default function AppsPage() {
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
            Apps & Projects
          </h1>
          <p style={{ color: "var(--text-muted)" }}>
            iOS·Android 앱, 스마트 안경 앱, 브라우저 확장 프로그램, 웹서비스와 비즈니스 플랫폼 구축 프로젝트
          </p>
        </div>

        <div className="grid md:grid-cols-6 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              id={project.id}
              className={`scroll-mt-28 rounded-lg border p-5 ${project.preview ? "flex flex-col md:col-span-6 lg:col-span-2 xl:p-6" : "md:col-span-3 sm:p-8"}`}
              style={{ borderColor: "var(--border)", background: "var(--surface)" }}
            >
              <div className={`flex flex-col gap-3 mb-4 ${project.preview ? "" : "sm:flex-row sm:items-start sm:justify-between"}`}>
                <div className="flex min-w-0 items-center gap-3">
                  {project.icon ? (
                    <Image
                      src={project.icon}
                      alt={`${project.title} icon`}
                      width={48}
                      height={48}
                      className={`h-12 w-12 shrink-0 rounded-xl border p-1 ${project.preview ? "object-scale-down" : "object-contain"}`}
                      style={{ borderColor: "var(--border)", background: project.iconBackground ?? "#fff" }}
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border text-lg font-bold"
                      style={{ borderColor: "var(--border)", background: "var(--surface-low)", color: "var(--tertiary)" }}
                    >
                      {project.monogram ?? project.title.charAt(0)}
                    </span>
                  )}
                  <h3
                    className="min-w-0 font-[family-name:var(--font-inter)] text-xl sm:text-2xl font-bold break-words"
                    style={{ color: "var(--text)" }}
                  >
                    {project.title}
                  </h3>
                </div>
                <span
                  className="self-start shrink-0 text-xs px-2 py-1 rounded border"
                  style={{ borderColor: "rgba(0,122,255,0.2)", color: "var(--tertiary)" }}
                >
                  {project.status}
                </span>
              </div>

              {project.preview && (
                <Image
                  src={project.preview}
                  alt={project.previewAlt ?? ""}
                  width={576}
                  height={288}
                  unoptimized
                  className="mx-auto mb-5 w-full max-w-[576px] rounded-lg bg-black"
                />
              )}

              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>
                {project.description}
                {project.note && <span className="block mt-1">{project.note}</span>}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-full border"
                    style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex gap-4 flex-wrap">
                {project.links.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold no-underline transition-colors duration-200"
                    style={{ color: "var(--tertiary)" }}
                  >
                    {link.name} →
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
