'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const features = [
  {
    title: '고해상도 업스케일',
    body: '웹용 1.4배, 배너용 2배 등 용도에 따라 출력 크기를 선택합니다.',
  },
  {
    title: '선명도 보정',
    body: '대비와 윤곽을 보정합니다. 원본에 없던 세부 묘사를 복원하지는 않습니다.',
  },
  {
    title: '디자인용 프리뷰',
    body: '원본과 비교한 뒤 WebP, JPEG, PNG 중 하나로 저장합니다.',
  },
];

export default function ImageRescalerSpotlight() {
  return (
    <section className="px-5 py-28 md:px-16 md:py-36">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-[color:var(--border)] bg-[color:var(--surface)]/90 shadow-[0_30px_100px_rgba(0,0,0,0.08)] backdrop-blur-xl">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-8 md:p-12 lg:p-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <span
                className="block font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.3em]"
                style={{ color: 'var(--tertiary)' }}
              >
                BROWSER TOOL · IMAGE RESCALER
              </span>
              <h2
                className="font-[family-name:var(--font-inter)] font-bold leading-[1.08]"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--text)' }}
              >
                이미지 한 장으로 <span style={{ color: 'var(--tertiary)' }}>더 선명한 결과</span>를 만들다.
              </h2>
              <p
                className="max-w-2xl leading-[1.75]"
                style={{ fontSize: '16px', color: 'var(--text-muted)' }}
              >
                브라우저에서 사진 크기를 조절하고 결과를 비교해 보세요. 파일을 변환 서버로 보내지 않고 기기에서 처리합니다.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 grid gap-4 sm:grid-cols-2"
            >
              {features.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[18px] border border-[color:var(--border)] bg-[color:var(--surface-low)] p-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <h3
                    className="mb-2 font-[family-name:var(--font-inter)] font-semibold"
                    style={{ color: 'var(--text)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.7]" style={{ color: 'var(--text-muted)' }}>
                    {item.body}
                  </p>
                </article>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                href="/tools"
                className="cta-primary rim-light justify-center font-[family-name:var(--font-mono)] uppercase"
                style={{ padding: '0.95rem 1.8rem', fontSize: '11px', letterSpacing: '0.12em' }}
              >
                도구 둘러보기
              </Link>
              <Link
                href="/tools/image-rescaler"
                className="cta-secondary justify-center font-[family-name:var(--font-mono)] uppercase"
                style={{ padding: '0.95rem 1.8rem', fontSize: '11px', letterSpacing: '0.12em' }}
              >
                바로 체험하기 →
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative border-t border-[color:var(--border)] bg-[linear-gradient(135deg,rgba(0,122,255,0.06),rgba(0,0,0,0.01))] p-8 md:p-12 lg:p-16 lg:border-t-0 lg:border-l"
          >
            <div className="rounded-[24px] border border-[color:var(--border)] bg-[color:var(--surface)]/90 p-5 backdrop-blur-xl transition-transform duration-500 hover:-translate-y-1">
              <div className="mb-5 flex items-center justify-between">
                <div className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--text-muted)' }}>
                  Image Rescaler
                </div>
                <div className="rounded-full border border-[color:var(--tertiary)]/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--tertiary)' }}>
                  Example
                </div>
              </div>

              <div className="rounded-[20px] border border-[color:var(--border)] bg-[color:var(--surface-low)] p-4">
                <div className="mb-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--text-muted)' }}>
                  <span>Original</span>
                  <span>Upscaled</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="img-ph aspect-[4/5] rounded-[16px] text-center text-[10px] uppercase tracking-[0.2em]">
                    1024 × 768
                  </div>
                  <div className="img-ph aspect-[4/5] rounded-[16px] border-[color:var(--tertiary)]/40 text-center text-[10px] uppercase tracking-[0.2em]">
                    2048 × 1536
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--text-muted)' }}>
                    Resolution
                  </div>
                  <div className="mt-1 text-2xl font-semibold" style={{ color: 'var(--text)' }}>
                    2048 × 1536
                  </div>
                </div>
                <div className="rounded-full border border-[color:var(--border)] px-3 py-2 text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--tertiary)' }}>
                  2×
                </div>
              </div>

              <div className="mt-5 rounded-[16px] border border-[color:var(--border)] bg-[linear-gradient(135deg,rgba(0,122,255,0.08),transparent)] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--text-muted)' }}>
                      Output preview
                    </div>
                    <div className="mt-1 text-sm font-medium" style={{ color: 'var(--text)' }}>
                      고해상도·디테일 강화·즉시 비교
                    </div>
                  </div>
                  <div className="rounded-full border border-[color:var(--tertiary)]/35 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em]" style={{ color: 'var(--tertiary)' }}>
                    Canvas
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
