'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { StatusDot } from '@/components/ui/StatusDot';
import { evenHubApps } from '@/lib/even-hub';
import { webProjects } from '@/lib/web-projects';
import { pangPangStores } from '@/lib/pangpang';

type Status = 'running' | 'shipped' | 'wip';

const projects = [
  {
    id: 1,
    featured: true,
    title: 'lunafrost Landing',
    category: 'WEB · NEXT.JS',
    description: '카페24 워드프레스에서 Vercel Next.js로 전환한 개인 브랜드 플랫폼. Notion CMS 연동 및 고성능 ISR 적용.',
    tech: ['Next.js 16', 'Tailwind CSS', 'Notion API'],
    status: 'running' as Status,
    href: '/apps',
    isAI: false,
  },
  {
    id: 2,
    featured: false,
    title: 'AlwaysPDF Tools',
    category: 'APP · CHROME EXTENSION',
    description: 'PDF 작업을 브라우저에서 바로 처리하는 크롬 확장 프로그램. OCR, 변환, 편집 기능 탑재.',
    tech: ['Chrome MV3', 'Tesseract.js', 'TypeScript'],
    status: 'shipped' as Status,
    href: 'https://chromewebstore.google.com/detail/alwayspdf-tools/hbehonlonoigfakfkhlggmdlgmogkaba',
    external: true,
    isAI: false,
    icon: '/alwayspdf-icon.png',
  },
  {
    id: 4,
    featured: false,
    title: 'AI 콘텐츠 스튜디오',
    category: 'TOOL · AI WORKFLOW',
    description: 'YouTube 쇼츠, 블로그 자동화 파이프라인. Claude API와 영상 생성 도구를 연결한 워크플로우.',
    tech: ['Claude API', 'Python', 'Automation'],
    status: 'wip' as Status,
    href: '/tools',
    isAI: true,
  },
  {
    id: 5,
    featured: false,
    title: 'TaskSnap',
    category: 'APP · CHROME EXTENSION',
    description: 'Todoist의 단순함과 ClickUp의 파워를 결합한 스마트 태스크 매니저. 브라우저 안에서 바로 사용하는 생산성 도구.',
    tech: ['Chrome MV3', 'TypeScript'],
    status: 'shipped' as Status,
    href: 'https://chromewebstore.google.com/detail/TaskSnap/ipdbelmbiebiejclgnpnphbcbmhijogn',
    external: true,
    isAI: false,
    icon: '/tasksnap-icon-64.png',
  },
  {
    id: 6,
    featured: false,
    title: 'Memoham',
    category: 'APP · IOS/ANDROID',
    description: '인터넷이 없어도 즉시 열리고, 잠그면 안전하게 보관되는 로컬 우선 메모 앱. 음성 메모, 폴더·태그·검색, 리마인더까지 매일 쓰는 기록 기능에 집중합니다.',
    tech: ['Mobile App', 'Local-first', 'AES-256'],
    status: 'wip' as Status,
    href: 'https://memoham.com/',
    external: true,
    isAI: false,
    icon: '/memoham-icon.png',
  },
  {
    id: 7,
    featured: false,
    title: 'WellDay',
    category: 'APP · IOS/ANDROID',
    description: '일일 수분 섭취량 관리와 약 복용 알림을 한 곳에서 관리하는 건강 관리 앱. 간편한 인터페이스로 건강한 생활 습관을 형성하도록 지원합니다.',
    tech: ['React Native', 'Expo', 'TypeScript'],
    status: 'shipped' as Status,
    href: '/apps',
    isAI: false,
    icon: '/wellday-icon.png',
  },
  {
    id: 8,
    featured: false,
    title: 'Golf Windy',
    category: 'APP · IOS',
    description: '골프 라운드 일정과 날씨, 바람 정보를 함께 확인하는 iOS 앱. 라운드 당일 조건을 빠르게 살피고 근처 식당 추천까지 이어집니다.',
    tech: ['Flutter', 'Firebase', 'Kakao Map API'],
    status: 'shipped' as Status,
    href: 'https://apps.apple.com/kr/app/golf-windy/id6776418580',
    external: true,
    isAI: false,
    icon: '/golfwindy-icon-256.png',
  },
  {
    id: 9,
    featured: false,
    title: 'Fishing Windy',
    category: 'APP · IOS/ANDROID',
    description: '낚시 포인트별 날씨, 조류, 파도 정보를 실시간으로 제공하는 낚시 가이드 앱. 출조 일정 관리, 조황 기록, SOS 안전 기능까지 제공합니다.',
    tech: ['Flutter', 'Firebase', 'Weather API'],
    status: 'shipped' as Status,
    href: 'https://apps.apple.com/kr/app/fishing-windy/id6780916105',
    external: true,
    isAI: false,
    icon: '/fishinghwindy-logo-thumb.png',
  },
  {
    id: 10,
    featured: false,
    title: '팡팡 디펜스',
    category: 'GAME · APP STORE',
    description: '같은 동물 블록 3개를 맞춰 외계인으로부터 성을 지키는 퍼즐 게임입니다. 이제 iPhone에서도 광고와 인앱 결제 없이 즐길 수 있습니다.',
    tech: ['iOS', 'Android', 'Match 3'],
    status: 'shipped' as Status,
    href: pangPangStores.appStore,
    linkLabel: 'App Store에서 보기',
    external: true,
    isAI: false,
    icon: '/pangpangdefense-icon.png',
  },
];

function FeaturedCard({ project }: { project: typeof projects[0] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="lg:col-span-2 lg:row-span-2"
    >
      <Link href={project.href} className="no-underline block h-full">
        <article
          className="pf-card lens-target border h-full flex flex-col p-6 sm:p-12"
          style={{
            borderColor: 'var(--border)',
            background: 'var(--surface)',
            backdropFilter: 'blur(12px)',
            minHeight: '400px',
          }}
        >
          {/* corner brackets */}
          <span className="corner-tl" /><span className="corner-br" />

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-10 gap-4">
            <div className="min-w-0 space-y-1">
              <span
                className="block font-[family-name:var(--font-mono)] text-[11px] tracking-wider uppercase"
                style={{ color: 'var(--tertiary)' }}
              >
                {project.category}
              </span>
              <h3
                className="font-[family-name:var(--font-inter)] font-bold"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', color: 'var(--text)' }}
              >
                {project.title}
              </h3>
            </div>
            <StatusDot status={project.status} />
          </div>

          <p className="leading-relaxed mb-10 flex-grow" style={{ fontSize: '15px', color: 'var(--text-muted)' }}>
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2.5 mb-10">
            {project.tech.map(t => (
              <span
                key={t}
                className={`font-[family-name:var(--font-mono)] text-[10px] px-3 py-1.5 border ${project.isAI ? 'tag-ai' : ''}`}
                style={project.isAI ? {} : {
                  background: 'var(--surface-low)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                {t}
              </span>
            ))}
          </div>

          <span
            className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] transition-colors duration-300"
            style={{ color: 'var(--tertiary)' }}
          >
            자세히 보기 →
          </span>
        </article>
      </Link>
    </motion.div>
  );
}

type SmallProject = Omit<typeof projects[number], 'id' | 'featured'> & {
  iconBackground?: string;
  statusLabel?: string;
};

function SmallCard({ project, index }: { project: SmallProject; index: number }) {
  const linkProps = project.external
    ? { target: '_blank', rel: 'noopener noreferrer', prefetch: false }
    : {};
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={project.href} className="no-underline block h-full" {...linkProps}>
        <article
          className="pf-card @container border h-full flex flex-col p-5 sm:p-8"
          style={{
            borderColor: 'var(--border)',
            background: 'var(--surface)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex flex-col @min-[320px]:flex-row @min-[320px]:justify-between @min-[320px]:items-start mb-4 gap-3">
            <div className="flex min-w-0 items-start gap-3">
              {'icon' in project && project.icon ? (
                <Image
                  src={project.icon}
                  alt={`${project.title} icon`}
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 rounded-xl border object-scale-down"
                  style={{ borderColor: 'var(--border)', background: project.iconBackground }}
                />
              ) : null}
              <div className="min-w-0 space-y-0.5">
                <span
                  className="block font-[family-name:var(--font-mono)] text-[10px] tracking-wider uppercase"
                  style={{ color: 'var(--tertiary)' }}
                >
                  {project.category}
                </span>
                <h3
                  className="font-[family-name:var(--font-inter)] font-bold text-xl break-words"
                  style={{ color: 'var(--text)' }}
                >
                  {project.title}
                </h3>
              </div>
            </div>
            <StatusDot status={project.status} label={project.statusLabel} />
          </div>

          <p className="text-sm leading-relaxed flex-grow mb-6" style={{ color: 'var(--text-muted)' }}>
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech.map(t => (
              <span
                key={t}
                className={`font-[family-name:var(--font-mono)] text-[10px] px-2.5 py-1 border ${project.isAI ? 'tag-ai' : ''}`}
                style={project.isAI ? {} : {
                  background: 'var(--surface-low)',
                  borderColor: 'var(--border)',
                  color: 'var(--text)',
                }}
              >
                {t}
              </span>
            ))}
          </div>

          <span
            className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.12em]"
            style={{ color: 'var(--tertiary)' }}
          >
            {project.linkLabel ?? '자세히 보기'} →
          </span>
        </article>
      </Link>
    </motion.div>
  );
}

export default function PortfolioCards() {
  const featured = projects.find(p => p.featured) ?? projects[0];
  const others = projects.filter(p => p.id !== featured.id);

  return (
    <section className="py-32 px-5 md:px-16 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
        <div className="space-y-3">
          <span
            className="block font-[family-name:var(--font-mono)] text-xs tracking-widest uppercase"
            style={{ color: 'var(--tertiary)' }}
          >
            PORTFOLIO · 만들어온 것들
          </span>
          <h2
            className="font-[family-name:var(--font-inter)] font-bold"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', color: 'var(--text)' }}
          >
            손으로 빚은 것들.
          </h2>
        </div>
        <Link
          href="/apps"
          className="no-underline cta-secondary font-[family-name:var(--font-mono)] uppercase"
          style={{ fontSize: '11px', letterSpacing: '0.1em' }}
        >
          모든 프로젝트 →
        </Link>
      </div>

      {/* Mosaic grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <FeaturedCard project={featured} />
        {others.map((p, i) => (
          <SmallCard key={p.id} project={p} index={i} />
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {webProjects.map((project, index) => (
          <SmallCard
            key={project.id}
            index={index}
            project={{
              ...project,
              status: 'shipped',
              statusLabel: project.status,
              href: project.links[0].url,
              linkLabel: project.links[0].name,
              external: true,
              isAI: true,
            }}
          />
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {evenHubApps.map((app, index) => (
          <SmallCard
            key={app.id}
            index={index}
            project={{
              ...app,
              category: 'SMART GLASSES · EVEN HUB',
              status: 'shipped',
              href: `/apps#${app.id}`,
              linkLabel: '안경 화면과 설치 안내 보기',
              isAI: false,
            }}
          />
        ))}
      </div>
    </section>
  );
}
