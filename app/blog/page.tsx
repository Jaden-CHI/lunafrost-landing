import { getBlogPosts } from "@/lib/posts";
import BlogCard from "@/components/blog/BlogCard";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "https://moonyth.app/blog" },
  title: "Blog",
  description: "앱과 웹 도구 개발, 블로그 운영 기록과 AI 도구 도입 검토",
};

export const revalidate = 3600;

const CATEGORIES = ["전체", "Tech Trends", "AI Tools", "App Dev", "Content"];

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const posts = await getBlogPosts();

  const filtered =
    category && category !== "전체"
      ? posts.filter((p) => p.category === category)
      : posts;

  return (
    <>
      <div
        className="fixed inset-0 z-0"
        style={{ background: "var(--dark)" }}
      />
      <Header />

      <main className="relative z-10 flex-1 max-w-6xl mx-auto w-full px-5 sm:px-6 py-12 sm:py-16">
        <div className="mb-12">
          <h1
            className="font-[family-name:var(--font-inter)] text-4xl sm:text-5xl font-bold mb-4"
            style={{ color: "var(--text)" }}
          >
            Blog
          </h1>
          <p style={{ color: "var(--text-muted)" }}>
            앱 개발과 자동화에서 만난 문제, 도구를 고르는 기준을 기록합니다.
          </p>
          <p className="mt-4 text-sm leading-7">
            운영 기록부터 읽기: <Link className="underline" href="/blog/scheduled-blog-failure-recovery-checklist">발행 실패 복구</Link>
            {" · "}<Link className="underline" href="/blog/blog-open-images-license-and-deduplication">이미지 중복 검사</Link>
            {" · "}<Link className="underline" href="/blog/markdown-blog-draft-publication-guard">초안 보호</Link>
          </p>
        </div>

        {/* Category filter */}
        <div className="flex gap-3 mb-10 flex-wrap">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              href={cat === "전체" ? "/blog" : `/blog?category=${encodeURIComponent(cat)}`}
              className="text-xs tracking-wider uppercase px-4 py-1.5 rounded-full border no-underline transition-colors duration-200"
              style={{
                borderColor:
                  (category ?? "전체") === cat
                    ? "var(--tertiary)"
                    : "var(--border)",
                color:
                  (category ?? "전체") === cat
                    ? "var(--tertiary)"
                    : "var(--text-muted)",
                background:
                  (category ?? "전체") === cat
                    ? "rgba(0,122,255,0.08)"
                    : "transparent",
              }}
            >
              {cat}
            </Link>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div
            className="text-center py-24"
            style={{ color: "var(--text-muted)" }}
          >
            <p className="text-lg mb-2">아직 게시글이 없습니다.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
